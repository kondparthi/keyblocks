import { Link } from 'react-router';
import { PATHS } from '../routes.js';
import { img, imgs } from '../lib/images.js';
import SitePage from '../components/SitePage.jsx';
import PageStyles from '../components/PageStyles.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import FloatingActions from '../components/FloatingActions.jsx';
import css from '../styles/Strategy.css?inline';

export default class Strategy extends SitePage {
  state = { b: 0, m: -1, pz: -1 };
  componentDidMount() {
    const r = document.getElementById('top');
    this.offS = this.stg(r);
    this.offF = this.flo(r);
    this.offM = this.mnu(r);
    this.offC = this.card(r);
    this.offP = this.play ? this.play(r) : null;
  }
  componentWillUnmount() {
    [this.offS, this.offF, this.offM, this.offC, this.offP].forEach((f) => f && f());
  }
  renderVals() {
    const v = {};
    const d = this.data[this.state.b],
      m = this.state.m,
      c = m < 0 ? null : d.m[m],
      cur = c ? c.v : d.v;
    for (let i = 0; i < 4; i++) {
      v['bk' + i] = this.state.b === i ? 'tab on' : 'tab';
      v['bo' + i] = this.state.b === i;
      v['bt' + i] = () => this.setState({ b: i, m: -1 });
      v['n' + i] = cur[i].toLocaleString('en-US');
      v['l' + i] = d.l[i];
      const on = this.state.pz === i;
      v['pk' + i] = on ? 'pz on' : 'pz';
      v['pq' + i] = on ? 'pzd on' : 'pzd';
      v['po' + i] = on;
      v['pt' + i] = () => this.setState((s) => ({ pz: s.pz === i ? -1 : i }));
    }
    for (let i = 0; i < 3; i++) {
      v['mk' + i] = m === i ? 'mvb on' : 'mvb';
      v['mo' + i] = m === i;
      v['mn' + i] = d.m[i].n;
      v['mt' + i] = () => this.setState((s) => ({ m: s.m === i ? -1 : i }));
    }
    v.say = d.say;
    v.lg = c
      ? 'The dashed line shows where they were before.'
      : 'The band narrows as people drop out at each step.';
    v.vh = c ? c.h : 'Where would you put the money?';
    v.vp = c ? c.p : d.note;
    v.vl = d.sl;
    v.vlc = 'lk';
    v.vgo = () => {
      this.setState({ pz: d.s });
      setTimeout(() => {
        const e = document.getElementById('c-' + ['brand', 'reach', 'sales', 'audit'][d.s]);
        if (e)
          e.scrollIntoView({
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
            block: 'start',
          });
      }, 60);
    };
    if (!c) {
      v.vlc = 'lk hid';
    }
    return v;
  }
  data = [
    {
      say: 'Enquiries are up. The appointment book is still half empty.',
      l: ['Enquired', 'Heard back that day', 'Booked', 'Came in'],
      v: [400, 180, 90, 72],
      note: '400 people asked last month. The front desk managed to call 180 of them back the same day.',
      m: [
        {
          n: 'Spend 50% more on adverts',
          v: [600, 180, 90, 72],
          h: 'You pay more, and nothing changes.',
          p: 'The front desk can still only manage 180 same-day replies. The extra 200 people join the queue and book elsewhere.',
        },
        {
          n: 'Answer everyone the same day',
          v: [400, 360, 180, 144],
          h: 'Twice the patients, from the same adverts.',
          p: 'The demand was already there. A clear routine for the front desk does more than a bigger budget. Advertise once it is steady.',
        },
        {
          n: 'Rebuild the website',
          v: [440, 180, 90, 72],
          h: 'A better door to the same queue.',
          p: 'A few more people enquire, and wait just as long. The website matters, but not first.',
        },
      ],
      s: 3,
      sl: 'A business audit finds this.',
    },
    {
      say: 'Parents visit, like the campus, and join another school.',
      l: ['Enquired', 'Visited', 'Applied', 'Joined'],
      v: [300, 150, 45, 36],
      note: 'Half the parents who enquire come to see the school. Then most go quiet, and nobody has asked them why.',
      m: [
        {
          n: 'Give parents one clear reason',
          v: [300, 150, 75, 60],
          h: 'The same visits, and 24 more children.',
          p: 'Every school on their list has good teachers and a playground. Decide what only you can promise, then say it on the tour, on the website and in the call afterwards.',
        },
        {
          n: 'Advertise in more areas',
          v: [450, 225, 68, 54],
          h: 'More families, lost at the same place.',
          p: '18 more children join, and each costs as much to win as before. Whatever sends parents away is still there.',
        },
        {
          n: 'Cut the fees by 10%',
          v: [300, 150, 54, 43],
          h: 'Seven more children, on a lower fee.',
          p: 'Price was not why parents left. Now it is the first thing they compare.',
        },
      ],
      s: 0,
      sl: 'Business and brand strategy settles this.',
    },
    {
      say: 'Sales says the leads are bad. Marketing says nobody calls them.',
      l: ['Enquired', 'Can afford it', 'Visited', 'Bought'],
      v: [1000, 120, 40, 8],
      note: '1,000 people filled in the form. 120 could afford the home. Calling the other 880 took up the sales team’s month.',
      m: [
        {
          n: 'Buy more leads',
          v: [1500, 180, 60, 12],
          h: 'Four more sales, 440 more wrong calls.',
          p: 'You pay for half as many leads again, and the team spends its day finding out who cannot buy.',
        },
        {
          n: 'Hire more callers',
          v: [1000, 120, 48, 10],
          h: 'Two more sales, for several more salaries.',
          p: 'Faster calls help a little. They do not turn the wrong person into a buyer.',
        },
        {
          n: 'Put the price in the advert',
          v: [500, 200, 67, 13],
          h: 'Half the leads, and five more homes sold.',
          p: 'People who cannot afford it stop filling in the form. People who can, and were put off by “price on request”, now do.',
        },
      ],
      s: 2,
      sl: 'Digital and sales strategy fixes this.',
    },
    {
      say: 'The product is better. Every order still comes down to price.',
      l: ['Quoted', 'Final two', 'Won', 'At full price'],
      v: [60, 30, 12, 3],
      note: '60 quotes went out last quarter, to anyone who asked. 12 became orders, and only 3 without a discount.',
      m: [
        {
          n: 'Offer 5% off',
          v: [60, 34, 16, 0],
          h: 'Four more orders, none at full price.',
          p: 'Buyers learn that your first price is not the real one. The next conversation starts lower.',
        },
        {
          n: 'Quote where you are hard to replace',
          v: [36, 27, 16, 12],
          h: 'Fewer quotes, four times the full-price orders.',
          p: 'Some buyers lose a day of production when a part fails. They will pay for one that does not. Find them, and point the sales team there.',
        },
        {
          n: 'Hire two more salespeople',
          v: [90, 45, 18, 5],
          h: 'Six more orders, most still discounted.',
          p: 'More people are selling to the same buyers, who are still choosing on price.',
        },
      ],
      s: 1,
      sl: 'Market reach answers this.',
    },
  ];
  shape(q, top) {
    const h = q.map((x) => (x <= 0 ? 0 : Math.max(3, (x / top) * 300))),
      y = (i, s) => (150 + (s * h[i]) / 2).toFixed(1);
    let a = 'M0 ' + y(0, -1),
      b = '';
    for (let i = 0; i < 3; i++) {
      const x = i * 300,
        e = x + 165,
        n = x + 300,
        k = (e + n) / 2;
      a +=
        'L' +
        e +
        ' ' +
        y(i, -1) +
        'C' +
        k +
        ' ' +
        y(i, -1) +
        ' ' +
        k +
        ' ' +
        y(i + 1, -1) +
        ' ' +
        n +
        ' ' +
        y(i + 1, -1);
      b =
        'C' +
        k +
        ' ' +
        y(i + 1, 1) +
        ' ' +
        k +
        ' ' +
        y(i, 1) +
        ' ' +
        e +
        ' ' +
        y(i, 1) +
        'L' +
        x +
        ' ' +
        y(i, 1) +
        b;
    }
    return [
      a + 'L900 ' + y(3, 1) + b + 'Z',
      'M899 ' + y(3, -1) + 'L1200 ' + y(3, -1) + 'L1200 ' + y(3, 1) + 'L899 ' + y(3, 1) + 'Z',
    ];
  }
  draw(now) {
    const r = this.root,
      d = this.data[this.state.b],
      m = this.state.m,
      to = m < 0 ? d.v : d.m[m].v,
      top = Math.max(d.v[0], ...d.m.map((x) => x.v[0]));
    if (!r) return;
    const P = (c) => r.querySelector('.band .' + c),
      put = (q) => {
        const s = this.shape(q, top);
        P('ba').setAttribute('d', s[0]);
        P('be').setAttribute('d', s[1]);
      };
    const g = this.shape(d.v, top);
    P('gh').setAttribute(
      'd',
      g[0].replace('L900 ', 'M900 ').replace(/Z$/, '') +
        g[1].replace(/L1200 (\S+?)L899/, 'M1200 $1L899').replace(/Z$/, ''),
    );
    P('gh').style.opacity = m < 0 ? 0 : 1;
    cancelAnimationFrame(this.raf);
    const from = this.was && this.wb === this.state.b ? this.was : d.v.map((x) => x);
    this.wb = this.state.b;
    if (now || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.was = to;
      put(to);
      return;
    }
    const t0 = performance.now(),
      f = (t) => {
        const k = Math.min(1, Math.max(0, (t - t0) / 650)),
          e = 1 - Math.pow(1 - k, 3),
          q = to.map((x, i) => from[i] + (x - from[i]) * e);
        this.was = q;
        put(q);
        if (k < 1) this.raf = requestAnimationFrame(f);
      };
    this.raf = requestAnimationFrame(f);
  }
  play(root) {
    this.root = root;
    this.draw(true);
    return () => {
      cancelAnimationFrame(this.raf);
      this.root = null;
    };
  }
  componentDidUpdate(p, s) {
    const k = this.state.b + '/' + this.state.m;
    if (k !== this.key) {
      this.key = k;
      this.draw();
    }
  }
  card(root) {
    const N = ['c-brand', 'c-reach', 'c-sales', 'c-audit'];
    if (!root || !root.querySelector('#' + N[0])) return () => {};
    const open = (k) => {
      const i = N.indexOf(k);
      if (i < 0) return;
      this.setState({ pz: i });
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
        <PageStyles css={css} />
        <Header current="services" />
        <section className="hr">
          <picture>
            <source media="(max-width: 899px)" srcSet={img('business-strategy-consulting.jpg')} />
            <img
              className="im"
              src={img('two-printed-pages-on-a-desk-the-first-reads-you-do-not-need.jpg')}
              alt="Two printed pages on a desk. The first reads: You do not need more enquiries, you need to answer the ones you have. A chart shows 400 enquiries falling to 72 visits, with the step where most are lost circled in pencil. The second lists three moves for the next 90 days."
            />
          </picture>
          <div
            className="cp"
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
            }}
          >
            <div>
              <p style={{ margin: '0 0 18px', fontSize: 'var(--body)', fontWeight: '600', color: '#171413' }}>
                <Link to={PATHS.services} style={{ color: 'inherit', textUnderlineOffset: '4px' }}>
                  Services
                </Link>
                {' / Strategy'}
              </p>
              <h1>
                <span>{'Growth stalls '}</span>
                <span>{'for one reason '}</span>
                <span>at a time.</span>
              </h1>
              <p className="ld">
                Strategy is finding that reason, deciding what to do about it, and deciding what to leave
                alone. We work it out with you. Then we carry it out.
              </p>
            </div>
          </div>
        </section>
        <div style={{ background: '#E6E4E1' }}>
          <section
            id="try"
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: 'clamp(68px, 8.4vw, 124px)',
              paddingBottom: 'clamp(68px, 8.4vw, 124px)',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '20px 72px',
                marginBottom: 'clamp(36px, 4.4vw, 60px)',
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
                You can afford one move. Which is it?
              </h2>
              <p
                style={{
                  flex: '1 1 300px',
                  minWidth: '0',
                  maxWidth: '420px',
                  margin: '0 0 8px',
                  textWrap: 'pretty',
                  fontSize: 'var(--body)',
                  lineHeight: '1.5',
                  color: '#3B3634',
                }}
              >
                Choose a business, then choose where its money goes this quarter. The figures are examples.
                The way of thinking is how we work.
              </p>
            </div>
            <div className="tabs">
              <button type="button" className={v.bk0} onClick={v.bt0} aria-pressed={v.bo0}>
                A hospital
              </button>
              <button type="button" className={v.bk1} onClick={v.bt1} aria-pressed={v.bo1}>
                A school
              </button>
              <button type="button" className={v.bk2} onClick={v.bt2} aria-pressed={v.bo2}>
                A property developer
              </button>
              <button type="button" className={v.bk3} onClick={v.bt3} aria-pressed={v.bo3}>
                A manufacturer
              </button>
            </div>
            <div className="brd">
              <p className="say">{v.say}</p>
              <div className="nums" aria-live="polite">
                <div>
                  <b>{v.n0}</b>
                  <span>{v.l0}</span>
                </div>
                <div>
                  <b>{v.n1}</b>
                  <span>{v.l1}</span>
                </div>
                <div>
                  <b>{v.n2}</b>
                  <span>{v.l2}</span>
                </div>
                <div>
                  <b>{v.n3}</b>
                  <span>{v.l3}</span>
                </div>
              </div>
              <svg className="band" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">
                <path className="ba" fill="#2D2C2C" d="M0 0" />
                <path className="be" fill="#2D2C2C" d="M0 0" />
                <path
                  className="gh"
                  fill="none"
                  stroke="#8A8380"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                  vectorEffect="non-scaling-stroke"
                  opacity="0"
                  d="M0 0"
                />
              </svg>
              <p className="lg">{v.lg}</p>
              <div className="mv">
                <button type="button" className={v.mk0} onClick={v.mt0} aria-pressed={v.mo0}>
                  <span>{v.mn0}</span>
                  <i aria-hidden="true"></i>
                </button>
                <button type="button" className={v.mk1} onClick={v.mt1} aria-pressed={v.mo1}>
                  <span>{v.mn1}</span>
                  <i aria-hidden="true"></i>
                </button>
                <button type="button" className={v.mk2} onClick={v.mt2} aria-pressed={v.mo2}>
                  <span>{v.mn2}</span>
                  <i aria-hidden="true"></i>
                </button>
              </div>
              <div className="vd" aria-live="polite">
                <h3>{v.vh}</h3>
                <div>
                  <p>{v.vp}</p>
                  <button type="button" className={v.vlc} onClick={v.vgo}>
                    {v.vl}
                  </button>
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
            paddingTop: 'clamp(68px, 8.4vw, 124px)',
            paddingBottom: 'clamp(20px, 3vw, 44px)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '20px 72px',
              marginBottom: 'clamp(36px, 4.4vw, 60px)',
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
              Four questions we help you settle
            </h2>
            <p
              style={{
                flex: '1 1 300px',
                minWidth: '0',
                maxWidth: '420px',
                margin: '0 0 8px',
                textWrap: 'pretty',
                fontSize: 'var(--body)',
                lineHeight: '1.5',
                color: '#3B3634',
              }}
            >
              Most clients arrive with one of these. Open it to see how we approach it and what you have at
              the end.
            </p>
          </div>
          <div className="pzs">
            <button
              type="button"
              className={v.pk0}
              onClick={v.pt0}
              aria-expanded={v.po0}
              aria-controls="pz0"
              data-r="1"
              id="c-brand"
            >
              <span className="ph">
                <img
                  src={img('a-printed-page-headed-who-we-are-for-and-who-we-are-not.jpg')}
                  alt="A printed page headed: Who we are for, and who we are not"
                  loading="lazy"
                />
              </span>
              <span className="pn2">
                <b>Business and brand strategy</b>
                <svg viewBox="0 0 22 22" aria-hidden="true">
                  <path d="M1 11h20" />
                  <path className="v" d="M11 1v20" />
                </svg>
              </span>
              <span className="pl2">Who are we for, and why should they choose us?</span>
            </button>
            <div id="pz0" className={v.pq0} data-r="2">
              <p className="big">
                If five people in your company would describe it five ways, customers hear nothing clearly. We
                settle the customer you want most, the one reason they should pick you, and the work you will
                turn down.
              </p>
              <div>
                <h4>What you have afterwards</h4>
                <ul>
                  <li>One page that says who you serve and why they choose you</li>
                  <li>Which services to lead with, and which to drop</li>
                  <li>Wording that sales, the website and the adverts can share</li>
                </ul>
              </div>
              <div>
                <h4>When you need it</h4>
                <p>You grew by word of mouth, and the next customers you need have never heard of you.</p>
              </div>
            </div>
            <button
              type="button"
              className={v.pk1}
              onClick={v.pt1}
              aria-expanded={v.po1}
              aria-controls="pz1"
              data-r="1"
              id="c-reach"
            >
              <span className="ph">
                <img
                  src={img('a-printed-page-ranking-four-places-to-open-next-by-demand-and.jpg')}
                  alt="A printed page ranking four places to open next, by demand and by rivals"
                  loading="lazy"
                />
              </span>
              <span className="pn2">
                <b>Market reach</b>
                <svg viewBox="0 0 22 22" aria-hidden="true">
                  <path d="M1 11h20" />
                  <path className="v" d="M11 1v20" />
                </svg>
              </span>
              <span className="pl2">Where should we grow next, and where should we wait?</span>
            </button>
            <div id="pz1" className={v.pq1} data-r="2">
              <p className="big">
                A new city or a new kind of customer looks attractive until you count who is already there. We
                compare your options by demand, by rivals and by what it takes to be noticed.
              </p>
              <div>
                <h4>What you have afterwards</h4>
                <ul>
                  <li>Your options in order: first, next year, not now</li>
                  <li>What buyers there will compare you with</li>
                  <li>The steps and the budget for the first one</li>
                </ul>
              </div>
              <div>
                <h4>When you need it</h4>
                <p>
                  You are planning a branch, a product or a new country, and the decision still rests on a
                  feeling.
                </p>
              </div>
            </div>
            <button
              type="button"
              className={v.pk2}
              onClick={v.pt2}
              aria-expanded={v.po2}
              aria-controls="pz2"
              data-r="3"
              id="c-sales"
            >
              <span className="ph">
                <img
                  src={img('a-printed-page-listing-what-happens-after-someone-enquires-step.jpg')}
                  alt="A printed page listing what happens after someone enquires, step by step"
                  loading="lazy"
                />
              </span>
              <span className="pn2">
                <b>Digital and sales strategy</b>
                <svg viewBox="0 0 22 22" aria-hidden="true">
                  <path d="M1 11h20" />
                  <path className="v" d="M11 1v20" />
                </svg>
              </span>
              <span className="pl2">What should happen between the first click and the sale?</span>
            </button>
            <div id="pz2" className={v.pq2} data-r="4">
              <p className="big">
                Marketing brings people in and sales closes them. Most are lost in between, where nobody is in
                charge. We give every step an owner and a time limit.
              </p>
              <div>
                <h4>What you have afterwards</h4>
                <ul>
                  <li>The few channels worth paying for</li>
                  <li>A follow-up routine, with names and times</li>
                  <li>The numbers to look at each month</li>
                </ul>
              </div>
              <div>
                <h4>When you need it</h4>
                <p>Sales says the leads are poor, marketing says sales is slow, and both have a point.</p>
              </div>
            </div>
            <button
              type="button"
              className={v.pk3}
              onClick={v.pt3}
              aria-expanded={v.po3}
              aria-controls="pz3"
              data-r="3"
              id="c-audit"
            >
              <span className="ph">
                <img
                  src={img('a-printed-page-listing-five-leaks-the-most-expensive-first.jpg')}
                  alt="A printed page listing five leaks, the most expensive first"
                  loading="lazy"
                />
              </span>
              <span className="pn2">
                <b>Business audits</b>
                <svg viewBox="0 0 22 22" aria-hidden="true">
                  <path d="M1 11h20" />
                  <path className="v" d="M11 1v20" />
                </svg>
              </span>
              <span className="pl2">Where are we losing money without noticing?</span>
            </button>
            <div id="pz3" className={v.pq3} data-r="4">
              <p className="big">
                We go through your website, adverts, enquiries and follow-up the way a customer would. Then we
                rank what we find by what it costs you.
              </p>
              <div>
                <h4>What you have afterwards</h4>
                <ul>
                  <li>A list of leaks, the most expensive first</li>
                  <li>What to stop paying for</li>
                  <li>One fix you can start on straight away</li>
                </ul>
              </div>
              <div>
                <h4>When you need it</h4>
                <p>You spend every month and cannot say which part of it works.</p>
              </div>
            </div>
          </div>
        </section>
        <div className="dk">
          <section
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: 'clamp(68px, 8.4vw, 124px)',
              paddingBottom: 'clamp(68px, 8.4vw, 124px)',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '20px 72px',
                marginBottom: 'clamp(36px, 4.4vw, 60px)',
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
                You leave with a plan of action
              </h2>
              <p
                style={{
                  flex: '1 1 300px',
                  minWidth: '0',
                  maxWidth: '420px',
                  margin: '0 0 8px',
                  textWrap: 'pretty',
                  fontSize: 'var(--body)',
                  lineHeight: '1.5',
                  color: '#EDE9E6',
                }}
              >
                It takes the form that solves the problem. What to do first, who does it, by when, and what to
                stop.
              </p>
            </div>
            <div className="f3">
              <div>
                <h3>A report</h3>
                <b>When people disagree about the facts</b>
                <p>
                  What we found, what it is costing you and what to do first, with the evidence beside each
                  point.
                </p>
              </div>
              <div>
                <h3>A 90-day plan</h3>
                <b>When you know the problem and need it moving</b>
                <p>A few moves in the right order. Each one has an owner, a date and one number to watch.</p>
              </div>
              <div>
                <h3>A workshop</h3>
                <b>When the leaders want different things</b>
                <p>
                  Everyone who has to agree, in one room, with the facts on the table. It ends with a decision
                  and names beside it.
                </p>
              </div>
            </div>
            <div className="dn">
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
                Then we do the work.
              </h2>
              <ul>
                <li>
                  100+ full-time people to build the campaigns, websites and software your plan calls for.
                </li>
                <li>One account manager, so you are never passed between teams.</li>
                <li>A report every month: what moved, and what did not.</li>
                <li>Nothing is spent without your written approval.</li>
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
            paddingTop: 'clamp(68px, 8.4vw, 124px)',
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
              marginBottom: 'clamp(36px, 4.4vw, 60px)',
            }}
          >
            Before you ask
          </h2>
          <ul className="ft2">
            <li>
              <h3>Will you only recommend what you sell?</h3>
              <p>
                No. Sometimes the right move is to stop something, or to change how the phone is answered. If
                that is the answer, the plan says so.
              </p>
            </li>
            <li>
              <h3>Who should be involved from our side?</h3>
              <p>
                The person who can say yes, and the people who speak to customers every day. They often know
                where the problem is.
              </p>
            </li>
            <li>
              <h3>How long does it take?</h3>
              <p>It depends on the size of the question. We agree the dates with you before we start.</p>
            </li>
            <li>
              <h3>Is the free audit the same as a business audit?</h3>
              <p>
                No. The free audit looks at your website and social media. A business audit goes further, into
                enquiries, follow-up and sales.
              </p>
            </li>
            <li>
              <h3>Which businesses do you work with?</h3>
              <p>Mid-sized and growing ones, in India, the United States, the UAE, Singapore and Malaysia.</p>
            </li>
            <li>
              <h3>What does it cost?</h3>
              <p>It depends on the problem. Talk to us and we will quote for exactly that.</p>
            </li>
          </ul>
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
              <img src={img('model-dairy-2.png')} alt="Model Dairy" />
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
            <Link to={PATHS.branding}>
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
                Marketing and branding
              </span>
              <span
                style={{ display: 'block', marginTop: '10px', fontSize: 'var(--body)', lineHeight: '1.5' }}
              >
                When people need to find you and remember you.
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
                When the work needs better software behind it.
              </span>
            </Link>
          </div>
        </section>
        <section
          id="contact"
          className="sg"
          data-d={imgs(
            'business-strategy-consulting-2.jpg',
            'business-strategy-consulting-3.jpg',
            'business-strategy-consulting-4.jpg',
            'business-strategy-consulting-5.jpg',
          )}
          data-m={img('business-strategy-consulting-6.jpg')}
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
            <p>One block out of place can tilt everything above it. Find yours with a free audit.</p>
            <div className="bt">
              <Link
                to={PATHS.audit}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: '54px',
                  padding: '0 28px',
                  boxSizing: 'border-box',
                  background: '#962D28',
                  color: '#FFFFFF',
                  border: '1px solid #962D28',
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
              src={img('a-stone-building-tilted-by-one-red-block-that-sits-too-high.jpg')}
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
