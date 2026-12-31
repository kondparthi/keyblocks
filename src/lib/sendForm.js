// Sends a form to public/api/lead.php. Returns true only when the server confirms it has the lead.
export async function sendForm(form, type) {
  const button = form.querySelector('[type="submit"]');
  if (button.disabled) return false;
  form.querySelector('[data-form-error]')?.remove();

  const entries = new FormData(form);
  const data = new FormData();
  for (const key of new Set(entries.keys())) {
    const values = entries.getAll(key);
    data.append(key, typeof values[0] === 'string' ? values.join(', ') : values[0]);
  }
  data.append('form', type);

  button.disabled = true;
  let error = 'Sorry, this did not send. Please try again or message us on WhatsApp.';
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}api/lead.php`, { method: 'POST', body: data });
    const result = await response.json();
    if (response.ok && result.ok) return true;
    if (result.error) error = result.error;
  } catch {
    // No connection, or the server did not answer: show the message below
  } finally {
    button.disabled = false;
  }
  const note = document.createElement('p');
  note.dataset.formError = '';
  note.setAttribute('role', 'alert');
  note.style.cssText = 'margin:14px 0 0;font-size:16px;line-height:1.45;font-weight:600;color:#A80F17';
  note.textContent = error;
  button.after(note);
  return false;
}
