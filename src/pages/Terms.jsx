import { Link } from 'react-router';
import { PATHS } from '../routes.js';
import SitePage from '../components/SitePage.jsx';
import PageStyles from '../components/PageStyles.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import FloatingActions from '../components/FloatingActions.jsx';
import css from '../styles/Terms.css?inline';

export default class Terms extends SitePage {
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
              Terms and conditions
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
              The rules for using this website, and what you can expect from us when you send an enquiry.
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
                  <a href="#audit">Free audits</a>
                </li>
                <li>
                  <a href="#appointments">Calls</a>
                </li>
                <li>
                  <a href="#jobs">Job applications</a>
                </li>
                <li>
                  <a href="#paid">Paid work</a>
                </li>
                <li>
                  <a href="#results">Client results, examples and articles</a>
                </li>
                <li>
                  <a href="#use">Using the website fairly</a>
                </li>
                <li>
                  <a href="#yours">What you send us</a>
                </li>
                <li>
                  <a href="#links">Other websites</a>
                </li>
                <li>
                  <a href="#available">Changes and interruptions</a>
                </li>
                <li>
                  <a href="#liability">Our responsibility to you</a>
                </li>
                <li>
                  <a href="#law">Law and disputes</a>
                </li>
                <li>
                  <a href="#changes">Changes to these terms</a>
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
                  <li style={{ padding: '5px 0 5px 4px' }}>Use this website lawfully and fairly.</li>
                  <li style={{ padding: '5px 0 5px 4px' }}>
                    A free audit or a call does not commit you to buying anything.
                  </li>
                  <li style={{ padding: '5px 0 5px 4px' }}>
                    Paid work always has its own written agreement.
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
                  This website is run by Keyblocks Strategy Consulting Private Limited. In these terms,
                  “Keyblocks”, “we” and “us” mean that company.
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
                    <strong style={{ fontWeight: '600', color: '#171413' }}>Main office:</strong>
                    {
                      ' Ushasri Square, Road Number 1, Janardana Hills, P Janardhan Reddy Nagar, Gachibowli, Hyderabad, Telangana 500032, India'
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
                </ul>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  {
                    'By using this website, you agree to these terms. If you do not agree, please do not use it. Our '
                  }
                  <Link
                    to={PATHS.privacy}
                    style={{ color: '#171413', textDecorationColor: '#C9151E', textUnderlineOffset: '4px' }}
                  >
                    privacy policy
                  </Link>
                  {' and '}
                  <Link
                    to={PATHS.copyright}
                    style={{ color: '#171413', textDecorationColor: '#C9151E', textUnderlineOffset: '4px' }}
                  >
                    copyright notice
                  </Link>
                  {' also apply.'}
                </p>
              </section>
              <section id="audit">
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
                  Free audits
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  The audit is free, and you do not have to buy anything afterwards. We review the website and
                  social media pages you give us, and we normally email the report within one working day.
                </p>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  Please ask only about a business you own or are allowed to act for.
                </p>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  The report gives our general opinion, based on what we can see at the time. It is not legal,
                  tax or financial advice, and we cannot promise a particular result from following it. We may
                  decline a request.
                </p>
              </section>
              <section id="appointments">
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
                  Calls
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  Sending the form asks us to call you. The call is fixed once we have agreed a time with you.
                </p>
              </section>
              <section id="jobs">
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
                  Job applications
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  Please make sure that what you send us is true and is yours to share. Sending an application
                  or CV does not guarantee an interview or a job, and a role may be filled or withdrawn at any
                  time.
                </p>
              </section>
              <section id="paid">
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
                  Paid work
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  Nothing on this website is a binding offer. If we work together, including on Route Push, a
                  separate written agreement will set out the work, the price and the timing. If that
                  agreement and these terms differ, the agreement applies.
                </p>
              </section>
              <section id="results">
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
                  Client results, examples and articles
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  The client results we show describe work done for particular businesses. Results depend on
                  the business, its market and its budget, so yours may be different.
                </p>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  Screens and conversations marked as examples or sample data are illustrations, not real
                  customer records.
                </p>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  Our articles give general information. Please get advice about your own situation before you
                  act on them.
                </p>
              </section>
              <section id="use">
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
                  Using the website fairly
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  Please do not:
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
                    Break the law, or use the website to mislead or harm anyone.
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
                    Send false details, or someone else’s details without their permission.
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
                    Send viruses, spam or automated form entries.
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
                    Try to reach parts of the website or its data that are not public, or stop it working for
                    others.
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
                    Copy the website’s content in bulk with automated tools.
                  </li>
                </ul>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  We may block anyone who does these things.
                </p>
              </section>
              <section id="yours">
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
                  What you send us
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  {
                    'Anything you send us stays yours. You allow us to use it to answer your enquiry, prepare your audit or consider your application. Our '
                  }
                  <Link
                    to={PATHS.privacy}
                    style={{ color: '#171413', textDecorationColor: '#C9151E', textUnderlineOffset: '4px' }}
                  >
                    privacy policy
                  </Link>
                  {' explains how we handle personal details.'}
                </p>
              </section>
              <section id="links">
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
                  Other websites
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  We link to services such as WhatsApp, Google Maps and social media. We do not control them,
                  and their own terms apply when you use them.
                </p>
              </section>
              <section id="available">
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
                  Changes and interruptions
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  We try to keep this website correct and available, but we cannot promise that it will always
                  be free of errors or interruptions. We may change or remove any part of it.
                </p>
              </section>
              <section id="liability">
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
                  Our responsibility to you
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  You use this website free of charge and at your own risk. As far as the law allows, we are
                  not responsible for losses caused by relying on its general content, by the website being
                  unavailable, or by other websites we link to.
                </p>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  Nothing in these terms limits responsibility that the law does not let us limit, including
                  for fraud, or takes away rights you have as a consumer.
                </p>
              </section>
              <section id="law">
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
                  Law and disputes
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  {'If something goes wrong, please email us first at '}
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
                  , so we can try to put it right.
                </p>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  Indian law applies to these terms, and the courts in Hyderabad, Telangana will decide any
                  dispute. If you live in another country, you keep any protection that its law says a
                  contract cannot remove.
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
                  Changes to these terms
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  We may update these terms. The version on this page, with the date at the top, is the one
                  that applies when you use the website.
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
