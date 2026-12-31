import { Link } from 'react-router';
import { PATHS } from '../routes.js';
import { img } from '../lib/images.js';
import SitePage from '../components/SitePage.jsx';
import PageStyles from '../components/PageStyles.jsx';
import Header from '../components/Header.jsx';
import AuditCta from '../components/AuditCta.jsx';
import Footer from '../components/Footer.jsx';
import FloatingActions from '../components/FloatingActions.jsx';
import css from '../styles/Home.css?inline';

export default class Home extends SitePage {
  componentDidMount() {
    this.offS = this.stg(document.getElementById('top'));
    this.offF = this.flo(document.getElementById('top'));
    this.offM = this.mnu(document.getElementById('top'));
    this.stop = this.run(document.getElementById('top'));
  }
  componentWillUnmount() {
    if (this.offS) this.offS();
    if (this.offF) this.offF();
    if (this.offM) this.offM();
    if (this.stop) this.stop();
  }
  run(root) {
    const FALL = [
        img('keyblocks-business-growth-4.webp'),
        img('keyblocks-business-growth-5.webp'),
        img('keyblocks-business-growth-6.webp'),
        img('keyblocks-business-growth-7.webp'),
      ],
      FALLS = [img('keyblocks-business-growth-8.webp'), img('keyblocks-business-growth-9.webp')],
      CUES = [
        [
          'a',
          'Hello, this is Route Push, calling on behalf of Green Acres Homes. You asked about a two bedroom flat. Is now a good time?',
          0,
          7.81,
        ],
        ['c', 'Yes, sure. What would it cost?', 8.26, 10.01],
        [
          'a',
          'I can send you the price list and floor plans on WhatsApp right now. Would you like to visit the site this week?',
          10.46,
          16.75,
        ],
        ['c', 'Saturday morning works.', 17.2, 18.84],
        ['a', 'Done. Saturday, eleven a.m. The details are on their way to you.', 19.29, 23.73],
      ],
      ENV = [
        7, 99, 99, 98, 99, 79, 46, 31, 83, 6, 90, 47, 38, 43, 83, 75, 10, 0, 40, 99, 62, 21, 19, 2, 0, 0, 26,
        97, 91, 88, 85, 85, 66, 88, 36, 55, 66, 47, 3, 55, 25, 4, 58, 92, 91, 51, 37, 77, 25, 48, 70, 7, 25,
        76, 67, 53, 51, 13, 2, 1, 0, 0, 70, 41, 46, 69, 59, 4, 8, 64, 63, 58, 61, 4, 4, 70, 75, 20, 87, 36,
        48, 79, 61, 8, 45, 65, 40, 11, 1, 0, 0, 0, 90, 47, 75, 82, 73, 54, 40, 29, 63, 71, 3, 39, 62, 57, 46,
        25, 1, 0, 0, 0, 0, 0, 0, 0, 37, 65, 97, 75, 11, 14, 51, 78, 86, 51, 13, 28, 79, 44, 68, 71, 5, 47, 55,
        24, 7, 1, 3, 1, 0, 0, 0, 0, 0, 0, 26, 87, 67, 54, 99, 63, 5, 81, 92, 76, 85, 75, 33, 8, 55, 64, 69, 6,
        31, 77, 59, 5, 1, 1, 0, 0, 66, 91, 10, 25, 87, 67, 7, 61, 67, 65, 73, 64, 11, 30, 77, 74, 63, 3, 24,
        56, 42, 5, 56, 65, 56, 7, 66, 64, 54, 33, 8, 1, 0, 0, 68, 79, 75, 99, 78, 71, 46, 1, 83, 44, 98, 33,
        84, 3, 67, 49, 5, 64, 65, 27, 18, 68, 7, 15, 81, 41, 1, 3, 0, 0, 0, 0, 0, 0, 0, 1, 6, 75, 68, 44, 47,
        99, 96, 40, 17, 49, 59, 78, 80, 92, 62, 44, 44, 24, 3, 5, 3, 0, 0, 0, 0, 0, 0, 0, 15, 58, 89, 80, 72,
        29, 3, 21, 64, 29, 14, 47, 73, 58, 21, 1, 2, 68, 70, 67, 29, 66, 38, 38, 62, 45, 4, 0, 40, 69, 48, 30,
        3, 0, 0, 17, 74, 50, 70, 9, 66, 67, 58, 23, 14, 49, 32, 32, 65, 67, 43, 60, 42, 54, 56, 19, 28, 47,
        42, 55, 19, 1, 0, 0, 0, 0, 0, 0,
      ],
      N = 44;
    const off = [],
      q = (s, r) => (r || root).querySelector(s),
      qa = (s, r) => [...(r || root).querySelectorAll(s)];
    const on = (el, ev, fn, o) => {
      el.addEventListener(ev, fn, o);
      off.push(() => el.removeEventListener(ev, fn, o));
    };
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = innerWidth < 900;
    const hero = q('.hero'),
      pb = q('.pbtn');
    if (hero && pb) {
      const cv = q('canvas', hero),
        g = cv.getContext('2d'),
        urls = small ? FALLS : FALL,
        per = small ? 22 : 11,
        im = [];
      if (small) {
        cv.width = 960;
        cv.height = 557;
      }
      const W = cv.width,
        H = cv.height,
        X = W * 0.34,
        SW = W * 0.66;
      let cur = 0,
        to = 0,
        last = 0,
        raf = 0,
        seen = true,
        used = false,
        wait = 0,
        ready = 0,
        timer = 0;
      const load = () => {
        if (!im.length)
          urls.forEach((u, k) => {
            const m = new Image();
            m.onload = () => {
              ready++;
            };
            m.src = u;
            im[k] = m;
          });
      };
      const draw = (i) => {
        g.clearRect(0, 0, W, H);
        if (!i) return;
        const m = im[Math.floor(i / per)];
        if (!m || !m.naturalWidth) return;
        const h = m.naturalHeight / per;
        g.drawImage(m, 0, (i % per) * h, m.naturalWidth, h, X, 0, SW, H);
        g.globalCompositeOperation = 'destination-out';
        const s = g.createLinearGradient(X, 0, X + W * 0.012, 0);
        s.addColorStop(0, '#000');
        s.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = s;
        g.fillRect(X, 0, W * 0.012, H);
        g.globalCompositeOperation = 'source-over';
      };
      const label = () => {
        pb.firstElementChild.textContent = to ? 'Put it back' : 'Pull the red block';
        pb.classList.toggle('dn2', !!to || cur > 0);
      };
      let pt = 0;
      const tick = (ts) => {
        const dt = Math.min(50, ts - pt || 16);
        pt = ts;
        raf = 0;
        if (ready === urls.length) {
          const st = dt * (to ? 0.026 : 0.05);
          cur = calm ? to : to > cur ? Math.min(to, cur + st) : Math.max(to, cur - st);
          const i = Math.round(cur);
          if (i !== last) {
            last = i;
            draw(i);
          }
        }
        if (cur !== to) raf = requestAnimationFrame(tick);
        else {
          label();
          clearTimeout(timer);
          if (to) timer = setTimeout(() => move(0), used ? 4500 : 2200);
          else if (!calm && !used) timer = setTimeout(auto, 9000);
        }
      };
      const move = (v) => {
        load();
        to = v ? N - 1 : 0;
        label();
        if (!raf) {
          pt = 0;
          raf = requestAnimationFrame(tick);
        }
      };
      const auto = () => {
        if (used) return;
        if (seen && !document.hidden) move(1);
        else timer = setTimeout(auto, 3000);
      };
      on(pb, 'click', () => {
        used = true;
        clearTimeout(timer);
        move(!to);
      });
      on(hero, 'click', (e) => {
        if (e.target.closest('a,button,p,h1')) return;
        const r = q('.hero-img', hero).getBoundingClientRect();
        if (e.clientX > r.left + r.width * (small ? 0.45 : 0.6) && e.clientY < r.bottom) pb.click();
      });
      const o = new IntersectionObserver(
        (e) => {
          seen = e[e.length - 1].intersectionRatio > 0.35;
        },
        { threshold: [0, 0.35, 0.7] },
      );
      o.observe(hero);
      const idle = () => {
        const c = navigator.connection;
        if (c && c.saveData) return;
        st = setTimeout(load, 1200);
      };
      let st = 0;
      if (document.readyState === 'complete') idle();
      else on(window, 'load', idle);
      /* the pictures for the fall are fetched only after the page has opened */ if (!calm)
        timer = setTimeout(auto, 3200);
      off.push(() => {
        o.disconnect();
        clearTimeout(st);
        clearTimeout(timer);
        cancelAnimationFrame(raf);
      });
    }
    const rp = q('#tech');
    if (rp) {
      const cv = q('canvas', rp),
        g = cv.getContext('2d'),
        a = q('audio', rp),
        who = q('.cue b', rp),
        ct = q('.ct', rp);
      let raf = 0,
        k = -1,
        t0 = 0,
        mute = false,
        base = 0;
      const L = ENV.length,
        SR = 14,
        GAP = small ? 7 : 10;
      let W = 0,
        H = 0,
        amp = 0.55,
        lt = 2.2;
      const wave = (t) => {
        if (!W) return;
        const D = cv.width / W;
        g.setTransform(D, 0, 0, D, 0, 0);
        g.clearRect(0, 0, W, H);
        g.lineCap = 'round';
        g.lineWidth = 2.5;
        const p = t * SR,
          b = Math.floor(p),
          n = Math.ceil(W / GAP / 2) + 1;
        for (let j = -n; j <= n; j++) {
          const e = ENV[(((b + j) % L) + L) % L] / 99,
            d = Math.abs(j - (p - b)),
            x = W / 2 + (j - (p - b)) * GAP,
            h = Math.max(
              1.5,
              e * H * 0.46 * (amp + (1 - amp) * Math.exp((-d * d) / 90)) * (1 - 0.5 * Math.min(1, d / n)),
            );
          g.strokeStyle = d < 3 ? '#F0353C' : '#E6E4E1';
          g.globalAlpha = 1 - 0.65 * Math.min(1, d / n);
          g.beginPath();
          g.moveTo(x, H / 2 - h);
          g.lineTo(x, H / 2 + h);
          g.stroke();
        }
        g.globalAlpha = 1;
      };
      const size = () => {
        const r = cv.parentElement.getBoundingClientRect(),
          D = Math.min(2, devicePixelRatio || 1);
        W = r.width;
        H = r.height;
        cv.width = W * D;
        cv.height = H * D;
        wave(lt);
      };
      size();
      on(window, 'resize', size);
      const END = CUES[CUES.length - 1][3] + 0.4;
      const show = (n) => {
        k = n;
        who.textContent = CUES[n][0] === 'a' ? 'Route Push' : 'Customer';
        ct.textContent = '';
        CUES[n][1].split(' ').forEach((w, j) => {
          const s = document.createElement('span');
          s.className = 'w';
          s.textContent = w;
          if (j) ct.append(' ');
          ct.append(s);
        });
      };
      const stop = (done) => {
        cancelAnimationFrame(raf);
        rp.classList.remove('on');
        if (done) {
          a.currentTime = 0;
          base = 0;
          show(0);
        }
      };
      const tick = (ts) => {
        raf = requestAnimationFrame(tick);
        const t = mute ? base + (ts - t0) / 1000 : a.currentTime;
        if (t >= END || (!mute && a.ended)) return stop(true);
        let n = 0;
        CUES.forEach((c, j) => {
          if (t >= c[2]) n = j;
        });
        if (n !== k) show(n);
        const c = CUES[n],
          z = (t - c[2]) / (c[3] - c[2] - 0.2),
          ws = ct.children;
        for (let j = 0; j < ws.length; j++) ws[j].classList.toggle('y', j <= z * ws.length);
        if (!calm) wave((lt = t));
      };
      const go = () => {
        rp.classList.add('on');
        raf = requestAnimationFrame(tick);
      };
      on(q('.play', rp), 'click', () => {
        if (!small && !rp.classList.contains('on')) rp.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (rp.classList.contains('on')) {
          if (mute) base += (performance.now() - t0) / 1000;
          a.pause();
          return stop(false);
        }
        a.play()
          .then(() => {
            mute = false;
            go();
          })
          .catch(() => {
            mute = true;
            t0 = performance.now();
            go();
          });
      });
      off.push(() => {
        a.pause();
        cancelAnimationFrame(raf);
      });
    }
    return () => off.forEach((f) => f());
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
        <Header />
        <section className="hero" style={{ background: '#C9C6C3' }}>
          <img
            className="hero-img"
            src={img('a-stone-arch-held-in-place-by-one-red-keystone.webp')}
            alt="A stone arch held in place by one red keystone"
            fetchpriority="high"
            style={{ display: 'block', width: '100%', objectFit: 'cover' }}
          />
          <canvas width="1600" height="928" aria-hidden="true"></canvas>
          <button type="button" className="pbtn">
            <span>Pull the red block</span>
            <svg viewBox="0 0 72 42" aria-hidden="true">
              <path d="M3 5C22 1 46 6 64 28M66 13l-1 16-16-3" />
            </svg>
          </button>
          <div
            className="hero-tx"
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              position: 'relative',
              paddingTop: '48px',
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
                  fontSize: 'clamp(44px, 5.5vw, 78px)',
                  lineHeight: '1',
                  letterSpacing: '-0.03em',
                  textWrap: 'balance',
                }}
              >
                Every business has one block that holds up the rest.
              </h1>
              <p
                style={{
                  margin: '26px 0 0',
                  maxWidth: '470px',
                  fontSize: 'clamp(18px, 1.5vw, 20px)',
                  lineHeight: '1.5',
                }}
              >
                Keyblocks finds it, then builds your growth around it. We are a strategy and technology firm
                for mid-sized and growing businesses.
              </p>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '14px 28px',
                  marginTop: '34px',
                }}
              >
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
                    fontSize: '17px',
                    fontWeight: '600',
                    textDecoration: 'none',
                  }}
                >
                  Start with a free audit
                </Link>
                <Link
                  to={PATHS.work}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: '44px',
                    color: '#171413',
                    fontSize: '17px',
                    fontWeight: '600',
                    textDecoration: 'underline',
                    textDecorationThickness: '1px',
                    textUnderlineOffset: '6px',
                  }}
                >
                  See the work
                </Link>
              </div>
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
              paddingTop: '30px',
              paddingBottom: '32px',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px 40px' }}>
              <div
                style={{
                  flex: '1 1 230px',
                  minWidth: '0',
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: '16px',
                }}
              >
                <span
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '0',
                    fontSize: 'clamp(42px, 3.9vw, 56px)',
                    lineHeight: '1',
                    whiteSpace: 'nowrap',
                  }}
                  className="sn"
                >
                  500+
                </span>
                <span style={{ fontSize: '18px', lineHeight: '1.35' }}>clients</span>
              </div>
              <div
                style={{
                  flex: '1 1 230px',
                  minWidth: '0',
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: '16px',
                }}
              >
                <span
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '0',
                    fontSize: 'clamp(42px, 3.9vw, 56px)',
                    lineHeight: '1',
                    whiteSpace: 'nowrap',
                  }}
                  className="sn"
                >
                  100+
                </span>
                <span style={{ fontSize: '18px', lineHeight: '1.35' }}>people in our team</span>
              </div>
              <div
                style={{
                  flex: '1 1 230px',
                  minWidth: '0',
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: '16px',
                }}
              >
                <span
                  style={{
                    fontFamily: 'Newsreader, Georgia, serif',
                    fontWeight: '400',
                    letterSpacing: '-0.02em',
                    margin: '0',
                    fontSize: 'clamp(42px, 3.9vw, 56px)',
                    lineHeight: '1',
                    whiteSpace: 'nowrap',
                  }}
                  className="sn"
                >
                  5
                </span>
                <span style={{ fontSize: '18px', lineHeight: '1.35' }}>international markets</span>
              </div>
            </div>
          </div>
        </section>
        <section id="work" className="mq" aria-label="Our clients">
          <ul>
            <li className="lg">
              <img src={img('omega-hospitals.png')} alt="Omega Hospitals" width="151" height="61" />
            </li>
            <li className="lg">
              <img
                src={img('sanford-global-school.png')}
                alt="Sanford Global School"
                width="153"
                height="47"
              />
            </li>
            <li className="lg">
              <img
                src={img('future-property-group.png')}
                alt="Future Property Group"
                width="66"
                height="73"
              />
            </li>
            <li className="lg">
              <img src={img('udipis-upahar.png')} alt="Udipi’s Upahar" width="134" height="55" />
            </li>
            <li className="lg">
              <img src={img('viva-hospital.png')} alt="Viva Hospital" width="153" height="38" />
            </li>
            <li className="lg">
              <img
                src={img('masterji-group-of-schools.png')}
                alt="Masterji Group of Schools"
                width="153"
                height="44"
              />
            </li>
            <li className="lg">
              <img src={img('sikharagra-group.png')} alt="Sikharagra Group" width="121" height="60" />
            </li>
            <li className="lg">
              <img src={img('joshis.png')} alt="Joshi’s" width="142" height="52" />
            </li>
            <li className="lg">
              <img src={img('reliv.png')} alt="ReLiv" width="94" height="73" />
            </li>
            <li className="lg">
              <img
                src={img('la-excellence-ias-academy.png')}
                alt="La Excellence IAS Academy"
                width="153"
                height="47"
              />
            </li>
            <li className="lg">
              <img src={img('optiimus-prime.png')} alt="Optiimus Prime" width="99" height="73" />
            </li>
            <li className="lg">
              <img src={img('model-dairy.png')} alt="Model Dairy" width="125" height="58" />
            </li>
            <li className="lg">
              <img src={img('sri-tulasi-hospitals.png')} alt="Sri Tulasi Hospitals" width="136" height="53" />
            </li>
            <li className="lg">
              <img src={img('global-edge-school.png')} alt="Global Edge School" width="153" height="48" />
            </li>
            <li className="lg">
              <img src={img('t-homes-infra.png')} alt="T Homes Infra" width="99" height="73" />
            </li>
            <li className="lg">
              <img src={img('360-bar-and-kitchen.png')} alt="360 Bar and Kitchen" width="117" height="62" />
            </li>
            <li className="lg">
              <img src={img('horizon-cancer-care.png')} alt="Horizon Cancer Care" width="153" height="29" />
            </li>
            <li className="lg">
              <img
                src={img('shiva-shivani-group-of-schools.png')}
                alt="Shiva Shivani Group of Schools"
                width="153"
                height="26"
              />
            </li>
            <li className="lg">
              <img src={img('premier-hospital.png')} alt="Premier Hospital" width="153" height="18" />
            </li>
            <li className="lg">
              <img
                src={img('akshara-vaagdevi-international-school.png')}
                alt="Akshara Vaagdevi International School"
                width="153"
                height="34"
              />
            </li>
            <li className="lg" aria-hidden="true">
              <img src={img('omega-hospitals.png')} alt="" width="151" height="61" />
            </li>
            <li className="lg" aria-hidden="true">
              <img src={img('sanford-global-school.png')} alt="" width="153" height="47" />
            </li>
            <li className="lg" aria-hidden="true">
              <img src={img('future-property-group.png')} alt="" width="66" height="73" />
            </li>
            <li className="lg" aria-hidden="true">
              <img src={img('udipis-upahar.png')} alt="" width="134" height="55" />
            </li>
            <li className="lg" aria-hidden="true">
              <img src={img('viva-hospital.png')} alt="" width="153" height="38" />
            </li>
            <li className="lg" aria-hidden="true">
              <img src={img('masterji-group-of-schools.png')} alt="" width="153" height="44" />
            </li>
            <li className="lg" aria-hidden="true">
              <img src={img('sikharagra-group.png')} alt="" width="121" height="60" />
            </li>
            <li className="lg" aria-hidden="true">
              <img src={img('joshis.png')} alt="" width="142" height="52" />
            </li>
            <li className="lg" aria-hidden="true">
              <img src={img('reliv.png')} alt="" width="94" height="73" />
            </li>
            <li className="lg" aria-hidden="true">
              <img src={img('la-excellence-ias-academy.png')} alt="" width="153" height="47" />
            </li>
            <li className="lg" aria-hidden="true">
              <img src={img('optiimus-prime.png')} alt="" width="99" height="73" />
            </li>
            <li className="lg" aria-hidden="true">
              <img src={img('model-dairy.png')} alt="" width="125" height="58" />
            </li>
            <li className="lg" aria-hidden="true">
              <img src={img('sri-tulasi-hospitals.png')} alt="" width="136" height="53" />
            </li>
            <li className="lg" aria-hidden="true">
              <img src={img('global-edge-school.png')} alt="" width="153" height="48" />
            </li>
            <li className="lg" aria-hidden="true">
              <img src={img('t-homes-infra.png')} alt="" width="99" height="73" />
            </li>
            <li className="lg" aria-hidden="true">
              <img src={img('360-bar-and-kitchen.png')} alt="" width="117" height="62" />
            </li>
            <li className="lg" aria-hidden="true">
              <img src={img('horizon-cancer-care.png')} alt="" width="153" height="29" />
            </li>
            <li className="lg" aria-hidden="true">
              <img src={img('shiva-shivani-group-of-schools.png')} alt="" width="153" height="26" />
            </li>
            <li className="lg" aria-hidden="true">
              <img src={img('premier-hospital.png')} alt="" width="153" height="18" />
            </li>
            <li className="lg" aria-hidden="true">
              <img src={img('akshara-vaagdevi-international-school.png')} alt="" width="153" height="34" />
            </li>
          </ul>
        </section>
        <section id="results" className="res" aria-labelledby="rs-t">
          <div
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
            }}
          >
            <h2
              id="rs-t"
              style={{
                fontFamily: 'Newsreader, Georgia, serif',
                fontWeight: '400',
                margin: '0',
                fontSize: 'clamp(42px, 5.5vw, 80px)',
                lineHeight: '1.02',
                letterSpacing: '-0.03em',
                textWrap: 'balance',
              }}
            >
              What changed for clients.
            </h2>
            <ul>
              <li>
                <p className="rn">85%</p>
                <p className="rw">more enrolments from paid campaigns</p>
                <p className="rl">Kairos International School</p>
              </li>
              <li>
                <p className="rn">3.75×</p>
                <p className="rw">the digital revenue it had before</p>
                <p className="rl">Omega Hospitals</p>
              </li>
              <li>
                <p className="rn">45%</p>
                <p className="rw">more leads from paid campaigns</p>
                <p className="rl">Tricolour Properties</p>
              </li>
            </ul>
            <p style={{ margin: 'clamp(34px, 3.4vw, 48px) 0 0' }}>
              <Link
                to={PATHS.work}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: '44px',
                  color: '#171413',
                  fontSize: '17px',
                  fontWeight: '600',
                  textDecoration: 'underline',
                  textDecorationThickness: '1px',
                  textUnderlineOffset: '6px',
                }}
              >
                See client results
              </Link>
            </p>
          </div>
        </section>
        <section
          id="doors"
          style={{
            maxWidth: '1320px',
            margin: '0 auto',
            paddingLeft: 'clamp(20px, 4.6vw, 64px)',
            paddingRight: 'clamp(20px, 4.6vw, 64px)',
            boxSizing: 'border-box',
            paddingTop: 'clamp(64px, 7vw, 100px)',
            paddingBottom: 'clamp(64px, 7vw, 100px)',
          }}
        >
          <h2
            className=""
            style={{
              fontFamily: 'Newsreader, Georgia, serif',
              fontWeight: '400',
              margin: '0',
              fontSize: 'clamp(42px, 5.5vw, 80px)',
              lineHeight: '1.02',
              letterSpacing: '-0.03em',
              color: '#171413',
              textWrap: 'balance',
            }}
          >
            Pick a door.
          </h2>
          <div className="doors">
            <Link className="door" to={PATHS.strategy}>
              <span className="arch">
                <img
                  src={img('a-stone-maze-with-one-red-block-inside.webp')}
                  alt="A stone maze with one red block inside"
                  loading="lazy"
                />
              </span>
              <span className="dn">Strategy</span>
              <span className="dl">Know where to grow.</span>
              <span className="dc">See strategy</span>
            </Link>
            <Link className="door" to={PATHS.branding}>
              <span className="arch">
                <img
                  src={img('an-all-red-world-of-shapes-with-one-white-sphere.webp')}
                  alt="An all-red world of shapes with one white sphere"
                  loading="lazy"
                />
              </span>
              <span className="dn">Marketing and branding</span>
              <span className="dl">Be the one they remember.</span>
              <span className="dc">See marketing and branding</span>
            </Link>
            <Link className="door" to={PATHS.technology}>
              <span className="arch">
                <img
                  src={img('a-wall-of-black-blocks-with-one-red-block-pushed-out.webp')}
                  alt="A wall of black blocks with one red block pushed out"
                  loading="lazy"
                />
              </span>
              <span className="dn">Technology</span>
              <span className="dl">Build what runs it.</span>
              <span className="dc">See technology</span>
            </Link>
          </div>
        </section>
        <section id="tech" className="rp">
          <div
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: 'clamp(56px, 5vw, 72px)',
              paddingBottom: '20px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '36px 60px',
            }}
          >
            <div>
              <h2
                className=""
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  margin: '0',
                  fontSize: 'clamp(42px, 5.5vw, 80px)',
                  lineHeight: '1.02',
                  letterSpacing: '-0.03em',
                  color: '#FFFFFF',
                  textWrap: 'balance',
                }}
              >
                Hear Route Push.
              </h2>
              <p
                style={{
                  margin: '18px 0 0',
                  maxWidth: '480px',
                  fontSize: '20px',
                  lineHeight: '1.45',
                  color: '#D6D0CD',
                }}
              >
                An AI caller that rings your leads while they are still warm.
              </p>
            </div>
            <button type="button" className="play" aria-label="Play or pause the demo call">
              <i>
                <svg className="pl" viewBox="0 0 32 32" aria-hidden="true">
                  <path d="M9 4l19 12L9 28z" />
                </svg>
                <svg className="ps" viewBox="0 0 32 32" aria-hidden="true">
                  <path d="M7 4h6v24H7zM19 4h6v24h-6z" />
                </svg>
              </i>
              <span>
                Play the demo call
                <span
                  style={{
                    display: 'block',
                    marginTop: '4px',
                    fontSize: '16px',
                    fontWeight: '400',
                    color: '#D6D0CD',
                  }}
                >
                  Example with computer voices, 24 seconds
                </span>
              </span>
            </button>
          </div>
          <div
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: '20px',
            }}
          >
            <div className="cue">
              <p>
                <b>Route Push</b>
              </p>
              <p
                className="ct"
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  marginTop: '10px',
                  maxWidth: '1080px',
                  fontSize: 'clamp(27px, 2.9vw, 42px)',
                  lineHeight: '1.2',
                }}
              >
                Hello, this is Route Push, calling on behalf of Green Acres Homes. You asked about a two
                bedroom flat. Is now a good time?
              </p>
            </div>
          </div>
          <div className="wall">
            <canvas aria-hidden="true"></canvas>
          </div>
          <div
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingBottom: 'clamp(40px, 4vw, 60px)',
            }}
          >
            <p
              style={{
                margin: '12px 0 0',
                paddingTop: '20px',
                borderTop: '1px solid #5A524F',
                fontSize: '18px',
                lineHeight: '1.5',
                color: '#D6D0CD',
              }}
            >
              <strong style={{ color: '#FFFFFF' }}>2.5 crore+</strong>
              {' grievance and feedback calls handled every month for a state government'}
            </p>
            <div style={{ marginTop: '26px' }}>
              <Link
                to={PATHS.routePush}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: '54px',
                  padding: '0 28px',
                  boxSizing: 'border-box',
                  background: '#171413',
                  color: '#FFFFFF',
                  border: '1px solid #FFFFFF',
                  fontSize: '17px',
                  fontWeight: '600',
                  textDecoration: 'none',
                }}
              >
                See everything Route Push does
              </Link>
            </div>
          </div>
          <audio preload="none" src={img('route-push-ai-demo-call.mp4')} />
        </section>
        <section className="tk" aria-label="What clients say">
          <ul>
            <li>
              <img src={img('udipis-upahar-2.png')} alt="Udipi’s Upahar" width="148" height="56" />
              <span>
                “Their strategic insights have positioned us for long-term success in a competitive market.”
              </span>
            </li>
            <li>
              <img src={img('omega-hospitals-2.png')} alt="Omega Hospitals" width="137" height="56" />
              <span>“Always responsive, making it a hassle-free process.”</span>
            </li>
            <li>
              <strong>Quikhire.ai</strong>
              <span>“Our dedicated Keyblocks team delivered beyond our expectations.”</span>
            </li>
            <li aria-hidden="true">
              <img src={img('udipis-upahar-2.png')} alt="Udipi’s Upahar" width="148" height="56" />
              <span>
                “Their strategic insights have positioned us for long-term success in a competitive market.”
              </span>
            </li>
            <li aria-hidden="true">
              <img src={img('omega-hospitals-2.png')} alt="Omega Hospitals" width="137" height="56" />
              <span>“Always responsive, making it a hassle-free process.”</span>
            </li>
            <li aria-hidden="true">
              <strong>Quikhire.ai</strong>
              <span>“Our dedicated Keyblocks team delivered beyond our expectations.”</span>
            </li>
            <li aria-hidden="true">
              <img src={img('udipis-upahar-2.png')} alt="Udipi’s Upahar" width="148" height="56" />
              <span>
                “Their strategic insights have positioned us for long-term success in a competitive market.”
              </span>
            </li>
            <li aria-hidden="true">
              <img src={img('omega-hospitals-2.png')} alt="Omega Hospitals" width="137" height="56" />
              <span>“Always responsive, making it a hassle-free process.”</span>
            </li>
            <li aria-hidden="true">
              <strong>Quikhire.ai</strong>
              <span>“Our dedicated Keyblocks team delivered beyond our expectations.”</span>
            </li>
            <li aria-hidden="true">
              <img src={img('udipis-upahar-2.png')} alt="Udipi’s Upahar" width="148" height="56" />
              <span>
                “Their strategic insights have positioned us for long-term success in a competitive market.”
              </span>
            </li>
            <li aria-hidden="true">
              <img src={img('omega-hospitals-2.png')} alt="Omega Hospitals" width="137" height="56" />
              <span>“Always responsive, making it a hassle-free process.”</span>
            </li>
            <li aria-hidden="true">
              <strong>Quikhire.ai</strong>
              <span>“Our dedicated Keyblocks team delivered beyond our expectations.”</span>
            </li>
          </ul>
        </section>
        <AuditCta />
        <Footer />
        <FloatingActions />
      </div>
    );
  }
}
