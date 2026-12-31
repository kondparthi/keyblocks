import { Link } from 'react-router';
import { PATHS } from '../routes.js';
import { img, imgs } from '../lib/images.js';
import SitePage from '../components/SitePage.jsx';
import PageStyles from '../components/PageStyles.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import FloatingActions from '../components/FloatingActions.jsx';
import css from '../styles/Services.css?inline';

export default class Services extends SitePage {
  state = { tz: -1, sv: 0, o: 0, f: {}, b: 0, m: -1, pz: -1 };
  componentDidMount() {
    const r = document.getElementById('top');
    this.offS = this.stg(r);
    this.offF = this.flo(r);
    this.offM = this.mnu(r);
    this.offP = this.play(r.querySelector('.str'));
    this.offT = this.tplay(r.querySelector('.tek'));
    this.offB = this.bplay(r.querySelector('.brn'));
    this.offC = this.card(r);
  }
  componentWillUnmount() {
    [this.offS, this.offF, this.offM, this.offC, this.offP, this.offT, this.offB].forEach((f) => f && f());
  }
  svals() {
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
      this.gosv('c-' + ['brand', 'reach', 'sales', 'audit'][d.s]);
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
  renderVals() {
    const v = this.svals(),
      t = this.tvals(),
      b = this.bvals();
    for (const k in t) v['t_' + k] = t[k];
    for (const k in b) v['b_' + k] = b[k];
    return v;
  }
  tvals() {
    const v = {};
    for (let i = 0; i < 6; i++) {
      const on = this.state.tz === i;
      v['pk' + i] = on ? 'pz on' : 'pz';
      v['pq' + i] = on ? 'pzd on' : 'pzd';
      v['po' + i] = on;
      v['pt' + i] = () => this.setState((s) => ({ tz: s.tz === i ? -1 : i }));
      v['go' + i] = () => {
        this.gosv('c-' + ['web', 'shop', 'app', 'crm', 'link', 'bot'][i]);
      };
    }
    return v;
  }
  trun(st) {
    if (!st) return;
    const S = [
      {
        k: 'ad',
        l: 'Google and Meta ads',
        m: 'Health check, near me',
        n: 'Ananya R.',
        i: 'AR',
        s: 'Health check enquiry',
        o: 'Front desk',
        f: 'Reminder set for Friday',
        d: 'Saturday, 10:30 am',
        w: 'Added to the calendar',
        r: [
          ['ad', 'Enquiry received', 'Google Ads'],
          ['call', 'Call answered, questions noted', 'Route Push'],
          ['wa', 'Package details sent', 'WhatsApp'],
          ['cal', 'Appointment booked', 'Front desk'],
        ],
      },
      {
        k: 'wa',
        l: 'WhatsApp',
        m: 'Is Class 6 admission open?',
        n: 'Suresh K.',
        i: 'SK',
        s: 'School admission enquiry',
        o: 'Admissions desk',
        f: 'Reminder set for Monday',
        d: 'Tuesday, 11:00 am',
        w: 'Added to the calendar',
        r: [
          ['wa', 'Asked about Class 6', 'WhatsApp'],
          ['bot', 'Fees and timings sent', 'AI chatbot'],
          ['person', 'Counsellor called back', 'Admissions desk'],
          ['cal', 'Campus visit booked', 'Admissions desk'],
        ],
      },
      {
        k: 'call',
        l: 'Phone calls',
        m: 'Asking about a 3 BHK',
        n: 'Farah S.',
        i: 'FS',
        s: 'New home enquiry',
        o: 'Sales team',
        f: 'Reminder set for Thursday',
        d: 'Saturday, 9:30 am',
        w: 'Added to the calendar',
        r: [
          ['call', 'Call answered, needs noted', 'Route Push'],
          ['wa', 'Floor plan sent', 'WhatsApp'],
          ['doc', 'Quotation sent', 'Keystone CRM'],
          ['cal', 'Site visit booked', 'Sales team'],
        ],
      },
      {
        k: 'web',
        l: 'Website',
        m: 'Form: 40 office chairs',
        n: 'Vikram T.',
        i: 'VT',
        s: 'Bulk order enquiry',
        o: 'Accounts team',
        f: 'Reminder set for Wednesday',
        d: 'Delivery on Monday',
        w: 'Added to the calendar',
        r: [
          ['web', 'Form received', 'Website'],
          ['person', 'Owner assigned', 'Keystone CRM'],
          ['doc', 'Quotation sent', 'Email'],
          ['cal', 'Order confirmed', 'Accounts team'],
        ],
      },
    ];
    const q = (s) => st.querySelector(s),
      qa = (s) => [...st.querySelectorAll(s)],
      off = [];
    const on = (e, v, f) => {
      e.addEventListener(v, f);
      off.push(() => e.removeEventListener(v, f));
    };
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const src = qa('.ts'),
      rows = qa('.tr'),
      seg = qa('.tseg li'),
      outs = qa('.to'),
      wi = [...qa('.tw')[0].querySelectorAll('.pu')],
      wo = [...qa('.tw')[1].querySelectorAll('.pu')],
      done = q('.tdone');
    let ts = [],
      cur = 0,
      held = false,
      timer = 0;
    const clear = () => {
      ts.forEach(clearTimeout);
      ts = [];
      clearTimeout(timer);
    };
    const later = (f, ms) => ts.push(setTimeout(f, ms));
    const pulse = (p) => {
      p.classList.remove('go');
      p.getBoundingClientRect();
      p.classList.add('go');
    };
    const fill = (i) => {
      const d = S[i];
      cur = i;
      src.forEach((b, j) => {
        b.classList.toggle('on', j === i);
        b.setAttribute('aria-pressed', j === i);
      });
      q('.tav').textContent = d.i;
      q('.tnm').textContent = d.n;
      q('.tsb').textContent = d.s;
      q('.own i').textContent = d.o[0];
      q('.own span').textContent = d.o;
      q('.fol span').textContent = d.f;
      done.querySelector('b').textContent = d.d;
      done.querySelector('span').textContent = d.w;
      rows.forEach((r, j) => {
        const [k, t, w] = d.r[j];
        r.replaceChild(q('.tics [data-k=' + k + '] .ti').cloneNode(true), r.querySelector('.ti'));
        r.querySelector('b').textContent = t;
        r.querySelector('em').textContent = w;
      });
    };
    const step = (j, v) => {
      rows[j].classList.toggle('on', v);
      seg[j].classList.toggle('on', v);
      outs[j].classList.toggle('on', v);
      if (j === 3) done.classList.toggle('on', v);
    };
    const play = (i, next) => {
      clear();
      if (calm) {
        fill(i);
        return;
      }
      [0, 1, 2, 3].forEach((j) => step(j, false));
      later(() => {
        fill(i);
        pulse(wi[i]);
      }, 180);
      [0, 1, 2, 3].forEach((j) =>
        later(
          () => {
            step(j, true);
            pulse(wo[j]);
          },
          850 + j * 720,
        ),
      );
      if (next) timer = setTimeout(next, 6800);
    };
    let n = 0;
    const tour = () => {
      if (held) return;
      n++;
      play(n % 4, n < 4 ? tour : null);
    };
    src.forEach((b, i) => {
      on(b, 'pointerenter', (e) => {
        if (e.pointerType === 'mouse' && !(held && cur === i)) {
          held = true;
          play(i);
        }
      });
      on(b, 'click', (e) => {
        if (e.detail && held && cur === i && matchMedia('(hover: hover)').matches) return;
        held = true;
        play(i);
      });
    });
    let raf = 0,
      x = 0,
      y = 0,
      tx = 0,
      ty = 0;
    const move = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      st.style.setProperty('--x', x.toFixed(3));
      st.style.setProperty('--y', y.toFixed(3));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.003 ? requestAnimationFrame(move) : 0;
    };
    const aim = (a, b) => {
      tx = a;
      ty = b;
      if (!raf) raf = requestAnimationFrame(move);
    };
    if (!calm) {
      on(st, 'pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const r = st.getBoundingClientRect(),
          a = (e.clientX - r.left) / r.width,
          b = (e.clientY - r.top) / r.height;
        st.style.setProperty('--mx', (a * 100).toFixed(1) + '%');
        st.style.setProperty('--my', (b * 100).toFixed(1) + '%');
        aim(a * 2 - 1, b * 2 - 1);
      });
      on(st, 'pointerleave', () => aim(0, 0));
      const o = new IntersectionObserver(
        (e) => {
          if (e.some((v) => v.isIntersecting)) {
            o.disconnect();
            if (!held) play(0, tour);
          }
        },
        { threshold: innerWidth < 900 ? 0.3 : 0.45 },
      );
      o.observe(st);
      off.push(() => o.disconnect());
    }
    return () => {
      clear();
      cancelAnimationFrame(raf);
      off.forEach((f) => f());
    };
  }
  tplay(root) {
    const a = this.trun(root.querySelector('.tst')),
      b = this.tcir(root.querySelector('.cir'), root),
      h = () => {
        const i = ['c-web', 'c-shop', 'c-app', 'c-crm', 'c-link', 'c-bot'].indexOf(location.hash.slice(1));
        if (i >= 0) {
          this.setState({ tz: i });
          setTimeout(() => document.getElementById(location.hash.slice(1)).scrollIntoView(), 80);
        }
      };
    h();
    addEventListener('hashchange', h);
    return () => {
      removeEventListener('hashchange', h);
      a && a();
      b && b();
    };
  }
  tcir(box, root) {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches,
      small = innerWidth < 900,
      K = ['web', 'shop', 'app', 'crm', 'link', 'bot'],
      PT = {
        d: {
          web: [
            [0.2891, 0.4378],
            [0.2946, 0.4445],
            [0.3001, 0.4517],
            [0.3055, 0.4589],
            [0.311, 0.4661],
            [0.3165, 0.4734],
            [0.322, 0.4807],
            [0.3222, 0.4908],
            [0.3215, 0.5013],
            [0.3208, 0.5119],
            [0.3201, 0.5225],
            [0.3195, 0.5333],
            [0.3231, 0.5419],
            [0.3288, 0.5496],
            [0.3345, 0.5574],
            [0.3402, 0.5651],
            [0.346, 0.5729],
            [0.3518, 0.5808],
            [0.3595, 0.5839],
            [0.3683, 0.5839],
            [0.3772, 0.5839],
            [0.386, 0.5839],
            [0.3948, 0.5839],
            [0.4036, 0.5839],
            [0.4125, 0.5839],
          ],
          shop: [
            [0.2481, 0.7848],
            [0.257, 0.7848],
            [0.2652, 0.7823],
            [0.2721, 0.7739],
            [0.2789, 0.7655],
            [0.2857, 0.7572],
            [0.2924, 0.7489],
            [0.2991, 0.7407],
            [0.3058, 0.7325],
            [0.3076, 0.7216],
            [0.3083, 0.7101],
            [0.3122, 0.7006],
            [0.3187, 0.6926],
            [0.3252, 0.6847],
            [0.3317, 0.6768],
            [0.3382, 0.6689],
            [0.3446, 0.6611],
            [0.3511, 0.6538],
            [0.3596, 0.6538],
            [0.368, 0.6538],
            [0.3765, 0.6538],
            [0.385, 0.6538],
            [0.3934, 0.6538],
            [0.4019, 0.6538],
            [0.4104, 0.6538],
          ],
          app: [
            [0.4244, 0.3887],
            [0.4242, 0.3947],
            [0.424, 0.4007],
            [0.4239, 0.4067],
            [0.4237, 0.4127],
            [0.4267, 0.4173],
            [0.4302, 0.4216],
            [0.4337, 0.4259],
            [0.4372, 0.4302],
            [0.4408, 0.4345],
            [0.4443, 0.4389],
            [0.4478, 0.4433],
            [0.4515, 0.4474],
            [0.455, 0.4518],
            [0.4586, 0.4562],
            [0.4622, 0.4606],
            [0.4658, 0.4651],
            [0.4694, 0.4695],
            [0.4731, 0.474],
            [0.4767, 0.4785],
            [0.4791, 0.4836],
            [0.4791, 0.49],
            [0.479, 0.4964],
            [0.479, 0.5028],
            [0.4789, 0.5093],
          ],
          crm: [
            [0.7098, 0.4225],
            [0.7039, 0.4295],
            [0.6981, 0.4371],
            [0.6924, 0.4447],
            [0.6865, 0.4523],
            [0.6807, 0.46],
            [0.6764, 0.4685],
            [0.6771, 0.4795],
            [0.6778, 0.4906],
            [0.6785, 0.5018],
            [0.6793, 0.513],
            [0.68, 0.5244],
            [0.6807, 0.5358],
            [0.6752, 0.5442],
            [0.6692, 0.5524],
            [0.6631, 0.5607],
            [0.6569, 0.569],
            [0.6508, 0.5773],
            [0.6439, 0.5839],
            [0.6345, 0.5839],
            [0.6251, 0.5839],
            [0.6157, 0.5839],
            [0.6063, 0.5839],
            [0.5969, 0.5839],
            [0.5875, 0.5839],
          ],
          link: [
            [0.5761, 0.8251],
            [0.576, 0.8201],
            [0.5753, 0.8154],
            [0.5726, 0.8118],
            [0.5699, 0.8083],
            [0.5672, 0.8047],
            [0.5645, 0.8012],
            [0.5619, 0.7977],
            [0.5592, 0.7942],
            [0.5566, 0.7907],
            [0.5539, 0.7872],
            [0.5513, 0.7837],
            [0.5486, 0.7805],
            [0.546, 0.777],
            [0.5433, 0.7735],
            [0.5407, 0.7701],
            [0.5381, 0.7666],
            [0.5355, 0.7632],
            [0.5329, 0.7597],
            [0.5303, 0.7563],
            [0.5277, 0.7529],
            [0.5252, 0.7495],
            [0.5228, 0.7459],
            [0.5228, 0.7411],
            [0.5227, 0.7363],
          ],
          bot: [
            [0.7467, 0.7926],
            [0.7379, 0.7926],
            [0.7309, 0.7845],
            [0.724, 0.7761],
            [0.7172, 0.7677],
            [0.7104, 0.7594],
            [0.7037, 0.7511],
            [0.697, 0.7429],
            [0.6931, 0.7331],
            [0.6924, 0.7216],
            [0.6917, 0.7101],
            [0.6878, 0.7006],
            [0.6813, 0.6926],
            [0.6748, 0.6847],
            [0.6683, 0.6768],
            [0.6618, 0.6689],
            [0.6554, 0.6611],
            [0.6489, 0.6538],
            [0.6404, 0.6538],
            [0.632, 0.6538],
            [0.6235, 0.6538],
            [0.615, 0.6538],
            [0.6066, 0.6538],
            [0.5981, 0.6538],
            [0.5896, 0.6538],
          ],
        },
        p: {
          web: [
            [0.3244, 0.3502],
            [0.3383, 0.358],
            [0.3523, 0.3659],
            [0.3687, 0.3708],
            [0.3891, 0.3708],
            [0.4095, 0.3708],
            [0.4243, 0.3781],
            [0.4386, 0.3861],
            [0.4529, 0.394],
            [0.4674, 0.402],
            [0.4756, 0.4115],
            [0.4756, 0.423],
            [0.4755, 0.4345],
            [0.4754, 0.4462],
            [0.4753, 0.4579],
            [0.4752, 0.4697],
            [0.4751, 0.4815],
            [0.475, 0.4935],
            [0.475, 0.5055],
            [0.4749, 0.5177],
            [0.4748, 0.5299],
            [0.4747, 0.5422],
            [0.4746, 0.5546],
            [0.4745, 0.5671],
            [0.4744, 0.5796],
          ],
          shop: [
            [0.3114, 0.5406],
            [0.3149, 0.5427],
            [0.3185, 0.5448],
            [0.3221, 0.5469],
            [0.3256, 0.549],
            [0.3292, 0.5512],
            [0.3328, 0.5533],
            [0.3364, 0.5554],
            [0.34, 0.5576],
            [0.3436, 0.5597],
            [0.3472, 0.5618],
            [0.351, 0.5637],
            [0.3562, 0.5637],
            [0.3614, 0.5637],
            [0.3667, 0.5637],
            [0.3719, 0.5637],
            [0.3771, 0.5637],
            [0.3817, 0.5646],
            [0.3853, 0.5667],
            [0.3889, 0.5689],
            [0.3926, 0.571],
            [0.3962, 0.5732],
            [0.3999, 0.5753],
            [0.4035, 0.5775],
            [0.4072, 0.5796],
          ],
          app: [
            [0.7004, 0.3205],
            [0.7012, 0.3329],
            [0.6894, 0.3425],
            [0.6736, 0.3513],
            [0.6578, 0.3602],
            [0.6418, 0.3691],
            [0.62, 0.3708],
            [0.5969, 0.3708],
            [0.5783, 0.3767],
            [0.562, 0.3857],
            [0.5457, 0.3948],
            [0.5293, 0.4039],
            [0.5244, 0.4157],
            [0.5245, 0.4288],
            [0.5246, 0.442],
            [0.5247, 0.4552],
            [0.5248, 0.4686],
            [0.5249, 0.4821],
            [0.525, 0.4957],
            [0.5251, 0.5094],
            [0.5252, 0.5232],
            [0.5253, 0.5372],
            [0.5254, 0.5512],
            [0.5255, 0.5654],
            [0.5256, 0.5796],
          ],
          crm: [
            [0.6933, 0.5378],
            [0.6896, 0.54],
            [0.6858, 0.5422],
            [0.6821, 0.5445],
            [0.6783, 0.5467],
            [0.6745, 0.5489],
            [0.6708, 0.5512],
            [0.667, 0.5534],
            [0.6632, 0.5557],
            [0.6594, 0.5579],
            [0.6556, 0.5602],
            [0.6518, 0.5624],
            [0.6472, 0.5637],
            [0.6417, 0.5637],
            [0.6362, 0.5637],
            [0.6307, 0.5637],
            [0.6252, 0.5637],
            [0.6197, 0.5637],
            [0.6159, 0.566],
            [0.6121, 0.5683],
            [0.6082, 0.5705],
            [0.6044, 0.5728],
            [0.6005, 0.5751],
            [0.5967, 0.5774],
            [0.5928, 0.5796],
          ],
          link: [
            [0.2972, 0.8006],
            [0.3022, 0.7976],
            [0.3073, 0.7945],
            [0.3123, 0.7915],
            [0.3173, 0.7885],
            [0.3223, 0.7856],
            [0.3273, 0.7826],
            [0.3329, 0.7806],
            [0.3398, 0.7806],
            [0.3466, 0.7806],
            [0.3535, 0.7806],
            [0.3603, 0.7806],
            [0.3672, 0.7806],
            [0.374, 0.7806],
            [0.3809, 0.7806],
            [0.3878, 0.7806],
            [0.3943, 0.7801],
            [0.3992, 0.7772],
            [0.4042, 0.7742],
            [0.4091, 0.7712],
            [0.414, 0.7683],
            [0.4189, 0.7653],
            [0.4238, 0.7623],
            [0.4286, 0.7594],
            [0.4335, 0.7564],
          ],
          bot: [
            [0.6866, 0.7909],
            [0.6823, 0.7883],
            [0.678, 0.7857],
            [0.6736, 0.7831],
            [0.6693, 0.7806],
            [0.6633, 0.7806],
            [0.6574, 0.7806],
            [0.6514, 0.7806],
            [0.6455, 0.7806],
            [0.6396, 0.7806],
            [0.6336, 0.7806],
            [0.6277, 0.7806],
            [0.6218, 0.7806],
            [0.6158, 0.7806],
            [0.6099, 0.7806],
            [0.6047, 0.7795],
            [0.6004, 0.7769],
            [0.5961, 0.7744],
            [0.5919, 0.7718],
            [0.5876, 0.7692],
            [0.5834, 0.7667],
            [0.5792, 0.7641],
            [0.5749, 0.7615],
            [0.5707, 0.759],
            [0.5665, 0.7564],
          ],
        },
      }[small ? 'p' : 'd'],
      tb = [...box.querySelectorAll('.tb')],
      ol = [...root.querySelectorAll('.ol')],
      cv = box.querySelector('canvas'),
      off = [];
    const say = (i) => {
      tb.forEach((e, j) => e.classList.toggle('on', j === i));
      ol.forEach((e, j) => e.classList.toggle('on', j === i));
    };
    say(0);
    let cur = 0;
    const ob = root.querySelector('.oln'),
      go = () => tb[cur].click();
    ob.addEventListener('click', go);
    off.push(() => ob.removeEventListener('click', go));
    if (calm) return () => off.forEach((f) => f());
    const gl = cv.getContext('webgl', { alpha: false, antialias: false, preserveDrawingBuffer: true });
    if (!gl) return () => {};
    cv.width = small ? 900 : 2200;
    cv.height = small ? 1160 : 940;
    const sh = (t, s) => {
        const o = gl.createShader(t);
        gl.shaderSource(o, s);
        gl.compileShader(o);
        return o;
      },
      pg = gl.createProgram();
    gl.attachShader(
      pg,
      sh(
        gl.VERTEX_SHADER,
        'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}',
      ),
    );
    gl.attachShader(
      pg,
      sh(
        gl.FRAGMENT_SHADER,
        'precision highp float;varying vec2 v;uniform sampler2D b,h,g0,g1,g2,g3,g4,g5;uniform vec3 w[6];uniform float hw,asp;uniform vec3 p;vec3 q(vec3 c){return c*c;}void main(){vec3 c=pow(texture2D(b,v).rgb,vec3(2.2));vec3 s0=q(texture2D(g0,v).rgb),s1=q(texture2D(g1,v).rgb),s2=q(texture2D(g2,v).rgb),s3=q(texture2D(g3,v).rgb),s4=q(texture2D(g4,v).rgb),s5=q(texture2D(g5,v).rgb);float A=dot(s0,w[0])+dot(s1,w[1])+dot(s2,w[2])+dot(s3,w[3])+dot(s4,w[4])+dot(s5,w[5]);float ln=s0.y+s0.z+s1.y+s1.z+s2.y+s2.z+s3.y+s3.z+s4.y+s4.z+s5.y+s5.z,al=ln+s0.x+s1.x+s2.x+s3.x+s4.x+s5.x;vec2 d=(v-p.xy)*vec2(asp,1.);float r=dot(d,d);float H=q(texture2D(h,v).rgb).r,Ac=min(A,1.),L=min(1.,Ac+H*hw),R=min(al,1.)*(1.-min(1.,(Ac+H)*3.));c=c*(1.-.85*L)+R*vec3(.075,.068,.062)+min(1.,Ac+H*hw)*vec3(.60,.0076,.013)+p.z*vec3(.75,.01,.014)*(ln*.9*exp(-r*900.));gl_FragColor=vec4(pow(min(c,1.),vec3(1./2.2)),1.);}',
      ),
    );
    gl.linkProgram(pg);
    if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) return () => {};
    gl.useProgram(pg);
    gl.viewport(0, 0, cv.width, cv.height);
    const bf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const la = gl.getAttribLocation(pg, 'a');
    gl.enableVertexAttribArray(la);
    gl.vertexAttribPointer(la, 2, gl.FLOAT, false, 0, 0);
    const U = (n) => gl.getUniformLocation(pg, n),
      uw = U('w[0]'),
      uh = U('hw'),
      up = U('p');
    gl.uniform1f(U('asp'), cv.width / cv.height);
    const names = ['b', 'g0', 'g1', 'g2', 'g3', 'g4', 'g5', 'h'],
      urls = box.dataset[small ? 'm' : 'd'].split(' ');
    let got = 0,
      dead = false;
    const w = new Float32Array(18),
      t = new Float32Array(18),
      pt = [0, 0, 0];
    let hw = 0.55,
      ht = 0.55,
      raf = 0,
      seen = false,
      clk = 0,
      last = 0,
      hold = false;
    const REST = 0,
      ease = (x) => x * x * (3 - 2 * x);
    const frame = (now) => {
      raf = 0;
      if (dead || !seen || got < 8) return;
      const dt = Math.min(60, now - last || 16);
      last = now;
      clk += dt;
      if (clk > 5200 && !hold) {
        cur = (cur + 1) % 6;
        clk = 0;
        say(cur);
      }
      for (let i = 0; i < 18; i++) t[i] = REST;
      ht = 0.55;
      const c = cur * 3;
      pt[2] = 0;
      if (clk > 100) t[c] = 1;
      const run = (clk - 650) / 1250;
      if (run > 0) {
        const e = ease(Math.min(1, run));
        if (e > 0.1) t[c + 1] = 1;
        if (e > 0.55) t[c + 2] = 1;
        const L = PT[K[cur]],
          x = e * (L.length - 1),
          k = Math.min(L.length - 2, Math.floor(x)),
          f = x - k;
        pt[0] = L[k][0] + (L[k + 1][0] - L[k][0]) * f;
        pt[1] = L[k][1] + (L[k + 1][1] - L[k][1]) * f;
        pt[2] = run < 1 ? 1 : Math.max(0, 1 - (run - 1) * 3);
        if (run > 0.97) ht = 1;
      }
      for (let i = 0; i < 18; i++) w[i] += (t[i] - w[i]) * Math.min(1, dt * (t[i] > w[i] ? 0.0075 : 0.0035));
      hw += (ht - hw) * Math.min(1, dt * (ht > hw ? 0.008 : 0.0025));
      gl.uniform3fv(uw, w);
      gl.uniform1f(uh, hw);
      gl.uniform3f(up, pt[0], pt[1], pt[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      box.classList.add('live');
      raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (!raf && seen && got === 8) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };
    const load = () =>
      urls.forEach((s, i) => {
        const m = new Image();
        m.onload = () => {
          if (dead) return;
          const x = gl.createTexture();
          gl.activeTexture(gl.TEXTURE0 + i);
          gl.bindTexture(gl.TEXTURE_2D, x);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
          try {
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, m);
          } catch (e) {
            dead = true;
            return;
          }
          gl.uniform1i(U(names[i]), i);
          got++;
          wake();
        };
        m.src = s;
      });
    load();
    const pick = (i) => {
        if (cur !== i) {
          cur = i;
          clk = 0;
          say(i);
        }
      },
      on = (e, n, f) => {
        e.addEventListener(n, f);
        off.push(() => e.removeEventListener(n, f));
      };
    tb.forEach((e, i) => {
      on(e, 'pointerenter', () => {
        hold = true;
        pick(i);
      });
      on(e, 'pointerleave', () => {
        hold = false;
        clk = Math.max(clk, 2600);
      });
      on(e, 'focus', () => pick(i));
    });
    on(box, 'pointermove', (e) => {
      if (e.pointerType !== 'mouse' || e.target.closest('.tb')) return;
      const r = box.getBoundingClientRect(),
        x = (e.clientX - r.left) / r.width,
        y = (e.clientY - r.top) / r.height;
      let b = -1,
        m = 0.014;
      K.forEach((k, i) => {
        const q = box.dataset['c' + k] || '';
        const o = tb[i].getBoundingClientRect(),
          ox = (o.left + o.width / 2 - r.left) / r.width,
          oy = (o.bottom - r.top) / r.height + 0.13,
          d = (x - ox) ** 2 + ((y - oy) * 0.52) ** 2;
        if (d < m) {
          m = d;
          b = i;
        }
      });
      hold = b >= 0;
      if (b >= 0) pick(b);
    });
    on(box, 'pointerleave', () => {
      hold = false;
    });
    const io = new IntersectionObserver(
      (e) => {
        seen = e[e.length - 1].isIntersecting;
        wake();
      },
      { rootMargin: '80px' },
    );
    io.observe(box);
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      off.forEach((f) => f());
      const x = gl.getExtension('WEBGL_lose_context');
      if (x) x.loseContext();
    };
  }
  bvals() {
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
  bplay(root) {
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
        const io = new IntersectionObserver(
          (es) => {
            if (es.some((e) => e.isIntersecting)) {
              io.disconnect();
              lit();
            }
          },
          { threshold: 0.25 },
        );
        io.observe(h);
        off.push(() => io.disconnect());
      },
      lit = () => {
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
    return () => {};
  }
  gosv(k) {
    const e = document.querySelector('.svl a[data-card="' + k + '"]');
    if (e) e.click();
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
        <div className="str">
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
                <h1
                  className="svh"
                  style={{ margin: '0 0 18px', fontSize: 'var(--body)', fontWeight: '600', color: '#171413' }}
                >
                  Our services
                </h1>
                <h2 className="h1x">
                  <span>{'Growth stalls '}</span>
                  <span>{'for one reason '}</span>
                  <span>at a time.</span>
                </h2>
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
            className="svl"
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
            }}
          >
            <h3>Four questions we help you settle.</h3>
            <ul>
              <li>
                <Link to={PATHS.strategy} data-card="c-brand">
                  <b>Business and brand strategy</b>
                  <span>Who are we for, and why should they choose us?</span>
                </Link>
              </li>
              <li>
                <Link to={PATHS.strategy} data-card="c-reach">
                  <b>Market reach</b>
                  <span>Where should we grow next, and where should we wait?</span>
                </Link>
              </li>
              <li>
                <Link to={PATHS.strategy} data-card="c-sales">
                  <b>Digital and sales strategy</b>
                  <span>What should happen between the first click and the sale?</span>
                </Link>
              </li>
              <li>
                <Link to={PATHS.strategy} data-card="c-audit">
                  <b>Business audits</b>
                  <span>Where are we losing money without noticing?</span>
                </Link>
              </li>
            </ul>
            <Link className="mo" to={PATHS.strategy}>
              See the full strategy page
            </Link>
          </section>
        </div>
        <div className="tek">
          <div className="dk hr">
            <section
              className="hh"
              style={{
                maxWidth: '1320px',
                margin: '0 auto',
                paddingLeft: 'clamp(20px, 4.6vw, 64px)',
                paddingRight: 'clamp(20px, 4.6vw, 64px)',
                boxSizing: 'border-box',
                position: 'relative',
                zIndex: '3',
              }}
            >
              <div className="hc">
                <p
                  style={{ margin: '0 0 18px', fontSize: 'var(--body)', fontWeight: '600', color: '#FFFFFF' }}
                >
                  <Link to={PATHS.services} style={{ color: 'inherit', textUnderlineOffset: '4px' }}>
                    Services
                  </Link>
                  {' / Technology'}
                </p>
              </div>
              <h2
                className="h1x"
                style={{ fontFamily: 'Newsreader, Georgia, serif', fontWeight: '400', margin: '0' }}
              >
                Every part of your
                <br />
                business, connected.
              </h2>
            </section>
            <div
              className="cir clip"
              data-d={imgs(
                'website-app-crm-development.jpg',
                'website-app-crm-development-2.jpg',
                'website-app-crm-development-3.jpg',
                'website-app-crm-development-4.jpg',
                'website-app-crm-development-5.jpg',
                'website-app-crm-development-6.jpg',
                'website-app-crm-development-7.jpg',
                'website-app-crm-development-8.jpg',
              )}
              data-m={imgs(
                'website-app-crm-development-9.jpg',
                'website-app-crm-development-10.jpg',
                'website-app-crm-development-11.jpg',
                'website-app-crm-development-12.jpg',
                'website-app-crm-development-13.jpg',
                'website-app-crm-development-14.jpg',
                'website-app-crm-development-15.jpg',
                'website-app-crm-development-16.jpg',
              )}
            >
              <picture>
                <source media="(max-width: 899px)" srcSet={img('website-app-crm-development-17.jpg')} />
                <img
                  src={img('a-laptop-showing-a-website-a-tablet-showing-an-online-store-two.jpg')}
                  alt="A laptop showing a website, a tablet showing an online store, two phone apps, a CRM on a monitor, a chatbot conversation and icons for WhatsApp, Google, email and a spreadsheet, each joined by a line of red light to a central block that carries the Keyblocks K"
                />
              </picture>
              <canvas aria-hidden="true"></canvas>
              <div className="tbs">
                <button
                  type="button"
                  className="tb"
                  data-k="web"
                  style={{ '--dx': '19%', '--dy': '10.5%', '--px': '29%', '--py': '8%' }}
                  onClick={v.t_go0}
                >
                  Websites
                </button>
                <button
                  type="button"
                  className="tb"
                  data-k="shop"
                  style={{ '--dx': '14.5%', '--dy': '92.5%', '--px': '17%', '--py': '56.5%' }}
                  onClick={v.t_go1}
                >
                  Online stores
                </button>
                <button
                  type="button"
                  className="tb"
                  data-k="app"
                  style={{ '--dx': '55.5%', '--dy': '20%', '--px': '70%', '--py': '8%' }}
                  onClick={v.t_go2}
                >
                  Applications
                </button>
                <button
                  type="button"
                  className="tb"
                  data-k="crm"
                  style={{ '--dx': '81.5%', '--dy': '10.5%', '--px': '87%', '--py': '56.5%' }}
                  onClick={v.t_go3}
                >
                  CRM
                </button>
                <button
                  type="button"
                  className="tb"
                  data-k="link"
                  style={{ '--dx': '38.5%', '--dy': '92%', '--px': '25%', '--py': '94.6%' }}
                  onClick={v.t_go4}
                >
                  Integrations
                </button>
                <button
                  type="button"
                  className="tb"
                  data-k="bot"
                  style={{ '--dx': '85%', '--dy': '92.5%', '--px': '73.5%', '--py': '94.6%' }}
                  onClick={v.t_go5}
                >
                  AI and automation
                </button>
              </div>
            </div>
            <section
              className="olr"
              style={{
                maxWidth: '1320px',
                margin: '0 auto',
                paddingLeft: 'clamp(20px, 4.6vw, 64px)',
                paddingRight: 'clamp(20px, 4.6vw, 64px)',
                boxSizing: 'border-box',
                paddingTop: '10px',
                paddingBottom: 'clamp(44px, 4vw, 60px)',
              }}
            >
              <p className="ols" style={{ margin: '0' }}>
                <span className="ol on" data-k="web">
                  A visit becomes an enquiry with a name.
                </span>
                <span className="ol" data-k="shop">
                  An order arrives already paid.
                </span>
                <span className="ol" data-k="app">
                  Your team works in one place, from any phone.
                </span>
                <span className="ol" data-k="crm">
                  Every customer has a next step and someone to take it.
                </span>
                <span className="ol" data-k="link">
                  A detail typed once appears everywhere.
                </span>
                <span className="ol" data-k="bot">
                  A question at midnight gets an answer at midnight.
                </span>
              </p>
              <button type="button" className="oln">
                See what it includes
              </button>
            </section>
          </div>
          <section
            className="svl"
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
            }}
          >
            <h3>Start where it costs you most.</h3>
            <ul>
              <li>
                <Link to={PATHS.technology} data-card="c-web">
                  <b>Websites</b>
                  <span>People visit your website, then call someone else.</span>
                </Link>
              </li>
              <li>
                <Link to={PATHS.technology} data-card="c-shop">
                  <b>Online stores</b>
                  <span>Your team takes orders on chat and types them into a sheet.</span>
                </Link>
              </li>
              <li>
                <Link to={PATHS.technology} data-card="c-app">
                  <b>Web and mobile applications</b>
                  <span>The business runs on spreadsheets and one person’s memory.</span>
                </Link>
              </li>
              <li>
                <Link to={PATHS.technology} data-card="c-crm">
                  <b>CRM</b>
                  <span>Two people call the same customer. Nobody calls the next one.</span>
                </Link>
              </li>
              <li>
                <Link to={PATHS.technology} data-card="c-link">
                  <b>Integrations</b>
                  <span>Someone spends the morning copying from one screen to another.</span>
                </Link>
              </li>
              <li>
                <Link to={PATHS.technology} data-card="c-bot">
                  <b>AI chatbots and automation</b>
                  <span>Your team answers the same five questions all day.</span>
                </Link>
              </li>
            </ul>
            <Link className="mo" to={PATHS.technology}>
              See the full technology page
            </Link>
          </section>
        </div>
        <div className="brn">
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
                <h2 className="h1x">
                  People choose the name
                  <br />
                  they already know.
                </h2>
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
                style={{
                  clipPath: 'polygon(26.2% 31.5%, 48.7% 31.5%, 48.7% 50.8%, 26.2% 50.8%)',
                  '--d': '0',
                }}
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
            className="svl lng"
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
            }}
          >
            <h3>Eight services. You may need two.</h3>
            <ul>
              <li>
                <Link to={PATHS.branding} data-card="identity">
                  <b>Brand identity</b>
                  <span>Look like one company, everywhere.</span>
                </Link>
              </li>
              <li>
                <Link to={PATHS.branding} data-card="packaging">
                  <b>Packaging</b>
                  <span>Be the one they pick up.</span>
                </Link>
              </li>
              <li>
                <Link to={PATHS.branding} data-card="social">
                  <b>Social media and reels</b>
                  <span>Look alive when they check you.</span>
                </Link>
              </li>
              <li>
                <Link to={PATHS.branding} data-card="influencer">
                  <b>Influencer marketing</b>
                  <span>Be recommended by someone they trust.</span>
                </Link>
              </li>
              <li>
                <Link to={PATHS.branding} data-card="search">
                  <b>SEO and AI search</b>
                  <span>Be the answer when they ask.</span>
                </Link>
              </li>
              <li>
                <Link to={PATHS.branding} data-card="ads">
                  <b>Google and Meta ads</b>
                  <span>Pay to reach people who are ready.</span>
                </Link>
              </li>
              <li>
                <Link to={PATHS.branding} data-card="pr">
                  <b>Public relations</b>
                  <span>Be talked about by someone else.</span>
                </Link>
              </li>
              <li>
                <Link to={PATHS.branding} data-card="outdoor">
                  <b>Outdoor advertising</b>
                  <span>Be known in the places they pass.</span>
                </Link>
              </li>
            </ul>
            <Link className="mo" to={PATHS.branding}>
              See the full branding page
            </Link>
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
        </div>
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
