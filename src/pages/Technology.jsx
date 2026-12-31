import { Link } from 'react-router';
import { PATHS } from '../routes.js';
import { img, imgs } from '../lib/images.js';
import SitePage from '../components/SitePage.jsx';
import PageStyles from '../components/PageStyles.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import FloatingActions from '../components/FloatingActions.jsx';
import css from '../styles/Technology.css?inline';

export default class Technology extends SitePage {
  state = { pz: -1 };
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
    for (let i = 0; i < 6; i++) {
      const on = this.state.pz === i;
      v['pk' + i] = on ? 'pz on' : 'pz';
      v['pq' + i] = on ? 'pzd on' : 'pzd';
      v['po' + i] = on;
      v['pt' + i] = () => this.setState((s) => ({ pz: s.pz === i ? -1 : i }));
      v['go' + i] = () => {
        this.setState({ pz: i });
        const e = document.getElementById('c-' + ['web', 'shop', 'app', 'crm', 'link', 'bot'][i]);
        if (e)
          setTimeout(
            () =>
              e.scrollIntoView({
                behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
                block: 'start',
              }),
            60,
          );
      };
    }
    return v;
  }
  run(st) {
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
  play(root) {
    const a = this.run(root.querySelector('.tst')),
      b = this.cir(root.querySelector('.cir'), root),
      h = () => {
        const i = ['c-web', 'c-shop', 'c-app', 'c-crm', 'c-link', 'c-bot'].indexOf(location.hash.slice(1));
        if (i >= 0) {
          this.setState({ pz: i });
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
  cir(box, root) {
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
  card(root) {
    const N = ['c-web', 'c-shop', 'c-app', 'c-crm', 'c-link', 'c-bot'];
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
        <PageStyles css={css} standalone />
        <Header current="services" />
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
              <p style={{ margin: '0 0 18px', fontSize: 'var(--body)', fontWeight: '600', color: '#FFFFFF' }}>
                <Link to={PATHS.services} style={{ color: 'inherit', textUnderlineOffset: '4px' }}>
                  Services
                </Link>
                {' / Technology'}
              </p>
            </div>
            <h1 style={{ fontFamily: 'Newsreader, Georgia, serif', fontWeight: '400', margin: '0' }}>
              Every part of your
              <br />
              business, connected.
            </h1>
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
                onClick={v.go0}
              >
                Websites
              </button>
              <button
                type="button"
                className="tb"
                data-k="shop"
                style={{ '--dx': '14.5%', '--dy': '92.5%', '--px': '17%', '--py': '56.5%' }}
                onClick={v.go1}
              >
                Online stores
              </button>
              <button
                type="button"
                className="tb"
                data-k="app"
                style={{ '--dx': '55.5%', '--dy': '20%', '--px': '70%', '--py': '8%' }}
                onClick={v.go2}
              >
                Applications
              </button>
              <button
                type="button"
                className="tb"
                data-k="crm"
                style={{ '--dx': '81.5%', '--dy': '10.5%', '--px': '87%', '--py': '56.5%' }}
                onClick={v.go3}
              >
                CRM
              </button>
              <button
                type="button"
                className="tb"
                data-k="link"
                style={{ '--dx': '38.5%', '--dy': '92%', '--px': '25%', '--py': '94.6%' }}
                onClick={v.go4}
              >
                Integrations
              </button>
              <button
                type="button"
                className="tb"
                data-k="bot"
                style={{ '--dx': '85%', '--dy': '92.5%', '--px': '73.5%', '--py': '94.6%' }}
                onClick={v.go5}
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
        <div style={{ background: '#E6E4E1' }}>
          <section
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: 'clamp(68px, 8.4vw, 124px)',
              paddingBottom: '0',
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
                Watch one enquiry travel through it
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
                This is what connected means. Choose where the enquiry begins and see what your team receives.
              </p>
            </div>
          </section>
          <section
            className="tfull"
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
            }}
          >
            <div className="tst">
              <div className="tdots" aria-hidden="true"></div>
              <div className="tg">
                <div className="tcol tsrc">
                  <p className="th">Where enquiries arrive</p>
                  <div className="tl">
                    <button type="button" className="ts on" aria-pressed="true">
                      <i className="ti" style={{ background: '#2F6FDE' }}>
                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          style={{ flex: 'none', width: '20px', height: '20px', fill: 'currentColor' }}
                        >
                          <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
                        </svg>
                      </i>
                      <span>
                        <b>Google and Meta ads</b>
                        <em>Health check, near me</em>
                      </span>
                    </button>
                    <button type="button" className="ts" aria-pressed="false">
                      <i className="ti" style={{ background: '#1FA855' }}>
                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          style={{ flex: 'none', width: '21px', height: '21px', fill: 'currentColor' }}
                        >
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                        </svg>
                      </i>
                      <span>
                        <b>WhatsApp</b>
                        <em>Is Class 6 admission open?</em>
                      </span>
                    </button>
                    <button type="button" className="ts" aria-pressed="false">
                      <i className="ti" style={{ background: '#C9151E' }}>
                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          style={{
                            width: '20px',
                            height: '20px',
                            fill: 'none',
                            stroke: 'currentColor',
                            strokeWidth: '2',
                            strokeLinecap: 'round',
                            strokeLinejoin: 'round',
                          }}
                        >
                          <path d="M6.6 3.5l3 .4 1.3 4-2 1.7a12 12 0 0 0 5.500 5.500l1.700-2 4 1.300 .4 3c0 1.700-1.300 3.100-3 3.100C10.500 20.500 3.500 13.500 3.500 6.500c0-1.700 1.400-3 3.100-3z" />
                        </svg>
                      </i>
                      <span>
                        <b>Phone calls</b>
                        <em>Asking about a 3 BHK</em>
                      </span>
                    </button>
                    <button type="button" className="ts" aria-pressed="false">
                      <i className="ti" style={{ background: '#6A4BC4' }}>
                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          style={{
                            width: '20px',
                            height: '20px',
                            fill: 'none',
                            stroke: 'currentColor',
                            strokeWidth: '2',
                            strokeLinecap: 'round',
                            strokeLinejoin: 'round',
                          }}
                        >
                          <path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z" />
                        </svg>
                      </i>
                      <span>
                        <b>Website</b>
                        <em>Form: 40 office chairs</em>
                      </span>
                    </button>
                  </div>
                </div>
                <svg className="tw" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 12.5C55 12.5 45 50 100 50" />
                  <path d="M0 37.5C55 37.5 45 50 100 50" />
                  <path d="M0 62.5C55 62.5 45 50 100 50" />
                  <path d="M0 87.5C55 87.5 45 50 100 50" />
                  <path className="pu" pathLength="100" d="M0 12.5C55 12.5 45 50 100 50" />
                  <path className="pu" pathLength="100" d="M0 37.5C55 37.5 45 50 100 50" />
                  <path className="pu" pathLength="100" d="M0 62.5C55 62.5 45 50 100 50" />
                  <path className="pu" pathLength="100" d="M0 87.5C55 87.5 45 50 100 50" />
                </svg>
                <div className="tp">
                  <div className="twin">
                    <div className="tbar">
                      <svg viewBox="0 0 228 214" aria-hidden="true" style={{ width: '20px', height: '19px' }}>
                        <path d="M5 0H66V38L5 98Z" fill="#C9151E" />
                        <path d="M141 0H228L66 162V214H5V136Z" fill="#FFFFFF" />
                        <path d="M140 126L228 214H140L97 170Z" fill="#FFFFFF" />
                      </svg>
                      <b>Keystone CRM</b>
                      <span>Example data</span>
                    </div>
                    <div className="tbody">
                      <div className="thd">
                        <i className="tav">AR</i>
                        <p>
                          <b className="tnm">Ananya R.</b>
                          <span className="tsb">Health check enquiry</span>
                        </p>
                      </div>
                      <ol className="tseg">
                        <li className="on">New</li>
                        <li className="on">Contacted</li>
                        <li className="on">Details sent</li>
                        <li className="on">Booked</li>
                      </ol>
                      <ul className="trs">
                        <li className="tr on">
                          <i className="ti" style={{ background: '#2F6FDE' }}>
                            <svg
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              style={{ flex: 'none', width: '20px', height: '20px', fill: 'currentColor' }}
                            >
                              <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
                            </svg>
                          </i>
                          <span>
                            <b>Enquiry received</b>
                            <em>Google Ads</em>
                          </span>
                          <u aria-hidden="true">
                            <svg
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              style={{
                                width: '20px',
                                height: '20px',
                                fill: 'none',
                                stroke: 'currentColor',
                                strokeWidth: '2.6',
                                strokeLinecap: 'round',
                                strokeLinejoin: 'round',
                              }}
                            >
                              <path d="M5 12.500l4.500 4.500L19 7.500" />
                            </svg>
                          </u>
                        </li>
                        <li className="tr on">
                          <i className="ti" style={{ background: '#C9151E' }}>
                            <svg
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              style={{
                                width: '20px',
                                height: '20px',
                                fill: 'none',
                                stroke: 'currentColor',
                                strokeWidth: '2',
                                strokeLinecap: 'round',
                                strokeLinejoin: 'round',
                              }}
                            >
                              <path d="M6.6 3.5l3 .4 1.3 4-2 1.7a12 12 0 0 0 5.500 5.500l1.700-2 4 1.300 .4 3c0 1.700-1.300 3.100-3 3.100C10.500 20.500 3.500 13.500 3.500 6.500c0-1.700 1.400-3 3.100-3z" />
                            </svg>
                          </i>
                          <span>
                            <b>Call answered, questions noted</b>
                            <em>Route Push</em>
                          </span>
                          <u aria-hidden="true">
                            <svg
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              style={{
                                width: '20px',
                                height: '20px',
                                fill: 'none',
                                stroke: 'currentColor',
                                strokeWidth: '2.6',
                                strokeLinecap: 'round',
                                strokeLinejoin: 'round',
                              }}
                            >
                              <path d="M5 12.500l4.500 4.500L19 7.500" />
                            </svg>
                          </u>
                        </li>
                        <li className="tr on">
                          <i className="ti" style={{ background: '#1FA855' }}>
                            <svg
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              style={{ flex: 'none', width: '21px', height: '21px', fill: 'currentColor' }}
                            >
                              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                            </svg>
                          </i>
                          <span>
                            <b>Package details sent</b>
                            <em>WhatsApp</em>
                          </span>
                          <u aria-hidden="true">
                            <svg
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              style={{
                                width: '20px',
                                height: '20px',
                                fill: 'none',
                                stroke: 'currentColor',
                                strokeWidth: '2.6',
                                strokeLinecap: 'round',
                                strokeLinejoin: 'round',
                              }}
                            >
                              <path d="M5 12.500l4.500 4.500L19 7.500" />
                            </svg>
                          </u>
                        </li>
                        <li className="tr on">
                          <i className="ti" style={{ background: '#1C7A4A' }}>
                            <svg
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              style={{
                                width: '20px',
                                height: '20px',
                                fill: 'none',
                                stroke: 'currentColor',
                                strokeWidth: '2',
                                strokeLinecap: 'round',
                                strokeLinejoin: 'round',
                              }}
                            >
                              <path d="M4 6h16v14H4zM4 10.500h16M8.500 3.500V8M15.500 3.500V8" />
                            </svg>
                          </i>
                          <span>
                            <b>Appointment booked</b>
                            <em>Front desk</em>
                          </span>
                          <u aria-hidden="true">
                            <svg
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              style={{
                                width: '20px',
                                height: '20px',
                                fill: 'none',
                                stroke: 'currentColor',
                                strokeWidth: '2.6',
                                strokeLinecap: 'round',
                                strokeLinejoin: 'round',
                              }}
                            >
                              <path d="M5 12.500l4.500 4.500L19 7.500" />
                            </svg>
                          </u>
                        </li>
                      </ul>
                      <div className="tdone on" aria-live="off">
                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          style={{
                            width: '20px',
                            height: '20px',
                            fill: 'none',
                            stroke: 'currentColor',
                            strokeWidth: '2',
                            strokeLinecap: 'round',
                            strokeLinejoin: 'round',
                          }}
                        >
                          <path d="M4 6h16v14H4zM4 10.500h16M8.500 3.500V8M15.500 3.500V8" />
                        </svg>
                        <b>Saturday, 10:30 am</b>
                        <span>Added to the calendar</span>
                      </div>
                    </div>
                  </div>
                </div>
                <svg className="tw" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 50C55 50 45 12.5 100 12.5" />
                  <path d="M0 50C55 50 45 37.5 100 37.5" />
                  <path d="M0 50C55 50 45 62.5 100 62.5" />
                  <path d="M0 50C55 50 45 87.5 100 87.5" />
                  <path className="pu" pathLength="100" d="M0 50C55 50 45 12.5 100 12.5" />
                  <path className="pu" pathLength="100" d="M0 50C55 50 45 37.5 100 37.5" />
                  <path className="pu" pathLength="100" d="M0 50C55 50 45 62.5 100 62.5" />
                  <path className="pu" pathLength="100" d="M0 50C55 50 45 87.5 100 87.5" />
                </svg>
                <div className="tcol tout">
                  <p className="th">What your team gets</p>
                  <div className="tl">
                    <div className="to on">
                      <b>A named owner</b>
                      <p className="own">
                        <i>F</i>
                        <span>Front desk</span>
                      </p>
                    </div>
                    <div className="to on">
                      <b>Automatic follow-up</b>
                      <p className="fol">
                        <i className="sw"></i>
                        <span>Reminder set for Friday</span>
                      </p>
                    </div>
                    <div className="to on">
                      <b>A live pipeline</b>
                      <p className="pip">
                        <i></i>
                        <i></i>
                        <i></i>
                        <i></i>
                      </p>
                    </div>
                    <div className="to on">
                      <b>A monthly report</b>
                      <p className="rep">
                        <i style={{ height: '34%' }}></i>
                        <i style={{ height: '48%' }}></i>
                        <i style={{ height: '42%' }}></i>
                        <i style={{ height: '62%' }}></i>
                        <i style={{ height: '74%' }}></i>
                        <i style={{ height: '100%' }}></i>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="tics" hidden>
                <span data-k="ad">
                  <i className="ti" style={{ background: '#2F6FDE' }}>
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      style={{ flex: 'none', width: '20px', height: '20px', fill: 'currentColor' }}
                    >
                      <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
                    </svg>
                  </i>
                </span>
                <span data-k="wa">
                  <i className="ti" style={{ background: '#1FA855' }}>
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      style={{ flex: 'none', width: '21px', height: '21px', fill: 'currentColor' }}
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                  </i>
                </span>
                <span data-k="call">
                  <i className="ti" style={{ background: '#C9151E' }}>
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      style={{
                        width: '20px',
                        height: '20px',
                        fill: 'none',
                        stroke: 'currentColor',
                        strokeWidth: '2',
                        strokeLinecap: 'round',
                        strokeLinejoin: 'round',
                      }}
                    >
                      <path d="M6.6 3.5l3 .4 1.3 4-2 1.7a12 12 0 0 0 5.500 5.500l1.700-2 4 1.300 .4 3c0 1.700-1.300 3.100-3 3.100C10.500 20.500 3.500 13.500 3.500 6.500c0-1.700 1.400-3 3.100-3z" />
                    </svg>
                  </i>
                </span>
                <span data-k="web">
                  <i className="ti" style={{ background: '#6A4BC4' }}>
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      style={{
                        width: '20px',
                        height: '20px',
                        fill: 'none',
                        stroke: 'currentColor',
                        strokeWidth: '2',
                        strokeLinecap: 'round',
                        strokeLinejoin: 'round',
                      }}
                    >
                      <path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z" />
                    </svg>
                  </i>
                </span>
                <span data-k="bot">
                  <i className="ti" style={{ background: '#1C7C8C' }}>
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      style={{
                        width: '20px',
                        height: '20px',
                        fill: 'none',
                        stroke: 'currentColor',
                        strokeWidth: '2',
                        strokeLinecap: 'round',
                        strokeLinejoin: 'round',
                      }}
                    >
                      <path d="M5 8h14v11H5zM12 8V4M9.500 13v1M14.500 13v1" />
                    </svg>
                  </i>
                </span>
                <span data-k="person">
                  <i className="ti" style={{ background: '#171413' }}>
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      style={{
                        width: '20px',
                        height: '20px',
                        fill: 'none',
                        stroke: 'currentColor',
                        strokeWidth: '2',
                        strokeLinecap: 'round',
                        strokeLinejoin: 'round',
                      }}
                    >
                      <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.500 20.500c1-4 4-5.500 7.500-5.500s6.500 1.500 7.500 5.500" />
                    </svg>
                  </i>
                </span>
                <span data-k="doc">
                  <i className="ti" style={{ background: '#B26A00' }}>
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      style={{
                        width: '20px',
                        height: '20px',
                        fill: 'none',
                        stroke: 'currentColor',
                        strokeWidth: '2',
                        strokeLinecap: 'round',
                        strokeLinejoin: 'round',
                      }}
                    >
                      <path d="M6 3h8l4 4v14H6zM9 12h6M9 16h6" />
                    </svg>
                  </i>
                </span>
                <span data-k="cal">
                  <i className="ti" style={{ background: '#1C7A4A' }}>
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      style={{
                        width: '20px',
                        height: '20px',
                        fill: 'none',
                        stroke: 'currentColor',
                        strokeWidth: '2',
                        strokeLinecap: 'round',
                        strokeLinejoin: 'round',
                      }}
                    >
                      <path d="M4 6h16v14H4zM4 10.500h16M8.500 3.500V8M15.500 3.500V8" />
                    </svg>
                  </i>
                </span>
              </div>
            </div>
          </section>
          <div style={{ height: 'clamp(68px, 8.4vw, 124px)' }}></div>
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
              Start where it costs you most.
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
              You do not need all six. Open the one that sounds like your business.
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
              data-q="1"
              id="c-web"
            >
              <span className="ph">
                <img src={img('website-app-crm-development-18.jpg')} alt="" loading="lazy" />
              </span>
              <span className="pn2">
                <b>Websites</b>
                <svg viewBox="0 0 22 22" aria-hidden="true">
                  <path d="M1 11h20" />
                  <path className="v" d="M11 1v20" />
                </svg>
              </span>
              <span className="pl2">People visit your website, then call someone else.</span>
            </button>
            <div id="pz0" className={v.pq0} data-r="2" data-q="2">
              <p className="big">
                Most visitors arrive with one doubt and a phone in their hand. We find that doubt, answer it
                on the first screen, and make it easy to call, write or book from there.
              </p>
              <div>
                <h4>What you get</h4>
                <ul>
                  <li>Pages planned around what your buyers ask before they buy</li>
                  <li>Every form, call and message recorded as an enquiry</li>
                  <li>Text and photos your own team can change</li>
                </ul>
              </div>
              <div>
                <h4>When you need it</h4>
                <p>You are paying for visits, or your sales team says the website does not help them.</p>
              </div>
            </div>
            <button
              type="button"
              className={v.pk1}
              onClick={v.pt1}
              aria-expanded={v.po1}
              aria-controls="pz1"
              data-r="1"
              data-q="1"
              id="c-shop"
            >
              <span className="ph">
                <img src={img('website-app-crm-development-19.jpg')} alt="" loading="lazy" />
              </span>
              <span className="pn2">
                <b>Online stores</b>
                <svg viewBox="0 0 22 22" aria-hidden="true">
                  <path d="M1 11h20" />
                  <path className="v" d="M11 1v20" />
                </svg>
              </span>
              <span className="pl2">Your team takes orders on chat and types them into a sheet.</span>
            </button>
            <div id="pz1" className={v.pq1} data-r="2" data-q="2">
              <p className="big">
                That works for ten orders a day. A store should show the product honestly, take the payment
                and tell your team what to pack, without a call in between.
              </p>
              <div>
                <h4>What you get</h4>
                <ul>
                  <li>Product pages that settle size, price and delivery questions</li>
                  <li>Payment and courier connected to the order</li>
                  <li>Stock that goes down when something sells</li>
                </ul>
              </div>
              <div>
                <h4>When you need it</h4>
                <p>Orders get missed on busy days, or customers want to buy after you close.</p>
              </div>
            </div>
            <button
              type="button"
              className={v.pk2}
              onClick={v.pt2}
              aria-expanded={v.po2}
              aria-controls="pz2"
              data-r="1"
              data-q="3"
              id="c-app"
            >
              <span className="ph">
                <img src={img('website-app-crm-development-20.jpg')} alt="" loading="lazy" />
              </span>
              <span className="pn2">
                <b>Web and mobile applications</b>
                <svg viewBox="0 0 22 22" aria-hidden="true">
                  <path d="M1 11h20" />
                  <path className="v" d="M11 1v20" />
                </svg>
              </span>
              <span className="pl2">The business runs on spreadsheets and one person’s memory.</span>
            </button>
            <div id="pz2" className={v.pq2} data-r="2" data-q="4">
              <p className="big">
                Ready-made software makes your team work its way. When your process is the reason customers
                choose you, the software should follow the process.
              </p>
              <div>
                <h4>What you get</h4>
                <ul>
                  <li>Screens designed with the people who will use them</li>
                  <li>The right access for each role, on a phone or a computer</li>
                  <li>Daily reports that nobody has to prepare</li>
                </ul>
              </div>
              <div>
                <h4>When you need it</h4>
                <p>You have tried two or three packages and your team still goes back to the sheet.</p>
              </div>
            </div>
            <button
              type="button"
              className={v.pk3}
              onClick={v.pt3}
              aria-expanded={v.po3}
              aria-controls="pz3"
              data-r="3"
              data-q="3"
              id="c-crm"
            >
              <span className="ph">
                <img src={img('website-app-crm-development-21.jpg')} alt="" loading="lazy" />
              </span>
              <span className="pn2">
                <b>CRM</b>
                <svg viewBox="0 0 22 22" aria-hidden="true">
                  <path d="M1 11h20" />
                  <path className="v" d="M11 1v20" />
                </svg>
              </span>
              <span className="pl2">Two people call the same customer. Nobody calls the next one.</span>
            </button>
            <div id="pz3" className={v.pq3} data-r="4" data-q="4">
              <p className="big">
                A CRM is only useful if the sales team opens it every morning. We bring our own and shape it
                to your stages, so it shows each person who to call and why.
              </p>
              <div>
                <h4>What you get</h4>
                <ul>
                  <li>Every enquiry in one list, with an owner and a next step</li>
                  <li>Reminders before a customer goes quiet</li>
                  <li>A clear view of what is likely to close this month</li>
                </ul>
              </div>
              <div>
                <h4>When you need it</h4>
                <p>You cannot say how many enquiries came in last week, or what happened to them.</p>
              </div>
            </div>
            <button
              type="button"
              className={v.pk4}
              onClick={v.pt4}
              aria-expanded={v.po4}
              aria-controls="pz4"
              data-r="3"
              data-q="5"
              id="c-link"
            >
              <span className="ph">
                <img src={img('website-app-crm-development-22.jpg')} alt="" loading="lazy" />
              </span>
              <span className="pn2">
                <b>Integrations</b>
                <svg viewBox="0 0 22 22" aria-hidden="true">
                  <path d="M1 11h20" />
                  <path className="v" d="M11 1v20" />
                </svg>
              </span>
              <span className="pl2">Someone spends the morning copying from one screen to another.</span>
            </button>
            <div id="pz4" className={v.pq4} data-r="4" data-q="6">
              <p className="big">
                You may not need new software. Often the tools are fine and the gap is between them. We join
                them, so a detail entered once appears wherever it is needed.
              </p>
              <div>
                <h4>What you get</h4>
                <ul>
                  <li>Website, WhatsApp, ads, email and accounts connected</li>
                  <li>The same customer details for every team</li>
                  <li>An alert when a connection stops working</li>
                </ul>
              </div>
              <div>
                <h4>When you need it</h4>
                <p>Sales, accounts and delivery each have a different version of the same customer.</p>
              </div>
            </div>
            <button
              type="button"
              className={v.pk5}
              onClick={v.pt5}
              aria-expanded={v.po5}
              aria-controls="pz5"
              data-r="3"
              data-q="5"
              id="c-bot"
            >
              <span className="ph">
                <img src={img('website-app-crm-development-23.jpg')} alt="" loading="lazy" />
              </span>
              <span className="pn2">
                <b>AI chatbots and automation</b>
                <svg viewBox="0 0 22 22" aria-hidden="true">
                  <path d="M1 11h20" />
                  <path className="v" d="M11 1v20" />
                </svg>
              </span>
              <span className="pl2">Your team answers the same five questions all day.</span>
            </button>
            <div id="pz5" className={v.pq5} data-r="4" data-q="6">
              <p className="big">
                Let software take the questions that have one right answer. Keep your people for the ones that
                need judgement, and make the handover between the two quick.
              </p>
              <div>
                <h4>What you get</h4>
                <ul>
                  <li>Replies written from your own information</li>
                  <li>A handover to a person, with the conversation attached</li>
                  <li>Reminders, follow-ups and reports sent on time</li>
                </ul>
              </div>
              <div>
                <h4>When you need it</h4>
                <p>Messages wait overnight, or good people spend their day on routine replies.</p>
              </div>
            </div>
          </div>
        </section>
        <div className="dk">
          <section
            className="rp"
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
            <div className="rl">
              <div>
                <h2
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
                  Call every lead while it is still warm.
                </h2>
              </div>
              <div>
                <p
                  style={{
                    margin: '28px 0 28px',
                    maxWidth: '460px',
                    fontSize: 'var(--body)',
                    lineHeight: '1.5',
                    color: '#EDE9E6',
                  }}
                >
                  Route Push is AI calling. It rings new leads, asks the first few questions and passes the
                  interested ones to your team, with notes.
                </p>
                <Link
                  to={PATHS.routePush}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: '54px',
                    padding: '0 28px',
                    background: '#C9151E',
                    color: '#FFFFFF',
                    fontSize: 'var(--body)',
                    fontWeight: '600',
                    textDecoration: 'none',
                  }}
                >
                  See Route Push
                </Link>
              </div>
            </div>
            <figure className="cl">
              <figcaption>An example call to a new property lead</figcaption>
              <p>
                <span>Route Push</span>Hello Ananya. You asked about a three bedroom home this morning. Is now
                a good time?
              </p>
              <p className="a">
                <span>Ananya</span>Yes. Can I see the floor plan first?
              </p>
              <p>
                <span>Route Push</span>I am sending it on WhatsApp now. Would you like to visit on Saturday or
                Sunday?
              </p>
              <p className="a">
                <span>Ananya</span>Saturday, in the morning.
              </p>
              <ul>
                <li>Floor plan sent on WhatsApp</li>
                <li>Site visit booked for Saturday, 10:30</li>
                <li>Notes added to the CRM for the sales team</li>
              </ul>
            </figure>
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
            paddingBottom: 'clamp(48px, 5vw, 72px)',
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
              <h3>Will it work with the software we have?</h3>
              <p>
                Often, yes. We look at what you use first and keep what still does its job. If something
                should be replaced, we show you why before you decide.
              </p>
            </li>
            <li>
              <h3>How long does it take?</h3>
              <p>
                It depends on the size of the work. We agree the dates before we start and build in stages, so
                you use the first part while we finish the rest.
              </p>
            </li>
            <li>
              <h3>Will our team use it?</h3>
              <p>
                Only if it is easier than what they do today. So we design it with them, move your existing
                data across and train them before launch.
              </p>
            </li>
            <li>
              <h3>What does it cost?</h3>
              <p>It depends on what you need. Talk to us and we will quote for exactly that.</p>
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
