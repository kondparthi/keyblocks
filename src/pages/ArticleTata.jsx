import { Link } from 'react-router';
import { PATHS } from '../routes.js';
import { img } from '../lib/images.js';
import SitePage from '../components/SitePage.jsx';
import PageStyles from '../components/PageStyles.jsx';
import Header from '../components/Header.jsx';
import AuditCta from '../components/AuditCta.jsx';
import Footer from '../components/Footer.jsx';
import FloatingActions from '../components/FloatingActions.jsx';
import css from '../styles/ArticleTata.css?inline';

export default class ArticleTata extends SitePage {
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
              Leadership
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
              What Ratan Tata’s career teaches about the long view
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
              Three decisions, not all of them successful, and what a growing business can take from each.
            </p>
          </div>
          <img
            className="bi"
            src={img('stone-steps-rising-one-at-a-time-to-a-red-block-at-the-top.jpg')}
            alt="Stone steps rising one at a time to a red block at the top"
            style={{ display: 'block', width: '100%', objectFit: 'cover', objectPosition: '100% 90%' }}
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
                  Keyblocks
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
                  href="https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fkeyblocksstrategy.com%2Fblog%2Fratan-tata-leadership-lessons%2F"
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
                  href="https://wa.me/?text=https%3A%2F%2Fkeyblocksstrategy.com%2Fblog%2Fratan-tata-leadership-lessons%2F"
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
                Ratan Tata, who died in October 2024, led the Tata group from 1991 to 2012. In that time it
                grew from a largely Indian group into a global one.
              </p>
              <p
                style={{ margin: '0 0 22px', fontSize: 'var(--body)', lineHeight: '1.62', color: '#2B2725' }}
              >
                It is easy to remember only the wins. The more useful lesson is how the decisions were made,
                and how long they were given to work.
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
                Give a good decision time
              </h2>
              <p
                style={{ margin: '0 0 22px', fontSize: 'var(--body)', lineHeight: '1.62', color: '#2B2725' }}
              >
                {
                  'Tata Motors bought Jaguar Land Rover from Ford in 2008 for US$2.3 billion. The timing looked terrible. Jaguar Land Rover lost £400 million that year, and Tata Motors reported its first loss in seven years.'
                }
              </p>
              <p
                style={{ margin: '0 0 22px', fontSize: 'var(--body)', lineHeight: '1.62', color: '#2B2725' }}
              >
                {'The group kept going. By 2015 Jaguar Land Rover was reporting a profit of £2.6 billion.'}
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
                Patience is only a strategy when you know what you are waiting for.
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
                Accept that some bets will fail
              </h2>
              <p
                style={{ margin: '0 0 22px', fontSize: 'var(--body)', lineHeight: '1.62', color: '#2B2725' }}
              >
                {
                  'Not every bold move paid off. Corus, the European steelmaker bought for about US$12 billion in 2007, struggled for years. The Nano, a car meant to put families within reach of safer travel, never sold in the numbers hoped for.'
                }
              </p>
              <p
                style={{ margin: '0 0 22px', fontSize: 'var(--body)', lineHeight: '1.62', color: '#2B2725' }}
              >
                A company that wants new ideas has to survive the ones that do not work. That means sizing
                each bet so the business can carry the loss.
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
                Build the purpose into the structure
              </h2>
              <p
                style={{ margin: '0 0 22px', fontSize: 'var(--body)', lineHeight: '1.62', color: '#2B2725' }}
              >
                About 66% of Tata Sons, the group’s main holding company, belongs to charitable trusts. Giving
                back is part of who owns the company, so it does not depend on a good year.
              </p>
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
                  For a business of any size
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
                  <li style={{ padding: '6px 0 6px 6px' }}>
                    Which decision this year deserves three years to prove itself?
                  </li>
                  <li style={{ padding: '6px 0 6px 6px' }}>
                    What is the most we can afford to lose on a new idea?
                  </li>
                  <li style={{ padding: '6px 0 6px 6px' }}>
                    Which of our values would survive a bad quarter?
                  </li>
                </ol>
              </div>
              <p
                style={{ margin: '30px 0 0', fontSize: 'var(--body)', lineHeight: '1.55', color: '#5B5552' }}
              >
                {'Sources: '}
                <a
                  href="https://www.autocarpro.in/news-international/tata-jlr-journey-billion-pounds-billion-pounds-29749"
                  style={{ color: '#171413', textUnderlineOffset: '3px' }}
                >
                  Autocar Professional
                </a>
                {' on Jaguar Land Rover, '}
                <a
                  href="https://www.businesstoday.in/magazine/cover-story/story/what-went-wrong-with-tata-steel-uk-operations-63609-2016-04-21"
                  style={{ color: '#171413', textUnderlineOffset: '3px' }}
                >
                  Business Today
                </a>
                {' on Corus, '}
                <a
                  href="https://www.outlookbusiness.com/enterprise/tata-nano-why-ratan-tatas-dream-of-affordable-car-for-masses-was-a-half-success"
                  style={{ color: '#171413', textUnderlineOffset: '3px' }}
                >
                  Outlook Business
                </a>
                {' on the Nano, and '}
                <a
                  href="https://businesstoday.in/latest/corporate/story/who-controls-tata-sons-why-tata-trusts-66-stake-does-not-tell-the-whole-story-557097-2026-09-22"
                  style={{ color: '#171413', textUnderlineOffset: '3px' }}
                >
                  Business Today
                </a>
                {' on Tata Trusts.'}
              </p>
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
              <Link className="card" to={PATHS.articleMarketing} style={{ display: 'block' }}>
                <img
                  src={img('a-stone-beam-held-up-at-one-end-by-a-single-red-block-its-other.jpg')}
                  alt="A stone beam held up at one end by a single red block, its other end on the ground"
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
                    Why Hyderabad businesses need more than marketing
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
                    Campaigns can bring people to your door. What happens next depends on the rest of the
                    business.
                  </p>
                  <p style={{ margin: '14px 0 0', fontSize: 'var(--body)', color: '#5B5552' }}>2 min read</p>
                </div>
              </Link>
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
