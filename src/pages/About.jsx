import { img } from '../lib/images.js';
import SitePage from '../components/SitePage.jsx';
import PageStyles from '../components/PageStyles.jsx';
import Header from '../components/Header.jsx';
import AuditCta from '../components/AuditCta.jsx';
import Footer from '../components/Footer.jsx';
import FloatingActions from '../components/FloatingActions.jsx';
import css from '../styles/About.css?inline';

export default class About extends SitePage {
  componentDidMount() {
    this.offS = this.stg(document.getElementById('top'));
    this.offF = this.flo(document.getElementById('top'));
    this.offM = this.mnu(document.getElementById('top'));
    this.stop = this.run(document.getElementById('history'));
  }
  componentWillUnmount() {
    if (this.offS) this.offS();
    if (this.offF) this.offF();
    if (this.offM) this.offM();
    if (this.stop) this.stop();
  }
  run(s) {
    if (!s) return;
    const c = [...s.querySelectorAll('.vc')],
      b = [...s.querySelectorAll('.vmb button')];
    let n = 0,
      over = false,
      held = false;
    const set = (i) => {
      n = i;
      [c, b].forEach((l) => l.forEach((e, j) => e.classList.toggle('on', j === i)));
      b.forEach((e, j) => e.setAttribute('aria-pressed', j === i));
      c.forEach((e, j) => e.setAttribute('aria-hidden', j !== i));
    };
    b.forEach((e, i) => {
      e.onclick = () => {
        held = true;
        set(i);
      };
    });
    s.onmouseenter = () => {
      over = true;
    };
    s.onmouseleave = () => {
      over = false;
    };
    const t = matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 0
      : setInterval(() => {
          if (!over && !held) set(1 - n);
        }, 6000);
    const P = [...s.querySelectorAll('.vmi img')],
      D = [...s.querySelectorAll('.vmd button')];
    let k = 0,
      keep = false;
    const show = (i) => {
      if (i === k) return;
      const old = P[k];
      P.forEach((e) => {
        if (e !== old) e.classList.remove('was');
      });
      void P[i].offsetWidth;
      old.classList.add('was');
      old.classList.remove('on');
      P[i].classList.add('on');
      k = i;
      D.forEach((e, j) => {
        e.classList.toggle('on', j === i);
        e.setAttribute('aria-pressed', j === i);
      });
    };
    D.forEach((e, i) => {
      e.setAttribute('aria-pressed', i === 0);
      e.onclick = () => {
        keep = true;
        show(i);
      };
    });
    const u = t
      ? setInterval(() => {
          if (!over && !keep) show((k + 1) % P.length);
        }, 5000)
      : 0;
    return () => {
      clearInterval(t);
      clearInterval(u);
    };
  }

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
        <Header current="about" />
        <section className="hero ab" style={{ background: '#C9C6C3' }}>
          <img
            className="hero-img"
            src={img('a-small-red-block-casting-the-shadow-of-a-tower.jpg')}
            alt="A small red block casting the shadow of a tower"
            loading="lazy"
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
                Built to help businesses grow without limits.
              </h1>
              <p
                style={{
                  margin: '26px 0 0',
                  maxWidth: '480px',
                  fontSize: 'var(--body)',
                  lineHeight: '1.5',
                }}
              >
                Your size should not decide how far you go. We give mid-sized and growing businesses the
                strategy, visibility and execution to reach the world on their own terms.
              </p>
            </div>
          </div>
        </section>
        <section aria-label="Keyblocks in numbers" style={{ background: '#171413', color: '#FFFFFF' }}>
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
              gap: '20px 32px',
            }}
          >
            <div
              style={{
                flex: '1 1 200px',
                minWidth: '0',
                display: 'flex',
                alignItems: 'baseline',
                gap: '14px',
              }}
            >
              <span
                className="sn"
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
                2016
              </span>
              <span style={{ fontSize: 'var(--body)', lineHeight: '1.3' }}>year founded</span>
            </div>
            <div
              style={{
                flex: '1 1 200px',
                minWidth: '0',
                display: 'flex',
                alignItems: 'baseline',
                gap: '14px',
              }}
            >
              <span
                className="sn"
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
                500+
              </span>
              <span style={{ fontSize: 'var(--body)', lineHeight: '1.3' }}>clients</span>
            </div>
            <div
              style={{
                flex: '1 1 200px',
                minWidth: '0',
                display: 'flex',
                alignItems: 'baseline',
                gap: '14px',
              }}
            >
              <span
                className="sn"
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
              <span style={{ fontSize: 'var(--body)', lineHeight: '1.3' }}>full-time people</span>
            </div>
            <div
              style={{
                flex: '1 1 200px',
                minWidth: '0',
                display: 'flex',
                alignItems: 'baseline',
                gap: '14px',
              }}
            >
              <span
                className="sn"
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
                5
              </span>
              <span style={{ fontSize: 'var(--body)', lineHeight: '1.3' }}>international markets</span>
            </div>
          </div>
        </section>
        <section id="history" className="vm" aria-label="Our vision and mission">
          <div className="vmi">
            <img
              className="on"
              src={img('three-colleagues-working-through-something-on-one-screen.webp')}
              alt="Three colleagues working through something on one screen"
              style={{ '--d': '0% 40%', '--p': '38%' }}
            />
            <img
              src={img('two-colleagues-lean-in-while-a-third-explains-an-idea-at-the.webp')}
              alt="Two colleagues lean in while a third explains an idea at the desk"
              style={{ '--d': '0% 0%', '--p': '26%' }}
            />
            <img
              src={img('the-team-in-a-meeting-looking-up-at-the-presentation.webp')}
              alt="The team in a meeting, looking up at the presentation"
              style={{ '--d': '0% 8%', '--p': '12%' }}
            />
          </div>
          <div className="vmd" role="group" aria-label="Choose a photo">
            <button type="button" className="on" aria-label="Photo 1 of 3"></button>
            <button type="button" aria-label="Photo 2 of 3"></button>
            <button type="button" aria-label="Photo 3 of 3"></button>
          </div>
          <div
            className="vmw"
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
            }}
          >
            <div className="deck">
              <article className="vc on">
                <p style={{ margin: '0', fontSize: 'var(--body)', fontWeight: '600', color: '#C9151E' }}>
                  Our vision
                </p>
                <h2
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '0',
                    marginTop: '16px',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.07',
                    textWrap: 'balance',
                  }}
                >
                  To be the growth platform for ambitious businesses worldwide
                </h2>
                <p
                  style={{
                    margin: '20px 0 0',
                    fontSize: 'var(--body)',
                    lineHeight: '1.55',
                    color: '#3B3634',
                  }}
                >
                  Growth should not be reserved for industry giants. With the right strategy, any business can
                  be seen, explain its value and win.
                </p>
              </article>
              <article className="vc">
                <p style={{ margin: '0', fontSize: 'var(--body)', fontWeight: '600', color: '#C9151E' }}>
                  Our mission
                </p>
                <h2
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '0',
                    marginTop: '16px',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.07',
                    textWrap: 'balance',
                  }}
                >
                  To help growing businesses market what they do, clearly and consistently
                </h2>
                <p
                  style={{
                    margin: '20px 0 0',
                    fontSize: 'var(--body)',
                    lineHeight: '1.55',
                    color: '#3B3634',
                  }}
                >
                  No fixed package and no borrowed template. We bring our full strategic, creative, digital
                  and technical skill to your goals and your audience.
                </p>
              </article>
            </div>
            <div className="vmb">
              <button type="button" className="on" aria-pressed="true">
                Vision
              </button>
              <button type="button" className="" aria-pressed="false">
                Mission
              </button>
            </div>
          </div>
        </section>
        <section
          id="founders"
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
            The founders
          </h2>
          <article
            className=""
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '36px 72px',
              marginTop: '56px',
            }}
          >
            <div style={{ flex: '1 1 340px', minWidth: '0' }}>
              <img
                src={img('ravitheja-mungara.jpg')}
                alt="Ravitheja Mungara"
                style={{
                  display: 'block',
                  width: '100%',
                  aspectRatio: '1 / 1.08',
                  objectFit: 'cover',
                  objectPosition: '50% 12%',
                }}
              />
            </div>
            <div style={{ flex: '1.55 1 440px', minWidth: '0' }}>
              <p style={{ margin: '0', fontSize: 'var(--body)', fontWeight: '600' }}>Ravitheja Mungara</p>
              <p style={{ margin: '4px 0 0', fontSize: 'var(--body)', fontWeight: '600', color: '#C9151E' }}>
                Founder and CEO
              </p>
              <h3
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  marginTop: '22px',
                  maxWidth: '600px',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.08',
                  textWrap: 'balance',
                }}
              >
                From frontline operator to growth architect
              </h3>
              <p
                style={{
                  margin: '18px 0 0',
                  maxWidth: '620px',
                  fontSize: 'var(--body)',
                  lineHeight: '1.58',
                  color: '#3B3634',
                }}
              >
                Ravitheja did not start at the top. Across 20+ years in technology, media and telecom, the
                work ran from optimising mobile platforms for 390M+ users at Versé Innovation to media
                strategy at NDTV Convergence and regional telecom across India.
              </p>
              <p
                style={{
                  margin: '18px 0 0',
                  maxWidth: '620px',
                  fontSize: 'var(--body)',
                  lineHeight: '1.58',
                  color: '#3B3634',
                }}
              >
                The same problems kept appearing: fragmented operations, disconnected data, and products that
                never joined strategy to revenue. Keyblocks was founded to fix that.
              </p>
              <blockquote
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '26px 0 0',
                  padding: '0',
                  maxWidth: '620px',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.25',
                  color: '#C9151E',
                }}
              >
                “Every engagement must be built on clear vision, flawless execution and scalable long-term
                value.”
              </blockquote>
            </div>
          </article>
          <article
            className="rv"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '36px 72px',
              marginTop: '56px',
            }}
          >
            <div style={{ flex: '1 1 340px', minWidth: '0' }}>
              <img
                src={img('mohan-babu-sompalle.jpg')}
                alt="Mohan Babu Sompalle"
                style={{
                  display: 'block',
                  width: '100%',
                  aspectRatio: '1 / 1.08',
                  objectFit: 'cover',
                  objectPosition: '50% 12%',
                }}
              />
            </div>
            <div style={{ flex: '1.55 1 440px', minWidth: '0' }}>
              <p style={{ margin: '0', fontSize: 'var(--body)', fontWeight: '600' }}>Mohan Babu Sompalle</p>
              <p style={{ margin: '4px 0 0', fontSize: 'var(--body)', fontWeight: '600', color: '#C9151E' }}>
                Co-Founder
              </p>
              <h3
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  marginTop: '22px',
                  maxWidth: '600px',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.08',
                  textWrap: 'balance',
                }}
              >
                The engineer who turns a plan into something that runs
              </h3>
              <p
                style={{
                  margin: '18px 0 0',
                  maxWidth: '620px',
                  fontSize: 'var(--body)',
                  lineHeight: '1.58',
                  color: '#3B3634',
                }}
              >
                Mohan is a software engineer by training, with experience at IBM, Microsoft and Oracle. Mohan
                has also founded and run companies, among them Vaishnav Media and Celeb Media.
              </p>
              <p
                style={{
                  margin: '18px 0 0',
                  maxWidth: '620px',
                  fontSize: 'var(--body)',
                  lineHeight: '1.58',
                  color: '#3B3634',
                }}
              >
                That mix of engineering and enterprise shapes how Keyblocks builds: applications, CRM and the
                systems that connect them, designed around what the business needs to earn.
              </p>
            </div>
          </article>
        </section>
        <div id="culture" style={{ background: '#E6E4E1' }}>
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
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '48px 72px' }}>
              <div style={{ flex: '1.1 1 420px', minWidth: '0' }}>
                <img
                  src={img('a-ring-of-stone-blocks-all-the-same-height-one-of-them-red.jpg')}
                  alt="A ring of stone blocks, all the same height, one of them red"
                  loading="lazy"
                  style={{ display: 'block', width: '100%', objectFit: 'cover', aspectRatio: '4 / 3' }}
                />
              </div>
              <div style={{ flex: '1 1 400px', minWidth: '0' }}>
                <h2
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '0',
                    maxWidth: '520px',
                    fontSize: 'var(--heading)',
                    lineHeight: '1.04',
                    color: '#171413',
                    textWrap: 'balance',
                  }}
                >
                  No hierarchy. Everyone stands level.
                </h2>
                <p
                  style={{
                    margin: '24px 0 0',
                    maxWidth: '560px',
                    fontSize: 'var(--body)',
                    lineHeight: '1.5',
                    color: '#3B3634',
                  }}
                >
                  We are 100+ full-time people in a flat structure. We would rather you try something than
                  wait for permission.
                </p>
                <div style={{ marginTop: '34px' }}>
                  <div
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
                        flex: '0 0 120px',
                        fontSize: 'var(--subheading)',
                        lineHeight: '1',
                      }}
                    >
                      Learn
                    </h3>
                    <p
                      style={{
                        flex: '1 1 260px',
                        margin: '0',
                        fontSize: 'var(--body)',
                        lineHeight: '1.5',
                        color: '#3B3634',
                      }}
                    >
                      Ask the question, sit in on another team’s work, pick up a new skill.
                    </p>
                  </div>
                  <div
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
                        flex: '0 0 120px',
                        fontSize: 'var(--subheading)',
                        lineHeight: '1',
                      }}
                    >
                      Build
                    </h3>
                    <p
                      style={{
                        flex: '1 1 260px',
                        margin: '0',
                        fontSize: 'var(--body)',
                        lineHeight: '1.5',
                        color: '#3B3634',
                      }}
                    >
                      Take an idea and make it. The person who had it gets to run with it.
                    </p>
                  </div>
                  <div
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
                        flex: '0 0 120px',
                        fontSize: 'var(--subheading)',
                        lineHeight: '1',
                      }}
                    >
                      Fail
                    </h3>
                    <p
                      style={{
                        flex: '1 1 260px',
                        margin: '0',
                        fontSize: 'var(--body)',
                        lineHeight: '1.5',
                        color: '#3B3634',
                      }}
                    >
                      Some ideas will not work. Say so early, share what it taught you and go again.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <img
              className="tm"
              src={img('the-keyblocks-team-together-in-the-hyderabad-office.webp')}
              alt="The Keyblocks team together in the Hyderabad office"
              loading="lazy"
            />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '48px 32px', marginTop: '64px' }}>
              <article style={{ flex: '1 1 300px', minWidth: '0' }}>
                <img
                  src={img('five-people-around-one-desk-talking-through-an-idea-one-of-them.webp')}
                  alt="Five people around one desk talking through an idea, one of them taking notes"
                  loading="lazy"
                  style={{
                    display: 'block',
                    width: '100%',
                    aspectRatio: '16 / 10',
                    objectFit: 'cover',
                    objectPosition: '50% 50%',
                  }}
                />
                <h3
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '0',
                    marginTop: '20px',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.12',
                  }}
                >
                  What a flat team changes
                </h3>
                <p
                  style={{ margin: '12px 0 0', fontSize: 'var(--body)', lineHeight: '1.5', color: '#3B3634' }}
                >
                  When there is no ladder to climb before you can speak, the best idea wins more often. It
                  also means everyone owns the result.
                </p>
              </article>
              <article style={{ flex: '1 1 300px', minWidth: '0' }}>
                <img
                  src={img('stone-steps-rising-one-at-a-time-to-a-red-block-at-the-top.jpg')}
                  alt="Stone steps rising one at a time to a red block at the top"
                  loading="lazy"
                  style={{
                    display: 'block',
                    width: '100%',
                    aspectRatio: '16 / 10',
                    objectFit: 'cover',
                    objectPosition: '100% 90%',
                  }}
                />
                <h3
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '0',
                    marginTop: '20px',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.12',
                  }}
                >
                  Learn, build, fail, go again
                </h3>
                <p
                  style={{ margin: '12px 0 0', fontSize: 'var(--body)', lineHeight: '1.5', color: '#3B3634' }}
                >
                  A team that is afraid of mistakes stops trying things. Here is why we treat a failed idea as
                  part of the work.
                </p>
              </article>
              <article style={{ flex: '1 1 300px', minWidth: '0' }}>
                <img
                  src={img('the-team-celebrating-together-in-the-office-with-an-indian-flag.webp')}
                  alt="The team celebrating together in the office, with an Indian flag, balloons and a cake"
                  loading="lazy"
                  style={{
                    display: 'block',
                    width: '100%',
                    aspectRatio: '16 / 10',
                    objectFit: 'cover',
                    objectPosition: '50% 50%',
                  }}
                />
                <h3
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '0',
                    marginTop: '20px',
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.12',
                  }}
                >
                  The days we put the laptops away
                </h3>
                <p
                  style={{ margin: '12px 0 0', fontSize: 'var(--body)', lineHeight: '1.5', color: '#3B3634' }}
                >
                  Our cultural events bring together people who rarely share a project. The conversations
                  carry on long after the day is over.
                </p>
              </article>
            </div>
          </section>
        </div>
        <div style={{ background: '#171413', color: '#FFFFFF', marginBottom: '-1px' }}>
          <section
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: 'clamp(60px, 5.6vw, 80px)',
              paddingBottom: '40px',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px 72px' }}>
              <div style={{ flex: '1 1 360px', minWidth: '0' }}>
                <h2
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '0',
                    maxWidth: '460px',
                    fontSize: 'var(--heading)',
                    lineHeight: '1.04',
                    color: '#FFFFFF',
                    textWrap: 'balance',
                  }}
                >
                  At work in five international markets
                </h2>
              </div>
              <ul
                style={{ flex: '1.35 1 440px', minWidth: '0', listStyle: 'none', margin: '0', padding: '0' }}
              >
                <li
                  style={{
                    borderTop: '1px solid #5A524F',
                    padding: '15px 0',
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    gap: '20px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.1',
                    }}
                  >
                    India
                  </span>
                  <span style={{ fontSize: 'var(--body)', color: '#D6D0CD' }}></span>
                </li>
                <li
                  style={{
                    borderTop: '1px solid #5A524F',
                    padding: '15px 0',
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    gap: '20px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.1',
                    }}
                  >
                    United States
                  </span>
                  <span style={{ fontSize: 'var(--body)', color: '#D6D0CD' }}>California</span>
                </li>
                <li
                  style={{
                    borderTop: '1px solid #5A524F',
                    padding: '15px 0',
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    gap: '20px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.1',
                    }}
                  >
                    United Arab Emirates
                  </span>
                  <span style={{ fontSize: 'var(--body)', color: '#D6D0CD' }}>Dubai</span>
                </li>
                <li
                  style={{
                    borderTop: '1px solid #5A524F',
                    padding: '15px 0',
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    gap: '20px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.1',
                    }}
                  >
                    Singapore
                  </span>
                  <span style={{ fontSize: 'var(--body)', color: '#D6D0CD' }}></span>
                </li>
                <li
                  style={{
                    borderTop: '1px solid #5A524F',
                    padding: '15px 0',
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    gap: '20px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.1',
                    }}
                  >
                    Malaysia
                  </span>
                  <span style={{ fontSize: 'var(--body)', color: '#D6D0CD' }}></span>
                </li>
              </ul>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginTop: '44px' }}>
              <div
                style={{
                  flex: '1 1 200px',
                  minWidth: '0',
                  border: '1px solid #6B6360',
                  padding: '22px 20px',
                  boxSizing: 'border-box',
                }}
              >
                <p style={{ margin: '0', fontSize: 'var(--body)', fontWeight: '600' }}>Google Partner</p>
                <p style={{ margin: '6px 0 0', fontSize: 'var(--body)', color: '#D6D0CD' }}>Google Ads</p>
              </div>
              <div
                style={{
                  flex: '1 1 200px',
                  minWidth: '0',
                  border: '1px solid #6B6360',
                  padding: '22px 20px',
                  boxSizing: 'border-box',
                }}
              >
                <p style={{ margin: '0', fontSize: 'var(--body)', fontWeight: '600' }}>Startup India</p>
                <p style={{ margin: '6px 0 0', fontSize: 'var(--body)', color: '#D6D0CD' }}>DIPP112742</p>
              </div>
              <div
                style={{
                  flex: '1 1 200px',
                  minWidth: '0',
                  border: '1px solid #6B6360',
                  padding: '22px 20px',
                  boxSizing: 'border-box',
                }}
              >
                <p style={{ margin: '0', fontSize: 'var(--body)', fontWeight: '600' }}>MSME registered</p>
                <p style={{ margin: '6px 0 0', fontSize: 'var(--body)', color: '#D6D0CD' }}>
                  Micro, small and medium enterprises
                </p>
              </div>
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
