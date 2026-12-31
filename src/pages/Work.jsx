import { img } from '../lib/images.js';
import SitePage from '../components/SitePage.jsx';
import PageStyles from '../components/PageStyles.jsx';
import Header from '../components/Header.jsx';
import AuditCta from '../components/AuditCta.jsx';
import Footer from '../components/Footer.jsx';
import FloatingActions from '../components/FloatingActions.jsx';
import css from '../styles/Work.css?inline';

export default class Work extends SitePage {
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
        <Header current="work" />
        <section className="hero" style={{ background: '#CFCBC8' }}>
          <img
            className="hero-img"
            src={img('a-red-block-under-a-stone-beam-lifting-a-stack-of-stone-blocks.jpg')}
            alt="A red block under a stone beam, lifting a stack of stone blocks"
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
                <span style={{ display: 'block' }}>One block changed.</span>
                <span style={{ display: 'block' }}>The rest could rise.</span>
              </h1>
              <p
                style={{
                  margin: '26px 0 0',
                  maxWidth: '440px',
                  fontSize: 'var(--body)',
                  lineHeight: '1.5',
                }}
              >
                Every client came to us with a different problem. In each case we looked for the one block
                holding the business back, and started there.
              </p>
            </div>
          </div>
        </section>
        <div style={{ background: '#F0EEEC' }}>
          <section
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: 'clamp(56px, 5vw, 72px)',
              paddingBottom: 'clamp(56px, 5vw, 72px)',
            }}
          >
            <h2
              style={{
                fontFamily: 'Newsreader, Georgia, serif',
                fontWeight: '400',
                letterSpacing: '-0.02em',
                margin: '0',
                maxWidth: '1100px',
                fontSize: 'var(--heading)',
                lineHeight: '1.04',
                color: '#171413',
                textWrap: 'balance',
              }}
            >
              Four sectors. Four different blocks.
            </h2>
            <ol
              style={{
                listStyle: 'none',
                margin: '38px 0 0',
                padding: '0',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '28px',
              }}
            >
              <li style={{ flex: '1 1 250px', minWidth: '0', borderTop: '4px solid #C9151E' }}>
                <a
                  href="#kairos"
                  style={{
                    display: 'block',
                    padding: '16px 0 8px',
                    color: '#171413',
                    textDecoration: 'none',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      display: 'block',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.1',
                    }}
                  >
                    Education
                  </span>
                  <span
                    style={{
                      display: 'block',
                      marginTop: '12px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.4',
                      color: '#3B3634',
                    }}
                  >
                    Being found while parents choose
                  </span>
                  <span
                    style={{
                      display: 'block',
                      marginTop: '18px',
                      maxWidth: '250px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      fontWeight: '600',
                      color: '#171413',
                    }}
                  >
                    Kairos, Pallavi, Shiva Shivani, Akshara Vaagdevi
                  </span>
                </a>
              </li>
              <li style={{ flex: '1 1 250px', minWidth: '0', borderTop: '4px solid #171413' }}>
                <a
                  href="#omega"
                  style={{
                    display: 'block',
                    padding: '16px 0 8px',
                    color: '#171413',
                    textDecoration: 'none',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      display: 'block',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.1',
                    }}
                  >
                    Healthcare
                  </span>
                  <span
                    style={{
                      display: 'block',
                      marginTop: '12px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.4',
                      color: '#3B3634',
                    }}
                  >
                    A trusted name, carried into search
                  </span>
                  <span
                    style={{
                      display: 'block',
                      marginTop: '18px',
                      maxWidth: '250px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      fontWeight: '600',
                      color: '#171413',
                    }}
                  >
                    Omega, Click2Clinic, ReLiv, Premier Hospital
                  </span>
                </a>
              </li>
              <li style={{ flex: '1 1 250px', minWidth: '0', borderTop: '4px solid #171413' }}>
                <a
                  href="#ridhira"
                  style={{
                    display: 'block',
                    padding: '16px 0 8px',
                    color: '#171413',
                    textDecoration: 'none',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      display: 'block',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.1',
                    }}
                  >
                    Real estate
                  </span>
                  <span
                    style={{
                      display: 'block',
                      marginTop: '12px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.4',
                      color: '#3B3634',
                    }}
                  >
                    A website ready for buyers
                  </span>
                  <span
                    style={{
                      display: 'block',
                      marginTop: '18px',
                      maxWidth: '250px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      fontWeight: '600',
                      color: '#171413',
                    }}
                  >
                    Ridhira Zen, Tricolour, Future Property, MSS Realtors
                  </span>
                </a>
              </li>
              <li style={{ flex: '1 1 250px', minWidth: '0', borderTop: '4px solid #171413' }}>
                <a
                  href="#truspice"
                  style={{
                    display: 'block',
                    padding: '16px 0 8px',
                    color: '#171413',
                    textDecoration: 'none',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      display: 'block',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.1',
                    }}
                  >
                    Food and beverage
                  </span>
                  <span
                    style={{
                      display: 'block',
                      marginTop: '12px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.4',
                      color: '#3B3634',
                    }}
                  >
                    A steady flow of the right buyers
                  </span>
                  <span
                    style={{
                      display: 'block',
                      marginTop: '18px',
                      maxWidth: '250px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      fontWeight: '600',
                      color: '#171413',
                    }}
                  >
                    TruSpice, Udipi’s Upahar, Model Dairy, Joshi’s
                  </span>
                </a>
              </li>
            </ol>
          </section>
        </div>
        <div id="kairos" style={{ background: '#FFFFFF' }}>
          <section
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: 'clamp(60px, 6.2vw, 90px)',
              paddingBottom: 'clamp(56px, 5.6vw, 80px)',
            }}
          >
            <div className="hd">
              <div style={{ minWidth: '0' }}>
                <p
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '0',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.1',
                    color: '#C9151E',
                  }}
                >
                  Education
                </p>
                <h2
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '0',
                    maxWidth: '900px',
                    fontSize: 'var(--heading)',
                    lineHeight: '1.04',
                    color: '#171413',
                    textWrap: 'balance',
                    marginTop: '12px',
                  }}
                >
                  Parents were already searching. Kairos became easier to find.
                </h2>
              </div>
              <div
                style={{
                  flex: 'none',
                  minWidth: '156px',
                  height: '88px',
                  boxSizing: 'border-box',
                  padding: '0 18px',
                  background: '#F3F2F0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                }}
              >
                <img
                  src={img('kairos-international-school.png')}
                  alt="Kairos International School"
                  style={{ display: 'block', width: '60px', height: '58px' }}
                />
              </div>
            </div>
            <div className="st">
              <div>
                <p
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    margin: '0',
                    fontSize: 'var(--heading)',
                    lineHeight: '.9',
                    letterSpacing: '-0.045em',
                    whiteSpace: 'nowrap',
                    color: '#C9151E',
                  }}
                >
                  85%
                </p>
                <p
                  style={{
                    margin: '10px 0 0',
                    maxWidth: '300px',
                    fontSize: 'var(--body)',
                    lineHeight: '1.4',
                    color: '#171413',
                  }}
                >
                  rise in enrolments from paid campaigns, 2022–23
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px 28px', marginTop: '34px' }}>
                  <div
                    style={{
                      flex: '1 1 130px',
                      minWidth: '0',
                      borderTop: '1px solid #A8A19D',
                      paddingTop: '16px',
                    }}
                  >
                    <p
                      style={{
                        fontFamily: 'Newsreader, Georgia, serif',
                        fontWeight: '400',
                        letterSpacing: '-0.02em',
                        margin: '0',
                        fontSize: 'var(--subheading)',
                        lineHeight: '1',
                        color: '#171413',
                      }}
                    >
                      60%
                    </p>
                    <p
                      style={{
                        margin: '8px 0 0',
                        fontSize: 'var(--body)',
                        lineHeight: '1.4',
                        color: '#3B3634',
                      }}
                    >
                      more qualified admission enquiries
                    </p>
                  </div>
                  <div
                    style={{
                      flex: '1 1 130px',
                      minWidth: '0',
                      borderTop: '1px solid #A8A19D',
                      paddingTop: '16px',
                    }}
                  >
                    <p
                      style={{
                        fontFamily: 'Newsreader, Georgia, serif',
                        fontWeight: '400',
                        letterSpacing: '-0.02em',
                        margin: '0',
                        fontSize: 'var(--subheading)',
                        lineHeight: '1',
                        color: '#171413',
                      }}
                    >
                      220%
                    </p>
                    <p
                      style={{
                        margin: '8px 0 0',
                        fontSize: 'var(--body)',
                        lineHeight: '1.4',
                        color: '#3B3634',
                      }}
                    >
                      increase in online conversions from organic search
                    </p>
                  </div>
                </div>
              </div>
              <div className="tx">
                <div style={{ borderTop: '1px solid #171413', paddingTop: '16px' }}>
                  <h3
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.12',
                      color: '#171413',
                    }}
                  >
                    The situation
                  </h3>
                  <p
                    style={{
                      margin: '10px 0 0',
                      fontSize: 'var(--body)',
                      lineHeight: '1.55',
                      color: '#3B3634',
                    }}
                  >
                    Kairos offers the Cambridge and CBSE curricula. Even so, enrolment had stalled. Few
                    parents could find the school online, and earlier digital marketing was not bringing in
                    qualified enquiries.
                  </p>
                </div>
                <div style={{ borderTop: '1px solid #171413', paddingTop: '16px' }}>
                  <h3
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.12',
                      color: '#171413',
                    }}
                  >
                    What we did
                  </h3>
                  <ol style={{ listStyle: 'none', margin: '12px 0 0', padding: '0' }}>
                    <li
                      style={{
                        padding: '0 0 11px',
                        fontSize: 'var(--body)',
                        lineHeight: '1.45',
                        color: '#3B3634',
                      }}
                    >
                      Rebuilt the school’s search visibility from the ground up
                    </li>
                    <li
                      style={{
                        padding: '11px 0 11px',
                        borderTop: '1px solid #BDB8B4',
                        fontSize: 'var(--body)',
                        lineHeight: '1.45',
                        color: '#3B3634',
                      }}
                    >
                      Ran social campaigns for the parents most likely to enrol
                    </li>
                    <li
                      style={{
                        padding: '11px 0 11px',
                        borderTop: '1px solid #BDB8B4',
                        fontSize: 'var(--body)',
                        lineHeight: '1.45',
                        color: '#3B3634',
                      }}
                    >
                      Published content that answered what they wanted to know
                    </li>
                  </ol>
                </div>
                <div style={{ borderTop: '3px solid #C9151E', paddingTop: '16px' }}>
                  <h3
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.12',
                      color: '#171413',
                    }}
                  >
                    The keystone
                  </h3>
                  <p
                    style={{
                      margin: '10px 0 0',
                      fontSize: 'var(--body)',
                      lineHeight: '1.55',
                      color: '#3B3634',
                    }}
                  >
                    Being visible while parents are still choosing. A strong school cannot be shortlisted by a
                    family that never comes across it.
                  </p>
                </div>
                <p
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '0',
                    alignSelf: 'start',
                    borderTop: '1px solid #171413',
                    paddingTop: '16px',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.22',
                    color: '#171413',
                  }}
                >
                  When admissions stall, look at where parents search before you look at what the school
                  offers.
                </p>
              </div>
            </div>
            <div style={{ marginTop: 'clamp(48px, 4.4vw, 64px)' }}>
              <p style={{ margin: '0 0 14px', fontSize: 'var(--body)', fontWeight: '600', color: '#3B3634' }}>
                Also in education
              </p>
              <ul className="br" style={{ listStyle: 'none', margin: '0', padding: '0' }}>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('shiva-shivani-group-of-schools.png')}
                    alt="Shiva Shivani Group of Schools"
                    style={{ display: 'block', width: '118px', height: '20px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('akshara-vaagdevi-international-school.png')}
                    alt="Akshara Vaagdevi International School"
                    style={{ display: 'block', width: '118px', height: '26px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('sanford-global-school.png')}
                    alt="Sanford Global School"
                    style={{ display: 'block', width: '118px', height: '36px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('st-martins-high-school.png')}
                    alt="St. Martin’s High School"
                    style={{ display: 'block', width: '118px', height: '18px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('masterji-group-of-schools.png')}
                    alt="Masterji Group of Schools"
                    style={{ display: 'block', width: '118px', height: '34px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('global-edge-school.png')}
                    alt="Global Edge School"
                    style={{ display: 'block', width: '118px', height: '37px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('la-excellence-ias-academy.png')}
                    alt="La Excellence IAS Academy"
                    style={{ display: 'block', width: '118px', height: '36px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('abacus-overseas-education-advisors.png')}
                    alt="Abacus Overseas Education Advisors"
                    style={{ display: 'block', width: '118px', height: '35px', filter: 'grayscale(1)' }}
                  />
                </li>
              </ul>
            </div>
          </section>
        </div>
        <div id="omega" style={{ background: '#F0EEEC' }}>
          <section
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: 'clamp(60px, 6.2vw, 90px)',
              paddingBottom: 'clamp(56px, 5.6vw, 80px)',
            }}
          >
            <div className="hd">
              <div style={{ minWidth: '0' }}>
                <p
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '0',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.1',
                    color: '#C9151E',
                  }}
                >
                  Healthcare
                </p>
                <h2
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '0',
                    maxWidth: '900px',
                    fontSize: 'var(--heading)',
                    lineHeight: '1.04',
                    color: '#171413',
                    textWrap: 'balance',
                    marginTop: '12px',
                  }}
                >
                  A well-known hospital name, put to work online
                </h2>
              </div>
              <div
                style={{
                  flex: 'none',
                  minWidth: '156px',
                  height: '88px',
                  boxSizing: 'border-box',
                  padding: '0 18px',
                  background: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                }}
              >
                <img
                  src={img('omega-hospitals.png')}
                  alt="Omega Hospitals"
                  style={{ display: 'block', width: '116px', height: '47px' }}
                />
              </div>
            </div>
            <div className="st">
              <div>
                <h3 style={{ margin: '0', fontSize: 'var(--body)', fontWeight: '400', color: '#171413' }}>
                  Digital revenue
                </h3>
                <div style={{ marginTop: '20px' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      justifyContent: 'space-between',
                      gap: '16px',
                    }}
                  >
                    <span style={{ fontSize: 'var(--body)', color: '#3B3634' }}>Before</span>
                    <span
                      style={{
                        fontFamily: 'Newsreader, Georgia, serif',
                        fontWeight: '400',
                        margin: '0',
                        fontSize: 'var(--subheading)',
                        lineHeight: '.95',
                        letterSpacing: '-0.03em',
                        whiteSpace: 'nowrap',
                        color: '#171413',
                      }}
                    >
                      1.2M
                    </span>
                  </div>
                  <div
                    style={{ marginTop: '10px', width: '26.7%', height: '14px', background: '#A8A19D' }}
                  ></div>
                </div>
                <div style={{ marginTop: '20px' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      justifyContent: 'space-between',
                      gap: '16px',
                    }}
                  >
                    <span style={{ fontSize: 'var(--body)', color: '#3B3634' }}>After</span>
                    <span
                      style={{
                        fontFamily: 'Newsreader, Georgia, serif',
                        fontWeight: '400',
                        margin: '0',
                        fontSize: 'var(--heading)',
                        lineHeight: '.95',
                        letterSpacing: '-0.03em',
                        whiteSpace: 'nowrap',
                        color: '#C9151E',
                      }}
                    >
                      4.5M
                    </span>
                  </div>
                  <div
                    style={{ marginTop: '10px', width: '100%', height: '14px', background: '#C9151E' }}
                  ></div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px 28px', marginTop: '34px' }}>
                  <div
                    style={{
                      flex: '1 1 130px',
                      minWidth: '0',
                      borderTop: '1px solid #A8A19D',
                      paddingTop: '16px',
                    }}
                  >
                    <p
                      style={{
                        fontFamily: 'Newsreader, Georgia, serif',
                        fontWeight: '400',
                        letterSpacing: '-0.02em',
                        margin: '0',
                        fontSize: 'var(--subheading)',
                        lineHeight: '1',
                        color: '#171413',
                      }}
                    >
                      65
                    </p>
                    <p
                      style={{
                        margin: '8px 0 0',
                        fontSize: 'var(--body)',
                        lineHeight: '1.4',
                        color: '#3B3634',
                      }}
                    >
                      search terms on the first two pages of results
                    </p>
                  </div>
                  <div
                    style={{
                      flex: '1 1 130px',
                      minWidth: '0',
                      borderTop: '1px solid #A8A19D',
                      paddingTop: '16px',
                    }}
                  >
                    <p
                      style={{
                        fontFamily: 'Newsreader, Georgia, serif',
                        fontWeight: '400',
                        letterSpacing: '-0.02em',
                        margin: '0',
                        fontSize: 'var(--subheading)',
                        lineHeight: '1',
                        color: '#171413',
                      }}
                    >
                      21%
                    </p>
                    <p
                      style={{
                        margin: '8px 0 0',
                        fontSize: 'var(--body)',
                        lineHeight: '1.4',
                        color: '#3B3634',
                      }}
                    >
                      more email subscribers
                    </p>
                  </div>
                </div>
              </div>
              <div className="tx">
                <div style={{ borderTop: '1px solid #171413', paddingTop: '16px' }}>
                  <h3
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.12',
                      color: '#171413',
                    }}
                  >
                    The situation
                  </h3>
                  <p
                    style={{
                      margin: '10px 0 0',
                      fontSize: 'var(--body)',
                      lineHeight: '1.55',
                      color: '#3B3634',
                    }}
                  >
                    Omega was already well known. But competition online was rising, and the hospital needed a
                    wider reach to bring in more patient enquiries.
                  </p>
                </div>
                <div style={{ borderTop: '1px solid #171413', paddingTop: '16px' }}>
                  <h3
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.12',
                      color: '#171413',
                    }}
                  >
                    What we did
                  </h3>
                  <ol style={{ listStyle: 'none', margin: '12px 0 0', padding: '0' }}>
                    <li
                      style={{
                        padding: '0 0 11px',
                        fontSize: 'var(--body)',
                        lineHeight: '1.45',
                        color: '#3B3634',
                      }}
                    >
                      Audited the hospital’s existing marketing
                    </li>
                    <li
                      style={{
                        padding: '11px 0 11px',
                        borderTop: '1px solid #BDB8B4',
                        fontSize: 'var(--body)',
                        lineHeight: '1.45',
                        color: '#3B3634',
                      }}
                    >
                      Built content to reach the top pages of search
                    </li>
                    <li
                      style={{
                        padding: '11px 0 11px',
                        borderTop: '1px solid #BDB8B4',
                        fontSize: 'var(--body)',
                        lineHeight: '1.45',
                        color: '#3B3634',
                      }}
                    >
                      Kept in touch through social media and email
                    </li>
                    <li
                      style={{
                        padding: '11px 0 11px',
                        borderTop: '1px solid #BDB8B4',
                        fontSize: 'var(--body)',
                        lineHeight: '1.45',
                        color: '#3B3634',
                      }}
                    >
                      Backed it with outreach on the ground
                    </li>
                  </ol>
                </div>
                <div style={{ borderTop: '3px solid #C9151E', paddingTop: '16px' }}>
                  <h3
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.12',
                      color: '#171413',
                    }}
                  >
                    The keystone
                  </h3>
                  <p
                    style={{
                      margin: '10px 0 0',
                      fontSize: 'var(--body)',
                      lineHeight: '1.55',
                      color: '#3B3634',
                    }}
                  >
                    Carrying an established reputation into search. The name was trusted. It now had to appear
                    when a patient went looking for care.
                  </p>
                </div>
                <p
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '0',
                    alignSelf: 'start',
                    borderTop: '1px solid #171413',
                    paddingTop: '16px',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.22',
                    color: '#171413',
                  }}
                >
                  Reputation does not move online by itself. It has to be built there too.
                </p>
              </div>
            </div>
            <div style={{ marginTop: 'clamp(48px, 4.4vw, 64px)' }}>
              <p style={{ margin: '0 0 14px', fontSize: 'var(--body)', fontWeight: '600', color: '#3B3634' }}>
                Also in healthcare
              </p>
              <ul className="br" style={{ listStyle: 'none', margin: '0', padding: '0' }}>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('reliv.png')}
                    alt="ReLiv"
                    style={{ display: 'block', width: '72px', height: '56px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('premier-hospital.png')}
                    alt="Premier Hospital"
                    style={{ display: 'block', width: '118px', height: '14px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('sri-tulasi-hospitals.png')}
                    alt="Sri Tulasi Hospitals"
                    style={{ display: 'block', width: '105px', height: '41px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('viva-hospital.png')}
                    alt="Viva Hospital"
                    style={{ display: 'block', width: '118px', height: '29px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('horizon-cancer-care.png')}
                    alt="Horizon Cancer Care"
                    style={{ display: 'block', width: '118px', height: '22px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('ira-fertility-and-women-health-care.png')}
                    alt="iRA Fertility and Women Health Care"
                    style={{ display: 'block', width: '98px', height: '44px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('brinnova.png')}
                    alt="Brinnova"
                    style={{ display: 'block', width: '118px', height: '31px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('vijetha-hospital.png')}
                    alt="Vijetha Hospital"
                    style={{ display: 'block', width: '94px', height: '46px', filter: 'grayscale(1)' }}
                  />
                </li>
              </ul>
            </div>
          </section>
        </div>
        <div id="ridhira" style={{ background: '#FFFFFF' }}>
          <section
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: 'clamp(60px, 6.2vw, 90px)',
              paddingBottom: 'clamp(56px, 5.6vw, 80px)',
            }}
          >
            <div className="hd">
              <div style={{ minWidth: '0' }}>
                <p
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '0',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.1',
                    color: '#C9151E',
                  }}
                >
                  Real estate
                </p>
                <h2
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '0',
                    maxWidth: '900px',
                    fontSize: 'var(--heading)',
                    lineHeight: '1.04',
                    color: '#171413',
                    textWrap: 'balance',
                    marginTop: '12px',
                  }}
                >
                  A place ready for buyers to arrive
                </h2>
              </div>
              <div
                style={{
                  flex: 'none',
                  minWidth: '156px',
                  height: '88px',
                  boxSizing: 'border-box',
                  padding: '0 18px',
                  background: '#F3F2F0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                }}
              >
                <img
                  src={img('client-results.png')}
                  alt=""
                  style={{ display: 'block', width: '60px', height: '58px' }}
                />
                <span
                  style={{ fontSize: 'var(--body)', fontWeight: '600', lineHeight: '1.15', color: '#171413' }}
                >
                  Ridhira
                  <br />
                  Zen
                </span>
              </div>
            </div>
            <div className="st">
              <div>
                <p
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    margin: '0',
                    fontSize: 'var(--heading)',
                    lineHeight: '.9',
                    letterSpacing: '-0.045em',
                    whiteSpace: 'nowrap',
                    color: '#C9151E',
                  }}
                >
                  5.5M
                </p>
                <p
                  style={{
                    margin: '10px 0 0',
                    maxWidth: '300px',
                    fontSize: 'var(--body)',
                    lineHeight: '1.4',
                    color: '#171413',
                  }}
                >
                  increase in social media reach
                </p>
              </div>
              <div className="tx">
                <div style={{ borderTop: '1px solid #171413', paddingTop: '16px' }}>
                  <h3
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.12',
                      color: '#171413',
                    }}
                  >
                    The situation
                  </h3>
                  <p
                    style={{
                      margin: '10px 0 0',
                      fontSize: 'var(--body)',
                      lineHeight: '1.55',
                      color: '#3B3634',
                    }}
                  >
                    Ridhira Zen offers wellness-led luxury property. Its website drew little traffic and was
                    not set up to turn visitors into enquiries.
                  </p>
                </div>
                <div style={{ borderTop: '1px solid #171413', paddingTop: '16px' }}>
                  <h3
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.12',
                      color: '#171413',
                    }}
                  >
                    What we did
                  </h3>
                  <ol style={{ listStyle: 'none', margin: '12px 0 0', padding: '0' }}>
                    <li
                      style={{
                        padding: '0 0 11px',
                        fontSize: 'var(--body)',
                        lineHeight: '1.45',
                        color: '#3B3634',
                      }}
                    >
                      Researched the words buyers use when they search
                    </li>
                    <li
                      style={{
                        padding: '11px 0 11px',
                        borderTop: '1px solid #BDB8B4',
                        fontSize: 'var(--body)',
                        lineHeight: '1.45',
                        color: '#3B3634',
                      }}
                    >
                      Built landing pages around those searches
                    </li>
                    <li
                      style={{
                        padding: '11px 0 11px',
                        borderTop: '1px solid #BDB8B4',
                        fontSize: 'var(--body)',
                        lineHeight: '1.45',
                        color: '#3B3634',
                      }}
                    >
                      Ran search, content and social campaigns that led there
                    </li>
                  </ol>
                </div>
                <div style={{ borderTop: '3px solid #C9151E', paddingTop: '16px' }}>
                  <h3
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.12',
                      color: '#171413',
                    }}
                  >
                    The keystone
                  </h3>
                  <p
                    style={{
                      margin: '10px 0 0',
                      fontSize: 'var(--body)',
                      lineHeight: '1.55',
                      color: '#3B3634',
                    }}
                  >
                    The website. Until it could be found and could capture an enquiry, money spent on
                    promotion had nowhere to land.
                  </p>
                </div>
                <p
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '0',
                    alignSelf: 'start',
                    borderTop: '1px solid #171413',
                    paddingTop: '16px',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.22',
                    color: '#171413',
                  }}
                >
                  Fix the place buyers arrive before paying for more of them to come.
                </p>
              </div>
            </div>
            <div style={{ marginTop: 'clamp(48px, 4.4vw, 64px)' }}>
              <p style={{ margin: '0 0 14px', fontSize: 'var(--body)', fontWeight: '600', color: '#3B3634' }}>
                Also in real estate
              </p>
              <ul className="br" style={{ listStyle: 'none', margin: '0', padding: '0' }}>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('future-property-group.png')}
                    alt="Future Property Group"
                    style={{ display: 'block', width: '51px', height: '56px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('mss-realtors.png')}
                    alt="MSS Realtors"
                    style={{ display: 'block', width: '50px', height: '56px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('optiimus-prime.png')}
                    alt="Optiimus Prime"
                    style={{ display: 'block', width: '76px', height: '56px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('sikharagra-group.png')}
                    alt="Sikharagra Group"
                    style={{ display: 'block', width: '93px', height: '46px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('t-homes-infra.png')}
                    alt="T Homes Infra"
                    style={{ display: 'block', width: '76px', height: '56px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('sri-sai-vardhini-promoters.png')}
                    alt="Sri Sai Vardhini Promoters"
                    style={{ display: 'block', width: '89px', height: '49px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('mss-balaji-lake-view.png')}
                    alt="MSS Balaji Lake View"
                    style={{ display: 'block', width: '85px', height: '51px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('future-property-neo-city.png')}
                    alt="Future Property Neo City"
                    style={{ display: 'block', width: '118px', height: '25px', filter: 'grayscale(1)' }}
                  />
                </li>
              </ul>
            </div>
          </section>
        </div>
        <div id="truspice" style={{ background: '#F0EEEC' }}>
          <section
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: 'clamp(60px, 6.2vw, 90px)',
              paddingBottom: 'clamp(56px, 5.6vw, 80px)',
            }}
          >
            <div className="hd">
              <div style={{ minWidth: '0' }}>
                <p
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '0',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.1',
                    color: '#C9151E',
                  }}
                >
                  Food and beverage
                </p>
                <h2
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '0',
                    maxWidth: '900px',
                    fontSize: 'var(--heading)',
                    lineHeight: '1.04',
                    color: '#171413',
                    textWrap: 'balance',
                    marginTop: '12px',
                  }}
                >
                  The online store was open. The buyers had yet to arrive.
                </h2>
              </div>
              <div
                style={{
                  flex: 'none',
                  minWidth: '156px',
                  height: '88px',
                  boxSizing: 'border-box',
                  padding: '0 18px',
                  background: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                }}
              >
                <img
                  src={img('tru-tastes.png')}
                  alt="Tru Tastes"
                  style={{ display: 'block', width: '75px', height: '58px' }}
                />
              </div>
            </div>
            <div className="st">
              <div>
                <p
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    margin: '0',
                    fontSize: 'var(--heading)',
                    lineHeight: '.9',
                    letterSpacing: '-0.045em',
                    whiteSpace: 'nowrap',
                    color: '#C9151E',
                  }}
                >
                  306%
                </p>
                <p
                  style={{
                    margin: '10px 0 0',
                    maxWidth: '300px',
                    fontSize: 'var(--body)',
                    lineHeight: '1.4',
                    color: '#171413',
                  }}
                >
                  more revenue from social media
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px 28px', marginTop: '34px' }}>
                  <div
                    style={{
                      flex: '1 1 130px',
                      minWidth: '0',
                      borderTop: '1px solid #A8A19D',
                      paddingTop: '16px',
                    }}
                  >
                    <p
                      style={{
                        fontFamily: 'Newsreader, Georgia, serif',
                        fontWeight: '400',
                        letterSpacing: '-0.02em',
                        margin: '0',
                        fontSize: 'var(--subheading)',
                        lineHeight: '1',
                        color: '#171413',
                      }}
                    >
                      58%
                    </p>
                    <p
                      style={{
                        margin: '8px 0 0',
                        fontSize: 'var(--body)',
                        lineHeight: '1.4',
                        color: '#3B3634',
                      }}
                    >
                      more referral traffic
                    </p>
                  </div>
                </div>
              </div>
              <div className="tx">
                <div style={{ borderTop: '1px solid #171413', paddingTop: '16px' }}>
                  <h3
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.12',
                      color: '#171413',
                    }}
                  >
                    The situation
                  </h3>
                  <p
                    style={{
                      margin: '10px 0 0',
                      fontSize: 'var(--body)',
                      lineHeight: '1.55',
                      color: '#3B3634',
                    }}
                  >
                    TruSpice sells traditional homemade pickles and spice powders, and exports them worldwide.
                    It already sold online, but had too little traffic and too few leads to grow.
                  </p>
                </div>
                <div style={{ borderTop: '1px solid #171413', paddingTop: '16px' }}>
                  <h3
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.12',
                      color: '#171413',
                    }}
                  >
                    What we did
                  </h3>
                  <ol style={{ listStyle: 'none', margin: '12px 0 0', padding: '0' }}>
                    <li
                      style={{
                        padding: '0 0 11px',
                        fontSize: 'var(--body)',
                        lineHeight: '1.45',
                        color: '#3B3634',
                      }}
                    >
                      Earned links from other websites to lift search rankings
                    </li>
                    <li
                      style={{
                        padding: '11px 0 11px',
                        borderTop: '1px solid #BDB8B4',
                        fontSize: 'var(--body)',
                        lineHeight: '1.45',
                        color: '#3B3634',
                      }}
                    >
                      Ran lead campaigns, managed for a low cost per click
                    </li>
                    <li
                      style={{
                        padding: '11px 0 11px',
                        borderTop: '1px solid #BDB8B4',
                        fontSize: 'var(--body)',
                        lineHeight: '1.45',
                        color: '#3B3634',
                      }}
                    >
                      Improved the path from first click to finished order
                    </li>
                  </ol>
                </div>
                <div style={{ borderTop: '3px solid #C9151E', paddingTop: '16px' }}>
                  <h3
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.12',
                      color: '#171413',
                    }}
                  >
                    The keystone
                  </h3>
                  <p
                    style={{
                      margin: '10px 0 0',
                      fontSize: 'var(--body)',
                      lineHeight: '1.55',
                      color: '#3B3634',
                    }}
                  >
                    A steady flow of the right buyers. The product and the store were in place. Demand was the
                    missing block.
                  </p>
                </div>
                <p
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '0',
                    alignSelf: 'start',
                    borderTop: '1px solid #171413',
                    paddingTop: '16px',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.22',
                    color: '#171413',
                  }}
                >
                  An online store is not a sales channel until someone is responsible for bringing buyers to
                  it.
                </p>
              </div>
            </div>
            <div style={{ marginTop: 'clamp(48px, 4.4vw, 64px)' }}>
              <p style={{ margin: '0 0 14px', fontSize: 'var(--body)', fontWeight: '600', color: '#3B3634' }}>
                Also in food and beverage
              </p>
              <ul className="br" style={{ listStyle: 'none', margin: '0', padding: '0' }}>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('udipis-upahar.png')}
                    alt="Udipi’s Upahar"
                    style={{ display: 'block', width: '103px', height: '42px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('model-dairy.png')}
                    alt="Model Dairy"
                    style={{ display: 'block', width: '96px', height: '45px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('joshis.png')}
                    alt="Joshi’s"
                    style={{ display: 'block', width: '109px', height: '40px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('lassi-story.png')}
                    alt="Lassi Story"
                    style={{ display: 'block', width: '75px', height: '56px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('mr-cafe.png')}
                    alt="Mr. Cafe"
                    style={{ display: 'block', width: '56px', height: '56px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('360-bar-and-kitchen.png')}
                    alt="360 Bar and Kitchen"
                    style={{ display: 'block', width: '90px', height: '48px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('bagara-buvva-kodi-kura.png')}
                    alt="Bagara Buvva Kodi Kura"
                    style={{ display: 'block', width: '70px', height: '56px', filter: 'grayscale(1)' }}
                  />
                </li>
                <li
                  style={{
                    height: '92px',
                    background: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={img('pandem-punju.png')}
                    alt="Pandem Punju"
                    style={{ display: 'block', width: '99px', height: '43px', filter: 'grayscale(1)' }}
                  />
                </li>
              </ul>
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
            paddingTop: 'clamp(64px, 6.4vw, 92px)',
            paddingBottom: 'clamp(64px, 6.4vw, 92px)',
          }}
        >
          <h2
            style={{
              fontFamily: 'Newsreader, Georgia, serif',
              fontWeight: '400',
              letterSpacing: '-0.02em',
              margin: '0',
              maxWidth: '820px',
              fontSize: 'var(--heading)',
              lineHeight: '1.04',
              color: '#171413',
              textWrap: 'balance',
            }}
          >
            More of our work
          </h2>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '52px 32px',
              marginTop: 'clamp(40px, 4.2vw, 60px)',
            }}
          >
            <article
              style={{ flex: '1 1 300px', minWidth: '0', borderTop: '1px solid #171413', paddingTop: '22px' }}
            >
              <div
                style={{
                  display: 'flex',
                  minHeight: '64px',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                }}
              >
                <div style={{ minWidth: '0' }}>
                  <p style={{ margin: '0', fontSize: 'var(--body)', color: '#5B5552' }}>Education</p>
                  <h3
                    style={{
                      margin: '4px 0 0',
                      fontSize: 'var(--body)',
                      lineHeight: '1.3',
                      fontWeight: '600',
                    }}
                  >
                    Pallavi Group of Institutions
                  </h3>
                </div>
                <img
                  src={img('pallavi-model-school-logo.png')}
                  alt="Pallavi Model School logo"
                  style={{ flex: 'none', display: 'block', width: '65px', height: '64px' }}
                />
              </div>
              <p
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  marginTop: '28px',
                  fontSize: 'var(--heading)',
                  lineHeight: '1',
                  color: '#C9151E',
                }}
              >
                180%
              </p>
              <p
                style={{
                  margin: '14px 0 0',
                  maxWidth: '270px',
                  fontSize: 'var(--body)',
                  lineHeight: '1.45',
                  color: '#3B3634',
                }}
              >
                increase in admissions through lead generation
              </p>
            </article>
            <article
              style={{ flex: '1 1 300px', minWidth: '0', borderTop: '1px solid #171413', paddingTop: '22px' }}
            >
              <div
                style={{
                  display: 'flex',
                  minHeight: '64px',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                }}
              >
                <div style={{ minWidth: '0' }}>
                  <p style={{ margin: '0', fontSize: 'var(--body)', color: '#5B5552' }}>Healthcare</p>
                  <h3
                    style={{
                      margin: '4px 0 0',
                      fontSize: 'var(--body)',
                      lineHeight: '1.3',
                      fontWeight: '600',
                    }}
                  >
                    Click2Clinic
                  </h3>
                </div>
                <img
                  src={img('click2clinic-logo.png')}
                  alt="Click2Clinic logo"
                  style={{ flex: 'none', display: 'block', width: '140px', height: '32px' }}
                />
              </div>
              <p
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  marginTop: '28px',
                  fontSize: 'var(--heading)',
                  lineHeight: '1',
                  color: '#C9151E',
                }}
              >
                1,500
              </p>
              <p
                style={{
                  margin: '14px 0 0',
                  maxWidth: '270px',
                  fontSize: 'var(--body)',
                  lineHeight: '1.45',
                  color: '#3B3634',
                }}
              >
                phone calls a month for care at home
              </p>
            </article>
            <article
              style={{ flex: '1 1 300px', minWidth: '0', borderTop: '1px solid #171413', paddingTop: '22px' }}
            >
              <div
                style={{
                  display: 'flex',
                  minHeight: '64px',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                }}
              >
                <div style={{ minWidth: '0' }}>
                  <p style={{ margin: '0', fontSize: 'var(--body)', color: '#5B5552' }}>Real estate</p>
                  <h3
                    style={{
                      margin: '4px 0 0',
                      fontSize: 'var(--body)',
                      lineHeight: '1.3',
                      fontWeight: '600',
                    }}
                  >
                    Tricolour Properties
                  </h3>
                </div>
                <img
                  src={img('tricolour-properties-logo.png')}
                  alt="Tricolour Properties logo"
                  style={{ flex: 'none', display: 'block', width: '89px', height: '64px' }}
                />
              </div>
              <p
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  marginTop: '28px',
                  fontSize: 'var(--heading)',
                  lineHeight: '1',
                  color: '#C9151E',
                }}
              >
                45%
              </p>
              <p
                style={{
                  margin: '14px 0 0',
                  maxWidth: '270px',
                  fontSize: 'var(--body)',
                  lineHeight: '1.45',
                  color: '#3B3634',
                }}
              >
                more leads from paid campaigns
              </p>
            </article>
          </div>
        </section>
        <AuditCta />
        <Footer />
        <FloatingActions />
      </div>
    );
  }
}
