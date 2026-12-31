import { Link } from 'react-router';
import { PATHS } from '../routes.js';
import SitePage from '../components/SitePage.jsx';
import PageStyles from '../components/PageStyles.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import FloatingActions from '../components/FloatingActions.jsx';
import css from '../styles/Copyright.css?inline';

export default class Copyright extends SitePage {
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
              Copyright notice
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
              What belongs to us, what belongs to others, and how you may use it.
            </p>
            <p style={{ margin: '18px 0 0', fontSize: 'var(--body)', lineHeight: '1.5', color: '#5B5552' }}>
              © 2026 Keyblocks Strategy Consulting Private Limited. All rights reserved.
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
                  <a href="#ours">What is ours</a>
                </li>
                <li>
                  <a href="#others">What belongs to others</a>
                </li>
                <li>
                  <a href="#can">What you can do without asking</a>
                </li>
                <li>
                  <a href="#ask">What needs our permission</a>
                </li>
                <li>
                  <a href="#report">If we have used your work</a>
                </li>
                <li>
                  <a href="#more">Related pages</a>
                </li>
              </ol>
            </nav>
            <div>
              <section id="ours">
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
                  What is ours
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  We own, or have permission to use, the text, design, graphics, photographs, videos, reports
                  and code on this website. Copyright law in India and other countries protects them.
                </p>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  The Keyblocks and Route Push names and logos identify our business and our product. Please
                  do not use them in a way that suggests we endorse or work with you when we do not.
                </p>
              </section>
              <section id="others">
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
                  What belongs to others
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  Client names, logos and quotes belong to those clients. The names and logos of other
                  companies, such as Google and WhatsApp, belong to those companies.
                </p>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  Some photographs come from other photographers and stock libraries. They stay under their
                  own licences, so please do not copy them from here.
                </p>
              </section>
              <section id="can">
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
                  What you can do without asking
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
                    Read this website, and print or save pages for your own use.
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
                    Share links to any page.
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
                    Quote a short passage from an article, if you name Keyblocks Strategy Consulting and link
                    to the page.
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
                    Anything else that copyright law allows without permission.
                  </li>
                </ul>
              </section>
              <section id="ask">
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
                  What needs our permission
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
                    Republishing a whole article, page or image, in print or online.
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
                    Using our content to sell or promote something.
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
                    Changing our content and presenting it as your own.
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
                    Using our logos.
                  </li>
                </ul>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  {'To ask, email '}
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
                  {' and tell us what you would like to use and where.'}
                </p>
              </section>
              <section id="report">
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
                  If we have used your work
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  {'If you think something on this website uses your work without permission, email '}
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
                  {' with:'}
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
                    A description of your work, and a link to it if there is one.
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
                    The address of the page where you saw it.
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
                    Your name and contact details.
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
                    A short statement that you own the work or act for the owner.
                  </li>
                </ul>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  We will look into it, and we will remove or credit the material if you are right.
                </p>
              </section>
              <section id="more">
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
                  Related pages
                </h2>
                <p
                  style={{ margin: '0 0 20px', fontSize: 'var(--body)', lineHeight: '1.6', color: '#2B2725' }}
                >
                  {'See also our '}
                  <Link
                    to={PATHS.terms}
                    style={{ color: '#171413', textDecorationColor: '#C9151E', textUnderlineOffset: '4px' }}
                  >
                    terms and conditions
                  </Link>
                  {' and '}
                  <Link
                    to={PATHS.privacy}
                    style={{ color: '#171413', textDecorationColor: '#C9151E', textUnderlineOffset: '4px' }}
                  >
                    privacy policy
                  </Link>
                  .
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
