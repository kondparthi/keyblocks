<?php
// Receives the website's three forms. Each lead is saved first, then emailed.
// Leads are saved OUTSIDE public_html, so nobody can open them in a browser and Git deploys never touch them:
//   domains/keyblocksstrategy.com/keyblocks-leads/leads.csv   (resumes go in keyblocks-leads/resumes/)

const MAIL_TO   = 'info@keyblocksstrategy.com, marketing@keyblocksstrategy.com';
const MAIL_FROM = 'info@keyblocksstrategy.com'; // used only when mail-settings.php is missing
const MAX_RESUME = 5 * 1024 * 1024;
const MAX_PER_HOUR = 10; // per visitor

const FORMS = [
    'audit'   => ['Free audit request', ['name', 'email', 'phone', 'website']],
    'call'    => ['Call back request', ['name', 'email', 'phone']],
    'careers' => ['Job application', ['name', 'email', 'phone', 'role', 'experience', 'skills']],
];
const FIELDS = [
    'name' => 'Name', 'company' => 'Company', 'phone' => 'Phone', 'email' => 'Email',
    'website' => 'Website', 'social' => 'Social media', 'need' => 'Needs help with', 'call' => 'Wants a call',
    'role' => 'Role', 'experience' => 'Experience', 'skills' => 'Skills',
];

ini_set('display_errors', '0');
header('Content-Type: application/json');
header('Cache-Control: no-store');

function done(int $code, string $error = '') {
    http_response_code($code);
    echo json_encode($error === '' ? ['ok' => true] : ['ok' => false, 'error' => $error]);
    exit;
}
// Stops a typed value from running as a formula when the CSV is opened in Excel
function cell(string $v): string {
    return preg_match('/^[=+\-@\t\r]/', $v) && !preg_match('/^\+?[0-9 ()\-]+$/', $v) ? "'" . $v : $v;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') done(405, 'Use the form on the website.');
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== explode(':', $_SERVER['HTTP_HOST'] ?? '')[0]) done(403, 'Not allowed.');
if (!empty($_POST['kb_check'])) done(200); // hidden box that only bots fill in

$form = is_string($_POST['form'] ?? null) ? $_POST['form'] : '';
if (!isset(FORMS[$form])) done(400, 'Unknown form.');
[$label, $required] = FORMS[$form];

$lead = [];
foreach (FIELDS as $key => $_) {
    $v = is_string($_POST[$key] ?? null) ? $_POST[$key] : '';
    $v = trim(preg_replace('/[\x00-\x1F\x7F]+/', ' ', $v));
    $lead[$key] = preg_match('/^.{0,500}/u', $v, $m) ? $m[0] : '';
}
foreach ($required as $key) if ($lead[$key] === '') done(422, 'Please fill in: ' . FIELDS[$key] . '.');
if (!filter_var($lead['email'], FILTER_VALIDATE_EMAIL)) done(422, 'Please check the email address.');
if (!preg_match('/^[0-9+][0-9 ()\-]{7,18}$/', $lead['phone'])) done(422, 'Please check the phone number.');

// Resume
$resume = null;
if ($form === 'careers') {
    $f = $_FILES['resume'] ?? null;
    if (!$f || is_array($f['error']) || $f['error'] !== UPLOAD_ERR_OK || $f['size'] > MAX_RESUME) done(422, 'Please attach your resume as a PDF or Word file, up to 5 MB.');
    $ext = strtolower(pathinfo($f['name'], PATHINFO_EXTENSION));
    $start = (string) file_get_contents($f['tmp_name'], false, null, 0, 1024);
    $valid = ($ext === 'pdf' && strpos($start, '%PDF-') !== false)
        || ($ext === 'docx' && strpos($start, "PK\x03\x04") === 0)
        || ($ext === 'doc' && strpos($start, "\xD0\xCF\x11\xE0") === 0);
    if (!$valid) done(422, 'Please attach your resume as a PDF or Word file, up to 5 MB.');
    $resume = ['tmp' => $f['tmp_name'], 'name' => date('Ymd-His') . '-' . bin2hex(random_bytes(3)) . '.' . $ext];
}

$dir = dirname(rtrim($_SERVER['DOCUMENT_ROOT'], '/')) . '/keyblocks-leads';
$canSave = is_dir($dir) || @mkdir($dir, 0700, true);

