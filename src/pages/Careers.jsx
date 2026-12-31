import { Link } from 'react-router';
import { PATHS } from '../routes.js';
import { img } from '../lib/images.js';
import { sendForm } from '../lib/sendForm.js';
import SitePage from '../components/SitePage.jsx';
import PageStyles from '../components/PageStyles.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import FloatingActions from '../components/FloatingActions.jsx';
import css from '../styles/Careers.css?inline';

export default class Careers extends SitePage {
  componentWillUnmount() {
    if (this.offS) this.offS();
    if (this.offF) this.offF();
    if (this.offM) this.offM();
  }
  componentDidMount() {
    this.offS = this.stg(document.getElementById('top'));
    this.offF = this.flo(document.getElementById('top'));
    this.offM = this.mnu(document.getElementById('top'));
  }
  state = { role: '', sent: false, q: '', cv: false };
  renderVals() {
    const keys = [
        'marketing and clients account manager 1+ years you look after a set of clients, turn what they need into clear work for our teams, and keep delivery on time. clear writing and speaking, digital marketing knowledge, powerpoint and excel. ',
        'marketing and clients digital marketing account manager 2+ years you plan and oversee client campaigns across search, social, content and email, and report on what they achieve. client-facing experience, campaign knowledge, comfort with numbers. ',
        'marketing and clients delivery manager 3 to 6 years you run the daily digital marketing floor: timelines, people, quality and client reports. team leadership, seo and paid campaign knowledge, calm problem solving. ',
        'marketing and clients digital marketing executive 0 to 2 years you run seo, social media, email and paid campaigns, and track what works. good writing, seo basics, social media knowledge. wordpress helps. ',
        'marketing and clients business development and sales associate fresh graduates welcome you find leads, meet clients, make the pitch and close the deal. an mba, or any degree with digital marketing and sales knowledge. willing to travel to clients. hyderabad, vijayawada or visakhapatnam vizag',
        'creative graphic designer freshers to 5 years you design logos, brochures, websites, ads and social posts, and keep each brand consistent. photoshop, illustrator, indesign, coreldraw and canva. ',
        'creative video editor 1 to 3 years you edit video for digital platforms, add motion graphics and polish the sound and picture. premiere pro, after effects and photoshop. ',
        'technology python full stack developer 3 to 6 years you build web applications end to end, with python behind and a clean interface in front. django or flask, html, css and javascript, rest apis, sql and mongodb, git. ',
        'technology senior python developer 6+ years you build python services that scale, design their databases and guide junior developers. postgresql, django, flask or fastapi, rest apis, docker or kubernetes. hyderabad, vijayawada or visakhapatnam vizag',
        'technology senior java developer 5+ years you design, build and maintain large java applications and the databases under them. java 11+, spring boot, mysql and postgresql, hibernate, microservices. hyderabad, vijayawada or visakhapatnam vizag',
        'technology senior react native developer 3+ years you lead our mobile app work for iphone and android, and mentor junior developers. react native, typescript, rest and graphql, app store releases. vijayawada or visakhapatnam vizag',
      ],
      groups = [
        [0, 5],
        [5, 7],
        [7, 11],
      ];
    const words = this.state.q.toLowerCase().split(/\s+/).filter(Boolean),
      hit = keys.map((k) => words.every((w) => k.includes(w))),
      show = {};
    hit.forEach((h, i) => {
      show['r' + i] = h;
    });
    groups.forEach((g, i) => {
      show['g' + i] = hit.slice(g[0], g[1]).some(Boolean);
    });
    return {
      ...show,
      yes: true,
      none: !hit.some(Boolean),
      q: this.state.q,
      search: (e) => this.setState({ q: e.target.value }),
      cvOpen: !this.state.cv,
      cvSent: this.state.cv,
      sendCv: (e) => {
        e.preventDefault();
        this.setState({ cv: true });
      },
      open: !this.state.sent,
      sent: this.state.sent,
      role: this.state.role,
      setRole: (e) => this.setState({ role: e.target.value }),
      pick: (e) => this.setState({ role: e.currentTarget.dataset.role, sent: false }),
      submit: async (e) => {
        e.preventDefault();
        if (!(await sendForm(e.currentTarget, 'careers'))) return;
        this.setState({ sent: true });
        setTimeout(() => {
          const t = document.getElementById('apply');
          if (t) t.scrollIntoView({ block: 'start' });
        }, 60);
      },
    };
  }
  render() {
    const v = this.renderVals();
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
        <Header current="careers" />
        <section className="hero" style={{ background: '#C9C6C3' }}>
          <img
            className="hero-img"
            src={img('a-playful-tower-of-stone-blocks-with-a-red-block-on-top-and-a.jpg')}
            alt="A playful tower of stone blocks with a red block on top, and a few blocks lying where they fell"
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
                Come and build with us.
              </h1>
              <p
                style={{
                  margin: '26px 0 0',
                  maxWidth: '420px',
                  fontSize: 'var(--body)',
                  lineHeight: '1.5',
                }}
              >
                No hierarchy to climb. Learn, build, fail, and build it better the next time.
              </p>
              <a
                href="#roles"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: '54px',
                  marginTop: '32px',
                  padding: '0 28px',
                  background: '#C9151E',
                  color: '#FFFFFF',
                  fontSize: 'var(--body)',
                  fontWeight: '600',
                  textDecoration: 'none',
                }}
              >
                See open roles
              </a>
            </div>
          </div>
        </section>
        <section
          aria-label="Working at Keyblocks, in short"
          style={{ background: '#171413', color: '#FFFFFF' }}
        >
          <div
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: '28px',
              paddingBottom: '30px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '22px 32px',
            }}
          >
            <div
              style={{
                flex: '1 1 auto',
                minWidth: '0',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'baseline',
                gap: '4px 14px',
              }}
            >
              <span
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  fontSize: 'var(--heading)',
                  lineHeight: '1',
                  whiteSpace: 'nowrap',
                }}
              >
                100+
              </span>
              <span style={{ fontSize: 'var(--body)', lineHeight: '1.3' }}>people, all full-time</span>
            </div>
            <div
              style={{
                flex: '1 1 auto',
                minWidth: '0',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'baseline',
                gap: '4px 14px',
              }}
            >
              <span
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  fontSize: 'var(--heading)',
                  lineHeight: '1',
                  whiteSpace: 'nowrap',
                }}
              >
                Gachibowli
              </span>
              <span style={{ fontSize: 'var(--body)', lineHeight: '1.3' }}>our Hyderabad office</span>
            </div>
          </div>
        </section>
        <section
          id="roles"
          style={{
            maxWidth: '1320px',
            margin: '0 auto',
            paddingLeft: 'clamp(20px, 4.6vw, 64px)',
            paddingRight: 'clamp(20px, 4.6vw, 64px)',
            boxSizing: 'border-box',
            paddingTop: 'clamp(60px, 5.6vw, 80px)',
            paddingBottom: 'clamp(60px, 5.6vw, 80px)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'end',
              justifyContent: 'space-between',
              gap: '26px 72px',
            }}
          >
            <h2
              style={{
                fontFamily: 'Newsreader, Georgia, serif',
                fontWeight: '400',
                letterSpacing: '-0.02em',
                margin: '0',
                fontSize: 'var(--heading)',
                lineHeight: '1.04',
                textWrap: 'balance',
              }}
            >
              Open roles
            </h2>
            <div style={{ flex: '0 1 440px', minWidth: 'min(100%, 300px)' }}>
              <label htmlFor="q" className="lb">
                Search roles
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  className="fld"
                  id="q"
                  type="search"
                  placeholder="Try Python, design or sales"
                  autoComplete="off"
                  value={v.q}
                  onChange={v.search}
                  style={{ paddingLeft: '48px' }}
                />
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="#171413"
                  strokeWidth="2"
                  style={{ position: 'absolute', left: '16px', top: '17px', pointerEvents: 'none' }}
                >
                  <circle cx="8.5" cy="8.5" r="6.5" />
                  <path d="M13.5 13.5L19 19" />
                </svg>
              </div>
            </div>
          </div>
          {v.g0 && (
            <>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px 72px', marginTop: '44px' }}>
                <h3
                  style={{
                    flex: '1 1 220px',
                    minWidth: '0',
                    margin: '0',
                    paddingTop: '24px',
                    fontSize: 'var(--body)',
                    fontWeight: '600',
                    color: '#C9151E',
                  }}
                >
                  Marketing and clients
                </h3>
                <div
                  style={{
                    flex: '3.2 1 560px',
                    minWidth: 'min(100%, 300px)',
                    borderBottom: '1px solid #171413',
                  }}
                >
                  {v.r0 && (
                    <>
                      <details className="role" open={v.yes}>
                        <summary>
                          <h4
                            style={{
                              fontFamily: 'Newsreader, Georgia, serif',
                              fontWeight: '400',
                              letterSpacing: '-0.02em',
                              margin: '0',
                              flex: '1 1 260px',
                              fontSize: 'var(--subheading)',
                              lineHeight: '1.15',
                            }}
                          >
                            Account Manager
                          </h4>
                          <span style={{ flex: '0 0 auto', fontSize: 'var(--body)', color: '#5B5552' }}>
                            1+ years
                          </span>
                          <svg
                            className="pm"
                            aria-hidden="true"
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            fill="none"
                            stroke="#C9151E"
                            strokeWidth="2"
                          >
                            <path d="M0 9h18" />
                            <path className="v" d="M9 0v18" />
                          </svg>
                        </summary>
                        <div
                          style={{
                            padding: '0 0 30px',
                            maxWidth: '620px',
                            fontSize: 'var(--body)',
                            lineHeight: '1.5',
                            color: '#3B3634',
                          }}
                        >
                          <p style={{ margin: '0' }}>
                            You look after a set of clients, turn what they need into clear work for our
                            teams, and keep delivery on time.
                          </p>
                          <p style={{ margin: '10px 0 0' }}>
                            <strong>You bring:</strong>
                            {
                              ' Clear writing and speaking, digital marketing knowledge, PowerPoint and Excel.'
                            }
                          </p>
                          <a
                            href="#apply"
                            data-role="Account Manager"
                            onClick={v.pick}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              minHeight: '48px',
                              marginTop: '20px',
                              padding: '0 24px',
                              background: '#C9151E',
                              color: '#FFFFFF',
                              fontSize: 'var(--body)',
                              fontWeight: '600',
                              textDecoration: 'none',
                            }}
                          >
                            Apply for this role
                          </a>
                        </div>
                      </details>
                    </>
                  )}
                  {v.r1 && (
                    <>
                      <details className="role">
                        <summary>
                          <h4
                            style={{
                              fontFamily: 'Newsreader, Georgia, serif',
                              fontWeight: '400',
                              letterSpacing: '-0.02em',
                              margin: '0',
                              flex: '1 1 260px',
                              fontSize: 'var(--subheading)',
                              lineHeight: '1.15',
                            }}
                          >
                            Digital Marketing Account Manager
                          </h4>
                          <span style={{ flex: '0 0 auto', fontSize: 'var(--body)', color: '#5B5552' }}>
                            2+ years
                          </span>
                          <svg
                            className="pm"
                            aria-hidden="true"
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            fill="none"
                            stroke="#C9151E"
                            strokeWidth="2"
                          >
                            <path d="M0 9h18" />
                            <path className="v" d="M9 0v18" />
                          </svg>
                        </summary>
                        <div
                          style={{
                            padding: '0 0 30px',
                            maxWidth: '620px',
                            fontSize: 'var(--body)',
                            lineHeight: '1.5',
                            color: '#3B3634',
                          }}
                        >
                          <p style={{ margin: '0' }}>
                            You plan and oversee client campaigns across search, social, content and email,
                            and report on what they achieve.
                          </p>
                          <p style={{ margin: '10px 0 0' }}>
                            <strong>You bring:</strong>
                            {' Client-facing experience, campaign knowledge, comfort with numbers.'}
                          </p>
                          <a
                            href="#apply"
                            data-role="Digital Marketing Account Manager"
                            onClick={v.pick}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              minHeight: '48px',
                              marginTop: '20px',
                              padding: '0 24px',
                              background: '#C9151E',
                              color: '#FFFFFF',
                              fontSize: 'var(--body)',
                              fontWeight: '600',
                              textDecoration: 'none',
                            }}
                          >
                            Apply for this role
                          </a>
                        </div>
                      </details>
                    </>
                  )}
                  {v.r2 && (
                    <>
                      <details className="role">
                        <summary>
                          <h4
                            style={{
                              fontFamily: 'Newsreader, Georgia, serif',
                              fontWeight: '400',
                              letterSpacing: '-0.02em',
                              margin: '0',
                              flex: '1 1 260px',
                              fontSize: 'var(--subheading)',
                              lineHeight: '1.15',
                            }}
                          >
                            Delivery Manager
                          </h4>
                          <span style={{ flex: '0 0 auto', fontSize: 'var(--body)', color: '#5B5552' }}>
                            3 to 6 years
                          </span>
                          <svg
                            className="pm"
                            aria-hidden="true"
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            fill="none"
                            stroke="#C9151E"
                            strokeWidth="2"
                          >
                            <path d="M0 9h18" />
                            <path className="v" d="M9 0v18" />
                          </svg>
                        </summary>
                        <div
                          style={{
                            padding: '0 0 30px',
                            maxWidth: '620px',
                            fontSize: 'var(--body)',
                            lineHeight: '1.5',
                            color: '#3B3634',
                          }}
                        >
                          <p style={{ margin: '0' }}>
                            You run the daily digital marketing floor: timelines, people, quality and client
                            reports.
                          </p>
                          <p style={{ margin: '10px 0 0' }}>
                            <strong>You bring:</strong>
                            {' Team leadership, SEO and paid campaign knowledge, calm problem solving.'}
                          </p>
                          <a
                            href="#apply"
                            data-role="Delivery Manager"
                            onClick={v.pick}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              minHeight: '48px',
                              marginTop: '20px',
                              padding: '0 24px',
                              background: '#C9151E',
                              color: '#FFFFFF',
                              fontSize: 'var(--body)',
                              fontWeight: '600',
                              textDecoration: 'none',
                            }}
                          >
                            Apply for this role
                          </a>
                        </div>
                      </details>
                    </>
                  )}
                  {v.r3 && (
                    <>
                      <details className="role">
                        <summary>
                          <h4
                            style={{
                              fontFamily: 'Newsreader, Georgia, serif',
                              fontWeight: '400',
                              letterSpacing: '-0.02em',
                              margin: '0',
                              flex: '1 1 260px',
                              fontSize: 'var(--subheading)',
                              lineHeight: '1.15',
                            }}
                          >
                            Digital Marketing Executive
                          </h4>
                          <span style={{ flex: '0 0 auto', fontSize: 'var(--body)', color: '#5B5552' }}>
                            0 to 2 years
                          </span>
                          <svg
                            className="pm"
                            aria-hidden="true"
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            fill="none"
                            stroke="#C9151E"
                            strokeWidth="2"
                          >
                            <path d="M0 9h18" />
                            <path className="v" d="M9 0v18" />
                          </svg>
                        </summary>
                        <div
                          style={{
                            padding: '0 0 30px',
                            maxWidth: '620px',
                            fontSize: 'var(--body)',
                            lineHeight: '1.5',
                            color: '#3B3634',
                          }}
                        >
                          <p style={{ margin: '0' }}>
                            You run SEO, social media, email and paid campaigns, and track what works.
                          </p>
                          <p style={{ margin: '10px 0 0' }}>
                            <strong>You bring:</strong>
                            {' Good writing, SEO basics, social media knowledge. WordPress helps.'}
                          </p>
                          <a
                            href="#apply"
                            data-role="Digital Marketing Executive"
                            onClick={v.pick}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              minHeight: '48px',
                              marginTop: '20px',
                              padding: '0 24px',
                              background: '#C9151E',
                              color: '#FFFFFF',
                              fontSize: 'var(--body)',
                              fontWeight: '600',
                              textDecoration: 'none',
                            }}
                          >
                            Apply for this role
                          </a>
                        </div>
                      </details>
                    </>
                  )}
                  {v.r4 && (
                    <>
                      <details className="role">
                        <summary>
                          <h4
                            style={{
                              fontFamily: 'Newsreader, Georgia, serif',
                              fontWeight: '400',
                              letterSpacing: '-0.02em',
                              margin: '0',
                              flex: '1 1 260px',
                              fontSize: 'var(--subheading)',
                              lineHeight: '1.15',
                            }}
                          >
                            Business Development and Sales Associate
                          </h4>
                          <span style={{ flex: '0 0 auto', fontSize: 'var(--body)', color: '#5B5552' }}>
                            Fresh graduates welcome
                          </span>
                          <svg
                            className="pm"
                            aria-hidden="true"
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            fill="none"
                            stroke="#C9151E"
                            strokeWidth="2"
                          >
                            <path d="M0 9h18" />
                            <path className="v" d="M9 0v18" />
                          </svg>
                        </summary>
                        <div
                          style={{
                            padding: '0 0 30px',
                            maxWidth: '620px',
                            fontSize: 'var(--body)',
                            lineHeight: '1.5',
                            color: '#3B3634',
                          }}
                        >
                          <p style={{ margin: '0' }}>
                            You find leads, meet clients, make the pitch and close the deal.
                          </p>
                          <p style={{ margin: '10px 0 0' }}>
                            <strong>You bring:</strong>
                            {
                              ' An MBA, or any degree with digital marketing and sales knowledge. Willing to travel to clients.'
                            }
                          </p>
                          <p style={{ margin: '10px 0 0' }}>
                            <strong>Where:</strong>
                            {' Hyderabad, Vijayawada or Visakhapatnam'}
                          </p>
                          <a
                            href="#apply"
                            data-role="Business Development and Sales Associate"
                            onClick={v.pick}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              minHeight: '48px',
                              marginTop: '20px',
                              padding: '0 24px',
                              background: '#C9151E',
                              color: '#FFFFFF',
                              fontSize: 'var(--body)',
                              fontWeight: '600',
                              textDecoration: 'none',
                            }}
                          >
                            Apply for this role
                          </a>
                        </div>
                      </details>
                    </>
                  )}
                </div>
              </div>
            </>
          )}
          {v.g1 && (
            <>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px 72px', marginTop: '44px' }}>
                <h3
                  style={{
                    flex: '1 1 220px',
                    minWidth: '0',
                    margin: '0',
                    paddingTop: '24px',
                    fontSize: 'var(--body)',
                    fontWeight: '600',
                    color: '#C9151E',
                  }}
                >
                  Creative
                </h3>
                <div
                  style={{
                    flex: '3.2 1 560px',
                    minWidth: 'min(100%, 300px)',
                    borderBottom: '1px solid #171413',
                  }}
                >
                  {v.r5 && (
                    <>
                      <details className="role">
                        <summary>
                          <h4
                            style={{
                              fontFamily: 'Newsreader, Georgia, serif',
                              fontWeight: '400',
                              letterSpacing: '-0.02em',
                              margin: '0',
                              flex: '1 1 260px',
                              fontSize: 'var(--subheading)',
                              lineHeight: '1.15',
                            }}
                          >
                            Graphic Designer
                          </h4>
                          <span style={{ flex: '0 0 auto', fontSize: 'var(--body)', color: '#5B5552' }}>
                            Freshers to 5 years
                          </span>
                          <svg
                            className="pm"
                            aria-hidden="true"
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            fill="none"
                            stroke="#C9151E"
                            strokeWidth="2"
                          >
                            <path d="M0 9h18" />
                            <path className="v" d="M9 0v18" />
                          </svg>
                        </summary>
                        <div
                          style={{
                            padding: '0 0 30px',
                            maxWidth: '620px',
                            fontSize: 'var(--body)',
                            lineHeight: '1.5',
                            color: '#3B3634',
                          }}
                        >
                          <p style={{ margin: '0' }}>
                            You design logos, brochures, websites, ads and social posts, and keep each brand
                            consistent.
                          </p>
                          <p style={{ margin: '10px 0 0' }}>
                            <strong>You bring:</strong>
                            {' Photoshop, Illustrator, InDesign, CorelDRAW and Canva.'}
                          </p>
                          <a
                            href="#apply"
                            data-role="Graphic Designer"
                            onClick={v.pick}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              minHeight: '48px',
                              marginTop: '20px',
                              padding: '0 24px',
                              background: '#C9151E',
                              color: '#FFFFFF',
                              fontSize: 'var(--body)',
                              fontWeight: '600',
                              textDecoration: 'none',
                            }}
                          >
                            Apply for this role
                          </a>
                        </div>
                      </details>
                    </>
                  )}
                  {v.r6 && (
                    <>
                      <details className="role">
                        <summary>
                          <h4
                            style={{
                              fontFamily: 'Newsreader, Georgia, serif',
                              fontWeight: '400',
                              letterSpacing: '-0.02em',
                              margin: '0',
                              flex: '1 1 260px',
                              fontSize: 'var(--subheading)',
                              lineHeight: '1.15',
                            }}
                          >
                            Video Editor
                          </h4>
                          <span style={{ flex: '0 0 auto', fontSize: 'var(--body)', color: '#5B5552' }}>
                            1 to 3 years
                          </span>
                          <svg
                            className="pm"
                            aria-hidden="true"
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            fill="none"
                            stroke="#C9151E"
                            strokeWidth="2"
                          >
                            <path d="M0 9h18" />
                            <path className="v" d="M9 0v18" />
                          </svg>
                        </summary>
                        <div
                          style={{
                            padding: '0 0 30px',
                            maxWidth: '620px',
                            fontSize: 'var(--body)',
                            lineHeight: '1.5',
                            color: '#3B3634',
                          }}
                        >
                          <p style={{ margin: '0' }}>
                            You edit video for digital platforms, add motion graphics and polish the sound and
                            picture.
                          </p>
                          <p style={{ margin: '10px 0 0' }}>
                            <strong>You bring:</strong>
                            {' Premiere Pro, After Effects and Photoshop.'}
                          </p>
                          <a
                            href="#apply"
                            data-role="Video Editor"
                            onClick={v.pick}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              minHeight: '48px',
                              marginTop: '20px',
                              padding: '0 24px',
                              background: '#C9151E',
                              color: '#FFFFFF',
                              fontSize: 'var(--body)',
                              fontWeight: '600',
                              textDecoration: 'none',
                            }}
                          >
                            Apply for this role
                          </a>
                        </div>
                      </details>
                    </>
                  )}
                </div>
              </div>
            </>
          )}
          {v.g2 && (
            <>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px 72px', marginTop: '44px' }}>
                <h3
                  style={{
                    flex: '1 1 220px',
                    minWidth: '0',
                    margin: '0',
                    paddingTop: '24px',
                    fontSize: 'var(--body)',
                    fontWeight: '600',
                    color: '#C9151E',
                  }}
                >
                  Technology
                </h3>
                <div
                  style={{
                    flex: '3.2 1 560px',
                    minWidth: 'min(100%, 300px)',
                    borderBottom: '1px solid #171413',
                  }}
                >
                  {v.r7 && (
                    <>
                      <details className="role">
                        <summary>
                          <h4
                            style={{
                              fontFamily: 'Newsreader, Georgia, serif',
                              fontWeight: '400',
                              letterSpacing: '-0.02em',
                              margin: '0',
                              flex: '1 1 260px',
                              fontSize: 'var(--subheading)',
                              lineHeight: '1.15',
                            }}
                          >
                            Python Full Stack Developer
                          </h4>
                          <span style={{ flex: '0 0 auto', fontSize: 'var(--body)', color: '#5B5552' }}>
                            3 to 6 years
                          </span>
                          <svg
                            className="pm"
                            aria-hidden="true"
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            fill="none"
                            stroke="#C9151E"
                            strokeWidth="2"
                          >
                            <path d="M0 9h18" />
                            <path className="v" d="M9 0v18" />
                          </svg>
                        </summary>
                        <div
                          style={{
                            padding: '0 0 30px',
                            maxWidth: '620px',
                            fontSize: 'var(--body)',
                            lineHeight: '1.5',
                            color: '#3B3634',
                          }}
                        >
                          <p style={{ margin: '0' }}>
                            You build web applications end to end, with Python behind and a clean interface in
                            front.
                          </p>
                          <p style={{ margin: '10px 0 0' }}>
                            <strong>You bring:</strong>
                            {' Django or Flask, HTML, CSS and JavaScript, REST APIs, SQL and MongoDB, Git.'}
                          </p>
                          <a
                            href="#apply"
                            data-role="Python Full Stack Developer"
                            onClick={v.pick}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              minHeight: '48px',
                              marginTop: '20px',
                              padding: '0 24px',
                              background: '#C9151E',
                              color: '#FFFFFF',
                              fontSize: 'var(--body)',
                              fontWeight: '600',
                              textDecoration: 'none',
                            }}
                          >
                            Apply for this role
                          </a>
                        </div>
                      </details>
                    </>
                  )}
                  {v.r8 && (
                    <>
                      <details className="role">
                        <summary>
                          <h4
                            style={{
                              fontFamily: 'Newsreader, Georgia, serif',
                              fontWeight: '400',
                              letterSpacing: '-0.02em',
                              margin: '0',
                              flex: '1 1 260px',
                              fontSize: 'var(--subheading)',
                              lineHeight: '1.15',
                            }}
                          >
                            Senior Python Developer
                          </h4>
                          <span style={{ flex: '0 0 auto', fontSize: 'var(--body)', color: '#5B5552' }}>
                            6+ years
                          </span>
                          <svg
                            className="pm"
                            aria-hidden="true"
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            fill="none"
                            stroke="#C9151E"
                            strokeWidth="2"
                          >
                            <path d="M0 9h18" />
                            <path className="v" d="M9 0v18" />
                          </svg>
                        </summary>
                        <div
                          style={{
                            padding: '0 0 30px',
                            maxWidth: '620px',
                            fontSize: 'var(--body)',
                            lineHeight: '1.5',
                            color: '#3B3634',
                          }}
                        >
                          <p style={{ margin: '0' }}>
                            You build Python services that scale, design their databases and guide junior
                            developers.
                          </p>
                          <p style={{ margin: '10px 0 0' }}>
                            <strong>You bring:</strong>
                            {' PostgreSQL, Django, Flask or FastAPI, REST APIs, Docker or Kubernetes.'}
                          </p>
                          <p style={{ margin: '10px 0 0' }}>
                            <strong>Where:</strong>
                            {' Hyderabad, Vijayawada or Visakhapatnam'}
                          </p>
                          <a
                            href="#apply"
                            data-role="Senior Python Developer"
                            onClick={v.pick}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              minHeight: '48px',
                              marginTop: '20px',
                              padding: '0 24px',
                              background: '#C9151E',
                              color: '#FFFFFF',
                              fontSize: 'var(--body)',
                              fontWeight: '600',
                              textDecoration: 'none',
                            }}
                          >
                            Apply for this role
                          </a>
                        </div>
                      </details>
                    </>
                  )}
                  {v.r9 && (
                    <>
                      <details className="role">
                        <summary>
                          <h4
                            style={{
                              fontFamily: 'Newsreader, Georgia, serif',
                              fontWeight: '400',
                              letterSpacing: '-0.02em',
                              margin: '0',
                              flex: '1 1 260px',
                              fontSize: 'var(--subheading)',
                              lineHeight: '1.15',
                            }}
                          >
                            Senior Java Developer
                          </h4>
                          <span style={{ flex: '0 0 auto', fontSize: 'var(--body)', color: '#5B5552' }}>
                            5+ years
                          </span>
                          <svg
                            className="pm"
                            aria-hidden="true"
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            fill="none"
                            stroke="#C9151E"
                            strokeWidth="2"
                          >
                            <path d="M0 9h18" />
                            <path className="v" d="M9 0v18" />
                          </svg>
                        </summary>
                        <div
                          style={{
                            padding: '0 0 30px',
                            maxWidth: '620px',
                            fontSize: 'var(--body)',
                            lineHeight: '1.5',
                            color: '#3B3634',
                          }}
                        >
                          <p style={{ margin: '0' }}>
                            You design, build and maintain large Java applications and the databases under
                            them.
                          </p>
                          <p style={{ margin: '10px 0 0' }}>
                            <strong>You bring:</strong>
                            {' Java 11+, Spring Boot, MySQL and PostgreSQL, Hibernate, microservices.'}
                          </p>
                          <p style={{ margin: '10px 0 0' }}>
                            <strong>Where:</strong>
                            {' Hyderabad, Vijayawada or Visakhapatnam'}
                          </p>
                          <a
                            href="#apply"
                            data-role="Senior Java Developer"
                            onClick={v.pick}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              minHeight: '48px',
                              marginTop: '20px',
                              padding: '0 24px',
                              background: '#C9151E',
                              color: '#FFFFFF',
                              fontSize: 'var(--body)',
                              fontWeight: '600',
                              textDecoration: 'none',
                            }}
                          >
                            Apply for this role
                          </a>
                        </div>
                      </details>
                    </>
                  )}
                  {v.r10 && (
                    <>
                      <details className="role">
                        <summary>
                          <h4
                            style={{
                              fontFamily: 'Newsreader, Georgia, serif',
                              fontWeight: '400',
                              letterSpacing: '-0.02em',
                              margin: '0',
                              flex: '1 1 260px',
                              fontSize: 'var(--subheading)',
                              lineHeight: '1.15',
                            }}
                          >
                            Senior React Native Developer
                          </h4>
                          <span style={{ flex: '0 0 auto', fontSize: 'var(--body)', color: '#5B5552' }}>
                            3+ years
                          </span>
                          <svg
                            className="pm"
                            aria-hidden="true"
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            fill="none"
                            stroke="#C9151E"
                            strokeWidth="2"
                          >
                            <path d="M0 9h18" />
                            <path className="v" d="M9 0v18" />
                          </svg>
                        </summary>
                        <div
                          style={{
                            padding: '0 0 30px',
                            maxWidth: '620px',
                            fontSize: 'var(--body)',
                            lineHeight: '1.5',
                            color: '#3B3634',
                          }}
                        >
                          <p style={{ margin: '0' }}>
                            You lead our mobile app work for iPhone and Android, and mentor junior developers.
                          </p>
                          <p style={{ margin: '10px 0 0' }}>
                            <strong>You bring:</strong>
                            {' React Native, TypeScript, REST and GraphQL, app store releases.'}
                          </p>
                          <p style={{ margin: '10px 0 0' }}>
                            <strong>Where:</strong>
                            {' Vijayawada or Visakhapatnam'}
                          </p>
                          <a
                            href="#apply"
                            data-role="Senior React Native Developer"
                            onClick={v.pick}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              minHeight: '48px',
                              marginTop: '20px',
                              padding: '0 24px',
                              background: '#C9151E',
                              color: '#FFFFFF',
                              fontSize: 'var(--body)',
                              fontWeight: '600',
                              textDecoration: 'none',
                            }}
                          >
                            Apply for this role
                          </a>
                        </div>
                      </details>
                    </>
                  )}
                </div>
              </div>
            </>
          )}
          <div role="status">
            {v.none && (
              <>
                <p
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '0',
                    marginTop: '44px',
                    borderTop: '1px solid #171413',
                    paddingTop: '26px',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.25',
                  }}
                >
                  No open role matches that. Send us your CV instead.
                </p>
              </>
            )}
          </div>
          <div
            id="cv"
            style={{
              marginTop: '60px',
              background: '#171413',
              color: '#FFFFFF',
              boxSizing: 'border-box',
              padding: 'clamp(26px, 3.4vw, 48px)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '30px 64px',
            }}
          >
            <div style={{ flex: '1 1 300px', minWidth: '0' }}>
              <h3
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.08',
                  textWrap: 'balance',
                }}
              >
                Don’t see your role? Send your CV.
              </h3>
              <p
                style={{
                  margin: '14px 0 0',
                  maxWidth: '380px',
                  fontSize: 'var(--body)',
                  lineHeight: '1.5',
                  color: '#D6D0CD',
                }}
              >
                If there is a fit, our HR team will call you.
              </p>
            </div>
            <div style={{ flex: '0 1 auto' }}>
              <a
                href="#apply"
                data-role="Another role"
                onClick={v.pick}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: '54px',
                  padding: '0 28px',
                  boxSizing: 'border-box',
                  background: '#C9151E',
                  color: '#FFFFFF',
                  fontSize: 'var(--body)',
                  fontWeight: '600',
                  textDecoration: 'none',
                }}
              >
                Send your CV
              </a>
            </div>
          </div>
        </section>
        <div style={{ background: '#E6E4E1' }}>
          <section
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: 'clamp(60px, 5.6vw, 80px)',
              paddingBottom: 'clamp(60px, 5.6vw, 80px)',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'end',
                justifyContent: 'space-between',
                gap: '20px 72px',
              }}
            >
              <h2
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  fontSize: 'var(--heading)',
                  lineHeight: '1.04',
                  textWrap: 'balance',
                  flex: '1 1 420px',
                  maxWidth: '640px',
                }}
              >
                Good ideas don’t need a job title.
              </h2>
              <p
                style={{
                  flex: '1 1 340px',
                  maxWidth: '460px',
                  margin: '0',
                  fontSize: 'var(--body)',
                  lineHeight: '1.5',
                  color: '#3B3634',
                }}
              >
                Our structure is flat. Speak up, try it, and share what you learnt when it doesn’t work.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '28px', marginTop: '52px' }}>
              <div style={{ flex: '2 1 480px', minWidth: '0' }}>
                <img
                  src={img('three-colleagues-working-through-something-on-one-screen.webp')}
                  alt="Three Keyblocks colleagues working at one screen"
                  loading="lazy"
                  style={{
                    display: 'block',
                    width: '100%',
                    aspectRatio: '2 / 1',
                    objectFit: 'cover',
                    objectPosition: '50% 40%',
                  }}
                />
              </div>
              <div style={{ flex: '1 1 226px', minWidth: '0' }}>
                <img
                  src={img('two-colleagues-lean-in-while-a-third-explains-an-idea-at-the.webp')}
                  alt="Two colleagues lean in while a third explains an idea"
                  loading="lazy"
                  style={{
                    display: 'block',
                    width: '100%',
                    aspectRatio: '0.967',
                    objectFit: 'cover',
                    objectPosition: '12% 50%',
                  }}
                />
              </div>
            </div>
          </section>
        </div>
        <section
          style={{
            maxWidth: '1320px',
            margin: '0 auto',
            paddingLeft: 'clamp(20px, 4.6vw, 64px)',
            paddingRight: 'clamp(20px, 4.6vw, 64px)',
            boxSizing: 'border-box',
            paddingTop: 'clamp(60px, 5.6vw, 80px)',
            paddingBottom: 'clamp(60px, 5.6vw, 80px)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '36px 72px',
          }}
        >
          <h2
            style={{
              fontFamily: 'Newsreader, Georgia, serif',
              fontWeight: '400',
              letterSpacing: '-0.02em',
              margin: '0',
              fontSize: 'var(--heading)',
              lineHeight: '1.04',
              textWrap: 'balance',
              flex: '1 1 320px',
              minWidth: '0',
            }}
          >
            What you get
          </h2>
          <ul
            style={{
              flex: '1.7 1 480px',
              minWidth: 'min(100%, 300px)',
              listStyle: 'none',
              margin: '0',
              padding: '0',
            }}
          >
            <li
              style={{
                borderTop: '1px solid #171413',
                padding: '18px 0 20px',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'baseline',
                gap: '4px 24px',
              }}
            >
              <h3
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  flex: '0 0 200px',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.1',
                }}
              >
                Paid learning
              </h3>
              <p
                style={{
                  flex: '1 1 240px',
                  margin: '0',
                  fontSize: 'var(--body)',
                  lineHeight: '1.5',
                  color: '#3B3634',
                }}
              >
                We pay for courses, books and conferences.
              </p>
            </li>
            <li
              style={{
                borderTop: '1px solid #171413',
                padding: '18px 0 20px',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'baseline',
                gap: '4px 24px',
              }}
            >
              <h3
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  flex: '0 0 200px',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.1',
                }}
              >
                Bonuses
              </h3>
              <p
                style={{
                  flex: '1 1 240px',
                  margin: '0',
                  fontSize: 'var(--body)',
                  lineHeight: '1.5',
                  color: '#3B3634',
                }}
              >
                On top of your salary, along with other benefits.
              </p>
            </li>
            <li
              style={{
                borderTop: '1px solid #171413',
                padding: '18px 0 20px',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'baseline',
                gap: '4px 24px',
              }}
            >
              <h3
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  flex: '0 0 200px',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.1',
                }}
              >
                Team days
              </h3>
              <p
                style={{
                  flex: '1 1 240px',
                  margin: '0',
                  fontSize: 'var(--body)',
                  lineHeight: '1.5',
                  color: '#3B3634',
                }}
              >
                Lunches, celebrations, recreation and cultural events.
              </p>
            </li>
          </ul>
        </section>
        <div id="apply" style={{ background: '#C9C6C3' }}>
          <section
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: 'clamp(60px, 5.6vw, 80px)',
              paddingBottom: 'clamp(60px, 5.6vw, 80px)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '40px 72px',
            }}
          >
            <div style={{ flex: '1 1 320px', minWidth: '0' }}>
              <h2
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  fontSize: 'var(--heading)',
                  lineHeight: '1.04',
                  textWrap: 'balance',
                }}
              >
                Tell us what you want to build.
              </h2>
              <p
                style={{ margin: '24px 0 0', maxWidth: '400px', fontSize: 'var(--body)', lineHeight: '1.5' }}
              >
                Pick a role and send your resume.
              </p>
            </div>
            <div style={{ flex: '1.5 1 480px', minWidth: 'min(100%, 300px)' }}>
              {v.open && (
                <>
                  <form
                    onSubmit={v.submit}
                    style={{
                      background: '#FFFFFF',
                      boxSizing: 'border-box',
                      padding: 'clamp(24px, 3.2vw, 46px)',
                    }}
                  >
                    <div className="g2">
                      <div className="wide">
                        <label htmlFor="role" className="lb">
                          Role
                        </label>
                        <select
                          className="fld"
                          id="role"
                          name="role"
                          value={v.role}
                          onChange={v.setRole}
                          required
                        >
                          <option value="">Choose a role</option>
                          <option value="Account Manager">Account Manager</option>
                          <option value="Digital Marketing Account Manager">
                            Digital Marketing Account Manager
                          </option>
                          <option value="Delivery Manager">Delivery Manager</option>
                          <option value="Digital Marketing Executive">Digital Marketing Executive</option>
                          <option value="Business Development and Sales Associate">
                            Business Development and Sales Associate
                          </option>
                          <option value="Graphic Designer">Graphic Designer</option>
                          <option value="Video Editor">Video Editor</option>
                          <option value="Python Full Stack Developer">Python Full Stack Developer</option>
                          <option value="Senior Python Developer">Senior Python Developer</option>
                          <option value="Senior Java Developer">Senior Java Developer</option>
                          <option value="Senior React Native Developer">Senior React Native Developer</option>
                          <option value="Another role">Another role</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="name" className="lb">
                          Your name
                        </label>
                        <input
                          className="fld"
                          id="name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="lb">
                          Phone number
                        </label>
                        <input
                          className="fld"
                          id="phone"
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          pattern={'[0-9+][0-9 \\-\\(\\)]{7,18}'}
                          title="Enter a phone number. Add the country code if it is outside India."
                          autoComplete="tel"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="lb">
                          Email
                        </label>
                        <input
                          className="fld"
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                        />
                      </div>
                      <div>
                        <label htmlFor="experience" className="lb">
                          Years of experience
                        </label>
                        <input
                          className="fld"
                          id="experience"
                          name="experience"
                          type="text"
                          autoComplete="off"
                          required
                        />
                      </div>
                      <div className="wide">
                        <div>
                          <label htmlFor="skills" className="lb">
                            Main skills
                          </label>
                          <input
                            className="fld"
                            id="skills"
                            name="skills"
                            type="text"
                            autoComplete="off"
                            required
                          />
                        </div>
                      </div>
                      <div className="wide">
                        <label htmlFor="resume" className="lb">
                          {'Resume '}
                          <span style={{ fontWeight: '400', color: '#5B5552' }}>(PDF or Word)</span>
                        </label>
                        <input
                          className="fld file"
                          id="resume"
                          name="resume"
                          type="file"
                          accept=".pdf,.doc,.docx"
                          required
                        />
                      </div>
                    </div>
                    <input
                      type="text"
                      name="kb_check"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      style={{ display: 'none' }}
                    />
                    <button className="sub" type="submit" style={{ marginTop: '28px' }}>
                      Send my application
                    </button>
                    <p
                      style={{
                        margin: '14px 0 0',
                        fontSize: 'var(--body)',
                        lineHeight: '1.5',
                        color: '#5B5552',
                      }}
                    >
                      {
                        'By sending this form, you agree that Keyblocks may use these details to consider you for work and contact you about it. See our '
                      }
                      <Link to={PATHS.privacy} style={{ color: 'inherit', textUnderlineOffset: '3px' }}>
                        privacy policy
                      </Link>
                      .
                    </p>
                  </form>
                </>
              )}
              {v.sent && (
                <>
                  <div
                    id="thanks"
                    role="status"
                    style={{
                      background: '#FFFFFF',
                      borderTop: '10px solid #C9151E',
                      padding: 'clamp(26px, 3.2vw, 46px)',
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: 'Newsreader, Georgia, serif',
                        fontWeight: '400',
                        letterSpacing: '-0.02em',
                        margin: '0',
                        fontSize: 'var(--heading)',
                        lineHeight: '1.05',
                      }}
                    >
                      Thank you for applying.
                    </h3>
                    <p
                      style={{
                        margin: '20px 0 0',
                        fontSize: 'var(--body)',
                        lineHeight: '1.5',
                        color: '#3B3634',
                      }}
                    >
                      If it fits the role, our team will contact you by phone or email.
                    </p>
                  </div>
                </>
              )}
            </div>
          </section>
        </div>
        <Footer />
        <FloatingActions />
      </div>
    );
  }
}
