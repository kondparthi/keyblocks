import { Link } from 'react-router';
import { PATHS } from '../routes.js';
import { img } from '../lib/images.js';
import SitePage from '../components/SitePage.jsx';
import PageStyles from '../components/PageStyles.jsx';
import Header from '../components/Header.jsx';
import AuditCta from '../components/AuditCta.jsx';
import Footer from '../components/Footer.jsx';
import FloatingActions from '../components/FloatingActions.jsx';
import css from '../styles/Blog.css?inline';

export default class Blog extends SitePage {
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
        <section className="hero" style={{ background: '#C9C6C3' }}>
          <img
            className="hero-img"
            src={img('a-shelf-of-stone-books-with-one-red-book-pulled-forward.jpg')}
            alt="A shelf of stone books with one red book pulled forward"
            style={{ display: 'block', width: '100%', objectFit: 'cover' }}
          />
          <div
            className="hero-tx"
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              position: 'relative',
              paddingTop: '52px',
              paddingBottom: '56px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <div className="hero-in">
              <h1
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  margin: '0',
                  fontSize: 'var(--heading)',
                  lineHeight: '1',
                  letterSpacing: '-0.03em',
                  textWrap: 'balance',
                }}
              >
                Ideas for owners who are scaling
              </h1>
              <p
                style={{
                  margin: '26px 0 0',
                  maxWidth: '420px',
                  fontSize: 'var(--body)',
                  lineHeight: '1.5',
                }}
              >
                Short, practical reading from the people who do the work.
              </p>
            </div>
          </div>
        </section>
        <section
          aria-label="Articles"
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
          <Link className="card lead" to={PATHS.articleMarketing}>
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
            <div>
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
                  marginTop: '10px',
                  fontSize: 'var(--heading)',
                  lineHeight: '1.05',
                  textWrap: 'balance',
                }}
              >
                Why Hyderabad businesses need more than marketing
              </h2>
              <p
                style={{
                  margin: '20px 0 0',
                  maxWidth: '480px',
                  fontSize: 'var(--body)',
                  lineHeight: '1.5',
                  color: '#3B3634',
                }}
              >
                Campaigns can bring people to your door. What happens next depends on the rest of the
                business.
              </p>
              <p style={{ margin: '18px 0 0', fontSize: 'var(--body)', color: '#5B5552' }}>2 min read</p>
            </div>
          </Link>
          <div className="two" style={{ marginTop: 'clamp(56px, 5.6vw, 80px)' }}>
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
                  Three decisions, not all of them successful, and what a growing business can take from each.
                </p>
                <p style={{ margin: '14px 0 0', fontSize: 'var(--body)', color: '#5B5552' }}>2 min read</p>
              </div>
            </Link>
          </div>
        </section>
        <AuditCta />
        <Footer />
        <FloatingActions />
      </div>
    );
  }
}
