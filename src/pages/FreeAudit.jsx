import { Link } from 'react-router';
import { PATHS } from '../routes.js';
import { img, imgs } from '../lib/images.js';
import { sendForm } from '../lib/sendForm.js';
import SitePage from '../components/SitePage.jsx';
import PageStyles from '../components/PageStyles.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import FloatingActions from '../components/FloatingActions.jsx';
import css from '../styles/FreeAudit.css?inline';

export default class FreeAudit extends SitePage {
  componentWillUnmount() {
    if (this.offS) this.offS();
    if (this.offR) this.offR();
    if (this.offF) this.offF();
    if (this.offM) this.offM();
  }
  componentDidMount() {
    this.offS = this.stg(document.getElementById('top'));
    this.offF = this.flo(document.getElementById('top'));
    this.offM = this.mnu(document.getElementById('top'));
    this.offR = this.rep(document.getElementById('top'));
  }
  state = { sent: false };
  renderVals() {
    return {
      open: !this.state.sent,
      sent: this.state.sent,
      submit: async (e) => {
        e.preventDefault();
        if (!(await sendForm(e.currentTarget, 'audit'))) return;
        this.setState({ sent: true });
        setTimeout(() => {
          const t = document.getElementById('audit-thanks');
          if (t) t.scrollIntoView({ block: 'start' });
        }, 60);
      },
    };
  }
  rep(root) {
    const s = root && root.querySelector('.rc');
    if (!s) return () => {};
    const c = [...s.querySelectorAll('.rk')],
      b = [...s.querySelectorAll('.rcn button')],
      q = (k) => s.querySelector(k),
      bar = q('.rcb'),
      pp = q('.pp'),
      d = q('.rcd'),
      N = c.length;
    let n = 0,
      over = false,
      foc = false,
      held = false,
      seen = false,
      last = 0,
      x0 = null,
      y0 = 0;
    const set = (i) => {
      n = (i + N) % N;
      last = Date.now();
      c.forEach((e, j) => {
        e.classList.toggle('on', j === n);
        e.classList.toggle('nx', j === (n + 1) % N);
        if (j === n) e.removeAttribute('aria-hidden');
        else e.setAttribute('aria-hidden', 'true');
      });
      b.forEach((e, j) => {
        e.classList.toggle('on', j === n);
        e.setAttribute('aria-pressed', j === n);
      });
      q('.ps').textContent = n + 1 + ' of ' + N;
    };
    const hold = (v) => {
      held = v;
      last = Date.now();
      bar.classList.toggle('off', v);
      pp.setAttribute('aria-label', v ? 'Play the cards' : 'Pause the cards');
    };
    const go = (i) => {
      hold(true);
      set(i);
    };
    b.forEach((e, i) => {
      e.onclick = () => go(i);
    });
    q('.pv').onclick = () => go(n - 1);
    q('.nxt').onclick = () => go(n + 1);
    pp.onclick = () => hold(!held);
    d.onclick = () => {
      if (!getSelection().toString()) go(n + 1);
    };
    d.onpointerenter = (e) => {
      if (e.pointerType === 'mouse') over = true;
    };
    d.onpointerleave = () => {
      if (over) last = Date.now();
      over = false;
    };
    s.addEventListener('focusin', (e) => {
      foc = e.target.matches(':focus-visible');
    });
    s.addEventListener('focusout', () => {
      foc = false;
      last = Date.now();
    });
    d.addEventListener(
      'touchstart',
      (e) => {
        x0 = e.touches[0].clientX;
        y0 = e.touches[0].clientY;
      },
      { passive: true },
    );
    d.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const t = e.changedTouches[0],
        x = t.clientX - x0;
      x0 = null;
      if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(t.clientY - y0)) {
        e.preventDefault();
        go(n + (x < 0 ? 1 : -1));
      }
    });
    const o = new IntersectionObserver(
      (e) => {
        const v = e[e.length - 1].isIntersecting;
        if (v && !seen) last = Date.now();
        seen = v;
      },
      { threshold: 0.5 },
    );
    o.observe(d);
    const t = matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 0
      : setInterval(() => {
          if (seen && !over && !foc && !held && !document.hidden && Date.now() - last >= 6000) set(n + 1);
        }, 250);
    return () => {
      clearInterval(t);
      o.disconnect();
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
        <Header current="contact" />
        <div className="ahero" style={{ background: '#C9C6C3' }}>
          <img
            className="apic"
            src={img('a-stone-wall-with-one-block-missing-and-a-red-block-on-the.jpg')}
            alt="A stone wall with one block missing, and a red block on the ground in front of it"
            loading="lazy"
            style={{}}
          />
          <div
            className="ain apad"
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              position: 'relative',
              paddingTop: '40px',
              paddingBottom: '56px',
            }}
          >
            <div>
              <h1
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  margin: '0',
                  maxWidth: '560px',
                  fontSize: 'var(--heading)',
                  lineHeight: '1',
                  letterSpacing: '-0.03em',
                  textWrap: 'balance',
                }}
              >
                Find the missing block, for free.
              </h1>
              <p
                style={{
                  margin: '24px 0 32px',
                  maxWidth: '480px',
                  fontSize: 'var(--body)',
                  lineHeight: '1.5',
                }}
              >
                We review your website and social media, then send you a report on what is working and what to
                change. It reaches you within one working day.
              </p>
            </div>
            {v.open && (
              <>
                <form
                  id="audit-form"
                  onSubmit={v.submit}
                  style={{
                    background: '#FFFFFF',
                    boxSizing: 'border-box',
                    padding: 'clamp(26px, 3.2vw, 46px)',
                  }}
                >
                  <h2
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.06',
                    }}
                  >
                    Book your free audit
                  </h2>
                  <fieldset style={{ border: '0', margin: '30px 0 0', padding: '0', minWidth: '0' }}>
                    <legend
                      style={{
                        fontFamily: 'Newsreader, Georgia, serif',
                        fontWeight: '400',
                        letterSpacing: '-0.02em',
                        margin: '0',
                        padding: '0',
                        fontSize: 'var(--subheading)',
                        lineHeight: '1.15',
                      }}
                    >
                      What should we look at?
                    </legend>
                    <div style={{ marginTop: '16px', display: 'grid', gap: '20px' }}>
                      <div>
                        <label
                          htmlFor="website"
                          style={{
                            display: 'block',
                            margin: '0 0 8px',
                            fontSize: 'var(--body)',
                            fontWeight: '600',
                          }}
                        >
                          Company website
                        </label>
                        <input
                          className="fld"
                          id="website"
                          name="website"
                          type="text"
                          placeholder="www.yourcompany.com"
                          autoComplete="url"
                          required
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="social"
                          style={{
                            display: 'block',
                            margin: '0 0 8px',
                            fontSize: 'var(--body)',
                            fontWeight: '600',
                          }}
                        >
                          {'Main social media page '}
                          <span style={{ fontWeight: '400', color: '#5B5552' }}>(optional)</span>
                        </label>
                        <input
                          className="fld"
                          id="social"
                          name="social"
                          type="text"
                          placeholder="Link or page name"
                          autoComplete=""
                        />
                      </div>
                    </div>
                  </fieldset>
                  <fieldset style={{ border: '0', margin: '30px 0 0', padding: '0', minWidth: '0' }}>
                    <legend
                      style={{
                        fontFamily: 'Newsreader, Georgia, serif',
                        fontWeight: '400',
                        letterSpacing: '-0.02em',
                        margin: '0',
                        padding: '0',
                        fontSize: 'var(--subheading)',
                        lineHeight: '1.15',
                      }}
                    >
                      Where do you need the most help?
                    </legend>
                    <p style={{ margin: '6px 0 0', fontSize: 'var(--body)', color: '#5B5552' }}>
                      Choose as many as you like.
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '16px' }}>
                      <label className="opt">
                        <input type="checkbox" name="need" value="Strategy" />
                        <span>Strategy</span>
                      </label>
                      <label className="opt">
                        <input type="checkbox" name="need" value="Sales" />
                        <span>Sales</span>
                      </label>
                      <label className="opt">
                        <input type="checkbox" name="need" value="Social media" />
                        <span>Social media</span>
                      </label>
                      <label className="opt">
                        <input type="checkbox" name="need" value="Marketing and ads" />
                        <span>Marketing and ads</span>
                      </label>
                      <label className="opt">
                        <input type="checkbox" name="need" value="Website or application" />
                        <span>Website or application</span>
                      </label>
                      <label className="opt">
                        <input type="checkbox" name="need" value="CRM and AI calling" />
                        <span>CRM and AI calling</span>
                      </label>
                      <label className="opt">
                        <input type="checkbox" name="need" value="Not sure yet" />
                        <span>Not sure yet</span>
                      </label>
                    </div>
                  </fieldset>
                  <fieldset style={{ border: '0', margin: '30px 0 0', padding: '0', minWidth: '0' }}>
                    <legend
                      style={{
                        fontFamily: 'Newsreader, Georgia, serif',
                        fontWeight: '400',
                        letterSpacing: '-0.02em',
                        margin: '0',
                        padding: '0',
                        fontSize: 'var(--subheading)',
                        lineHeight: '1.15',
                      }}
                    >
                      Where do we send the report?
                    </legend>
                    <div className="g2" style={{ marginTop: '16px' }}>
                      <div>
                        <label
                          htmlFor="name"
                          style={{
                            display: 'block',
                            margin: '0 0 8px',
                            fontSize: 'var(--body)',
                            fontWeight: '600',
                          }}
                        >
                          Your name
                        </label>
                        <input
                          className="fld"
                          id="name"
                          name="name"
                          type="text"
                          placeholder=""
                          autoComplete="name"
                          required
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="company"
                          style={{
                            display: 'block',
                            margin: '0 0 8px',
                            fontSize: 'var(--body)',
                            fontWeight: '600',
                          }}
                        >
                          {'Company name '}
                          <span style={{ fontWeight: '400', color: '#5B5552' }}>(optional)</span>
                        </label>
                        <input
                          className="fld"
                          id="company"
                          name="company"
                          type="text"
                          placeholder=""
                          autoComplete="organization"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          style={{
                            display: 'block',
                            margin: '0 0 8px',
                            fontSize: 'var(--body)',
                            fontWeight: '600',
                          }}
                        >
                          Email
                        </label>
                        <input
                          className="fld"
                          id="email"
                          name="email"
                          type="email"
                          placeholder=""
                          autoComplete="email"
                          required
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="phone"
                          style={{
                            display: 'block',
                            margin: '0 0 8px',
                            fontSize: 'var(--body)',
                            fontWeight: '600',
                          }}
                        >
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
                          placeholder=""
                          autoComplete="tel"
                          required
                        />
                      </div>
                    </div>
                  </fieldset>
                  <fieldset style={{ border: '0', margin: '30px 0 0', padding: '0', minWidth: '0' }}>
                    <legend
                      style={{
                        fontFamily: 'Newsreader, Georgia, serif',
                        fontWeight: '400',
                        letterSpacing: '-0.02em',
                        margin: '0',
                        padding: '0',
                        fontSize: 'var(--subheading)',
                        lineHeight: '1.15',
                      }}
                    >
                      Would you like to talk it through on a call?
                    </legend>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '16px' }}>
                      <label className="opt">
                        <input type="radio" name="call" value="Yes, call me" />
                        <span>Yes, call me</span>
                      </label>
                      <label className="opt">
                        <input type="radio" name="call" value="Just the report" />
                        <span>Just the report</span>
                      </label>
                    </div>
                  </fieldset>
                  <input
                    type="text"
                    name="kb_check"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    style={{ display: 'none' }}
                  />
                  <button className="sub" type="submit" style={{ marginTop: '32px' }}>
                    Get my free audit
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
                      'By sending this form, you agree that Keyblocks may use these details to prepare your audit and contact you about it. See our '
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
                  id="audit-thanks"
                  role="status"
                  style={{
                    scrollMarginTop: '40px',
                    alignSelf: 'start',
                    background: '#FFFFFF',
                    boxSizing: 'border-box',
                    borderTop: '10px solid #C9151E',
                    padding: 'clamp(26px, 3.2vw, 46px)',
                  }}
                >
                  <h2
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      fontSize: 'var(--heading)',
                      lineHeight: '1.05',
                    }}
                  >
                    Thank you. We are on it.
                  </h2>
                  <p
                    style={{
                      margin: '20px 0 0',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#3B3634',
                    }}
                  >
                    Your report will reach you by email within one working day. If you asked for a call, our
                    team will ring you.
                  </p>
                  <p
                    style={{
                      margin: '18px 0 30px',
                      fontSize: 'var(--body)',
                      lineHeight: '1.5',
                      color: '#3B3634',
                    }}
                  >
                    Is it urgent? Message us on WhatsApp.
                  </p>
                  <a
                    href="https://wa.me/919154160948"
                    target="_blank"
                    rel="noopener"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      minHeight: '54px',
                      padding: '0 28px',
                      boxSizing: 'border-box',
                      background: '#C9151E',
                      color: '#FFFFFF',
                      border: '1px solid #C9151E',
                      fontSize: 'var(--body)',
                      fontWeight: '600',
                      textDecoration: 'none',
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      style={{
                        flex: 'none',
                        width: '22px',
                        height: '22px',
                        fill: 'currentColor',
                        marginRight: '12px',
                      }}
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                    Chat on WhatsApp
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
        <div id="report" style={{ background: '#E6E4E1', overflowX: 'clip' }}>
          <section
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: 'clamp(60px, 5.3vw, 76px)',
              paddingBottom: 'clamp(60px, 5.3vw, 76px)',
            }}
            aria-label="What’s in your report"
          >
            <div className="rc">
              <div className="rci">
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
                  What’s in your report
                </h2>
                <p
                  style={{
                    margin: '18px 0 0',
                    maxWidth: '420px',
                    fontSize: 'var(--body)',
                    lineHeight: '1.5',
                    color: '#3B3634',
                  }}
                >
                  Five parts, covering your website, Google and social media.
                </p>
              </div>
              <div className="rcd">
                <article className="rk on" id="rp-1" aria-label="1 of 5, Website strength">
                  <div className="hd">
                    <b>1 of 5</b>
                    <span>Example, made-up numbers</span>
                  </div>
                  <h3>Website strength</h3>
                  <p className="de">How much search tools trust your website, beside the ideal numbers.</p>
                  <div className="mt">
                    <div className="h">
                      <span>
                        Domain authority<small>Ideal: 30 to 50</small>
                      </span>
                      <strong>22</strong>
                    </div>
                    <div className="br" aria-hidden="true">
                      <s style={{ left: '30%', width: '20%' }} />
                      <u style={{ left: '22%' }} />
                    </div>
                  </div>
                  <div className="mt">
                    <div className="h">
                      <span>
                        Page authority<small>Ideal: 40 to 50</small>
                      </span>
                      <strong>31</strong>
                    </div>
                    <div className="br" aria-hidden="true">
                      <s style={{ left: '40%', width: '10%' }} />
                      <u style={{ left: '31%' }} />
                    </div>
                  </div>
                  <div className="mt">
                    <div className="h">
                      <span>
                        Spam score<small>Ideal: 0 to 1%</small>
                      </span>
                      <strong>1%</strong>
                    </div>
                    <div className="br" aria-hidden="true">
                      <s style={{ left: '0%', width: '1.5%' }} />
                      <u style={{ left: '1%' }} />
                    </div>
                  </div>
                  <p className="key">Red mark: your score. Grey band: the ideal.</p>
                </article>
                <article className="rk nx" id="rp-2" aria-label="2 of 5, Google and speed" aria-hidden="true">
                  <div className="hd">
                    <b>2 of 5</b>
                    <span>Example, made-up numbers</span>
                  </div>
                  <h3>Google and speed</h3>
                  <p className="de">Whether Google lists your website, and how quickly it opens.</p>
                  <div className="mt">
                    <div className="h">
                      <span>
                        Google lists a page in<small>Ideal: 1 to 3 days</small>
                      </span>
                      <strong>12 days</strong>
                    </div>
                    <div className="br" aria-hidden="true">
                      <s style={{ left: '1.7%', width: '3.3%' }} />
                      <u style={{ left: '20%' }} />
                    </div>
                  </div>
                  <div className="mt">
                    <div className="h">
                      <span>
                        Time to open<small>Ideal: under 2.5 s</small>
                      </span>
                      <strong>3.6 s</strong>
                    </div>
                    <div className="br" aria-hidden="true">
                      <s style={{ left: '0%', width: '41.7%' }} />
                      <u style={{ left: '60%' }} />
                    </div>
                  </div>
                  <div style={{ margin: '0 0 16px' }}>
                    <p className="key">Red mark: your score. Grey band: the ideal.</p>
                  </div>
                  <div className="n3">
                    <div>
                      <strong>84</strong>
                      <span>speed score on a computer</span>
                    </div>
                    <div>
                      <strong>63</strong>
                      <span>speed score on a phone</span>
                    </div>
                    <div>
                      <strong>91</strong>
                      <span>ease of use for everyone</span>
                    </div>
                  </div>
                </article>
                <article
                  className="rk"
                  id="rp-3"
                  aria-label="3 of 5, 25-point website check"
                  aria-hidden="true"
                >
                  <div className="hd">
                    <b>3 of 5</b>
                    <span>Example, made-up numbers</span>
                  </div>
                  <h3>25-point website check</h3>
                  <p className="de">In this example, 16 are in place and 9 need fixing.</p>
                  <ul className="ck">
                    <li className="ok">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M1.5 7.5l3.5 4 7.5-9" />
                      </svg>
                      <span>Page titles</span>
                    </li>
                    <li className="ok">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M1.5 7.5l3.5 4 7.5-9" />
                      </svg>
                      <span>Page descriptions</span>
                    </li>
                    <li className="ok">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M1.5 7.5l3.5 4 7.5-9" />
                      </svg>
                      <span>Headings</span>
                    </li>
                    <li className="ok">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M1.5 7.5l3.5 4 7.5-9" />
                      </svg>
                      <span>Keywords</span>
                    </li>
                    <li className="no">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M2 2l10 10M12 2L2 12" />
                      </svg>
                      <span>Keyword use</span>
                    </li>
                    <li className="no">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M2 2l10 10M12 2L2 12" />
                      </svg>
                      <span>Written content</span>
                    </li>
                    <li className="ok">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M1.5 7.5l3.5 4 7.5-9" />
                      </svg>
                      <span>Content layout</span>
                    </li>
                    <li className="ok">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M1.5 7.5l3.5 4 7.5-9" />
                      </svg>
                      <span>Readable text</span>
                    </li>
                    <li className="ok">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M1.5 7.5l3.5 4 7.5-9" />
                      </svg>
                      <span>Mobile layout</span>
                    </li>
                    <li className="no">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M2 2l10 10M12 2L2 12" />
                      </svg>
                      <span>Image size</span>
                    </li>
                    <li className="no">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M2 2l10 10M12 2L2 12" />
                      </svg>
                      <span>Image descriptions</span>
                    </li>
                    <li className="ok">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M1.5 7.5l3.5 4 7.5-9" />
                      </svg>
                      <span>Clear page addresses</span>
                    </li>
                    <li className="ok">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M1.5 7.5l3.5 4 7.5-9" />
                      </svg>
                      <span>One main address</span>
                    </li>
                    <li className="no">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M2 2l10 10M12 2L2 12" />
                      </svg>
                      <span>Sitemap</span>
                    </li>
                    <li className="ok">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M1.5 7.5l3.5 4 7.5-9" />
                      </svg>
                      <span>Robots.txt</span>
                    </li>
                    <li className="no">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M2 2l10 10M12 2L2 12" />
                      </svg>
                      <span>Schema markup</span>
                    </li>
                    <li className="ok">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M1.5 7.5l3.5 4 7.5-9" />
                      </svg>
                      <span>404 page</span>
                    </li>
                    <li className="ok">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M1.5 7.5l3.5 4 7.5-9" />
                      </svg>
                      <span>Browser tab icon</span>
                    </li>
                    <li className="no">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M2 2l10 10M12 2L2 12" />
                      </svg>
                      <span>Backlinks</span>
                    </li>
                    <li className="ok">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M1.5 7.5l3.5 4 7.5-9" />
                      </svg>
                      <span>Social media links</span>
                    </li>
                    <li className="no">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M2 2l10 10M12 2L2 12" />
                      </svg>
                      <span>WhatsApp</span>
                    </li>
                    <li className="no">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M2 2l10 10M12 2L2 12" />
                      </svg>
                      <span>Chatbot</span>
                    </li>
                    <li className="ok">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M1.5 7.5l3.5 4 7.5-9" />
                      </svg>
                      <span>Analytics</span>
                    </li>
                    <li className="ok">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M1.5 7.5l3.5 4 7.5-9" />
                      </svg>
                      <span>Privacy policy</span>
                    </li>
                    <li className="ok">
                      <svg viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M1.5 7.5l3.5 4 7.5-9" />
                      </svg>
                      <span>Terms page</span>
                    </li>
                  </ul>
                </article>
                <article
                  className="rk"
                  id="rp-4"
                  aria-label="4 of 5, Social media and reviews"
                  aria-hidden="true"
                >
                  <div className="hd">
                    <b>4 of 5</b>
                    <span>Example, made-up numbers</span>
                  </div>
                  <h3>Social media and reviews</h3>
                  <p className="de">How active you are on five channels, and what Google reviews say.</p>
                  <table className="ct">
                    <thead>
                      <tr>
                        <th scope="col">Channel</th>
                        <th scope="col">Followers</th>
                        <th scope="col">Posts</th>
                        <th scope="col">Last post</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Facebook</th>
                        <td>1,240</td>
                        <td>86</td>
                        <td>2 days ago</td>
                      </tr>
                      <tr>
                        <th scope="row">Instagram</th>
                        <td>2,310</td>
                        <td>112</td>
                        <td>Today</td>
                      </tr>
                      <tr>
                        <th scope="row">LinkedIn</th>
                        <td colSpan="3" className="no">
                          No page yet
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">X</th>
                        <td>95</td>
                        <td>18</td>
                        <td>5 months ago</td>
                      </tr>
                      <tr>
                        <th scope="row">YouTube</th>
                        <td>64</td>
                        <td>9</td>
                        <td>3 weeks ago</td>
                      </tr>
                      <tr>
                        <th scope="row">Google reviews</th>
                        <td colSpan="3">4.3 out of 5, from 38 reviews</td>
                      </tr>
                    </tbody>
                  </table>
                </article>
                <article className="rk" id="rp-5" aria-label="5 of 5, What to change" aria-hidden="true">
                  <div className="hd">
                    <b>5 of 5</b>
                    <span>Example, made-up numbers</span>
                  </div>
                  <h3>What to change</h3>
                  <p className="de">The fixes we recommend for you, in plain words.</p>
                  <div className="fx">
                    <div>
                      <h4>Website</h4>
                      <ul>
                        <li>Smaller images, so pages open faster</li>
                        <li>WhatsApp, so people reach you in one tap</li>
                      </ul>
                    </div>
                    <div>
                      <h4>Search</h4>
                      <ul>
                        <li>A sitemap, so Google finds every page</li>
                        <li>A regular blog</li>
                        <li>Links from trusted websites</li>
                      </ul>
                    </div>
                    <div>
                      <h4>Social media</h4>
                      <ul>
                        <li>The channels you are missing</li>
                        <li>A regular posting schedule</li>
                        <li>More reviews</li>
                      </ul>
                    </div>
                  </div>
                </article>
              </div>
              <div className="rcl">
                <div className="rcn">
                  <button type="button" className="on" aria-pressed="true" aria-controls="rp-1">
                    Website strength
                  </button>
                  <button type="button" aria-pressed="false" aria-controls="rp-2">
                    Google and speed
                  </button>
                  <button type="button" aria-pressed="false" aria-controls="rp-3">
                    25-point website check
                  </button>
                  <button type="button" aria-pressed="false" aria-controls="rp-4">
                    Social media and reviews
                  </button>
                  <button type="button" aria-pressed="false" aria-controls="rp-5">
                    What to change
                  </button>
                </div>
                <div className="rcb">
                  <button type="button" className="pv" aria-label="Previous card">
                    <svg viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M13 3l-7 7 7 7" />
                    </svg>
                  </button>
                  <button type="button" className="nxt" aria-label="Next card">
                    <svg viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M7 3l7 7-7 7" />
                    </svg>
                  </button>
                  <button type="button" className="pp" aria-label="Pause the cards">
                    <svg className="st2" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M7 4v12M13 4v12" />
                    </svg>
                    <svg className="go2" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M6 3.5l10 6.5-10 6.5z" />
                    </svg>
                  </button>
                  <p className="ps">1 of 5</p>
                </div>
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
            paddingTop: 'clamp(60px, 5.3vw, 76px)',
            paddingBottom: 'clamp(60px, 5.3vw, 76px)',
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
            What happens next
          </h2>
          <ol
            style={{
              listStyle: 'none',
              margin: '48px 0 0',
              padding: '0',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '44px 28px',
            }}
          >
            <li
              style={{
                flex: '1 1 280px',
                minWidth: '0',
                boxSizing: 'border-box',
                borderTop: '5px solid #171413',
                padding: '18px 20px 0 0',
              }}
            >
              <p style={{ margin: '0', fontSize: 'var(--body)', fontWeight: '600', color: '#171413' }}>Now</p>
              <h3
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  marginTop: '22px',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.1',
                }}
              >
                You answer a few questions
              </h3>
              <p style={{ margin: '12px 0 0', fontSize: 'var(--body)', lineHeight: '1.5', color: '#3B3634' }}>
                Your website, your social media and where you want help.
              </p>
            </li>
            <li
              style={{
                flex: '1 1 280px',
                minWidth: '0',
                boxSizing: 'border-box',
                borderTop: '5px solid #C9151E',
                padding: '18px 20px 0 0',
              }}
            >
              <p style={{ margin: '0', fontSize: 'var(--body)', fontWeight: '600', color: '#C9151E' }}>
                Within one working day
              </p>
              <h3
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  marginTop: '22px',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.1',
                }}
              >
                We send your report
              </h3>
              <p style={{ margin: '12px 0 0', fontSize: 'var(--body)', lineHeight: '1.5', color: '#3B3634' }}>
                It arrives by email, ready to share with your team.
              </p>
            </li>
            <li
              style={{
                flex: '1 1 280px',
                minWidth: '0',
                boxSizing: 'border-box',
                borderTop: '5px solid #171413',
                padding: '18px 20px 0 0',
              }}
            >
              <p style={{ margin: '0', fontSize: 'var(--body)', fontWeight: '600', color: '#171413' }}>
                When you are ready
              </p>
              <h3
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  marginTop: '22px',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.1',
                }}
              >
                We call you
              </h3>
              <p style={{ margin: '12px 0 0', fontSize: 'var(--body)', lineHeight: '1.5', color: '#3B3634' }}>
                If you asked for a call, our team rings you directly. There is no slot to book.
              </p>
            </li>
          </ol>
        </section>
        <section
          id="contact"
          className="sg"
          data-d={imgs('keyblocks-business-growth.webp', 'keyblocks-business-growth-2.webp')}
          data-m={img('keyblocks-business-growth-3.webp')}
        >
          <div
            className="tx"
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
            }}
          >
            <h2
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
              Would you rather just talk?
            </h2>
            <p>Message us, or call and speak to our team.</p>
            <div className="bt">
              <a
                href="https://wa.me/919154160948"
                target="_blank"
                rel="noopener"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: '54px',
                  padding: '0 28px',
                  boxSizing: 'border-box',
                  background: '#C9151E',
                  color: '#FFFFFF',
                  border: '1px solid #C9151E',
                  fontSize: 'var(--body)',
                  fontWeight: '600',
                  textDecoration: 'none',
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  style={{
                    flex: 'none',
                    width: '22px',
                    height: '22px',
                    fill: 'currentColor',
                    marginRight: '12px',
                  }}
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Chat on WhatsApp
              </a>
              <a
                href="tel:+919154160948"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: '54px',
                  padding: '0 28px',
                  boxSizing: 'border-box',
                  background: '#171413',
                  color: '#FFFFFF',
                  border: '1px solid #171413',
                  fontSize: 'var(--body)',
                  fontWeight: '600',
                  textDecoration: 'none',
                }}
              >
                Call +91 91541 60948
              </a>
            </div>
          </div>
          <div className="pc">
            <img
              src={img('a-stone-building-tilted-by-one-red-block-that-sits-too-high.webp')}
              alt="A stone building tilted by one red block that sits too high"
            />
            <canvas width="1560" height="584" aria-hidden="true"></canvas>
          </div>
        </section>
        <Footer />
        <FloatingActions />
      </div>
    );
  }
}
