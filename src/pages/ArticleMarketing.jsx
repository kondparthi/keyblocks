import { Link } from 'react-router';
import { PATHS } from '../routes.js';
import { img } from '../lib/images.js';
import SitePage from '../components/SitePage.jsx';
import PageStyles from '../components/PageStyles.jsx';
import Header from '../components/Header.jsx';
import AuditCta from '../components/AuditCta.jsx';
import Footer from '../components/Footer.jsx';
import FloatingActions from '../components/FloatingActions.jsx';
import css from '../styles/ArticleMarketing.css?inline';

export default class ArticleMarketing extends SitePage {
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
              paddingTop: 'clamp(28px, 3.4vw, 48px)',
              paddingBottom: 'clamp(36px, 4vw, 56px)',
            }}
          >
            <Link
              to={PATHS.blog}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                minHeight: '44px',
                color: '#171413',
                fontSize: 'var(--body)',
                fontWeight: '600',
                textUnderlineOffset: '5px',
                textDecorationColor: '#C9151E',
              }}
            >
              All ideas
            </Link>
            <p style={{ margin: '22px 0 0', fontSize: 'var(--body)', fontWeight: '600', color: '#C9151E' }}>
              Strategy
            </p>
            <h1
              style={{
                fontFamily: 'Newsreader, Georgia, serif',
                fontWeight: '400',
                margin: '0',
                marginTop: '18px',
                maxWidth: '1040px',
                fontSize: 'var(--heading)',
                lineHeight: '1.02',
                letterSpacing: '-0.03em',
                textWrap: 'balance',
              }}
            >
              Why Hyderabad businesses need more than marketing
            </h1>
            <p
              style={{
                margin: '24px 0 0',
                maxWidth: '700px',
                fontSize: 'var(--body)',
                lineHeight: '1.45',
                color: '#3B3634',
              }}
            >
              Campaigns can bring people to your door. What happens next depends on the rest of the business.
            </p>
          </div>
          <img
            className="bi"
            src={img('a-stone-beam-held-up-at-one-end-by-a-single-red-block-its-other.jpg')}
            alt="A stone beam held up at one end by a single red block, its other end on the ground"
            style={{ display: 'block', width: '100%', objectFit: 'cover', objectPosition: '86% 90%' }}
          />
          <div
            className="art"
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: 'clamp(40px, 5vw, 72px)',
              paddingBottom: 'clamp(60px, 6vw, 88px)',
            }}
          >
            <aside className="meta" aria-label="About this article">
              <div style={{ borderTop: '1px solid #171413', padding: '12px 0 18px' }}>
                <p style={{ margin: '0', fontSize: 'var(--body)', color: '#5B5552' }}>Written by</p>
                <p
                  style={{
                    margin: '3px 0 0',
                    fontSize: 'var(--body)',
                    fontWeight: '600',
                    lineHeight: '1.35',
                  }}
                >
                  Keyblocks Team
                </p>
              </div>
              <div style={{ borderTop: '1px solid #171413', padding: '12px 0 18px' }}>
                <p style={{ margin: '0', fontSize: 'var(--body)', color: '#5B5552' }}>Reading time</p>
                <p
                  style={{
                    margin: '3px 0 0',
                    fontSize: 'var(--body)',
                    fontWeight: '600',
                    lineHeight: '1.35',
                  }}
                >
                  2 minutes
                </p>
              </div>
              <div style={{ borderTop: '1px solid #171413', paddingTop: '12px' }}>
                <p style={{ margin: '0', fontSize: 'var(--body)', color: '#5B5552' }}>Share</p>
                <a
                  href="https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fkeyblocksstrategy.com%2Fblog%2Fbusiness-strategy-vs-marketing-hyderabad%2F"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: '44px',
                    marginRight: '22px',
                    color: '#171413',
                    fontSize: 'var(--body)',
                    fontWeight: '600',
                    textUnderlineOffset: '5px',
                    textDecorationColor: '#C9151E',
                  }}
                >
                  LinkedIn
                </a>
                <a
                  href="https://wa.me/?text=https%3A%2F%2Fkeyblocksstrategy.com%2Fblog%2Fbusiness-strategy-vs-marketing-hyderabad%2F"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: '44px',
                    marginRight: '22px',
                    color: '#171413',
                    fontSize: 'var(--body)',
                    fontWeight: '600',
                    textUnderlineOffset: '5px',
                    textDecorationColor: '#C9151E',
                  }}
                >
                  WhatsApp
                </a>
              </div>
            </aside>
            <div>
              <p
                style={{ margin: '0 0 22px', fontSize: 'var(--body)', lineHeight: '1.62', color: '#2B2725' }}
              >
                Many businesses invest in campaigns and get what they paid for: more visits, more followers,
                more calls. Yet sales barely move.
              </p>
              <p
                style={{ margin: '0 0 22px', fontSize: 'var(--body)', lineHeight: '1.62', color: '#2B2725' }}
              >
                The usual response is to spend more. A better one is to ask what the campaign is connected to.
                Marketing is one support. A business that rests on it alone will tilt.
              </p>
              <h2
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '46px 0 16px',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.12',
                  textWrap: 'balance',
                }}
              >
                Start with a direction
              </h2>
              <p
                style={{ margin: '0 0 22px', fontSize: 'var(--body)', lineHeight: '1.62', color: '#2B2725' }}
              >
                Decide who you want to serve, what you want to be known for, and where this year’s growth
                should come from. Without those answers, every campaign is a guess.
              </p>
              <p
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '44px 0',
                  padding: '26px 0 28px',
                  borderTop: '4px solid #C9151E',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.16',
                  textWrap: 'balance',
                }}
              >
                If two people on your team describe your best customer differently, start there.
              </p>
              <h2
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '46px 0 16px',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.12',
                  textWrap: 'balance',
                }}
              >
                Know the market before you spend
              </h2>
              <p
                style={{ margin: '0 0 22px', fontSize: 'var(--body)', lineHeight: '1.62', color: '#2B2725' }}
              >
                Hyderabad is many markets at once: technology, healthcare, education, real estate, retail and
                hospitality. A parent choosing a school and a family choosing a flat do not decide in the same
                way.
              </p>
              <p
                style={{ margin: '0 0 22px', fontSize: 'var(--body)', lineHeight: '1.62', color: '#2B2725' }}
              >
                Speak to ten recent customers. Ask why they chose you, who else they considered, and what
                almost stopped them. Those answers will improve your next campaign more than a new design
                will.
              </p>
              <h2
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '46px 0 16px',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.12',
                  textWrap: 'balance',
                }}
              >
                Give people a reason to choose you
              </h2>
              <p
                style={{ margin: '0 0 22px', fontSize: 'var(--body)', lineHeight: '1.62', color: '#2B2725' }}
              >
                A brand is more than a logo and colours. It is a clear promise, kept every time someone meets
                your business: on the website, on the phone and at the front desk.
              </p>
              <h2
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '46px 0 16px',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.12',
                  textWrap: 'balance',
                }}
              >
                Fix the path from enquiry to sale
              </h2>
              <p
                style={{ margin: '0 0 22px', fontSize: 'var(--body)', lineHeight: '1.62', color: '#2B2725' }}
              >
                A campaign can only deliver the enquiry. After that, someone has to reply quickly, follow up
                and record what happened. A simple CRM and one clear owner will often recover sales you have
                already paid to attract.
              </p>
              <h2
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '46px 0 16px',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.12',
                  textWrap: 'balance',
                }}
              >
                Measure what the business earns
              </h2>
              <p
                style={{ margin: '0 0 22px', fontSize: 'var(--body)', lineHeight: '1.62', color: '#2B2725' }}
              >
                Some numbers are easy to count. Others tell you whether the business is growing.
              </p>
              <table
                className="tb"
                style={{
                  width: '100%',
                  margin: '28px 0 30px',
                  borderCollapse: 'separate',
                  borderSpacing: '0',
                  overflow: 'clip',
                  tableLayout: 'fixed',
                }}
              >
                <thead>
                  <tr>
                    <th
                      scope="col"
                      style={{
                        textAlign: 'left',
                        verticalAlign: 'top',
                        padding: '14px 16px 14px 0',
                        fontSize: 'var(--body)',
                        lineHeight: '1.4',
                        width: '50%',
                        borderBottom: '1px solid #171413',
                        fontWeight: '600',
                        color: '#5B5552',
                      }}
                    >
                      Easy to count
                    </th>
                    <th
                      scope="col"
                      style={{
                        textAlign: 'left',
                        verticalAlign: 'top',
                        padding: '14px 16px 14px 0',
                        fontSize: 'var(--body)',
                        lineHeight: '1.4',
                        width: '50%',
                        borderBottom: '1px solid #171413',
                        fontWeight: '600',
                        color: '#C9151E',
                      }}
                    >
                      Worth knowing
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        textAlign: 'left',
                        verticalAlign: 'top',
                        padding: '14px 16px 14px 0',
                        fontSize: 'var(--body)',
                        lineHeight: '1.4',
                        borderBottom: '1px solid #CFCBC7',
                        fontWeight: '400',
                        color: '#5B5552',
                      }}
                    >
                      Followers
                    </th>
                    <td
                      style={{
                        textAlign: 'left',
                        verticalAlign: 'top',
                        padding: '14px 16px 14px 0',
                        fontSize: 'var(--body)',
                        lineHeight: '1.4',
                        borderBottom: '1px solid #CFCBC7',
                        fontWeight: '600',
                      }}
                    >
                      Qualified enquiries
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        textAlign: 'left',
                        verticalAlign: 'top',
                        padding: '14px 16px 14px 0',
                        fontSize: 'var(--body)',
                        lineHeight: '1.4',
                        borderBottom: '1px solid #CFCBC7',
                        fontWeight: '400',
                        color: '#5B5552',
                      }}
                    >
                      Website visits
                    </th>
                    <td
                      style={{
                        textAlign: 'left',
                        verticalAlign: 'top',
                        padding: '14px 16px 14px 0',
                        fontSize: 'var(--body)',
                        lineHeight: '1.4',
                        borderBottom: '1px solid #CFCBC7',
                        fontWeight: '600',
                      }}
                    >
                      Enquiries that became customers
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        textAlign: 'left',
                        verticalAlign: 'top',
                        padding: '14px 16px 14px 0',
                        fontSize: 'var(--body)',
                        lineHeight: '1.4',
                        borderBottom: '1px solid #CFCBC7',
                        fontWeight: '400',
                        color: '#5B5552',
                      }}
                    >
                      Cost per click
                    </th>
                    <td
                      style={{
                        textAlign: 'left',
                        verticalAlign: 'top',
                        padding: '14px 16px 14px 0',
                        fontSize: 'var(--body)',
                        lineHeight: '1.4',
                        borderBottom: '1px solid #CFCBC7',
                        fontWeight: '600',
                      }}
                    >
                      Cost per new customer
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        textAlign: 'left',
                        verticalAlign: 'top',
                        padding: '14px 16px 14px 0',
                        fontSize: 'var(--body)',
                        lineHeight: '1.4',
                        borderBottom: '1px solid #CFCBC7',
                        fontWeight: '400',
                        color: '#5B5552',
                      }}
                    >
                      Campaign reach
                    </th>
                    <td
                      style={{
                        textAlign: 'left',
                        verticalAlign: 'top',
                        padding: '14px 16px 14px 0',
                        fontSize: 'var(--body)',
                        lineHeight: '1.4',
                        borderBottom: '1px solid #CFCBC7',
                        fontWeight: '600',
                      }}
                    >
                      Customers who came back
                    </td>
                  </tr>
                </tbody>
              </table>
              <div style={{ margin: '48px 0 0', background: '#E6E4E1', padding: 'clamp(26px, 3vw, 40px)' }}>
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
                  Before your next campaign, ask
                </h2>
                <ol
                  style={{
                    margin: '20px 0 0',
                    paddingLeft: '24px',
                    fontSize: 'var(--body)',
                    lineHeight: '1.5',
                    color: '#2B2725',
                  }}
                >
                  <li style={{ padding: '6px 0 6px 6px' }}>Who exactly is this for?</li>
                  <li style={{ padding: '6px 0 6px 6px' }}>
                    Why should they choose us over the next name on the list?
                  </li>
                  <li style={{ padding: '6px 0 6px 6px' }}>Who replies to each enquiry, and how soon?</li>
                  <li style={{ padding: '6px 0 6px 6px' }}>Which number will tell us it worked?</li>
                </ol>
              </div>
            </div>
          </div>
        </article>
        <div style={{ background: '#F3F2F0' }}>
          <section
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: 'clamp(56px, 5.6vw, 80px)',
              paddingBottom: 'clamp(60px, 6vw, 88px)',
            }}
          >
            <p
              style={{
                fontFamily: 'Newsreader, Georgia, serif',
                fontWeight: '400',
                letterSpacing: '-0.02em',
                margin: '0',
                marginBottom: '34px',
                fontSize: 'var(--heading)',
                lineHeight: '1.05',
              }}
            >
              Keep reading
            </p>
            <div className="two">
              <Link className="card" to={PATHS.articleStartups} style={{ display: 'block' }}>
                <img
                  src={img('a-tall-tower-of-stone-blocks-beginning-to-lean-with-a-red-block.jpg')}
                  alt="A tall tower of stone blocks beginning to lean, with a red block at the top"
                  style={{
                    display: 'block',
                    width: '100%',
                    objectFit: 'cover',
                    aspectRatio: '16 / 10',
                    objectPosition: '86% 90%',
                  }}
                />
                <div style={{ marginTop: '22px' }}>
                  <span
                    style={{ display: 'block', fontSize: 'var(--body)', fontWeight: '600', color: '#C9151E' }}
                  >
                    Strategy
                  </span>
                  <h2
                    className="tt"
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      marginTop: '8px',
                      maxWidth: '560px',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.1',
                      textWrap: 'balance',
                    }}
                  >
                    The Icarus problem: why fast-growing startups fall
                  </h2>
                  <p
                    style={{
                      margin: '14px 0 0',
                      maxWidth: '540px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#3B3634',
                    }}
                  >
                    Growth can hide weak foundations. Founders can strengthen them early, while it is still
                    cheap.
                  </p>
                  <p style={{ margin: '14px 0 0', fontSize: 'var(--body)', color: '#5B5552' }}>2 min read</p>
                </div>
              </Link>
              <Link className="card" to={PATHS.articleTata} style={{ display: 'block' }}>
                <img
                  src={img('stone-steps-rising-one-at-a-time-to-a-red-block-at-the-top.jpg')}
                  alt="Stone steps rising one at a time to a red block at the top"
                  style={{
                    display: 'block',
                    width: '100%',
                    objectFit: 'cover',
                    aspectRatio: '16 / 10',
                    objectPosition: '100% 90%',
                  }}
                />
                <div style={{ marginTop: '22px' }}>
                  <span
                    style={{ display: 'block', fontSize: 'var(--body)', fontWeight: '600', color: '#C9151E' }}
                  >
                    Leadership
                  </span>
                  <h2
                    className="tt"
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      marginTop: '8px',
                      maxWidth: '560px',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.1',
                      textWrap: 'balance',
                    }}
                  >
                    What Ratan Tata’s career teaches about the long view
                  </h2>
                  <p
                    style={{
                      margin: '14px 0 0',
                      maxWidth: '540px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#3B3634',
                    }}
                  >
                    Three decisions, not all of them successful, and what a growing business can take from
                    each.
                  </p>
                  <p style={{ margin: '14px 0 0', fontSize: 'var(--body)', color: '#5B5552' }}>2 min read</p>
                </div>
              </Link>
            </div>
          </section>
        </div>
        <AuditCta />
        <Footer />
        <FloatingActions />
      </div>
    );
  }
}