// Simple limit so a bot cannot flood the inbox
if ($canSave && ($h = @fopen("$dir/limits.json", 'c+'))) {
    flock($h, LOCK_EX);
    $hits = json_decode(stream_get_contents($h), true) ?: [];
    $since = time() - 3600;
    foreach ($hits as $k => $times) {
        $hits[$k] = array_values(array_filter($times, function ($t) use ($since) { return $t > $since; }));
        if (!$hits[$k]) unset($hits[$k]);
    }
    $who = hash('sha256', $_SERVER['REMOTE_ADDR'] ?? '');
    $over = count($hits[$who] ?? []) >= MAX_PER_HOUR;
    if (!$over) $hits[$who][] = time();
    ftruncate($h, 0); rewind($h); fwrite($h, json_encode($hits)); fclose($h);
    if ($over) done(429, 'Too many requests. Please message us on WhatsApp.');
}

$now = (new DateTime('now', new DateTimeZone('Asia/Kolkata')))->format('Y-m-d H:i');
$page = substr(preg_replace('/[\x00-\x1F\x7F]+/', '', (string) ($_SERVER['HTTP_REFERER'] ?? '')), 0, 300);

// 1. Save
$saved = false;
$resumePath = $resume['tmp'] ?? '';
if ($canSave) {
    if ($resume) {
        if (!is_dir("$dir/resumes")) @mkdir("$dir/resumes", 0700, true);
        if (@move_uploaded_file($resume['tmp'], "$dir/resumes/{$resume['name']}")) $resumePath = "$dir/resumes/{$resume['name']}";
    }
    if ($h = @fopen("$dir/leads.csv", 'a')) {
        flock($h, LOCK_EX);
        if (fstat($h)['size'] === 0) {
            fwrite($h, "\xEF\xBB\xBF");
            fputcsv($h, array_merge(['Date (IST)', 'Form'], array_values(FIELDS), ['Resume file', 'Page']), ',', '"', "\0");
        }
        $row = array_map('cell', array_merge([$now, $label], array_values($lead), [$resume['name'] ?? '', $page]));
        $saved = fputcsv($h, $row, ',', '"', "\0") !== false;
        fclose($h);
    }
}

// The lead is safe, so answer the visitor now and send the email after that
if ($saved) {
    ignore_user_abort(true);
    echo json_encode(['ok' => true]);
    if (function_exists('litespeed_finish_request')) litespeed_finish_request();
    elseif (function_exists('fastcgi_finish_request')) fastcgi_finish_request();
}

// 2. Email
$body = "$label\r\nReceived: $now IST\r\n\r\n";
foreach (FIELDS as $key => $title) if ($lead[$key] !== '') $body .= "$title: {$lead[$key]}\r\n";
$body .= "\r\nPage: $page\r\n";
$subject = "$label: {$lead['name']}";
$mailError = '';
$mailed = false;
try {
    foreach (['Exception', 'SMTP', 'PHPMailer'] as $file) require_once __DIR__ . "/phpmailer/$file.php";
    $mail = new PHPMailer\PHPMailer\PHPMailer(true);
    $mail->CharSet = 'UTF-8';
    $mail->Timeout = 15;
    $mail->getSMTPInstance()->Timelimit = 15;
    // The mail account and its password are in keyblocks-leads/mail-settings.php on the server, never in GitHub
    $settings = is_file("$dir/mail-settings.php") ? require "$dir/mail-settings.php" : null;
    if (is_array($settings)) {
        $mail->isSMTP();
        $mail->Host = $settings['host'];
        $mail->Port = (int) $settings['port'];
        $mail->SMTPSecure = $mail->Port === 465 ? 'ssl' : 'tls';
        $mail->SMTPAuth = true;
        $mail->Username = $settings['username'];
        $mail->Password = str_replace(' ', '', $settings['password']);
        $mail->setFrom($settings['username'], 'Keyblocks Website');
    } else {
        $mail->setFrom(MAIL_FROM, 'Keyblocks Website');
    }
    foreach (explode(',', MAIL_TO) as $to) $mail->addAddress(trim($to));
    $mail->addReplyTo($lead['email'], $lead['name']);
    $mail->Subject = $subject;
    $mail->Body = $body;
    if ($resume && is_readable($resumePath)) $mail->addAttachment($resumePath, $resume['name']);
    $mailed = $mail->send();
} catch (\Throwable $e) {
    $mailError = trim(preg_replace('/\s+/', ' ', $e->getMessage()));
    if (!isset($settings) || !is_array($settings)) $mailError .= ' (mail-settings.php not found)';
}
if (!$mailed && $canSave) @file_put_contents("$dir/mail-errors.log", "$now $label not emailed; see leads.csv. Reason: $mailError\n", FILE_APPEND | LOCK_EX);

if ($saved) exit;
if (!$mailed) done(500, 'Sorry, this did not send. Please message us on WhatsApp.');
done(200);
