import { Link } from 'react-router';
import { PATHS } from '../routes.js';
import { img, imgs } from '../lib/images.js';
import SitePage from '../components/SitePage.jsx';
import PageStyles from '../components/PageStyles.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import FloatingActions from '../components/FloatingActions.jsx';
import css from '../styles/Branding.css?inline';

export default class Branding extends SitePage {
  state = { sv: 0, o: 0, f: {} };
  componentDidMount() {
    const r = document.getElementById('top');
    this.offS = this.stg(r);
    this.offF = this.flo(r);
    this.offM = this.mnu(r);
    this.offP = this.play ? this.play(r) : null;
    this.offC = this.card(r);
  }
  componentWillUnmount() {
    [this.offS, this.offF, this.offM, this.offC, this.offP].forEach((f) => f && f());
  }
  renderVals() {
    const v = {};
    for (let i = 0; i < 8; i++) {
      const on = this.state.sv === i;
      v['bk' + i] = on ? 'sb on' : 'sb';
      v['bq' + i] = on ? 'pb on' : 'pb';
      v['bo' + i] = on;
      v['bt' + i] = () => this.setState((s) => ({ sv: s.sv === i ? -1 : i }));
      v['bg' + i] = () => this.open(i);
    }
    for (let i = 0; i < 5; i++) {
      const on = this.state.o === i;
      v['ok' + i] = on ? 'on' : '';
      v['of' + i] = on ? 'on' : '';
      v['oo' + i] = on;
      v['ot' + i] = () => this.setState({ o: i });
    }
    for (let i = 0; i < 4; i++) {
      const on = !!this.state.f[i];
      v['fk' + i] = v['fc' + i] = on ? 'on' : '';
      v['fo' + i] = on;
      v['ft' + i] = () => this.setState((s) => ({ f: { ...s.f, [i]: !s.f[i] } }));
    }
    return v;
  }
  open(i) {
    this.setState({ sv: i });
    const id = ['search', 'outdoor', 'pr', 'identity', 'packaging', 'social', 'ads', 'influencer'][i];
    setTimeout(() => {
      const e = document.getElementById(id);
      if (e)
        e.scrollIntoView({
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
          block: 'start',
        });
    }, 80);
  }
  play(root) {
    const h = root.querySelector('.hro'),
      b = h.querySelector('.tg2'),
      K = ['search', 'outdoor', 'pr', 'identity', 'packaging', 'social', 'ads', 'influencer'],
      off = [];
    const on = (e, n, f) => {
      e.addEventListener(n, f);
      off.push(() => e.removeEventListener(n, f));
    };
    const im = [...h.querySelectorAll('.sc img')].filter((x) => x.offsetParent),
      go = () => {
        h.classList.remove('in0');
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) h.classList.add('play');
      };
    let left = im.filter((x) => !x.complete).length;
    if (!left) go();
    else
      im.forEach((x) => {
        if (!x.complete) {
          const f = () => {
            if (--left === 0) go();
          };
          on(x, 'load', f);
          on(x, 'error', f);
        }
      });
    on(b, 'click', () => {
      h.classList.remove('play', 'in0');
      const o = h.classList.toggle('off');
      b.setAttribute('aria-pressed', o);
      b.textContent = o ? 'Bring the brand back' : 'Take the brand away';
    });
    const hs = () => {
      const i = K.indexOf(location.hash.slice(1));
      if (i >= 0) this.open(i);
    };
    if (innerWidth < 700 && !location.hash) this.setState({ sv: -1 });
    hs();
    on(window, 'hashchange', hs);
    return () => off.forEach((f) => f());
  }
  card(root) {
    const N = ['search', 'outdoor', 'pr', 'identity', 'packaging', 'social', 'ads', 'influencer'];
    if (!root || !root.querySelector('#' + N[0])) return () => {};
    const open = (k) => {
      const i = N.indexOf(k);
      if (i < 0) return;
      this.setState({ sv: i });
      setTimeout(() => {
        const e = document.getElementById(k);
        if (e) {
          if (document.activeElement === e) e.blur();
          e.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
      }, 80);
    };
    const go = () => {
      let k = location.hash.slice(1);
      if (!N.includes(k)) {
        k = window.kbCard || '';
        try {
          k = k || sessionStorage.getItem('kb-card') || '';
        } catch (_) {}
      }
      window.kbCard = '';
      try {
        sessionStorage.removeItem('kb-card');
      } catch (_) {}
      open(k);
    };
    const ck = (e) => {
      e.preventDefault();
      const k = window.kbCard;
      open(k);
      setTimeout(() => {
        window.kbCard = '';
        try {
          sessionStorage.removeItem('kb-card');
        } catch (_) {}
      }, 1500);
    };
    addEventListener('hashchange', go);
    addEventListener('kb-card', ck);
    go();
    return () => {
      removeEventListener('hashchange', go);
      removeEventListener('kb-card', ck);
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
        <PageStyles css={css} standalone />
        <Header current="services" />
        <section className="hro in0" id="hro">
          <div
            className="hx"
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: 'clamp(22px, 1.8vw, 36px)',
            }}
          >
            <p style={{ margin: '0 0 22px', fontSize: 'var(--body)', fontWeight: '600', color: '#171413' }}>
              <Link to={PATHS.services} style={{ color: 'inherit', textUnderlineOffset: '4px' }}>
                Services
              </Link>
              {' / Marketing and branding'}
            </p>
            <div className="hgr">
              <h1>
                People choose the name
                <br />
                they already know.
              </h1>
              <p className="hp">
                We make yours easy to find, choose and contact, on screens and on the street.
              </p>
            </div>
          </div>
          <div className="sc ds">
            <img
              src={img('a-model-of-an-indian-city-street-in-pale-stone-one-tea-brand.jpg')}
              alt="A model of an Indian city street in pale stone. One tea brand appears in red on the hoarding, the metro, the cinema, the bus and the shopfront."
            />
            <img
              className="ly"
              style={{ clipPath: 'polygon(26.2% 31.5%, 48.7% 31.5%, 48.7% 50.8%, 26.2% 50.8%)', '--d': '0' }}
              src={img('branding-digital-marketing.jpg')}
              alt=""
              aria-hidden="true"
            />
            <img
              className="ly"
              style={{
                clipPath:
                  'polygon(0% 36%, 26.2% 36%, 26.2% 44%, 0% 44%, 0% 36%, 48.7% 36%, 100% 36%, 100% 44%, 48.7% 44%, 48.7% 36%)',
                '--d': '1',
              }}
              src={img('branding-digital-marketing.jpg')}
              alt=""
              aria-hidden="true"
            />
            <img
              className="ly"
              style={{ clipPath: 'polygon(8% 59%, 27.9% 59%, 27.9% 91%, 8% 91%)', '--d': '2' }}
              src={img('branding-digital-marketing.jpg')}
              alt=""
              aria-hidden="true"
            />
            <img
              className="ly"
              style={{ clipPath: 'polygon(57.5% 74%, 81% 74%, 81% 92.6%, 57.5% 92.6%)', '--d': '3' }}
              src={img('branding-digital-marketing.jpg')}
              alt=""
              aria-hidden="true"
            />
            <img
              className="ly"
              style={{ clipPath: 'polygon(63% 92.6%, 87% 92.6%, 87% 100%, 63% 100%)', '--d': '4' }}
              src={img('branding-digital-marketing.jpg')}
              alt=""
              aria-hidden="true"
            />
          </div>
          <div className="sc ph0">
            <img
              src={img('a-model-of-an-indian-city-street-in-pale-stone-one-tea-brand-2.jpg')}
              alt="A model of an Indian city street in pale stone. One tea brand appears in red on the hoarding, the metro, the cinema, the bus and the shopfront."
            />
            <img
              className="ly"
              style={{ clipPath: 'polygon(3.2% 24.6%, 42.6% 24.6%, 42.6% 43.4%, 3.2% 43.4%)', '--d': '0' }}
              src={img('branding-digital-marketing-2.jpg')}
              alt=""
              aria-hidden="true"
            />
            <img
              className="ly"
              style={{
                clipPath:
                  'polygon(0% 27.5%, 3.2% 27.5%, 3.2% 36.5%, 0% 36.5%, 0% 27.5%, 42.6% 27.5%, 100% 27.5%, 100% 36.5%, 42.6% 36.5%, 42.6% 27.5%)',
                '--d': '1',
              }}
              src={img('branding-digital-marketing-2.jpg')}
              alt=""
              aria-hidden="true"
            />
            <img
              className="ly"
              style={{ clipPath: 'polygon(0% 50%, 5.3% 50%, 5.3% 84%, 0% 84%)', '--d': '2' }}
              src={img('branding-digital-marketing-2.jpg')}
              alt=""
              aria-hidden="true"
            />
            <img
              className="ly"
              style={{ clipPath: 'polygon(59% 65.5%, 100% 65.5%, 100% 82.5%, 59% 82.5%)', '--d': '3' }}
              src={img('branding-digital-marketing-2.jpg')}
              alt=""
              aria-hidden="true"
            />
            <img
              className="ly"
              style={{ clipPath: 'polygon(69% 82.5%, 100% 82.5%, 100% 92%, 69% 92%)', '--d': '4' }}
              src={img('branding-digital-marketing-2.jpg')}
              alt=""
              aria-hidden="true"
            />
          </div>
          <button type="button" className="tg2" aria-pressed="false">
            Take the brand away
          </button>
        </section>
        <section
          style={{
            maxWidth: '1320px',
            margin: '0 auto',
            paddingLeft: 'clamp(20px, 4.6vw, 64px)',
            paddingRight: 'clamp(20px, 4.6vw, 64px)',
            boxSizing: 'border-box',
            paddingTop: 'clamp(48px, 7.6vw, 112px)',
            paddingBottom: 'clamp(48px, 7.6vw, 112px)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '20px 72px',
              marginBottom: 'clamp(28px, 4.4vw, 60px)',
            }}
          >
            <h2
              style={{
                fontFamily: 'Newsreader, Georgia, serif',
                fontWeight: '400',
                margin: '0',
                fontSize: 'var(--heading)',
                lineHeight: '1',
                letterSpacing: '-0.03em',
                textWrap: 'balance',
                flex: '2 1 520px',
                minWidth: 'min(100%, 300px)',
              }}
            >
              Something is getting in the way
            </h2>
            <p
              style={{
                flex: '1 1 300px',
                minWidth: '0',
                maxWidth: '420px',
                margin: '0 0 8px',
                fontSize: 'var(--body)',
                lineHeight: '1.5',
                color: '#3B3634',
              }}
            >
              It is usually one of these three. Start with the one that sounds like your week.
            </p>
          </div>
          <ul className="nd">
            <li>
              <p className="qt">“We do good work. Hardly anyone has heard of us.”</p>
              <h3>Get found</h3>
              <p>
                Buyers can only shortlist the names they come across. We put yours where they already look:
                the search page, the paper, the road to work.
              </p>
              <div className="go2">
                <button type="button" onClick={v.bg0}>
                  SEO and AI search
                </button>
                <button type="button" onClick={v.bg1}>
                  Outdoor advertising
                </button>
                <button type="button" onClick={v.bg2}>
                  Public relations
                </button>
              </div>
            </li>
            <li>
              <p className="qt">“They compared us with someone cheaper, and went there.”</p>
              <h3>Get chosen</h3>
              <p>
                When two companies look alike, price decides. We give people a reason to pick you that they
                can see before they ask for a quote.
              </p>
              <div className="go2">
                <button type="button" onClick={v.bg3}>
                  Brand identity
                </button>
                <button type="button" onClick={v.bg4}>
                  Packaging
                </button>
                <button type="button" onClick={v.bg5}>
                  Social media and reels
                </button>
              </div>
            </li>
            <li>
              <p className="qt">“Thousands of views. The phone is quiet.”</p>
              <h3>Get enquiries</h3>
              <p>
                Interest fades quickly. We give interested people one clear thing to do next, and we count how
                many of them do it.
              </p>
              <div className="go2">
                <button type="button" onClick={v.bg6}>
                  Google and Meta ads
                </button>
                <button type="button" onClick={v.bg7}>
                  Influencer marketing
                </button>
              </div>
            </li>
          </ul>
        </section>
        <div style={{ background: '#EDEBE8' }}>
          <section
            id="services"
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: 'clamp(48px, 7.6vw, 112px)',
              paddingBottom: 'clamp(48px, 7.6vw, 112px)',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '20px 72px',
                marginBottom: 'clamp(28px, 4.4vw, 60px)',
              }}
            >
              <h2
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  margin: '0',
                  fontSize: 'var(--heading)',
                  lineHeight: '1',
                  letterSpacing: '-0.03em',
                  textWrap: 'balance',
                  flex: '2 1 520px',
                  minWidth: 'min(100%, 300px)',
                }}
              >
                Eight services. You may need two.
              </h2>
              <p
                style={{
                  flex: '1 1 300px',
                  minWidth: '0',
                  maxWidth: '420px',
                  margin: '0 0 8px',
                  fontSize: 'var(--body)',
                  lineHeight: '1.5',
                  color: '#3B3634',
                }}
              >
                Open one to see what you get and when it is worth paying for. The pictures follow Talvane, a
                tea brand we invented to show the work.
              </p>
            </div>
            <ul className="svl">
              <li className="gr">
                <h3>Get found</h3>
              </li>
              <li className="sv" id="search">
                <button
                  type="button"
                  className={v.bk0}
                  onClick={v.bt0}
                  aria-expanded={v.bo0}
                  aria-controls="p-search"
                >
                  <span className="st">SEO and AI search</span>
                  <span className="sl">Be the answer when they ask.</span>
                  <img
                    className="th"
                    src={img('two-phones-one-shows-a-tea-shop-at-the-top-of-a-search-for-good.jpg')}
                    alt=""
                    loading="lazy"
                  />
                  <svg viewBox="0 0 22 22" aria-hidden="true">
                    <path d="M1 11h20" />
                    <path className="v" d="M11 1v20" />
                  </svg>
                </button>
                <div id="p-search" className={v.bq0}>
                  <img
                    className="pim"
                    src={img('two-phones-one-shows-a-tea-shop-at-the-top-of-a-search-for-good.jpg')}
                    alt="Two phones. One shows a tea shop at the top of a search for good tea nearby, the other an AI assistant suggesting the same shop"
                    loading="lazy"
                  />
                  <div className="ptx">
                    <p className="big">Be the answer when they ask.</p>
                    <p>
                      People still search on Google. Now they also ask assistants such as ChatGPT and Gemini.
                      We make your website clear enough for both to understand and to mention.
                    </p>
                    <h4>What you get</h4>
                    <ul>
                      <li>Pages that answer what your buyers type and ask</li>
                      <li>A faster, tidier website underneath them</li>
                      <li>A monthly view of where you appear, and where you do not</li>
                    </ul>
                    <h4>When you need it</h4>
                    <p>Customers look for what you sell and find a competitor.</p>
                  </div>
                </div>
              </li>
              <li className="sv" id="outdoor">
                <button
                  type="button"
                  className={v.bk1}
                  onClick={v.bt1}
                  aria-expanded={v.bo1}
                  aria-controls="p-outdoor"
                >
                  <span className="st">Outdoor advertising</span>
                  <span className="sl">Be known in the places they pass.</span>
                  <img
                    className="th"
                    src={img('a-lit-hoarding-above-a-street-at-night.jpg')}
                    alt=""
                    loading="lazy"
                  />
                  <svg viewBox="0 0 22 22" aria-hidden="true">
                    <path d="M1 11h20" />
                    <path className="v" d="M11 1v20" />
                  </svg>
                </button>
                <div id="p-outdoor" className={v.bq1}>
                  <img
                    className="pim"
                    src={img('a-lit-hoarding-above-a-street-at-night.jpg')}
                    alt="A lit hoarding above a street at night"
                    loading="lazy"
                  />
                  <div className="ptx">
                    <p className="big">Be known in the places they pass.</p>
                    <p>
                      Hoardings, metro, buses, cinema and store signs. We design them, book the space and
                      handle the printing, so you deal with one team instead of four.
                    </p>
                    <h4>What you get</h4>
                    <ul>
                      <li>Sites chosen by who passes them</li>
                      <li>Artwork that can be read from a moving car</li>
                      <li>The space booked and the printing done</li>
                    </ul>
                    <h4>When you need it</h4>
                    <p>You are opening somewhere new, or you want one area to know your name.</p>
                    <a href="#street" className="lk">
                      See the five places we put you
                    </a>
                  </div>
                </div>
              </li>
              <li className="sv" id="pr">
                <button
                  type="button"
                  className={v.bk2}
                  onClick={v.bt2}
                  aria-expanded={v.bo2}
                  aria-controls="p-pr"
                >
                  <span className="st">Public relations</span>
                  <span className="sl">Be talked about by someone else.</span>
                  <img
                    className="th"
                    src={img('a-newspaper-page-with-a-story-about-a-tea-company.jpg')}
                    alt=""
                    loading="lazy"
                  />
                  <svg viewBox="0 0 22 22" aria-hidden="true">
                    <path d="M1 11h20" />
                    <path className="v" d="M11 1v20" />
                  </svg>
                </button>
                <div id="p-pr" className={v.bq2}>
                  <img
                    className="pim"
                    src={img('a-newspaper-page-with-a-story-about-a-tea-company.jpg')}
                    alt="A newspaper page with a story about a tea company"
                    loading="lazy"
                  />
                  <div className="ptx">
                    <p className="big">Be talked about by someone else.</p>
                    <p>
                      We look for what is newsworthy in your business, then take it to the papers, websites
                      and channels your buyers already follow.
                    </p>
                    <h4>What you get</h4>
                    <ul>
                      <li>Stories an editor can use</li>
                      <li>Press notes and photographs</li>
                      <li>Help with what to say, and when to say it</li>
                    </ul>
                    <h4>When you need it</h4>
                    <p>You are launching, expanding, or doing good work that nobody has written about.</p>
                  </div>
                </div>
              </li>
              <li className="gr">
                <h3>Get chosen</h3>
              </li>
              <li className="sv" id="identity">
                <button
                  type="button"
                  className={v.bk3}
                  onClick={v.bt3}
                  aria-expanded={v.bo3}
                  aria-controls="p-identity"
                >
                  <span className="st">Brand identity</span>
                  <span className="sl">Look like one company, everywhere.</span>
                  <img
                    className="th"
                    src={img('letterhead-brand-guide-business-cards-envelope-and-swing-tag.jpg')}
                    alt=""
                    loading="lazy"
                  />
                  <svg viewBox="0 0 22 22" aria-hidden="true">
                    <path d="M1 11h20" />
                    <path className="v" d="M11 1v20" />
                  </svg>
                </button>
                <div id="p-identity" className={v.bq3}>
                  <img
                    className="pim"
                    src={img('letterhead-brand-guide-business-cards-envelope-and-swing-tag.jpg')}
                    alt="Letterhead, brand guide, business cards, envelope and swing tag for one tea brand"
                    loading="lazy"
                  />
                  <div className="ptx">
                    <p className="big">Look like one company, everywhere.</p>
                    <p>
                      Your name, logo, colours, type and tone of voice, decided once and written down. After
                      that, every card, post and signboard comes from the same place.
                    </p>
                    <h4>What you get</h4>
                    <ul>
                      <li>A logo that works as an app icon and on a shopfront</li>
                      <li>A short guide your team and your printer can follow</li>
                      <li>Stationery, templates and signs, ready to use</li>
                    </ul>
                    <h4>When you need it</h4>
                    <p>Your card, your website and your signboard look like three different companies.</p>
                  </div>
                </div>
              </li>
              <li className="sv" id="packaging">
                <button
                  type="button"
                  className={v.bk4}
                  onClick={v.bt4}
                  aria-expanded={v.bo4}
                  aria-controls="p-packaging"
                >
                  <span className="st">Packaging</span>
                  <span className="sl">Be the one they pick up.</span>
                  <img
                    className="th"
                    src={img('a-family-of-tea-packs-two-cartons-a-pouch-and-a-tin.jpg')}
                    alt=""
                    loading="lazy"
                  />
                  <svg viewBox="0 0 22 22" aria-hidden="true">
                    <path d="M1 11h20" />
                    <path className="v" d="M11 1v20" />
                  </svg>
                </button>
                <div id="p-packaging" className={v.bq4}>
                  <img
                    className="pim"
                    src={img('a-family-of-tea-packs-two-cartons-a-pouch-and-a-tin.jpg')}
                    alt="A family of tea packs: two cartons, a pouch and a tin"
                    loading="lazy"
                  />
                  <div className="ptx">
                    <p className="big">Be the one they pick up.</p>
                    <p>
                      A pack is seen on a crowded shelf and as a very small picture on a phone. We design it
                      to work in both, and to make sense beside your next product.
                    </p>
                    <h4>What you get</h4>
                    <ul>
                      <li>Boxes, pouches, labels and bags, to your sizes</li>
                      <li>Artwork your printer can run as it is</li>
                      <li>One family look that new products can join</li>
                    </ul>
                    <h4>When you need it</h4>
                    <p>Your product is better than its box suggests.</p>
                  </div>
                </div>
              </li>
              <li className="sv" id="social">
                <button
                  type="button"
                  className={v.bk5}
                  onClick={v.bt5}
                  aria-expanded={v.bo5}
                  aria-controls="p-social"
                >
                  <span className="st">Social media and reels</span>
                  <span className="sl">Look alive when they check you.</span>
                  <img
                    className="th"
                    src={img('two-phones-showing-a-tea-brands-social-media-page-and-one-of.jpg')}
                    alt=""
                    loading="lazy"
                  />
                  <svg viewBox="0 0 22 22" aria-hidden="true">
                    <path d="M1 11h20" />
                    <path className="v" d="M11 1v20" />
                  </svg>
                </button>
                <div id="p-social" className={v.bq5}>
                  <img
                    className="pim"
                    src={img('two-phones-showing-a-tea-brands-social-media-page-and-one-of.jpg')}
                    alt="Two phones showing a tea brand’s social media page and one of its reels"
                    loading="lazy"
                  />
                  <div className="ptx">
                    <p className="big">Look alive when they check you.</p>
                    <p>
                      Buyers often look at your page before they call. We plan the month, shoot, design, write
                      and post, so what they find there is recent and sounds like you.
                    </p>
                    <h4>What you get</h4>
                    <ul>
                      <li>A monthly plan you see before anything goes out</li>
                      <li>Reels, posts and captions in your own voice</li>
                      <li>A monthly report on what people responded to</li>
                    </ul>
                    <h4>When you need it</h4>
                    <p>Your last post was months ago, and your buyers can see that.</p>
                  </div>
                </div>
              </li>
              <li className="gr">
                <h3>Get enquiries</h3>
              </li>
              <li className="sv" id="ads">
                <button
                  type="button"
                  className={v.bk6}
                  onClick={v.bt6}
                  aria-expanded={v.bo6}
                  aria-controls="p-ads"
                >
                  <span className="st">Google and Meta ads</span>
                  <span className="sl">Pay to reach people who are ready.</span>
                  <img
                    className="th"
                    src={img('two-phones-showing-a-search-advert-and-a-social-media-advert.jpg')}
                    alt=""
                    loading="lazy"
                  />
                  <svg viewBox="0 0 22 22" aria-hidden="true">
                    <path d="M1 11h20" />
                    <path className="v" d="M11 1v20" />
                  </svg>
                </button>
                <div id="p-ads" className={v.bq6}>
                  <img
                    className="pim"
                    src={img('two-phones-showing-a-search-advert-and-a-social-media-advert.jpg')}
                    alt="Two phones showing a search advert and a social media advert, each with an enquiry button"
                    loading="lazy"
                  />
                  <div className="ptx">
                    <p className="big">Pay to reach people who are ready.</p>
                    <p>
                      Search ads meet people who are looking now. Instagram and Facebook ads reach people who
                      fit, before they start looking. We write both, and the page they land on.
                    </p>
                    <h4>What you get</h4>
                    <ul>
                      <li>Adverts and landing pages that say the same thing</li>
                      <li>Regular checks to stop what is not working</li>
                      <li>The cost of each enquiry, in plain numbers</li>
                    </ul>
                    <h4>When you need it</h4>
                    <p>You need enquiries soon, or you are paying for clicks that lead nowhere.</p>
                  </div>
                </div>
              </li>
              <li className="sv" id="influencer">
                <button
                  type="button"
                  className={v.bk7}
                  onClick={v.bt7}
                  aria-expanded={v.bo7}
                  aria-controls="p-influencer"
                >
                  <span className="st">Influencer marketing</span>
                  <span className="sl">Be recommended by someone they trust.</span>
                  <img
                    className="th"
                    src={img('a-phone-on-a-ring-light-filming-a-tin-of-tea-and-a-glass.jpg')}
                    alt=""
                    loading="lazy"
                  />
                  <svg viewBox="0 0 22 22" aria-hidden="true">
                    <path d="M1 11h20" />
                    <path className="v" d="M11 1v20" />
                  </svg>
                </button>
                <div id="p-influencer" className={v.bq7}>
                  <img
                    className="pim"
                    src={img('a-phone-on-a-ring-light-filming-a-tin-of-tea-and-a-glass.jpg')}
                    alt="A phone on a ring light filming a tin of tea and a glass"
                    loading="lazy"
                  />
                  <div className="ptx">
                    <p className="big">Be recommended by someone they trust.</p>
                    <p>
                      We find creators whose followers resemble your customers, agree the terms, brief them,
                      and check the work before it goes out.
                    </p>
                    <h4>What you get</h4>
                    <ul>
                      <li>Creators chosen for fit, and not only for follower count</li>
                      <li>A clear brief, with posts agreed in advance</li>
                      <li>Good videos reused in your adverts, where the creator agrees</li>
                    </ul>
                    <h4>When you need it</h4>
                    <p>People want to see a real person use it before they spend.</p>
                  </div>
                </div>
              </li>
            </ul>
          </section>
        </div>
        <div className="bk2" id="street" style={{ background: '#171413', color: '#FFFFFF' }}>
          <section
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: 'clamp(48px, 7.6vw, 112px)',
              paddingBottom: 'clamp(48px, 7.6vw, 112px)',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '20px 72px',
                marginBottom: 'clamp(28px, 4.4vw, 60px)',
              }}
            >
              <h2
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  margin: '0',
                  fontSize: 'var(--heading)',
                  lineHeight: '1',
                  letterSpacing: '-0.03em',
                  textWrap: 'balance',
                  flex: '2 1 520px',
                  minWidth: 'min(100%, 300px)',
                }}
              >
                Nobody stops to read a hoarding
              </h2>
              <p
                style={{
                  flex: '1 1 300px',
                  minWidth: '0',
                  maxWidth: '420px',
                  margin: '0 0 8px',
                  fontSize: 'var(--body)',
                  lineHeight: '1.5',
                  color: '#EDE9E6',
                }}
              >
                So we give it one thought, large enough to read from a moving car. We also book the space and
                handle the printing.
              </p>
            </div>
            <div className="ob" role="group" aria-label="Places we advertise">
              <button type="button" className={v.ok0} onClick={v.ot0} aria-pressed={v.oo0}>
                Hoardings
              </button>
              <button type="button" className={v.ok1} onClick={v.ot1} aria-pressed={v.oo1}>
                Metro
              </button>
              <button type="button" className={v.ok2} onClick={v.ot2} aria-pressed={v.oo2}>
                Buses
              </button>
              <button type="button" className={v.ok3} onClick={v.ot3} aria-pressed={v.oo3}>
                Cinema
              </button>
              <button type="button" className={v.ok4} onClick={v.ot4} aria-pressed={v.oo4}>
                Store signs
              </button>
            </div>
            <div className="og">
              <figure className={v.of0}>
                <img
                  src={img('a-lit-hoarding-for-a-tea-brand-above-the-street-at-night.jpg')}
                  alt="A lit hoarding for a tea brand above the street at night"
                  loading="lazy"
                />
                <figcaption>
                  <b>One thought, seen by everyone who uses that road.</b>
                  <span>Good for launches, new branches and becoming the known name in an area.</span>
                </figcaption>
              </figure>
              <figure className={v.of1}>
                <img
                  src={img('a-metro-train-wrapped-in-a-tea-brands-advert-passing-at-night.jpg')}
                  alt="A metro train wrapped in a tea brand’s advert, passing at night"
                  loading="lazy"
                />
                <figcaption>
                  <b>The same commuters, on the same line, through the week.</b>
                  <span>Good for schools, hospitals, homes and anything people take time to decide on.</span>
                </figcaption>
              </figure>
              <figure className={v.of2}>
                <img
                  src={img('a-bus-carrying-a-tea-brands-advert-along-its-side.jpg')}
                  alt="A bus carrying a tea brand’s advert along its side"
                  loading="lazy"
                />
                <figcaption>
                  <b>Your name goes down streets that have no hoarding to rent.</b>
                  <span>Good for services that cover the whole city.</span>
                </figcaption>
              </figure>
              <figure className={v.of3}>
                <img
                  src={img('a-cinema-front-with-a-tea-brands-advert-above-the-entrance-and.jpg')}
                  alt="A cinema front with a tea brand’s advert above the entrance and on the poster cases"
                  loading="lazy"
                />
                <figcaption>
                  <b>A large screen, a dark room and people already sitting down.</b>
                  <span>
                    Good for a story that needs more than a glance. We cover the screen and the foyer.
                  </span>
                </figcaption>
              </figure>
              <figure className={v.of4}>
                <img
                  src={img('a-lit-shopfront-with-a-tea-brands-sign-awning-and-window.jpg')}
                  alt="A lit shopfront with a tea brand’s sign, awning and window display"
                  loading="lazy"
                />
                <figcaption>
                  <b>The one advert you own.</b>
                  <span>
                    It tells people who you are, that you are open, and that you take care of things.
                  </span>
                </figcaption>
              </figure>
            </div>
            <ol className="sp4">
              <li>
                <b>We choose the sites</b>By who passes them, and how slowly.
              </li>
              <li>
                <b>We design for the distance</b>A bus and a cinema screen need different artwork.
              </li>
              <li>
                <b>We book the space</b>After you approve the cost in writing.
              </li>
              <li>
                <b>We print it</b>And check it against the design before it goes out.
              </li>
            </ol>
          </section>
        </div>
        <section
          className="tm"
          style={{
            maxWidth: '1320px',
            margin: '0 auto',
            paddingLeft: 'clamp(20px, 4.6vw, 64px)',
            paddingRight: 'clamp(20px, 4.6vw, 64px)',
            boxSizing: 'border-box',
            paddingTop: 'clamp(48px, 7.6vw, 112px)',
            paddingBottom: '0',
          }}
        >
          <img
            src={img('four-people-from-the-keyblocks-team-working-at-a-shared-desk-in.jpg')}
            alt="Four people from the Keyblocks team working at a shared desk in the office"
            loading="lazy"
          />
          <div>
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
              The people who do the work
            </h2>
            <p>Design, writing, media and reels are handled by our own full-time team of 100+ people.</p>
            <p>
              You speak to one account manager. Every month they send you a report: what we did, what moved,
              and what we suggest changing.
            </p>
          </div>
        </section>
        <section
          style={{
            maxWidth: '1320px',
            margin: '0 auto',
            paddingLeft: 'clamp(20px, 4.6vw, 64px)',
            paddingRight: 'clamp(20px, 4.6vw, 64px)',
            boxSizing: 'border-box',
            paddingTop: 'clamp(48px, 7.6vw, 112px)',
            paddingBottom: 'clamp(20px, 3vw, 40px)',
          }}
        >
          <h2
            style={{
              fontFamily: 'Newsreader, Georgia, serif',
              fontWeight: '400',
              margin: '0',
              fontSize: 'var(--heading)',
              lineHeight: '1',
              letterSpacing: '-0.03em',
              textWrap: 'balance',
              marginBottom: 'clamp(28px, 4.4vw, 60px)',
            }}
          >
            Before you ask
          </h2>
          <div className="ft2">
            <div>
              <div className="fq">
                <h3>
                  <button
                    type="button"
                    onClick={v.ft0}
                    aria-expanded={v.fo0}
                    aria-controls="fa0"
                    className={v.fk0}
                  >
                    <span>Do we need all eight?</span>
                    <svg viewBox="0 0 22 22" aria-hidden="true">
                      <path d="M1 11h20" />
                      <path className="v" d="M11 1v20" />
                    </svg>
                  </button>
                </h3>
                <p id="fa0" className={v.fc0}>
                  Usually not. We find out whether you are losing people before they find you, while they
                  choose, or when they try to contact you. Then we start there.
                </p>
              </div>
              <div className="fq">
                <h3>
                  <button
                    type="button"
                    onClick={v.ft1}
                    aria-expanded={v.fo1}
                    aria-controls="fa1"
                    className={v.fk1}
                  >
                    <span>How soon will we see results?</span>
                    <svg viewBox="0 0 22 22" aria-hidden="true">
                      <path d="M1 11h20" />
                      <path className="v" d="M11 1v20" />
                    </svg>
                  </button>
                </h3>
                <p id="fa1" className={v.fc1}>
                  Adverts can bring enquiries soon after they start. Search, social media and reputation take
                  longer. We tell you what to expect from each before you begin.
                </p>
              </div>
            </div>
            <div>
              <div className="fq">
                <h3>
                  <button
                    type="button"
                    onClick={v.ft2}
                    aria-expanded={v.fo2}
                    aria-controls="fa2"
                    className={v.fk2}
                  >
                    <span>Who controls the budget?</span>
                    <svg viewBox="0 0 22 22" aria-hidden="true">
                      <path d="M1 11h20" />
                      <path className="v" d="M11 1v20" />
                    </svg>
                  </button>
                </h3>
                <p id="fa2" className={v.fc2}>
                  You do. Nothing is spent without your written approval.
                </p>
              </div>
              <div className="fq">
                <h3>
                  <button
                    type="button"
                    onClick={v.ft3}
                    aria-expanded={v.fo3}
                    aria-controls="fa3"
                    className={v.fk3}
                  >
                    <span>What does it cost?</span>
                    <svg viewBox="0 0 22 22" aria-hidden="true">
                      <path d="M1 11h20" />
                      <path className="v" d="M11 1v20" />
                    </svg>
                  </button>
                </h3>
                <p id="fa3" className={v.fc3}>
                  It depends on what you need. Talk to us and we will quote for exactly that.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section
          style={{
            maxWidth: '1320px',
            margin: '0 auto',
            paddingLeft: 'clamp(20px, 4.6vw, 64px)',
            paddingRight: 'clamp(20px, 4.6vw, 64px)',
            boxSizing: 'border-box',
            paddingTop: 'clamp(52px, 4.6vw, 66px)',
            paddingBottom: 'clamp(52px, 4.6vw, 66px)',
          }}
        >
          <h2 style={{ margin: '0 0 24px', fontSize: 'var(--body)', fontWeight: '600' }}>
            Some of the 500+ clients we have worked with since 2016
          </h2>
          <ul className="lgs">
            <li>
              <img src={img('omega-hospitals-3.png')} alt="Omega Hospitals" />
            </li>
            <li>
              <img src={img('sanford-global-school-2.png')} alt="Sanford Global School" />
            </li>
            <li>
              <img src={img('future-property-group-2.png')} alt="Future Property Group" />
            </li>
            <li>
              <img src={img('model-dairy.png')} alt="Model Dairy" />
            </li>
            <li>
              <img src={img('viva-hospital-2.png')} alt="Viva Hospital" />
            </li>
            <li>
              <img src={img('joshis-2.png')} alt="Joshi’s" />
            </li>
          </ul>
        </section>
        <section
          aria-label="Our other services"
          style={{
            maxWidth: '1320px',
            margin: '0 auto',
            paddingLeft: 'clamp(20px, 4.6vw, 64px)',
            paddingRight: 'clamp(20px, 4.6vw, 64px)',
            boxSizing: 'border-box',
            paddingBottom: 'clamp(60px, 5.3vw, 76px)',
          }}
        >
          <div className="nx">
            <Link to={PATHS.strategy}>
              <span
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  display: 'block',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.08',
                }}
              >
                Strategy
              </span>
              <span
                style={{ display: 'block', marginTop: '10px', fontSize: 'var(--body)', lineHeight: '1.5' }}
              >
                When you are not sure what to fix first.
              </span>
            </Link>
            <Link to={PATHS.technology}>
              <span
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  display: 'block',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.08',
                }}
              >
                Technology
              </span>
              <span
                style={{ display: 'block', marginTop: '10px', fontSize: 'var(--body)', lineHeight: '1.5' }}
              >
                When enquiries come in and nobody can keep track.
              </span>
            </Link>
          </div>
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
              Which block is holding your business back?
            </h2>
            <p>
              One block out of place can tilt everything above it. Tell us what feels stuck and we will help
              you find it.
            </p>
            <div className="bt">
              <Link
                to={PATHS.audit}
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
                Book a free audit
              </Link>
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
