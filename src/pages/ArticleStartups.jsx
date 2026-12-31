import { Link } from 'react-router';
import { PATHS } from '../routes.js';
import { img } from '../lib/images.js';
import SitePage from '../components/SitePage.jsx';
import PageStyles from '../components/PageStyles.jsx';
import Header from '../components/Header.jsx';
import AuditCta from '../components/AuditCta.jsx';
import Footer from '../components/Footer.jsx';
import FloatingActions from '../components/FloatingActions.jsx';
import css from '../styles/ArticleStartups.css?inline';

export default class ArticleStartups extends SitePage {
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
              The Icarus problem: why fast-growing startups fall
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
              Growth can hide weak foundations. Founders can strengthen them early, while it is still cheap.
            </p>
          </div>
          <img
            className="bi tall"
            src={img('a-tall-tower-of-stone-blocks-beginning-to-lean-with-a-red-block.jpg')}
            alt="A tall tower of stone blocks beginning to lean, with a red block at the top"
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
                  href="https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fkeyblocksstrategy.com%2Fblog%2Fwhy-fast-growing-startups-fail%2F"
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
                  href="https://wa.me/?text=https%3A%2F%2Fkeyblocksstrategy.com%2Fblog%2Fwhy-fast-growing-startups-fail%2F"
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
                In the Greek story, Icarus had wings that worked. He fell because he ignored the warning about
                how high they could take him.
              </p>
              <p
                style={{ margin: '0 0 22px', fontSize: 'var(--body)', lineHeight: '1.62', color: '#2B2725' }}
              >
                Many startups fall the same way. The idea is good and the money arrives. Then speed becomes
                the only measure, and nobody checks what is holding everything up.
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
                Three cracks that widen with speed
              </h2>
              <ul style={{ listStyle: 'none', margin: '26px 0 30px', padding: '0' }}>
                <li
                  style={{
                    borderTop: '1px solid #171413',
                    padding: '16px 0 18px',
                    fontSize: 'var(--body)',
                    lineHeight: '1.5',
                    color: '#2B2725',
                  }}
                >
                  <strong style={{ display: 'block', color: '#171413', fontWeight: '600' }}>
                    Promises run ahead of the product
                  </strong>
                  Marketing sells what the team hopes to build. Customers pay for it today and lose trust
                  tomorrow.
                </li>
                <li
                  style={{
                    borderTop: '1px solid #171413',
                    padding: '16px 0 18px',
                    fontSize: 'var(--body)',
                    lineHeight: '1.5',
                    color: '#2B2725',
                  }}
                >
                  <strong style={{ display: 'block', color: '#171413', fontWeight: '600' }}>
                    Rules are treated as paperwork
                  </strong>
                  In finance, health and education especially, a missed rule can stop the business, however
                  good the product is.
                </li>
                <li
                  style={{
                    borderTop: '1px solid #171413',
                    padding: '16px 0 18px',
                    fontSize: 'var(--body)',
                    lineHeight: '1.5',
                    color: '#2B2725',
                  }}
                >
                  <strong style={{ display: 'block', color: '#171413', fontWeight: '600' }}>
                    Nobody can say no
                  </strong>
                  The board is friendly, the founders are busy, and hard questions wait until an investor asks
                  them.
                </li>
              </ul>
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
                Governance sounds slow. Repairing trust is slower.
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
                Four habits to start early
              </h2>
              <ul style={{ listStyle: 'none', margin: '26px 0 30px', padding: '0' }}>
                <li
                  style={{
                    borderTop: '1px solid #171413',
                    padding: '16px 0 18px',
                    fontSize: 'var(--body)',
                    lineHeight: '1.5',
                    color: '#2B2725',
                  }}
                >
                  <strong style={{ display: 'block', color: '#171413', fontWeight: '600' }}>
                    Invite one independent voice
                  </strong>
                  Choose someone with experience who has no reason to agree with you.
                </li>
                <li
                  style={{
                    borderTop: '1px solid #171413',
                    padding: '16px 0 18px',
                    fontSize: 'var(--body)',
                    lineHeight: '1.5',
                    color: '#2B2725',
                  }}
                >
                  <strong style={{ display: 'block', color: '#171413', fontWeight: '600' }}>
                    Read your numbers every month
                  </strong>
                  Look at cash, commitments and complaints together. Do not wait for the annual audit.
                </li>
                <li
                  style={{
                    borderTop: '1px solid #171413',
                    padding: '16px 0 18px',
                    fontSize: 'var(--body)',
                    lineHeight: '1.5',
                    color: '#2B2725',
                  }}
                >
                  <strong style={{ display: 'block', color: '#171413', fontWeight: '600' }}>
                    Check every claim before it goes out
                  </strong>
                  If you cannot show the evidence, change the sentence.
                </li>
                <li
                  style={{
                    borderTop: '1px solid #171413',
                    padding: '16px 0 18px',
                    fontSize: 'var(--body)',
                    lineHeight: '1.5',
                    color: '#2B2725',
                  }}
                >
                  <strong style={{ display: 'block', color: '#171413', fontWeight: '600' }}>
                    Give each rule an owner
                  </strong>
                  Tax, data, labour and licences each need one named person.
                </li>
              </ul>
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
                Growth you can keep
              </h2>
              <p
                style={{ margin: '0 0 22px', fontSize: 'var(--body)', lineHeight: '1.62', color: '#2B2725' }}
              >
                None of this means growing slowly. Older companies carry checks and balances because they
                learned what happens without them. A young company can borrow the useful ones and stay quick.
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
                  Ask your founding team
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
                    Which of our promises are we least sure we can keep?
                  </li>
                  <li style={{ padding: '6px 0 6px 6px' }}>Who can stop a decision made by the founders?</li>
                  <li style={{ padding: '6px 0 6px 6px' }}>
                    If a regulator called tomorrow, who would answer?
                  </li>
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
