import { Component } from 'react';
import { sendForm } from '../lib/sendForm.js';

// Base class for every page: desktop/mobile menu (mnu), call-back popup (flo) and the falling-block footer banner (stg).
export default class SitePage extends Component {
  componentDidMount() {
    const root = document.getElementById('top');
    this.offS = this.stg(root);
    this.offF = this.flo(root);
    this.offM = this.mnu(root);
  }
  componentWillUnmount() {
    [this.offS, this.offF, this.offM].forEach((off) => off && off());
  }
  renderVals() {
    return {};
  }

  mnu(root) {
    const d = root && root.querySelector('.dd');
    if (!d) return () => {};
    const kc = (e) => {
      const h = e.target.closest && e.target.closest('a[href]');
      if (!h) return;
      if (!h.dataset.card) {
        window.kbCard = '';
        try {
          sessionStorage.removeItem('kb-card');
        } catch (_) {}
        return;
      }
      const k = h.dataset.card,
        here = root.querySelector('#' + k);
      window.kbCard = k;
      try {
        sessionStorage.setItem('kb-card', k);
      } catch (_) {}
      if (here) {
        e.preventDefault();
        if (!dispatchEvent(new CustomEvent('kb-card', { cancelable: true }))) return;
        here.scrollIntoView({ block: 'start' });
        setTimeout(() => {
          try {
            sessionStorage.removeItem('kb-card');
          } catch (_) {}
          window.kbCard = '';
        }, 1500);
      }
    };
    let k0 = window.kbCard || '';
    try {
      k0 = k0 || sessionStorage.getItem('kb-card') || '';
    } catch (_) {}
    if (k0 && !/^(c-|(identity|packaging|social|influencer|search|ads|pr|outdoor)$)/.test(k0)) {
      window.kbCard = '';
      try {
        sessionStorage.removeItem('kb-card');
      } catch (_) {}
      const el = document.getElementById(k0);
      if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 80);
    }
    root.addEventListener('click', kc, true);
    const a = d.querySelector('.dt'),
      L = [],
      on = (e, n, h) => {
        e.addEventListener(n, h);
        L.push(() => e.removeEventListener(n, h));
      },
      st = (v) => {
        d.classList.toggle('op', v);
        a.setAttribute('aria-expanded', v || (d.matches(':hover') && !d.classList.contains('no')));
      };
    let touch = false;
    let q = false;
    try {
      q = window.kbQ || sessionStorage.getItem('kb-q');
      sessionStorage.removeItem('kb-q');
    } catch (_) {}
    window.kbQ = '';
    if (q) {
      d.classList.add('no');
      const t = setTimeout(() => {
        if (!d.matches(':hover')) {
          q = false;
          d.classList.remove('no');
        }
      }, 1500);
      L.push(() => clearTimeout(t));
    }
    on(d, 'click', (e) => {
      if (!touch && e.target.closest('a')) {
        window.kbQ = '1';
        try {
          sessionStorage.setItem('kb-q', '1');
        } catch (_) {}
      }
    });
    on(d, 'pointerenter', (e) => {
      if (q) return;
      d.classList.remove('no');
      a.setAttribute('aria-expanded', true);
    });
    on(d, 'pointerleave', (e) => {
      if (e.pointerType === 'mouse') {
        q = false;
        d.classList.remove('no');
        if (d.contains(document.activeElement)) document.activeElement.blur();
        st(false);
      }
    });
    on(a, 'pointerdown', (e) => {
      touch = e.pointerType !== 'mouse';
    });
    on(a, 'click', (e) => {
      if (touch) {
        touch = false;
        if (!d.classList.contains('op')) {
          e.preventDefault();
          st(true);
          return;
        }
      }
    });
    on(a, 'keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault();
        d.classList.remove('no');
        st(true);
      }
    });
    on(d, 'focusout', (e) => {
      if (!d.contains(e.relatedTarget)) st(false);
    });
    on(d, 'focusin', (e) => {
      if (e.target.matches(':focus-visible') && !d.classList.contains('no')) st(true);
    });
    on(document, 'keydown', (e) => {
      if (e.key === 'Escape' && (d.classList.contains('op') || d.matches(':hover'))) {
        d.classList.add('no');
        if (d.contains(document.activeElement)) a.focus();
        st(false);
      }
    });
    on(document, 'pointerdown', (e) => {
      if (!d.contains(e.target)) st(false);
    });
    on(d.querySelector('.su'), 'click', (e) => {
      if (e.target.closest('a')) {
        d.classList.add('no');
        st(false);
      }
    });
    const m = root.querySelector('.mn');
    on(m, 'click', (e) => {
      if (e.target.closest('.pn a')) m.open = false;
    });
    return () => {
      root.removeEventListener('click', kc, true);
      L.forEach((h) => h());
    };
  }

  flo(root) {
    const b = root && root.querySelector('.bk'),
      bd = root && root.querySelector('.bd');
    if (!b || !bd) return () => {};
    const f = bd.querySelector('form'),
      x = bd.querySelector('.x'),
      L = [],
      on = (e, n, h) => {
        e.addEventListener(n, h);
        L.push(() => e.removeEventListener(n, h));
      };
    on(b, 'click', () => {
      bd.classList.remove('sent');
      bd.showModal();
    });
    on(x, 'click', () => bd.close());
    on(bd, 'click', (e) => {
      if (e.target === bd) bd.close();
    });
    on(f, 'submit', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!(await sendForm(f, 'call'))) return;
      bd.classList.add('sent');
      f.reset();
      x.focus();
    });
    const tp = root.querySelector('.kbtop'),
      fl = root.querySelector('.fl');
    if (tp && fl) {
      const o = new IntersectionObserver((e) => fl.classList.toggle('up', e[e.length - 1].isIntersecting));
      o.observe(tp);
      L.push(() => o.disconnect());
    }
    return () => L.forEach((h) => h());
  }

  stg(root) {
    const s = root && root.querySelector('.sg');
    if (!s) return () => {};
    const cv = s.querySelector('canvas'),
      pc = s.querySelector('.pc'),
      g = cv.getContext('2d'),
      small = innerWidth < 900,
      N = 20,
      X = cv.width * 0.44872,
      SW = cv.width - X,
      H = cv.height,
      urls = small ? [s.dataset.m] : s.dataset.d.split(' '),
      per = N / urls.length,
      im = [];
    let n = 0,
      cur = 0,
      to = 0,
      raf = 0,
      last = -1,
      pt = 0,
      seen = false,
      t0 = 0;
    const draw = (i) => {
      g.clearRect(0, 0, cv.width, H);
      if (!i) return;
      const m = im[Math.floor(i / per)],
        h = m.naturalHeight / per;
      g.drawImage(m, 0, (i % per) * h, m.naturalWidth, h, X, 0, SW, H);
      g.globalCompositeOperation = 'destination-out';
      const f = g.createLinearGradient(X, 0, X + 50, 0);
      f.addColorStop(0, '#000');
      f.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = f;
      g.fillRect(X, 0, 50, H);
      g.globalCompositeOperation = 'source-over';
    };
    const tick = (t) => {
      raf = 0;
      const d = Math.min(50, t - pt || 16);
      pt = t;
      if (n === urls.length) {
        cur = to > cur ? Math.min(to, cur + d * 0.017) : Math.max(to, cur - d * 0.03);
        const i = Math.round(cur);
        if (i !== last) draw((last = i));
      }
      if (cur !== to || n < urls.length) raf = requestAnimationFrame(tick);
    };
    const go = (v) => {
      to = v ? N - 1 : 0;
      if (!raf) {
        pt = 0;
        raf = requestAnimationFrame(tick);
      }
    };
    const load = () => {
      if (!im.length)
        urls.forEach((u, k) => {
          const m = new Image();
          m.onload = () => {
            n++;
          };
          m.src = u;
          im[k] = m;
        });
    };
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const o = new IntersectionObserver(
      (e) => {
        const z = e[e.length - 1];
        if (z.isIntersecting) load();
        if (z.intersectionRatio > 0.4 && !seen) {
          seen = true;
          if (!calm) t0 = setTimeout(() => go(1), 1100);
        } else if (!z.isIntersecting && seen) {
          seen = false;
          clearTimeout(t0);
          cur = to = 0;
          last = -1;
          draw(0);
        }
      },
      { rootMargin: '300px 0px', threshold: [0, 0.4, 0.6] },
    );
    o.observe(pc);
    const ck = () => {
      clearTimeout(t0);
      load();
      go(!to);
    };
    pc.addEventListener('click', ck);
    return () => {
      o.disconnect();
      clearTimeout(t0);
      cancelAnimationFrame(raf);
      pc.removeEventListener('click', ck);
    };
  }
}
