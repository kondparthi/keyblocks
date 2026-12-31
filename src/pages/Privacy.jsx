import SitePage from '../components/SitePage.jsx';
import PageStyles from '../components/PageStyles.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import FloatingActions from '../components/FloatingActions.jsx';
import css from '../styles/Privacy.css?inline';

export default class Privacy extends SitePage {
  render() {
    return (
      <div
        id="top"
        style={{
          fontFamily: "'Hanken Grotesk', Arial, sans-serif",
          background: '#FFFFFF',
          color: '#171413',
          overflowX: 'clip',
        }}
      >
        <PageStyles css={css} />
        <Header />
        <article>
          <div
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: 'clamp(40px, 5vw, 76px)',
              paddingBottom: 'clamp(30px, 3.6vw, 52px)',
            }}
          >
            <h1
              style={{
                fontFamily: 'Newsreader, Georgia, serif',
                fontWeight: '400',
                margin: '0',
                fontSize: 'var(--heading)',
                lineHeight: '1.02',
                letterSpacing: '-0.03em',
                textWrap: 'balance',
              }}
            >
              Privacy policy
            </h1>
            <p
              style={{
                margin: '22px 0 0',
                maxWidth: '700px',
                fontSize: 'var(--body)',
                lineHeight: '1.45',
                color: '#3B3634',
              }}
            >
              What we collect when you use this website, why we need it, and how to see it, correct it or have
              it deleted.
            </p>
            <p style={{ margin: '18px 0 0', fontSize: 'var(--body)', lineHeight: '1.5', color: '#5B5552' }}>
              Last updated: December 2026
            </p>
          </div>
          <div
            className="lg"
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingBottom: 'clamp(56px, 6vw, 96px)',
            }}
          >
            <nav className="toc" aria-label="On this page">
              <p style={{ margin: '0', fontSize: 'var(--body)', fontWeight: '600' }}>On this page</p>
              <ol>
                <li>
                  <a href="#who">Who we are</a>
                </li>
                <li>
                  <a href="#collect">What we collect</a>
                </li>
                <li>
                  <a href="#why">Why we use it</a>
                </li>
                <li>
                  <a href="#share">Who else sees it</a>
                </li>
                <li>
                  <a href="#cookies">Cookies and tracking</a>
                </li>
                <li>
                  <a href="#keep">How long we keep it</a>
                </li>
                <li>
                  <a href="#safe">How we protect it</a>
                </li>
                <li>
                  <a href="#rights">Your choices and rights</a>
                </li>
                <li>
                  <a href="#complaint">Questions and complaints</a>
                </li>
                <li>
                  <a href="#abroad">If you are outside India</a>
                </li>
                <li>
                  <a href="#children">Children</a>
                </li>
                <li>
                  <a href="#route">Calls made by Route Push</a>
                </li>
                <li>
                  <a href="#changes">Changes to this policy</a>
                </li>
              </ol>
            </nav>
            <div>
              <div
                style={{ background: '#F3F2F0', padding: 'clamp(24px, 2.6vw, 36px)', margin: '20px 0 8px' }}
              >
                <h2
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '0',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.12',
                  }}
                >
                  In short
                </h2>
                <ul
                  style={{
                    margin: '16px 0 0',
                    paddingLeft: '22px',
                    fontSize: 'var(--body)',
                    lineHeight: '1.5',
                    color: '#2B2725',
                  }}
                >
                  <li style={{ padding: '5px 0 5px 4px' }}>
                    We collect what you type into our forms, and the CV you attach if you apply for a job.
                  </li>
                  <li style={{ padding: '5px 0 5px 4px' }}>
                    We use it to reply to you, prepare your audit or consider your application.
                  </li>
                  <li style={{ padding: '5px 0 5px 4px' }}>
                    You can ask us to show, correct or delete it at any time.
                  </li>
                </ul>
              </div>
              <section id="who">
                <h2
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '44px 0 16px',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.12',
                    textWrap: 'balance',
                  }}
                >
                  Who we are
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  This website is run by Keyblocks Strategy Consulting Private Limited. In this policy,
                  “Keyblocks”, “we” and “us” mean that company. We decide how the personal details collected
                  here are used, and we are responsible for them.
                </p>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  Our office is at Ushasri Square, Road Number 1, Janardana Hills, P Janardhan Reddy Nagar,
                  Gachibowli, Hyderabad, Telangana 500032, India.
                </p>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  This policy covers this website and the enquiries that come through it. If you become a
                  client, your contract with us may add to it.
                </p>
              </section>
              <section id="collect">
                <h2
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '44px 0 16px',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.12',
                    textWrap: 'balance',
                  }}
                >
                  What we collect
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  You choose whether to fill in a form. If you leave out a required detail, we may not be able
                  to help with that request.
                </p>
                <ul style={{ listStyle: 'none', margin: '4px 0 26px', padding: '0' }}>
                  <li
                    style={{
                      borderTop: '1px solid #C9C6C3',
                      padding: '14px 0 15px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#2B2725',
                    }}
                  >
                    <strong style={{ fontWeight: '600', color: '#171413' }}>Free audit:</strong>
                    {
                      ' your name, company, email, phone number and website. You can also add your social media page, tell us where you need help, and say whether you want a call.'
                    }
                  </li>
                  <li
                    style={{
                      borderTop: '1px solid #C9C6C3',
                      padding: '14px 0 15px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#2B2725',
                    }}
                  >
                    <strong style={{ fontWeight: '600', color: '#171413' }}>Call request:</strong>
                    {' your name or company name, phone number and email.'}
                  </li>
                  <li
                    style={{
                      borderTop: '1px solid #C9C6C3',
                      padding: '14px 0 15px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#2B2725',
                    }}
                  >
                    <strong style={{ fontWeight: '600', color: '#171413' }}>Job application:</strong>
                    {
                      ' your name, phone number, email, the role, your years of experience, your main skills and your resume.'
                    }
                  </li>
                  <li
                    style={{
                      borderTop: '1px solid #C9C6C3',
                      padding: '14px 0 15px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#2B2725',
                    }}
                  >
                    <strong style={{ fontWeight: '600', color: '#171413' }}>WhatsApp, phone or email:</strong>
                    {' your contact details and what you tell us.'}
                  </li>
                  <li
                    style={{
                      borderTop: '1px solid #C9C6C3',
                      padding: '14px 0 15px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#2B2725',
                    }}
                  >
                    <strong style={{ fontWeight: '600', color: '#171413' }}>When you send a form:</strong>
                    {
                      ' the date and time, and a coded version of your internet address. We use the code to stop repeated automated submissions.'
                    }
                  </li>
                </ul>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  Please leave identity numbers, bank details and health information out of your CV and
                  messages. We do not need them.
                </p>
              </section>
              <section id="why">
                <h2
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '44px 0 16px',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.12',
                    textWrap: 'balance',
                  }}
                >
                  Why we use it
                </h2>
                <ul style={{ listStyle: 'none', margin: '4px 0 26px', padding: '0' }}>
                  <li
                    style={{
                      borderTop: '1px solid #C9C6C3',
                      padding: '14px 0 15px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#2B2725',
                    }}
                  >
                    <strong style={{ fontWeight: '600', color: '#171413' }}>Audit details:</strong>
                    {' to prepare your audit, send you the report and contact you about it.'}
                  </li>
                  <li
                    style={{
                      borderTop: '1px solid #C9C6C3',
                      padding: '14px 0 15px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#2B2725',
                    }}
                  >
                    <strong style={{ fontWeight: '600', color: '#171413' }}>Call request details:</strong>
                    {' to call you, agree a time and have the conversation you asked for.'}
                  </li>
                  <li
                    style={{
                      borderTop: '1px solid #C9C6C3',
                      padding: '14px 0 15px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#2B2725',
                    }}
                  >
                    <strong style={{ fontWeight: '600', color: '#171413' }}>Applications and CVs:</strong>
                    {' to consider you for work at Keyblocks and contact you about it.'}
                  </li>
                  <li
                    style={{
                      borderTop: '1px solid #C9C6C3',
                      padding: '14px 0 15px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#2B2725',
                    }}
                  >
                    <strong style={{ fontWeight: '600', color: '#171413' }}>Messages:</strong>
                    {' to answer you.'}
                  </li>
                  <li
                    style={{
                      borderTop: '1px solid #C9C6C3',
                      padding: '14px 0 15px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#2B2725',
                    }}
                  >
                    <strong style={{ fontWeight: '600', color: '#171413' }}>Technical details:</strong>
                    {' to keep the website working and protect it from misuse.'}
                  </li>
                </ul>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  We use your details because you gave them to us and agreed to that use, or because the law
                  requires it. If we want to use them for something else, we will ask you first. Filling in a
                  form does not add you to a marketing list.
                </p>
              </section>
              <section id="share">
                <h2
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '44px 0 16px',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.12',
                    textWrap: 'balance',
                  }}
                >
                  Who else sees it
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  We share personal details only with people who need them for the purposes above:
                </p>
                <ul style={{ listStyle: 'none', margin: '4px 0 26px', padding: '0' }}>
                  <li
                    style={{
                      borderTop: '1px solid #C9C6C3',
                      padding: '14px 0 15px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#2B2725',
                    }}
                  >
                    <strong style={{ fontWeight: '600', color: '#171413' }}>Our own team:</strong>
                    {' the people handling your enquiry or application.'}
                  </li>
                  <li
                    style={{
                      borderTop: '1px solid #C9C6C3',
                      padding: '14px 0 15px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#2B2725',
                    }}
                  >
                    <strong style={{ fontWeight: '600', color: '#171413' }}>
                      Companies that run our systems:
                    </strong>
                    {
                      ' service providers who help us run our website, email and other systems. They may use your details only to do that work for us.'
                    }
                  </li>
                  <li
                    style={{
                      borderTop: '1px solid #C9C6C3',
                      padding: '14px 0 15px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#2B2725',
                    }}
                  >
                    <strong style={{ fontWeight: '600', color: '#171413' }}>Authorities:</strong>
                    {' when the law requires it.'}
                  </li>
                </ul>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  We do not sell personal details.
                </p>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  If you write to us on WhatsApp, WhatsApp also handles your message under its own privacy
                  policy. Our links to Facebook, Instagram, LinkedIn, YouTube and Google Maps open those
                  services, and their own policies apply once you are there.
                </p>
              </section>
              <section id="cookies">
                <h2
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '44px 0 16px',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.12',
                    textWrap: 'balance',
                  }}
                >
                  Cookies and tracking
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  Cookies are small files that a website saves on your device. We may use cookies and similar
                  tools, including Google Analytics, to keep the website working, see how visitors use it and
                  improve it. You can block or delete cookies in your browser settings. Some parts of the
                  website may then not work as well.
                </p>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  Our pages also use typefaces from Google Fonts, so Google may receive your internet address
                  when a page opens.
                </p>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  Some browsers can send a “Do Not Track” signal. This website does not respond to that
                  signal.
                </p>
              </section>
              <section id="keep">
                <h2
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '44px 0 16px',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.12',
                    textWrap: 'balance',
                  }}
                >
                  How long we keep it
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  We keep your details only as long as we need them for the reason you gave them, or as long
                  as the law requires. Then we delete them.
                </p>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  If you become a client, we keep business records for as long as tax and company law
                  requires.
                </p>
              </section>
              <section id="safe">
                <h2
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '44px 0 16px',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.12',
                    textWrap: 'balance',
                  }}
                >
                  How we protect it
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  We use reasonable technical and organisational measures to protect your details, and we
                  limit access to the people who need them.
                </p>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  No website can promise perfect security. If a breach affects your personal details, we will
                  tell you and the authorities as the law requires.
                </p>
              </section>
              <section id="rights">
                <h2
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '44px 0 16px',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.12',
                    textWrap: 'balance',
                  }}
                >
                  Your choices and rights
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  You can ask us to:
                </p>
                <ul style={{ listStyle: 'none', margin: '4px 0 26px', padding: '0' }}>
                  <li
                    style={{
                      borderTop: '1px solid #C9C6C3',
                      padding: '14px 0 15px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#2B2725',
                    }}
                  >
                    <strong style={{ fontWeight: '600', color: '#171413' }}>Show you</strong>
                    {
                      ' the personal details we hold about you, what we do with them and who we have shared them with.'
                    }
                  </li>
                  <li
                    style={{
                      borderTop: '1px solid #C9C6C3',
                      padding: '14px 0 15px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#2B2725',
                    }}
                  >
                    <strong style={{ fontWeight: '600', color: '#171413' }}>Correct</strong>
                    {' or complete them.'}
                  </li>
                  <li
                    style={{
                      borderTop: '1px solid #C9C6C3',
                      padding: '14px 0 15px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#2B2725',
                    }}
                  >
                    <strong style={{ fontWeight: '600', color: '#171413' }}>Delete</strong>
                    {' them, unless the law requires us to keep them.'}
                  </li>
                  <li
                    style={{
                      borderTop: '1px solid #C9C6C3',
                      padding: '14px 0 15px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#2B2725',
                    }}
                  >
                    <strong style={{ fontWeight: '600', color: '#171413' }}>Stop using them.</strong>
                    {
                      ' You can withdraw your agreement at any time. This does not affect what we did before you withdrew it.'
                    }
                  </li>
                  <li
                    style={{
                      borderTop: '1px solid #C9C6C3',
                      padding: '14px 0 15px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#2B2725',
                    }}
                  >
                    <strong style={{ fontWeight: '600', color: '#171413' }}>Record a nominee,</strong>
                    {' someone who can use these rights for you if you die or can no longer do so yourself.'}
                  </li>
                </ul>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  {'Email '}
                  <a
                    href="mailto:info@keyblocksstrategy.com"
                    style={{
                      color: '#171413',
                      textDecorationColor: '#C9151E',
                      textUnderlineOffset: '4px',
                      overflowWrap: 'anywhere',
                    }}
                  >
                    info@keyblocksstrategy.com
                  </a>
                  {
                    ' from the address you used with us, or write to our office. We may ask a question to confirm it is you. Asking is free.'
                  }
                </p>
              </section>
              <section id="complaint">
                <h2
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '44px 0 16px',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.12',
                    textWrap: 'balance',
                  }}
                >
                  Questions and complaints
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  Our Grievance Officer looks after privacy questions and complaints.
                </p>
                <ul style={{ listStyle: 'none', margin: '4px 0 26px', padding: '0' }}>
                  <li
                    style={{
                      borderTop: '1px solid #C9C6C3',
                      padding: '14px 0 15px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#2B2725',
                    }}
                  >
                    <strong style={{ fontWeight: '600', color: '#171413' }}>Email:</strong>{' '}
                    <a
                      href="mailto:info@keyblocksstrategy.com"
                      style={{
                        color: '#171413',
                        textDecorationColor: '#C9151E',
                        textUnderlineOffset: '4px',
                        overflowWrap: 'anywhere',
                      }}
                    >
                      info@keyblocksstrategy.com
                    </a>
                  </li>
                  <li
                    style={{
                      borderTop: '1px solid #C9C6C3',
                      padding: '14px 0 15px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#2B2725',
                    }}
                  >
                    <strong style={{ fontWeight: '600', color: '#171413' }}>Phone:</strong>
                    {' +91 91541 60948'}
                  </li>
                  <li
                    style={{
                      borderTop: '1px solid #C9C6C3',
                      padding: '14px 0 15px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#2B2725',
                    }}
                  >
                    <strong style={{ fontWeight: '600', color: '#171413' }}>Address:</strong>
                    {
                      ' Ushasri Square, Road Number 1, Janardana Hills, P Janardhan Reddy Nagar, Gachibowli, Hyderabad, Telangana 500032, India'
                    }
                  </li>
                </ul>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  We will resolve your complaint within one month of receiving it.
                </p>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  If you are not satisfied, you may also be able to complain to the Data Protection Board of
                  India or to the privacy regulator where you live.
                </p>
              </section>
              <section id="abroad">
                <h2
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '44px 0 16px',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.12',
                    textWrap: 'balance',
                  }}
                >
                  If you are outside India
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  We work with businesses in India, the United States, the UAE, Singapore and Malaysia.
                  Whichever country you write from, your details come to our team in India, and may be stored
                  in other countries where our service providers run their systems.
                </p>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  We offer the choices in this policy to everyone, wherever they live. If the law where you
                  live gives you further rights, tell us and we will respect them.
                </p>
              </section>
              <section id="children">
                <h2
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '44px 0 16px',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.12',
                    textWrap: 'balance',
                  }}
                >
                  Children
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  This website is for businesses and job applicants. It is not meant for anyone under 18, and
                  we do not knowingly collect their details. If you think a child has sent us personal
                  details, tell us and we will delete them.
                </p>
              </section>
              <section id="route">
                <h2
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '44px 0 16px',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.12',
                    textWrap: 'balance',
                  }}
                >
                  Calls made by Route Push
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  Route Push is our AI calling product. When it calls or messages people for one of our
                  clients, that client decides why and how their details are used, and the client’s privacy
                  policy applies. If you received such a call, please contact that business first. If you
                  cannot reach them, write to us and we will pass your request on.
                </p>
              </section>
              <section id="changes">
                <h2
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '44px 0 16px',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.12',
                    textWrap: 'balance',
                  }}
                >
                  Changes to this policy
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  When we change this policy, we will post the new version here with a new date. If a change
                  affects how we use details you have already given us, we will contact you first.
                </p>
              </section>
            </div>
          </div>
        </article>
        <Footer />
        <FloatingActions />
      </div>
    );
  }
}
