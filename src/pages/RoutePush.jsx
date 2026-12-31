import { Fragment } from 'react';
import { Link } from 'react-router';
import { PATHS } from '../routes.js';
import { img, imgs } from '../lib/images.js';
import SitePage from '../components/SitePage.jsx';
import PageStyles from '../components/PageStyles.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import FloatingActions from '../components/FloatingActions.jsx';
import css from '../styles/RoutePush.css?inline';

export default class RoutePush extends SitePage {
  componentDidMount() {
    this.offS = this.stg(document.getElementById('top'));
    this.offF = this.flo(document.getElementById('top'));
    this.offM = this.mnu(document.getElementById('top'));
  }
  state = { pick: 'estate', filter: 'All', lead: 0, line: -1, note: '' };
  componentWillUnmount() {
    if (this.offS) this.offS();
    if (this.offF) this.offF();
    if (this.offM) this.offM();
    clearInterval(this.timer);
  }
  stop() {
    clearInterval(this.timer);
    this.timer = null;
  }
  play(count) {
    if (this.timer) {
      this.stop();
      this.setState({ line: -1 });
      return;
    }
    this.setState({ line: 0 });
    this.timer = setInterval(() => {
      const next = this.state.line + 1;
      if (next >= count) {
        this.stop();
        this.setState({ line: -1 });
      } else {
        this.setState({ line: next });
      }
    }, 1800);
  }
  renderVals() {
    const looks = {
      Hot: { bg: '#C9151E', fg: '#FFFFFF', bd: '#C9151E' },
      Warm: { bg: '#F6C6C2', fg: '#5E0A0F', bd: '#F6C6C2' },
      Cold: { bg: '#DDDAD6', fg: '#171413', bd: '#DDDAD6' },
      Dead: { bg: '#FFFFFF', fg: '#55504D', bd: '#8C8581' },
    };
    const lead = (
      name,
      phone,
      status,
      stage,
      last,
      next,
      owner,
      source,
      want,
      budget,
      summary,
      length,
      talk,
      story,
    ) => ({
      name,
      phone,
      status,
      stage,
      last,
      next,
      owner,
      source,
      want,
      budget,
      summary,
      length,
      talk,
      story,
    });
    const leads = [
      lead(
        'Ananya Rao',
        '+91 98••• ••214',
        'Hot',
        'Site visit',
        '10:42 am',
        'Visit on Saturday',
        'Kiran',
        'Property portal',
        '3-bedroom, two parking',
        '₹1.2 crore',
        'Wants to move before June. Has seen the floor plan and asked for a quotation with two parking spaces.',
        '2:14',
        [
          ['Route Push', 'Is now a good time to talk about the three-bedroom homes?'],
          ['Ananya', 'Yes. We want to move before June.'],
          ['Route Push', 'Would you like to see the site this Saturday?'],
          ['Ananya', 'Saturday at eleven works.'],
        ],
        [
          ['10:38 am', 'Enquiry arrived from the property portal'],
          ['10:39 am', 'Route Push called, answered'],
          ['10:41 am', 'Floor plan sent on WhatsApp, read'],
          ['10:42 am', 'Moved from Qualified to Site visit'],
        ],
      ),
      lead(
        'Imran Shaikh',
        '+91 90••• ••871',
        'Hot',
        'Quotation',
        '10:15 am',
        'Call back today, 4 pm',
        'Divya',
        'Google ad',
        '2-bedroom, high floor',
        '₹85 lakh',
        'Has the quotation. Asked whether the payment plan can be spread over a longer period.',
        '3:02',
        [
          ['Route Push', 'Did you get a chance to look at the quotation?'],
          ['Imran', 'Yes. Can the payments be spread out more?'],
          ['Route Push', 'Our sales manager can explain the options. Is four o’clock fine?'],
          ['Imran', 'Yes, call me then.'],
        ],
        [
          ['Yesterday', 'Quotation sent by email'],
          ['10:12 am', 'Route Push followed up, answered'],
          ['10:15 am', 'Objection tagged: payment terms'],
          ['10:16 am', 'Call back given to Divya'],
        ],
      ),
      lead(
        'Lakshmi Iyer',
        '+91 99••• ••530',
        'Hot',
        'Qualified',
        '9:58 am',
        'Asked to speak to a person',
        'Kiran',
        'Website',
        'Villa, east facing',
        '₹2 crore',
        'Ready to discuss a villa. Prefers to speak to a senior person before visiting.',
        '1:46',
        [
          ['Route Push', 'May I ask what kind of home you are looking for?'],
          ['Lakshmi', 'A villa, facing east. Can I talk to someone senior?'],
          ['Route Push', 'Of course. I will pass this on with what you have told me.'],
          ['Lakshmi', 'Thank you.'],
        ],
        [
          ['9:55 am', 'Enquiry arrived from the website'],
          ['9:56 am', 'Route Push called, answered'],
          ['9:58 am', 'Asked for a person'],
          ['9:58 am', 'Handed to Kiran with the summary'],
        ],
      ),
      lead(
        'Rahul Verma',
        '+91 97••• ••402',
        'Warm',
        'Contacted',
        '9:30 am',
        'Send new price sheet',
        'Divya',
        'Meta ad',
        '2-bedroom',
        'Not shared',
        'Comparing three projects. Wants the latest prices before deciding on a visit.',
        '1:20',
        [
          ['Route Push', 'Are you still looking for a two-bedroom home?'],
          ['Rahul', 'Yes, but I am comparing a few projects.'],
          ['Route Push', 'Shall I send the latest price sheet on WhatsApp?'],
          ['Rahul', 'Please do.'],
        ],
        [
          ['Monday', 'Enquiry arrived from a Meta ad'],
          ['Monday', 'No answer, WhatsApp sent'],
          ['9:28 am', 'Replied on WhatsApp'],
          ['9:30 am', 'Route Push called back, answered'],
        ],
      ),
      lead(
        'Sneha Kulkarni',
        '+91 96••• ••118',
        'Warm',
        'Qualified',
        'Yesterday',
        'Follow up on Friday',
        'Kiran',
        'Walk-in',
        '3-bedroom',
        '₹1 crore',
        'Liked the site. Waiting for a home loan decision from the bank.',
        '2:31',
        [
          ['Route Push', 'How did you find the site visit?'],
          ['Sneha', 'Good. We are waiting for the bank.'],
          ['Route Push', 'Shall I check in again on Friday?'],
          ['Sneha', 'Yes, Friday is better.'],
        ],
        [
          ['Sunday', 'Visited the site'],
          ['Monday', 'Thank-you message sent'],
          ['Yesterday', 'Route Push called, answered'],
          ['Yesterday', 'Follow-up set for Friday'],
        ],
      ),
      lead(
        'Joseph Mathew',
        '+91 94••• ••665',
        'Cold',
        'Contacted',
        'Yesterday',
        'Try again next month',
        'Auto',
        'Old list',
        'Plot',
        'Not shared',
        'Interested in a plot, but not before next year. Happy to receive updates.',
        '0:52',
        [
          ['Route Push', 'Are you still planning to buy a plot?'],
          ['Joseph', 'Not this year.'],
          ['Route Push', 'May I send you an update next month?'],
          ['Joseph', 'That is fine.'],
        ],
        [
          ['Yesterday', 'Called from an old enquiry list'],
          ['Yesterday', 'Answered, not ready'],
          ['Yesterday', 'Moved from Warm to Cold'],
          ['Next month', 'Automatic follow-up set'],
        ],
      ),
      lead(
        'Farah Khan',
        '+91 93••• ••907',
        'Cold',
        'New',
        '2 days ago',
        'Third try tomorrow',
        'Auto',
        'Meta ad',
        '2-bedroom',
        'Not shared',
        'Has not answered two calls. The WhatsApp message was delivered but not read.',
        'None',
        [['Route Push', 'No recording. Both calls went unanswered.']],
        [
          ['3 days ago', 'Enquiry arrived from a Meta ad'],
          ['3 days ago', 'First call, no answer'],
          ['2 days ago', 'Second call, no answer'],
          ['2 days ago', 'WhatsApp delivered, not read'],
        ],
      ),
      lead(
        'Vikram Joshi',
        '+91 91••• ••348',
        'Dead',
        'Closed',
        '3 days ago',
        'No more calls',
        'None',
        'Property portal',
        '3-bedroom',
        '₹90 lakh',
        'Has already bought elsewhere and asked not to be called again.',
        '0:38',
        [
          ['Route Push', 'Are you still looking for a three-bedroom home?'],
          ['Vikram', 'No, we bought one last week. Please do not call again.'],
          ['Route Push', 'Congratulations. I will make sure we do not call you again.'],
        ],
        [
          ['3 days ago', 'Route Push called, answered'],
          ['3 days ago', 'Reason tagged: bought elsewhere'],
          ['3 days ago', 'Moved from Warm to Dead'],
          ['3 days ago', 'Added to the do-not-call list'],
        ],
      ),
    ];
    const totals = { All: 248, Hot: 36, Warm: 82, Cold: 94, Dead: 36 };
    const notes = {
      All: 'this month',
      Hot: 'ready to buy, call first',
      Warm: 'interested, follow up',
      Cold: 'not ready, try later',
      Dead: 'closed, no more calls',
    };
    const f = this.state.filter;
    const rows = leads.map((l, i) => ({ l, i })).filter((r) => f === 'All' || r.l.status === f);
    const choose = (i) => () => {
      this.stop();
      this.setState({ lead: i, line: -1, note: '' });
      if (window.innerWidth < 1180) {
        document.getElementById('lead-detail')?.scrollIntoView({ block: 'start' });
      }
    };
    const sel = leads[this.state.lead];
    const first = sel.name.split(' ')[0];
    const heights = [
      10, 18, 30, 14, 24, 36, 20, 12, 28, 34, 16, 22, 38, 26, 12, 20, 32, 18, 28, 14, 24, 36, 22, 10, 18, 30,
      26, 14, 34, 20, 12, 24, 16, 28, 10, 18,
    ];
    const done = this.state.line < 0 ? 0 : (this.state.line + 1) / sel.talk.length;
    const said = (l) => ({ who: l[0], text: l[1] });
    const calls = {
      estate: {
        name: 'Real estate',
        who: 'Buyer',
        call: [
          'Hello, this is the AI assistant calling about the three-bedroom homes you enquired about. Is now a good time?',
          'Yes. What is the price, and can I see the floor plan?',
          'I will send the floor plan and price sheet on WhatsApp now. Would you like to visit the site?',
          'Saturday morning works.',
        ],
        sent: [
          'Floor plan and price sheet, on WhatsApp',
          'Quotation, by email',
          'Site visit, on the sales team’s list',
        ],
      },
      bank: {
        name: 'Banking',
        who: 'Customer',
        call: [
          'Hello, this is the AI assistant calling about your home loan enquiry. Is now a good time?',
          'Yes, quickly. What documents do you need?',
          'I will send the checklist on WhatsApp. When should a loan officer call you?',
          'Tomorrow after five.',
        ],
        sent: ['Document checklist, on WhatsApp', 'Call time, by SMS', 'Loan enquiry, on the officer’s list'],
      },
      shop: {
        name: 'E-commerce',
        who: 'Shopper',
        call: [
          'Hello, this is the AI assistant calling to confirm your cash-on-delivery order. Shall we send it to the same address?',
          'Yes, but can it come on Friday?',
          'I will request Friday. Would you like a link to pay online instead?',
          'Yes, send it.',
        ],
        sent: [
          'Payment link, on WhatsApp',
          'Order confirmation, by SMS',
          'Friday request, on the delivery team’s list',
        ],
      },
      care: {
        name: 'Hospitals',
        who: 'Caller',
        call: [
          'Hello, this is the AI assistant calling about the health check you enquired about. Is now a good time?',
          'Yes. It is for my parents. What is included?',
          'I will send the package details on WhatsApp. Shall I request Sunday morning for both of them?',
          'Yes, please.',
        ],
        sent: [
          'Package details, on WhatsApp',
          'Booking request, by SMS',
          'Sunday request, on the front desk’s list',
        ],
      },
    };
    const c = calls[this.state.pick];
    return {
      tiles: Object.keys(totals).map((k) => ({
        name: k === 'All' ? 'All leads' : k,
        count: totals[k],
        note: notes[k],
        on: f === k,
        bg: f === k ? '#171413' : '#FFFFFF',
        fg: f === k ? '#FFFFFF' : '#171413',
        sub: f === k ? '#D6D0CD' : '#55504D',
        dot: k === 'All' ? (f === k ? '#FFFFFF' : '#171413') : looks[k].bg,
        ring: k === 'All' ? 'transparent' : looks[k].bd,
        pick: () => {
          this.stop();
          const i = k === 'All' ? 0 : leads.findIndex((l) => l.status === k);
          this.setState({ filter: k, lead: i, line: -1, note: '' });
        },
      })),
      showing: 'Showing ' + rows.length + ' of ' + totals[f],
      rows: rows.map(({ l, i }) => ({
        ...l,
        ...looks[l.status],
        on: i === this.state.lead,
        row: i === this.state.lead ? '#FBEDEC' : '#FFFFFF',
        pick: choose(i),
      })),
      queue: [
        [2, 'Asked for a person', '4 min'],
        [1, 'Wants payment options', '11 min'],
        [3, 'Replied on WhatsApp', '16 min'],
      ].map((q) => ({ name: leads[q[0]].name, why: q[1], wait: q[2], pick: choose(q[0]) })),
      sel: {
        ...sel,
        ...looks[sel.status],
        open: sel.status !== 'Dead',
        shut: sel.status === 'Dead',
        facts: [
          ['Wants', sel.want],
          ['Budget', sel.budget],
          ['Source', sel.source],
          ['Owner', sel.owner],
          ['Last contact', sel.last],
          ['Next step', sel.next],
        ].map((x) => ({ k: x[0], v: x[1] })),
        talk: sel.talk.map((l, i) => ({ ...said(l), bg: i === this.state.line ? '#FBEDEC' : 'transparent' })),
        story: sel.story.map((s) => ({ when: s[0], what: s[1] })),
      },
      wave: heights.map((h, i) => ({ h: h + 'px', c: i / heights.length < done ? '#C9151E' : '#A9A39F' })),
      play: () => this.play(sel.talk.length),
      playing: this.state.line >= 0,
      stopped: this.state.line < 0,
      callNow: () => this.setState({ note: 'In the live product, this calls ' + first + ' now.' }),
      message: () =>
        this.setState({ note: 'In the live product, this opens a WhatsApp message to ' + first + '.' }),
      note: this.state.note,
      tabs: Object.keys(calls).map((k) => {
        const on = k === this.state.pick;
        return {
          name: calls[k].name,
          on,
          bg: on ? '#171413' : 'transparent',
          fg: on ? '#FFFFFF' : '#171413',
          pick: () => this.setState({ pick: k }),
        };
      }),
      call: c.call.map((text, i) =>
        i % 2
          ? { text, who: c.who, side: 'flex-end', bg: '#FFFFFF', fg: '#171413', tag: '#C9151E' }
          : { text, who: 'Route Push', side: 'flex-start', bg: '#2B2523', fg: '#FFFFFF', tag: '#FF7B76' },
      ),
      sent: c.sent,
    };
  }
  render() {
    const v = this.renderVals();
    return (
      <div
        id="top"
        className="cp rpx"
        style={{
          fontFamily: "'Hanken Grotesk', Arial, sans-serif",
          background: '#FFFFFF',
          color: '#171413',
          overflowX: 'clip',
        }}
      >
        <PageStyles css={css} />
        <Header current="route-push" />
        <div style={{ background: '#171413', color: '#FFFFFF', borderBottom: '1px solid #3B3634' }}>
          <div
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: '6px',
              paddingBottom: '6px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px 36px',
            }}
          >
            <a
              href="#top"
              aria-label="Route Push"
              style={{
                display: 'inline-flex',
                minHeight: '44px',
                alignItems: 'center',
                textDecoration: 'none',
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  color: '#FFFFFF',
                  fontSize: '28px',
                  fontWeight: '800',
                  letterSpacing: '-0.03em',
                  lineHeight: '1',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '38px',
                    height: '38px',
                    borderRadius: '8px',
                    background: '#C9151E',
                    color: '#FFFFFF',
                    fontSize: 'var(--body)',
                  }}
                >
                  rp
                </span>
                <span>
                  Route<span style={{ color: '#FF5A54' }}>Push</span>
                </span>
              </span>
            </a>
            <nav
              aria-label="Route Push"
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0 clamp(11px, 2.4vw, 34px)' }}
            >
              <a
                href="#dashboard"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: '44px',
                  fontSize: 'var(--body)',
                  fontWeight: '400',
                  textDecoration: 'none',
                  color: '#FFFFFF',
                }}
              >
                Dashboard
              </a>
              <a
                href="#custom"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: '44px',
                  fontSize: 'var(--body)',
                  fontWeight: '400',
                  textDecoration: 'none',
                  color: '#FFFFFF',
                }}
              >
                Customise
              </a>
              <a
                href="#languages"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: '44px',
                  fontSize: 'var(--body)',
                  fontWeight: '400',
                  textDecoration: 'none',
                  color: '#FFFFFF',
                }}
              >
                Languages
              </a>
              <a
                href="#questions"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: '44px',
                  fontSize: 'var(--body)',
                  fontWeight: '400',
                  textDecoration: 'none',
                  color: '#FFFFFF',
                }}
              >
                Questions
              </a>
            </nav>
          </div>
        </div>
        <div style={{ background: '#171413', color: '#FFFFFF' }}>
          <section
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: 'clamp(44px, 4vw, 56px)',
              paddingBottom: 'clamp(36px, 3.4vw, 50px)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              gap: '28px 72px',
            }}
          >
            <div style={{ flex: '1.9 1 520px', minWidth: '0' }}>
              <h1
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  margin: '0',
                  fontSize: 'var(--heading)',
                  lineHeight: '0.98',
                  letterSpacing: '-0.03em',
                  textWrap: 'balance',
                }}
              >
                Reach every lead before it goes cold.
              </h1>
            </div>
            <div style={{ flex: '1 1 320px', minWidth: '0', margin: '0 0 8px' }}>
              <p style={{ margin: '0 0 26px', fontSize: 'var(--body)', lineHeight: '1.5', color: '#D6D0CD' }}>
                AI calling and messaging, with a live dashboard that shows the owner where every lead stands.
                Set up around the way your business sells.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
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
                    fontSize: 'var(--body)',
                    fontWeight: '600',
                    textDecoration: 'none',
                    background: '#C9151E',
                    color: '#FFFFFF',
                    border: '1px solid #C9151E',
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
                <Link
                  to={PATHS.audit}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: '54px',
                    padding: '0 28px',
                    boxSizing: 'border-box',
                    fontSize: 'var(--body)',
                    fontWeight: '600',
                    textDecoration: 'none',
                    background: 'transparent',
                    color: '#FFFFFF',
                    border: '1px solid #FFFFFF',
                  }}
                >
                  Book a free audit
                </Link>
              </div>
            </div>
          </section>
          <svg
            viewBox="0 0 1440 300"
            preserveAspectRatio="xMidYMid slice"
            role="img"
            aria-label="A voice waveform made of thin lines, part of it red"
            style={{ display: 'block', width: '100%', height: 'clamp(190px, 21vw, 340px)' }}
          >
            <rect
              className="v"
              x="6"
              y="145.0"
              width="2.5"
              height="10.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.0s' }}
            />
            <rect
              className="v"
              x="13"
              y="134.0"
              width="2.5"
              height="32.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.53s' }}
            />
            <rect
              className="v"
              x="20"
              y="142.6"
              width="2.5"
              height="14.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.06s' }}
            />
            <rect
              className="v"
              x="27"
              y="135.1"
              width="2.5"
              height="29.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.59s' }}
            />
            <rect
              className="v"
              x="34"
              y="139.3"
              width="2.5"
              height="21.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.22s' }}
            />
            <rect
              className="v"
              x="41"
              y="122.2"
              width="2.5"
              height="55.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.75s' }}
            />
            <rect
              className="v"
              x="48"
              y="96.8"
              width="2.5"
              height="106.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.28s' }}
            />
            <rect
              className="v"
              x="55"
              y="119.2"
              width="2.5"
              height="61.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.81s' }}
            />
            <rect
              className="v"
              x="62"
              y="128.5"
              width="2.5"
              height="43.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.44s' }}
            />
            <rect
              className="v"
              x="69"
              y="105.3"
              width="2.5"
              height="89.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.97s' }}
            />
            <rect
              className="v"
              x="76"
              y="102.7"
              width="2.5"
              height="94.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.5s' }}
            />
            <rect
              className="v"
              x="83"
              y="109.5"
              width="2.5"
              height="81.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.13s' }}
            />
            <rect
              className="v"
              x="90"
              y="76.6"
              width="2.5"
              height="146.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.66s' }}
            />
            <rect
              className="v"
              x="97"
              y="124.1"
              width="2.5"
              height="51.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.19s' }}
            />
            <rect
              className="v"
              x="104"
              y="89.3"
              width="2.5"
              height="121.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.72s' }}
            />
            <rect
              className="v"
              x="111"
              y="119.3"
              width="2.5"
              height="61.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.35s' }}
            />
            <rect
              className="v"
              x="118"
              y="97.9"
              width="2.5"
              height="104.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.88s' }}
            />
            <rect
              className="v"
              x="125"
              y="57.2"
              width="2.5"
              height="185.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.41s' }}
            />
            <rect
              className="v"
              x="132"
              y="97.4"
              width="2.5"
              height="105.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.04s' }}
            />
            <rect
              className="v"
              x="139"
              y="110.0"
              width="2.5"
              height="80.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.57s' }}
            />
            <rect
              className="v"
              x="146"
              y="59.7"
              width="2.5"
              height="180.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.1s' }}
            />
            <rect
              className="v"
              x="153"
              y="83.7"
              width="2.5"
              height="132.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.63s' }}
            />
            <rect
              className="v"
              x="160"
              y="94.3"
              width="2.5"
              height="111.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.26s' }}
            />
            <rect
              className="v"
              x="167"
              y="71.6"
              width="2.5"
              height="156.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.79s' }}
            />
            <rect
              className="v"
              x="174"
              y="110.4"
              width="2.5"
              height="79.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.32s' }}
            />
            <rect
              className="v"
              x="181"
              y="51.900000000000006"
              width="2.5"
              height="196.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.85s' }}
            />
            <rect
              className="v"
              x="188"
              y="110.9"
              width="2.5"
              height="78.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.48s' }}
            />
            <rect
              className="v"
              x="195"
              y="98.8"
              width="2.5"
              height="102.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.01s' }}
            />
            <rect
              className="v"
              x="202"
              y="71.1"
              width="2.5"
              height="157.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.54s' }}
            />
            <rect
              className="v"
              x="209"
              y="94.8"
              width="2.5"
              height="110.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.17s' }}
            />
            <rect
              className="v"
              x="216"
              y="99.4"
              width="2.5"
              height="101.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.7s' }}
            />
            <rect
              className="v"
              x="223"
              y="49.3"
              width="2.5"
              height="201.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.23s' }}
            />
            <rect
              className="v"
              x="230"
              y="90.9"
              width="2.5"
              height="118.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.76s' }}
            />
            <rect
              className="v"
              x="237"
              y="107.3"
              width="2.5"
              height="85.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.39s' }}
            />
            <rect
              className="v"
              x="244"
              y="97.9"
              width="2.5"
              height="104.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.92s' }}
            />
            <rect
              className="v"
              x="251"
              y="112.5"
              width="2.5"
              height="75.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.45s' }}
            />
            <rect
              className="v"
              x="258"
              y="54.599999999999994"
              width="2.5"
              height="190.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.08s' }}
            />
            <rect
              className="v"
              x="265"
              y="119.7"
              width="2.5"
              height="60.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.61s' }}
            />
            <rect
              className="v"
              x="272"
              y="114.8"
              width="2.5"
              height="70.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.14s' }}
            />
            <rect
              className="v"
              x="279"
              y="113.8"
              width="2.5"
              height="72.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.67s' }}
            />
            <rect
              className="v"
              x="286"
              y="111.1"
              width="2.5"
              height="77.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.3s' }}
            />
            <rect
              className="v"
              x="293"
              y="110.1"
              width="2.5"
              height="79.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.83s' }}
            />
            <rect
              className="v"
              x="300"
              y="89.0"
              width="2.5"
              height="122.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.36s' }}
            />
            <rect
              className="v"
              x="307"
              y="119.6"
              width="2.5"
              height="60.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.89s' }}
            />
            <rect
              className="v"
              x="314"
              y="135.7"
              width="2.5"
              height="28.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.52s' }}
            />
            <rect
              className="v"
              x="321"
              y="132.2"
              width="2.5"
              height="35.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.05s' }}
            />
            <rect
              className="v"
              x="328"
              y="133.9"
              width="2.5"
              height="32.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.58s' }}
            />
            <rect
              className="v"
              x="335"
              y="116.9"
              width="2.5"
              height="66.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.21s' }}
            />
            <rect
              className="v"
              x="342"
              y="141.5"
              width="2.5"
              height="17.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.74s' }}
            />
            <rect
              className="v"
              x="349"
              y="142.7"
              width="2.5"
              height="14.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.27s' }}
            />
            <rect
              className="v"
              x="356"
              y="146.4"
              width="2.5"
              height="7.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.8s' }}
            />
            <rect
              className="v"
              x="363"
              y="146.3"
              width="2.5"
              height="7.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.43s' }}
            />
            <rect
              className="v"
              x="370"
              y="140.7"
              width="2.5"
              height="18.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.96s' }}
            />
            <rect
              className="v"
              x="377"
              y="131.0"
              width="2.5"
              height="38.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.49s' }}
            />
            <rect
              className="v"
              x="384"
              y="135.5"
              width="2.5"
              height="29.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.12s' }}
            />
            <rect
              className="v"
              x="391"
              y="134.7"
              width="2.5"
              height="30.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.65s' }}
            />
            <rect
              className="v"
              x="398"
              y="136.7"
              width="2.5"
              height="26.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.18s' }}
            />
            <rect
              className="v"
              x="405"
              y="129.3"
              width="2.5"
              height="41.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.71s' }}
            />
            <rect
              className="v"
              x="412"
              y="87.5"
              width="2.5"
              height="125.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.34s' }}
            />
            <rect
              className="v"
              x="419"
              y="131.8"
              width="2.5"
              height="36.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.87s' }}
            />
            <rect
              className="v"
              x="426"
              y="118.3"
              width="2.5"
              height="63.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.4s' }}
            />
            <rect
              className="v"
              x="433"
              y="112.6"
              width="2.5"
              height="74.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.03s' }}
            />
            <rect
              className="v"
              x="440"
              y="103.3"
              width="2.5"
              height="93.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.56s' }}
            />
            <rect
              className="v"
              x="447"
              y="91.6"
              width="2.5"
              height="116.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.09s' }}
            />
            <rect
              className="v"
              x="454"
              y="81.9"
              width="2.5"
              height="136.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.62s' }}
            />
            <rect
              className="v"
              x="461"
              y="112.3"
              width="2.5"
              height="75.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.25s' }}
            />
            <rect
              className="v"
              x="468"
              y="89.3"
              width="2.5"
              height="121.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.78s' }}
            />
            <rect
              className="v"
              x="475"
              y="126.6"
              width="2.5"
              height="46.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.31s' }}
            />
            <rect
              className="v"
              x="482"
              y="111.3"
              width="2.5"
              height="77.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.84s' }}
            />
            <rect
              className="v"
              x="489"
              y="45.900000000000006"
              width="2.5"
              height="208.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.47s' }}
            />
            <rect
              className="v"
              x="496"
              y="122.1"
              width="2.5"
              height="55.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.0s' }}
            />
            <rect
              className="v"
              x="503"
              y="91.4"
              width="2.5"
              height="117.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.53s' }}
            />
            <rect
              className="v"
              x="510"
              y="74.0"
              width="2.5"
              height="152.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.16s' }}
            />
            <rect
              className="v"
              x="517"
              y="80.0"
              width="2.5"
              height="140.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.69s' }}
            />
            <rect
              className="v"
              x="524"
              y="75.0"
              width="2.5"
              height="150.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.22s' }}
            />
            <rect
              className="v"
              x="531"
              y="80.1"
              width="2.5"
              height="139.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.75s' }}
            />
            <rect
              className="v"
              x="538"
              y="109.9"
              width="2.5"
              height="80.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.38s' }}
            />
            <rect
              className="v"
              x="545"
              y="52.099999999999994"
              width="2.5"
              height="195.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.91s' }}
            />
            <rect
              className="v"
              x="552"
              y="122.2"
              width="2.5"
              height="55.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.44s' }}
            />
            <rect
              className="v"
              x="559"
              y="108.3"
              width="2.5"
              height="83.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.07s' }}
            />
            <rect
              className="v"
              x="566"
              y="61.400000000000006"
              width="2.5"
              height="177.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.6s' }}
            />
            <rect
              className="v"
              x="573"
              y="119.9"
              width="2.5"
              height="60.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.13s' }}
            />
            <rect
              className="v"
              x="580"
              y="80.3"
              width="2.5"
              height="139.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.66s' }}
            />
            <rect
              className="v"
              x="587"
              y="66.5"
              width="2.5"
              height="167.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.29s' }}
            />
            <rect
              className="v"
              x="594"
              y="82.3"
              width="2.5"
              height="135.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.82s' }}
            />
            <rect
              className="v"
              x="601"
              y="94.1"
              width="2.5"
              height="111.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.35s' }}
            />
            <rect
              className="v"
              x="608"
              y="104.4"
              width="2.5"
              height="91.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.88s' }}
            />
            <rect
              className="v"
              x="615"
              y="120.7"
              width="2.5"
              height="58.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.51s' }}
            />
            <rect
              className="v"
              x="622"
              y="56.7"
              width="2.5"
              height="186.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.04s' }}
            />
            <rect
              className="v"
              x="629"
              y="124.0"
              width="2.5"
              height="52.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.57s' }}
            />
            <rect
              className="v"
              x="636"
              y="118.1"
              width="2.5"
              height="63.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.2s' }}
            />
            <rect
              className="v"
              x="643"
              y="107.8"
              width="2.5"
              height="84.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.73s' }}
            />
            <rect
              className="v"
              x="650"
              y="126.4"
              width="2.5"
              height="47.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.26s' }}
            />
            <rect
              className="v"
              x="657"
              y="100.2"
              width="2.5"
              height="99.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.79s' }}
            />
            <rect
              className="v"
              x="664"
              y="102.1"
              width="2.5"
              height="95.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.42s' }}
            />
            <rect
              className="v"
              x="671"
              y="113.8"
              width="2.5"
              height="72.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.95s' }}
            />
            <rect
              className="v"
              x="678"
              y="131.5"
              width="2.5"
              height="37.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.48s' }}
            />
            <rect
              className="v"
              x="685"
              y="134.5"
              width="2.5"
              height="31.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.11s' }}
            />
            <rect
              className="v"
              x="692"
              y="139.4"
              width="2.5"
              height="21.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.64s' }}
            />
            <rect
              className="v"
              x="699"
              y="121.8"
              width="2.5"
              height="56.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.17s' }}
            />
            <rect
              className="v"
              x="706"
              y="142.0"
              width="2.5"
              height="16.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.7s' }}
            />
            <rect
              className="v"
              x="713"
              y="144.5"
              width="2.5"
              height="11.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.33s' }}
            />
            <rect
              className="v"
              x="720"
              y="147.0"
              width="2.5"
              height="6.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.86s' }}
            />
            <rect
              className="v"
              x="727"
              y="144.7"
              width="2.5"
              height="10.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.39s' }}
            />
            <rect
              className="v"
              x="734"
              y="135.1"
              width="2.5"
              height="29.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.02s' }}
            />
            <rect
              className="v"
              x="741"
              y="131.1"
              width="2.5"
              height="37.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.55s' }}
            />
            <rect
              className="v"
              x="748"
              y="127.6"
              width="2.5"
              height="44.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.08s' }}
            />
            <rect
              className="v"
              x="755"
              y="136.9"
              width="2.5"
              height="26.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.61s' }}
            />
            <rect
              className="v"
              x="762"
              y="134.7"
              width="2.5"
              height="30.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.24s' }}
            />
            <rect
              className="v"
              x="769"
              y="135.6"
              width="2.5"
              height="28.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.77s' }}
            />
            <rect
              className="v"
              x="776"
              y="83.7"
              width="2.5"
              height="132.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.3s' }}
            />
            <rect
              className="v"
              x="783"
              y="121.6"
              width="2.5"
              height="56.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.83s' }}
            />
            <rect
              className="v"
              x="790"
              y="113.2"
              width="2.5"
              height="73.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.46s' }}
            />
            <rect
              className="v"
              x="797"
              y="121.3"
              width="2.5"
              height="57.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.99s' }}
            />
            <rect
              className="v"
              x="804"
              y="109.5"
              width="2.5"
              height="81.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.52s' }}
            />
            <rect
              className="v"
              x="811"
              y="76.7"
              width="2.5"
              height="146.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.15s' }}
            />
            <rect
              className="v"
              x="818"
              y="96.4"
              width="2.5"
              height="107.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.68s' }}
            />
            <rect
              className="v"
              x="825"
              y="90.6"
              width="2.5"
              height="118.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.21s' }}
            />
            <rect
              className="v"
              x="832"
              y="97.0"
              width="2.5"
              height="106.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.74s' }}
            />
            <rect
              className="v"
              x="839"
              y="118.5"
              width="2.5"
              height="63.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.37s' }}
            />
            <rect
              className="v"
              x="846"
              y="127.4"
              width="2.5"
              height="45.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.9s' }}
            />
            <rect
              className="v"
              x="853"
              y="44.5"
              width="2.5"
              height="211.0"
              rx="1.25"
              fill="#F0353C"
              style={{ animationDelay: '-1.43s' }}
            />
            <rect
              className="v"
              x="860"
              y="102.1"
              width="2.5"
              height="95.8"
              rx="1.25"
              fill="#F0353C"
              style={{ animationDelay: '-0.06s' }}
            />
            <rect
              className="v"
              x="867"
              y="82.6"
              width="2.5"
              height="134.8"
              rx="1.25"
              fill="#F0353C"
              style={{ animationDelay: '-0.59s' }}
            />
            <rect
              className="v"
              x="874"
              y="91.9"
              width="2.5"
              height="116.2"
              rx="1.25"
              fill="#F0353C"
              style={{ animationDelay: '-1.12s' }}
            />
            <rect
              className="v"
              x="881"
              y="83.6"
              width="2.5"
              height="132.8"
              rx="1.25"
              fill="#F0353C"
              style={{ animationDelay: '-1.65s' }}
            />
            <rect
              className="v"
              x="888"
              y="59.099999999999994"
              width="2.5"
              height="181.8"
              rx="1.25"
              fill="#F0353C"
              style={{ animationDelay: '-0.28s' }}
            />
            <rect
              className="v"
              x="895"
              y="99.3"
              width="2.5"
              height="101.4"
              rx="1.25"
              fill="#F0353C"
              style={{ animationDelay: '-0.81s' }}
            />
            <rect
              className="v"
              x="902"
              y="83.0"
              width="2.5"
              height="134.0"
              rx="1.25"
              fill="#F0353C"
              style={{ animationDelay: '-1.34s' }}
            />
            <rect
              className="v"
              x="909"
              y="62.900000000000006"
              width="2.5"
              height="174.2"
              rx="1.25"
              fill="#F0353C"
              style={{ animationDelay: '-1.87s' }}
            />
            <rect
              className="v"
              x="916"
              y="107.2"
              width="2.5"
              height="85.6"
              rx="1.25"
              fill="#F0353C"
              style={{ animationDelay: '-0.5s' }}
            />
            <rect
              className="v"
              x="923"
              y="122.4"
              width="2.5"
              height="55.2"
              rx="1.25"
              fill="#F0353C"
              style={{ animationDelay: '-1.03s' }}
            />
            <rect
              className="v"
              x="930"
              y="60.7"
              width="2.5"
              height="178.6"
              rx="1.25"
              fill="#F0353C"
              style={{ animationDelay: '-1.56s' }}
            />
            <rect
              className="v"
              x="937"
              y="104.3"
              width="2.5"
              height="91.4"
              rx="1.25"
              fill="#F0353C"
              style={{ animationDelay: '-0.19s' }}
            />
            <rect
              className="v"
              x="944"
              y="71.9"
              width="2.5"
              height="156.2"
              rx="1.25"
              fill="#F0353C"
              style={{ animationDelay: '-0.72s' }}
            />
            <rect
              className="v"
              x="951"
              y="88.3"
              width="2.5"
              height="123.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.25s' }}
            />
            <rect
              className="v"
              x="958"
              y="80.7"
              width="2.5"
              height="138.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.78s' }}
            />
            <rect
              className="v"
              x="965"
              y="82.6"
              width="2.5"
              height="134.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.41s' }}
            />
            <rect
              className="v"
              x="972"
              y="118.8"
              width="2.5"
              height="62.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.94s' }}
            />
            <rect
              className="v"
              x="979"
              y="100.0"
              width="2.5"
              height="100.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.47s' }}
            />
            <rect
              className="v"
              x="986"
              y="67.9"
              width="2.5"
              height="164.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.1s' }}
            />
            <rect
              className="v"
              x="993"
              y="109.2"
              width="2.5"
              height="81.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.63s' }}
            />
            <rect
              className="v"
              x="1000"
              y="125.7"
              width="2.5"
              height="48.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.16s' }}
            />
            <rect
              className="v"
              x="1007"
              y="106.8"
              width="2.5"
              height="86.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.69s' }}
            />
            <rect
              className="v"
              x="1014"
              y="125.6"
              width="2.5"
              height="48.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.32s' }}
            />
            <rect
              className="v"
              x="1021"
              y="97.5"
              width="2.5"
              height="105.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.85s' }}
            />
            <rect
              className="v"
              x="1028"
              y="117.3"
              width="2.5"
              height="65.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.38s' }}
            />
            <rect
              className="v"
              x="1035"
              y="112.4"
              width="2.5"
              height="75.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.01s' }}
            />
            <rect
              className="v"
              x="1042"
              y="127.7"
              width="2.5"
              height="44.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.54s' }}
            />
            <rect
              className="v"
              x="1049"
              y="139.3"
              width="2.5"
              height="21.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.07s' }}
            />
            <rect
              className="v"
              x="1056"
              y="134.8"
              width="2.5"
              height="30.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.6s' }}
            />
            <rect
              className="v"
              x="1063"
              y="128.9"
              width="2.5"
              height="42.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.23s' }}
            />
            <rect
              className="v"
              x="1070"
              y="141.3"
              width="2.5"
              height="17.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.76s' }}
            />
            <rect
              className="v"
              x="1077"
              y="146.6"
              width="2.5"
              height="6.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.29s' }}
            />
            <rect
              className="v"
              x="1084"
              y="146.2"
              width="2.5"
              height="7.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.82s' }}
            />
            <rect
              className="v"
              x="1091"
              y="144.8"
              width="2.5"
              height="10.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.45s' }}
            />
            <rect
              className="v"
              x="1098"
              y="129.8"
              width="2.5"
              height="40.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.98s' }}
            />
            <rect
              className="v"
              x="1105"
              y="134.7"
              width="2.5"
              height="30.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.51s' }}
            />
            <rect
              className="v"
              x="1112"
              y="120.7"
              width="2.5"
              height="58.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.14s' }}
            />
            <rect
              className="v"
              x="1119"
              y="136.9"
              width="2.5"
              height="26.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.67s' }}
            />
            <rect
              className="v"
              x="1126"
              y="135.8"
              width="2.5"
              height="28.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.2s' }}
            />
            <rect
              className="v"
              x="1133"
              y="124.1"
              width="2.5"
              height="51.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.73s' }}
            />
            <rect
              className="v"
              x="1140"
              y="86.7"
              width="2.5"
              height="126.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.36s' }}
            />
            <rect
              className="v"
              x="1147"
              y="102.7"
              width="2.5"
              height="94.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.89s' }}
            />
            <rect
              className="v"
              x="1154"
              y="114.1"
              width="2.5"
              height="71.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.42s' }}
            />
            <rect
              className="v"
              x="1161"
              y="129.2"
              width="2.5"
              height="41.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.05s' }}
            />
            <rect
              className="v"
              x="1168"
              y="120.4"
              width="2.5"
              height="59.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.58s' }}
            />
            <rect
              className="v"
              x="1175"
              y="68.0"
              width="2.5"
              height="164.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.11s' }}
            />
            <rect
              className="v"
              x="1182"
              y="118.2"
              width="2.5"
              height="63.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.64s' }}
            />
            <rect
              className="v"
              x="1189"
              y="75.3"
              width="2.5"
              height="149.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.27s' }}
            />
            <rect
              className="v"
              x="1196"
              y="110.4"
              width="2.5"
              height="79.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.8s' }}
            />
            <rect
              className="v"
              x="1203"
              y="116.3"
              width="2.5"
              height="67.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.33s' }}
            />
            <rect
              className="v"
              x="1210"
              y="109.9"
              width="2.5"
              height="80.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.86s' }}
            />
            <rect
              className="v"
              x="1217"
              y="53.900000000000006"
              width="2.5"
              height="192.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.49s' }}
            />
            <rect
              className="v"
              x="1224"
              y="72.1"
              width="2.5"
              height="155.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.02s' }}
            />
            <rect
              className="v"
              x="1231"
              y="84.7"
              width="2.5"
              height="130.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.55s' }}
            />
            <rect
              className="v"
              x="1238"
              y="109.5"
              width="2.5"
              height="81.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.18s' }}
            />
            <rect
              className="v"
              x="1245"
              y="93.6"
              width="2.5"
              height="112.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.71s' }}
            />
            <rect
              className="v"
              x="1252"
              y="50.2"
              width="2.5"
              height="199.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.24s' }}
            />
            <rect
              className="v"
              x="1259"
              y="125.2"
              width="2.5"
              height="49.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.77s' }}
            />
            <rect
              className="v"
              x="1266"
              y="64.9"
              width="2.5"
              height="170.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.4s' }}
            />
            <rect
              className="v"
              x="1273"
              y="81.9"
              width="2.5"
              height="136.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.93s' }}
            />
            <rect
              className="v"
              x="1280"
              y="98.5"
              width="2.5"
              height="103.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.46s' }}
            />
            <rect
              className="v"
              x="1287"
              y="114.6"
              width="2.5"
              height="70.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.09s' }}
            />
            <rect
              className="v"
              x="1294"
              y="69.8"
              width="2.5"
              height="160.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.62s' }}
            />
            <rect
              className="v"
              x="1301"
              y="76.3"
              width="2.5"
              height="147.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.15s' }}
            />
            <rect
              className="v"
              x="1308"
              y="75.3"
              width="2.5"
              height="149.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.68s' }}
            />
            <rect
              className="v"
              x="1315"
              y="110.4"
              width="2.5"
              height="79.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.31s' }}
            />
            <rect
              className="v"
              x="1322"
              y="85.9"
              width="2.5"
              height="128.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.84s' }}
            />
            <rect
              className="v"
              x="1329"
              y="75.6"
              width="2.5"
              height="148.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.37s' }}
            />
            <rect
              className="v"
              x="1336"
              y="120.5"
              width="2.5"
              height="59.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.0s' }}
            />
            <rect
              className="v"
              x="1343"
              y="87.0"
              width="2.5"
              height="126.0"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.53s' }}
            />
            <rect
              className="v"
              x="1350"
              y="85.8"
              width="2.5"
              height="128.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.06s' }}
            />
            <rect
              className="v"
              x="1357"
              y="99.6"
              width="2.5"
              height="100.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.59s' }}
            />
            <rect
              className="v"
              x="1364"
              y="130.6"
              width="2.5"
              height="38.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.22s' }}
            />
            <rect
              className="v"
              x="1371"
              y="111.3"
              width="2.5"
              height="77.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.75s' }}
            />
            <rect
              className="v"
              x="1378"
              y="111.3"
              width="2.5"
              height="77.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.28s' }}
            />
            <rect
              className="v"
              x="1385"
              y="101.8"
              width="2.5"
              height="96.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.81s' }}
            />
            <rect
              className="v"
              x="1392"
              y="131.9"
              width="2.5"
              height="36.2"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.44s' }}
            />
            <rect
              className="v"
              x="1399"
              y="115.1"
              width="2.5"
              height="69.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.97s' }}
            />
            <rect
              className="v"
              x="1406"
              y="125.7"
              width="2.5"
              height="48.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.5s' }}
            />
            <rect
              className="v"
              x="1413"
              y="137.8"
              width="2.5"
              height="24.4"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.13s' }}
            />
            <rect
              className="v"
              x="1420"
              y="133.6"
              width="2.5"
              height="32.8"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-0.66s' }}
            />
            <rect
              className="v"
              x="1427"
              y="136.2"
              width="2.5"
              height="27.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.19s' }}
            />
            <rect
              className="v"
              x="1434"
              y="143.2"
              width="2.5"
              height="13.6"
              rx="1.25"
              fill="#D6D0CD"
              style={{ animationDelay: '-1.72s' }}
            />
          </svg>
          <section
            aria-label="How Route Push works"
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: '44px',
              paddingBottom: 'clamp(56px, 5vw, 72px)',
            }}
          >
            <ol className="four" style={{ listStyle: 'none', margin: '0', padding: '0' }}>
              <li style={{ borderTop: '1px solid #5A524F', paddingTop: '18px' }}>
                <h2 style={{ margin: '0', fontSize: 'var(--body)', lineHeight: '1.25', fontWeight: '600' }}>
                  An enquiry arrives
                </h2>
                <p
                  style={{ margin: '8px 0 0', fontSize: 'var(--body)', lineHeight: '1.45', color: '#D6D0CD' }}
                >
                  From your website, an ad, WhatsApp or a missed call.
                </p>
              </li>
              <li style={{ borderTop: '1px solid #5A524F', paddingTop: '18px' }}>
                <h2 style={{ margin: '0', fontSize: 'var(--body)', lineHeight: '1.25', fontWeight: '600' }}>
                  Route Push calls
                </h2>
                <p
                  style={{ margin: '8px 0 0', fontSize: 'var(--body)', lineHeight: '1.45', color: '#D6D0CD' }}
                >
                  It speaks naturally, answers questions and finds out what the person needs.
                </p>
              </li>
              <li style={{ borderTop: '1px solid #FF7B76', paddingTop: '18px' }}>
                <h2 style={{ margin: '0', fontSize: 'var(--body)', lineHeight: '1.25', fontWeight: '600' }}>
                  Details and quotation go out
                </h2>
                <p
                  style={{ margin: '8px 0 0', fontSize: 'var(--body)', lineHeight: '1.45', color: '#D6D0CD' }}
                >
                  Sent on WhatsApp, SMS or email, while interest is high.
                </p>
              </li>
              <li style={{ borderTop: '1px solid #5A524F', paddingTop: '18px' }}>
                <h2 style={{ margin: '0', fontSize: 'var(--body)', lineHeight: '1.25', fontWeight: '600' }}>
                  You see everything
                </h2>
                <p
                  style={{ margin: '8px 0 0', fontSize: 'var(--body)', lineHeight: '1.45', color: '#D6D0CD' }}
                >
                  Every call, message and recording lands on one screen.
                </p>
              </li>
            </ol>
          </section>
        </div>
        <div id="dashboard" style={{ background: '#E6E4E1' }}>
          <section
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: 'clamp(60px, 5vw, 72px)',
              paddingBottom: 'clamp(60px, 5vw, 72px)',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '24px 72px' }}>
              <h2
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  flex: '1.7 1 480px',
                  minWidth: '0',
                  fontSize: 'var(--heading)',
                  lineHeight: '1.04',
                  textWrap: 'balance',
                }}
              >
                Sit down, open one screen, know every lead
              </h2>
              <p
                style={{
                  flex: '1 1 320px',
                  minWidth: '0',
                  margin: '0 0 6px',
                  fontSize: 'var(--body)',
                  lineHeight: '1.5',
                  color: '#3B3634',
                }}
              >
                Who is hot, who has gone quiet, who needs a call now, and what was said. Pick a lead to see
                it.
              </p>
            </div>
            <div
              style={{
                marginTop: '40px',
                display: 'flex',
                background: '#F4F3F1',
                border: '1px solid #171413',
                boxSizing: 'border-box',
              }}
            >
              <div
                className="side"
                style={{
                  flex: '0 0 176px',
                  background: '#171413',
                  color: '#FFFFFF',
                  padding: '20px 14px',
                  boxSizing: 'border-box',
                }}
              >
                <div style={{ padding: '0 6px 20px' }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '12px',
                      color: '#FFFFFF',
                      fontSize: '20px',
                      fontWeight: '800',
                      letterSpacing: '-0.03em',
                      lineHeight: '1',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '27px',
                        height: '27px',
                        borderRadius: '8px',
                        background: '#C9151E',
                        color: '#FFFFFF',
                        fontSize: 'var(--body)',
                      }}
                    >
                      rp
                    </span>
                    <span>
                      Route<span style={{ color: '#FF5A54' }}>Push</span>
                    </span>
                  </span>
                </div>
                <ul style={{ listStyle: 'none', margin: '0', padding: '0' }}>
                  <li style={{ padding: '10px 12px', fontSize: 'var(--body)', color: '#D6D0CD' }}>
                    Dashboard
                  </li>
                  <li
                    style={{
                      padding: '10px 12px',
                      fontSize: 'var(--body)',
                      background: '#C9151E',
                      color: '#FFFFFF',
                      fontWeight: '600',
                    }}
                  >
                    Leads
                  </li>
                  <li style={{ padding: '10px 12px', fontSize: 'var(--body)', color: '#D6D0CD' }}>Calls</li>
                  <li style={{ padding: '10px 12px', fontSize: 'var(--body)', color: '#D6D0CD' }}>
                    Messages
                  </li>
                  <li style={{ padding: '10px 12px', fontSize: 'var(--body)', color: '#D6D0CD' }}>
                    Recordings
                  </li>
                  <li style={{ padding: '10px 12px', fontSize: 'var(--body)', color: '#D6D0CD' }}>
                    Campaigns
                  </li>
                  <li style={{ padding: '10px 12px', fontSize: 'var(--body)', color: '#D6D0CD' }}>
                    Voice agents
                  </li>
                  <li style={{ padding: '10px 12px', fontSize: 'var(--body)', color: '#D6D0CD' }}>Reports</li>
                </ul>
              </div>
              <div
                style={{
                  flex: '1 1 0',
                  minWidth: '0',
                  padding: 'clamp(12px, 1.7vw, 24px)',
                  boxSizing: 'border-box',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    gap: '6px 24px',
                    marginBottom: '16px',
                  }}
                >
                  <p
                    style={{
                      margin: '0',
                      fontSize: 'var(--subheading)',
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                    }}
                  >
                    Leads
                  </p>
                  <p style={{ margin: '0', fontSize: 'var(--body)', color: '#55504D' }}>
                    Sample data for a property developer
                  </p>
                </div>
                <div role="group" aria-label="Filter leads by interest" className="tiles">
                  {v.tiles.map((t, i) => (
                    <Fragment key={i}>
                      <button
                        type="button"
                        aria-pressed={t.on}
                        onClick={t.pick}
                        style={{
                          padding: '14px 16px 15px',
                          border: '1px solid #DCD9D5',
                          borderRadius: '0',
                          background: t.bg,
                          color: t.fg,
                          fontFamily: 'inherit',
                          textAlign: 'left',
                          cursor: 'pointer',
                        }}
                      >
                        <span
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '9px',
                            fontSize: 'var(--body)',
                            fontWeight: '600',
                          }}
                        >
                          <span
                            aria-hidden="true"
                            style={{
                              width: '12px',
                              height: '12px',
                              boxSizing: 'border-box',
                              border: `1px solid ${t.ring}`,
                              background: t.dot,
                            }}
                          ></span>
                          {t.name}
                        </span>
                        <span
                          style={{
                            display: 'block',
                            marginTop: '6px',
                            fontSize: 'var(--subheading)',
                            fontFamily: 'Newsreader, Georgia, serif',
                            fontWeight: '400',
                            lineHeight: '1.05',
                          }}
                        >
                          {t.count}
                        </span>
                        <span
                          style={{
                            display: 'block',
                            marginTop: '4px',
                            fontSize: 'var(--body)',
                            color: t.sub,
                          }}
                        >
                          {t.note}
                        </span>
                      </button>
                    </Fragment>
                  ))}
                </div>
                <div
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #DCD9D5',
                    boxSizing: 'border-box',
                    marginTop: '14px',
                    padding: '16px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'baseline',
                      justifyContent: 'space-between',
                      gap: '6px 24px',
                      marginBottom: '14px',
                    }}
                  >
                    <h3 style={{ margin: '0', fontSize: 'var(--body)', fontWeight: '600' }}>
                      Movement between stages
                    </h3>
                    <p style={{ margin: '0', fontSize: 'var(--body)', color: '#55504D' }}>212 active leads</p>
                  </div>
                  <ol
                    style={{
                      listStyle: 'none',
                      margin: '0',
                      padding: '0',
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '14px 18px',
                    }}
                  >
                    <li style={{ flex: '1 1 100px', minWidth: '0' }}>
                      <p style={{ margin: '0', fontSize: 'var(--body)', color: '#55504D' }}>New</p>
                      <p
                        style={{
                          margin: '2px 0 8px',
                          fontSize: 'var(--subheading)',
                          fontFamily: 'Newsreader, Georgia, serif',
                          fontWeight: '400',
                          lineHeight: '1.1',
                        }}
                      >
                        48
                      </p>
                      <div aria-hidden="true" style={{ height: '8px', background: '#EFEDEA' }}>
                        <div style={{ width: '75%', height: '8px', background: '#171413' }}></div>
                      </div>
                      <p
                        style={{
                          margin: '7px 0 0',
                          fontSize: 'var(--body)',
                          fontWeight: '600',
                          minHeight: '22px',
                          color: '#A81119',
                        }}
                      ></p>
                    </li>
                    <li style={{ flex: '1 1 100px', minWidth: '0' }}>
                      <p style={{ margin: '0', fontSize: 'var(--body)', color: '#55504D' }}>Contacted</p>
                      <p
                        style={{
                          margin: '2px 0 8px',
                          fontSize: 'var(--subheading)',
                          fontFamily: 'Newsreader, Georgia, serif',
                          fontWeight: '400',
                          lineHeight: '1.1',
                        }}
                      >
                        64
                      </p>
                      <div aria-hidden="true" style={{ height: '8px', background: '#EFEDEA' }}>
                        <div style={{ width: '100%', height: '8px', background: '#171413' }}></div>
                      </div>
                      <p
                        style={{
                          margin: '7px 0 0',
                          fontSize: 'var(--body)',
                          fontWeight: '600',
                          minHeight: '22px',
                          color: '#A81119',
                        }}
                      >
                        +21 today
                      </p>
                    </li>
                    <li style={{ flex: '1 1 100px', minWidth: '0' }}>
                      <p style={{ margin: '0', fontSize: 'var(--body)', color: '#55504D' }}>Qualified</p>
                      <p
                        style={{
                          margin: '2px 0 8px',
                          fontSize: 'var(--subheading)',
                          fontFamily: 'Newsreader, Georgia, serif',
                          fontWeight: '400',
                          lineHeight: '1.1',
                        }}
                      >
                        46
                      </p>
                      <div aria-hidden="true" style={{ height: '8px', background: '#EFEDEA' }}>
                        <div style={{ width: '72%', height: '8px', background: '#171413' }}></div>
                      </div>
                      <p
                        style={{
                          margin: '7px 0 0',
                          fontSize: 'var(--body)',
                          fontWeight: '600',
                          minHeight: '22px',
                          color: '#A81119',
                        }}
                      >
                        +9 today
                      </p>
                    </li>
                    <li style={{ flex: '1 1 100px', minWidth: '0' }}>
                      <p style={{ margin: '0', fontSize: 'var(--body)', color: '#55504D' }}>Site visit</p>
                      <p
                        style={{
                          margin: '2px 0 8px',
                          fontSize: 'var(--subheading)',
                          fontFamily: 'Newsreader, Georgia, serif',
                          fontWeight: '400',
                          lineHeight: '1.1',
                        }}
                      >
                        28
                      </p>
                      <div aria-hidden="true" style={{ height: '8px', background: '#EFEDEA' }}>
                        <div style={{ width: '44%', height: '8px', background: '#171413' }}></div>
                      </div>
                      <p
                        style={{
                          margin: '7px 0 0',
                          fontSize: 'var(--body)',
                          fontWeight: '600',
                          minHeight: '22px',
                          color: '#A81119',
                        }}
                      >
                        +6 today
                      </p>
                    </li>
                    <li style={{ flex: '1 1 100px', minWidth: '0' }}>
                      <p style={{ margin: '0', fontSize: 'var(--body)', color: '#55504D' }}>Quotation</p>
                      <p
                        style={{
                          margin: '2px 0 8px',
                          fontSize: 'var(--subheading)',
                          fontFamily: 'Newsreader, Georgia, serif',
                          fontWeight: '400',
                          lineHeight: '1.1',
                        }}
                      >
                        17
                      </p>
                      <div aria-hidden="true" style={{ height: '8px', background: '#EFEDEA' }}>
                        <div style={{ width: '27%', height: '8px', background: '#171413' }}></div>
                      </div>
                      <p
                        style={{
                          margin: '7px 0 0',
                          fontSize: 'var(--body)',
                          fontWeight: '600',
                          minHeight: '22px',
                          color: '#A81119',
                        }}
                      >
                        +4 today
                      </p>
                    </li>
                    <li style={{ flex: '1 1 100px', minWidth: '0' }}>
                      <p style={{ margin: '0', fontSize: 'var(--body)', color: '#55504D' }}>Won</p>
                      <p
                        style={{
                          margin: '2px 0 8px',
                          fontSize: 'var(--subheading)',
                          fontFamily: 'Newsreader, Georgia, serif',
                          fontWeight: '400',
                          lineHeight: '1.1',
                        }}
                      >
                        9
                      </p>
                      <div aria-hidden="true" style={{ height: '8px', background: '#EFEDEA' }}>
                        <div style={{ width: '14%', height: '8px', background: '#C9151E' }}></div>
                      </div>
                      <p
                        style={{
                          margin: '7px 0 0',
                          fontSize: 'var(--body)',
                          fontWeight: '600',
                          minHeight: '22px',
                          color: '#A81119',
                        }}
                      >
                        +1 today
                      </p>
                    </li>
                  </ol>
                </div>
                <div
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #DCD9D5',
                    boxSizing: 'border-box',
                    marginTop: '14px',
                    padding: '13px 16px 14px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'baseline',
                    gap: '6px 32px',
                  }}
                >
                  <h3 style={{ margin: '0', fontSize: 'var(--body)', fontWeight: '600' }}>Today</h3>
                  <p style={{ margin: '0', fontSize: 'var(--body)', color: '#3B3634' }}>
                    <span style={{ fontSize: 'var(--body)', fontWeight: '600', color: '#171413' }}>312</span>
                    {' calls made'}
                  </p>
                  <p style={{ margin: '0', fontSize: 'var(--body)', color: '#3B3634' }}>
                    <span style={{ fontSize: 'var(--body)', fontWeight: '600', color: '#171413' }}>141</span>
                    {' answered'}
                  </p>
                  <p style={{ margin: '0', fontSize: 'var(--body)', color: '#3B3634' }}>
                    <span style={{ fontSize: 'var(--body)', fontWeight: '600', color: '#171413' }}>208</span>
                    {' messages sent'}
                  </p>
                  <p style={{ margin: '0', fontSize: 'var(--body)', color: '#3B3634' }}>
                    <span style={{ fontSize: 'var(--body)', fontWeight: '600', color: '#171413' }}>141</span>
                    {' recordings saved'}
                  </p>
                </div>
                <div className="work" style={{ marginTop: '14px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div
                      style={{ background: '#FFFFFF', border: '1px solid #DCD9D5', boxSizing: 'border-box' }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'baseline',
                          justifyContent: 'space-between',
                          gap: '6px 24px',
                          padding: '16px 16px 10px',
                        }}
                      >
                        <h3 style={{ margin: '0', fontSize: 'var(--body)', fontWeight: '600' }}>Lead list</h3>
                        <p style={{ margin: '0', fontSize: 'var(--body)', color: '#55504D' }}>{v.showing}</p>
                      </div>
                      <div style={{ overflowX: 'auto' }}>
                        <table
                          className="leads"
                          style={{
                            width: '100%',
                            minWidth: '480px',
                            fontSize: 'var(--body)',
                            lineHeight: '1.35',
                          }}
                        >
                          <thead>
                            <tr>
                              <th
                                scope="col"
                                style={{
                                  width: '29%',
                                  padding: '10px 12px',
                                  textAlign: 'left',
                                  fontSize: 'var(--body)',
                                  fontWeight: '400',
                                  color: '#55504D',
                                }}
                              >
                                Lead
                              </th>
                              <th
                                scope="col"
                                style={{
                                  width: '16%',
                                  padding: '10px 12px',
                                  textAlign: 'left',
                                  fontSize: 'var(--body)',
                                  fontWeight: '400',
                                  color: '#55504D',
                                }}
                              >
                                Interest
                              </th>
                              <th
                                scope="col"
                                style={{
                                  width: '19%',
                                  padding: '10px 12px',
                                  textAlign: 'left',
                                  fontSize: 'var(--body)',
                                  fontWeight: '400',
                                  color: '#55504D',
                                }}
                              >
                                Stage
                              </th>
                              <th
                                scope="col"
                                style={{
                                  width: '36%',
                                  padding: '10px 12px',
                                  textAlign: 'left',
                                  fontSize: 'var(--body)',
                                  fontWeight: '400',
                                  color: '#55504D',
                                }}
                              >
                                Next step
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {v.rows.map((r, i) => (
                              <Fragment key={i}>
                                <tr>
                                  <th
                                    scope="row"
                                    style={{
                                      padding: '13px 12px',
                                      borderTop: '1px solid #E6E4E1',
                                      background: r.row,
                                      verticalAlign: 'middle',
                                      textAlign: 'left',
                                      fontWeight: '400',
                                    }}
                                  >
                                    <button
                                      type="button"
                                      aria-pressed={r.on}
                                      onClick={r.pick}
                                      style={{
                                        display: 'block',
                                        minHeight: '44px',
                                        padding: '0',
                                        border: '0',
                                        background: 'transparent',
                                        color: '#171413',
                                        font: 'inherit',
                                        fontWeight: '600',
                                        textAlign: 'left',
                                        textDecoration: 'underline',
                                        textDecorationColor: '#A9A39F',
                                        textUnderlineOffset: '4px',
                                        cursor: 'pointer',
                                      }}
                                    >
                                      {r.name}
                                    </button>
                                  </th>
                                  <td
                                    style={{
                                      padding: '13px 12px',
                                      borderTop: '1px solid #E6E4E1',
                                      background: r.row,
                                      verticalAlign: 'middle',
                                      textAlign: 'left',
                                      fontWeight: '400',
                                    }}
                                  >
                                    <span
                                      style={{
                                        display: 'inline-block',
                                        padding: '3px 11px 4px',
                                        border: `1px solid ${r.bd}`,
                                        background: r.bg,
                                        color: r.fg,
                                        fontSize: 'var(--body)',
                                        fontWeight: '600',
                                        lineHeight: '1.3',
                                      }}
                                    >
                                      {r.status}
                                    </span>
                                  </td>
                                  <td
                                    style={{
                                      padding: '13px 12px',
                                      borderTop: '1px solid #E6E4E1',
                                      background: r.row,
                                      verticalAlign: 'middle',
                                      textAlign: 'left',
                                      fontWeight: '400',
                                    }}
                                  >
                                    {r.stage}
                                  </td>
                                  <td
                                    style={{
                                      padding: '13px 12px',
                                      borderTop: '1px solid #E6E4E1',
                                      background: r.row,
                                      verticalAlign: 'middle',
                                      textAlign: 'left',
                                      fontWeight: '400',
                                    }}
                                  >
                                    {r.next}
                                  </td>
                                </tr>
                              </Fragment>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <div
                      style={{ background: '#FFFFFF', border: '1px solid #DCD9D5', boxSizing: 'border-box' }}
                    >
                      <h3
                        style={{
                          margin: '0',
                          padding: '16px 16px 12px',
                          fontSize: 'var(--body)',
                          fontWeight: '600',
                        }}
                      >
                        Call these people now
                      </h3>
                      {v.queue.map((q, i) => (
                        <Fragment key={i}>
                          <button
                            type="button"
                            onClick={q.pick}
                            style={{
                              width: '100%',
                              minHeight: '56px',
                              display: 'flex',
                              flexWrap: 'wrap',
                              alignItems: 'center',
                              gap: '2px 14px',
                              padding: '10px 16px',
                              border: '0',
                              borderTop: '1px solid #E6E4E1',
                              background: 'transparent',
                              color: '#171413',
                              fontFamily: 'inherit',
                              fontSize: 'var(--body)',
                              textAlign: 'left',
                              cursor: 'pointer',
                            }}
                          >
                            <span style={{ flex: '1 1 130px', fontWeight: '600' }}>{q.name}</span>
                            <span style={{ flex: '2 1 160px', color: '#3B3634' }}>{q.why}</span>
                            <span style={{ flex: 'none', color: '#A81119', fontWeight: '600' }}>
                              {q.wait}
                              {' waiting'}
                            </span>
                          </button>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                  <div
                    id="lead-detail"
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid #DCD9D5',
                      boxSizing: 'border-box',
                      padding: 'clamp(16px, 1.7vw, 24px)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: 'space-between',
                        gap: '12px',
                      }}
                    >
                      <div>
                        <h3
                          style={{
                            margin: '0',
                            fontSize: 'var(--subheading)',
                            lineHeight: '1.15',
                            fontFamily: 'Newsreader, Georgia, serif',
                            fontWeight: '400',
                          }}
                        >
                          {v.sel.name}
                        </h3>
                        <p style={{ margin: '5px 0 0', fontSize: 'var(--body)', color: '#55504D' }}>
                          {v.sel.phone}
                        </p>
                      </div>
                      <span
                        style={{
                          display: 'inline-block',
                          padding: '3px 11px 4px',
                          border: `1px solid ${v.sel.bd}`,
                          background: v.sel.bg,
                          color: v.sel.fg,
                          fontSize: 'var(--body)',
                          fontWeight: '600',
                          lineHeight: '1.3',
                        }}
                      >
                        {v.sel.status}
                      </span>
                    </div>
                    {v.sel.open && (
                      <>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '16px' }}>
                          <button
                            type="button"
                            onClick={v.callNow}
                            style={{
                              minHeight: '46px',
                              padding: '0 18px',
                              borderRadius: '0',
                              fontFamily: 'inherit',
                              fontSize: 'var(--body)',
                              fontWeight: '600',
                              cursor: 'pointer',
                              background: '#C9151E',
                              color: '#FFFFFF',
                              border: '1px solid #C9151E',
                            }}
                          >
                            Call now
                          </button>
                          <button
                            type="button"
                            onClick={v.message}
                            style={{
                              minHeight: '46px',
                              padding: '0 18px',
                              borderRadius: '0',
                              fontFamily: 'inherit',
                              fontSize: 'var(--body)',
                              fontWeight: '600',
                              cursor: 'pointer',
                              background: '#FFFFFF',
                              color: '#171413',
                              border: '1px solid #171413',
                            }}
                          >
                            Send a message
                          </button>
                        </div>
                      </>
                    )}
                    {v.sel.shut && (
                      <>
                        <p
                          style={{
                            margin: '16px 0 0',
                            padding: '11px 14px 12px',
                            border: '1px solid #8C8581',
                            fontSize: 'var(--body)',
                            fontWeight: '600',
                          }}
                        >
                          On the do-not-call list
                        </p>
                      </>
                    )}
                    <p
                      role="status"
                      style={{
                        margin: '8px 0 0',
                        fontSize: 'var(--body)',
                        lineHeight: '1.4',
                        color: '#A81119',
                      }}
                    >
                      {v.note}
                    </p>
                    <div style={{ marginTop: '18px', padding: '14px 16px 16px', background: '#F4F3F1' }}>
                      <h4
                        style={{
                          margin: '0 0 10px',
                          fontSize: 'var(--body)',
                          fontWeight: '600',
                          marginBottom: '4px',
                        }}
                      >
                        AI summary
                      </h4>
                      <p
                        style={{ margin: '0', fontSize: 'var(--body)', lineHeight: '1.45', color: '#3B3634' }}
                      >
                        {v.sel.summary}
                      </p>
                    </div>
                    <dl
                      style={{
                        margin: '14px 0 0',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                        gap: '10px 18px',
                      }}
                    >
                      {v.sel.facts.map((x, i) => (
                        <Fragment key={i}>
                          <div>
                            <dt style={{ fontSize: 'var(--body)', color: '#55504D' }}>{x.k}</dt>
                            <dd
                              style={{
                                margin: '1px 0 0',
                                fontSize: 'var(--body)',
                                fontWeight: '600',
                                lineHeight: '1.35',
                              }}
                            >
                              {x.v}
                            </dd>
                          </div>
                        </Fragment>
                      ))}
                    </dl>
                    <div style={{ marginTop: '20px', borderTop: '1px solid #DCD9D5', paddingTop: '16px' }}>
                      <h4 style={{ margin: '0 0 10px', fontSize: 'var(--body)', fontWeight: '600' }}>
                        {'Call recording, '}
                        {v.sel.length}{' '}
                        <span style={{ fontWeight: '400', color: '#55504D' }}>(sample, no sound)</span>
                      </h4>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                        <button
                          type="button"
                          onClick={v.play}
                          aria-label="Play or stop the sample recording"
                          style={{
                            flex: 'none',
                            width: '48px',
                            height: '48px',
                            padding: '0',
                            border: '0',
                            borderRadius: '50%',
                            background: '#171413',
                            color: '#FFFFFF',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          {v.stopped && (
                            <>
                              <svg aria-hidden="true" width="16" height="18" viewBox="0 0 16 18">
                                <path d="M2 1L15 9L2 17Z" fill="#FFFFFF" />
                              </svg>
                            </>
                          )}
                          {v.playing && (
                            <>
                              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
                                <path d="M1 1H15V15H1Z" fill="#FFFFFF" />
                              </svg>
                            </>
                          )}
                        </button>
                        <div
                          aria-hidden="true"
                          style={{
                            flex: '1 1 0',
                            minWidth: '0',
                            height: '40px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            overflow: 'hidden',
                          }}
                        >
                          {v.wave.map((w, i) => (
                            <Fragment key={i}>
                              <span
                                style={{ flex: 'none', width: '3px', height: w.h, background: w.c }}
                              ></span>
                            </Fragment>
                          ))}
                        </div>
                      </div>
                      <div style={{ marginTop: '12px' }}>
                        {v.sel.talk.map((l, i) => (
                          <Fragment key={i}>
                            <p
                              style={{
                                margin: '0',
                                padding: '6px 8px',
                                background: l.bg,
                                fontSize: 'var(--body)',
                                lineHeight: '1.4',
                                color: '#3B3634',
                              }}
                            >
                              <span style={{ fontWeight: '600', color: '#171413' }}>{l.who}:</span> {l.text}
                            </p>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                    <div style={{ marginTop: '16px', borderTop: '1px solid #DCD9D5', paddingTop: '16px' }}>
                      <h4 style={{ margin: '0 0 10px', fontSize: 'var(--body)', fontWeight: '600' }}>
                        Everything that happened
                      </h4>
                      {v.sel.story.map((s, i) => (
                        <Fragment key={i}>
                          <div
                            style={{
                              display: 'flex',
                              gap: '14px',
                              padding: '5px 0',
                              fontSize: 'var(--body)',
                              lineHeight: '1.4',
                            }}
                          >
                            <span style={{ flex: '0 0 86px', color: '#55504D' }}>{s.when}</span>
                            <span style={{ flex: '1 1 0', minWidth: '0' }}>{s.what}</span>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
        <div id="custom" style={{ background: '#171413', color: '#FFFFFF' }}>
          <section
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: 'clamp(60px, 5vw, 72px)',
              paddingBottom: 'clamp(60px, 5vw, 72px)',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '24px 72px' }}>
              <h2
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  flex: '1.7 1 480px',
                  minWidth: '0',
                  fontSize: 'var(--heading)',
                  lineHeight: '1.04',
                  textWrap: 'balance',
                }}
              >
                No two businesses get the same Route Push
              </h2>
              <p
                style={{
                  flex: '1 1 320px',
                  minWidth: '0',
                  margin: '0 0 6px',
                  fontSize: 'var(--body)',
                  lineHeight: '1.5',
                  color: '#D6D0CD',
                }}
              >
                A bank does not sell like a builder, and a builder does not sell like an online store. We set
                it up around your work.
              </p>
            </div>
            <div style={{ overflowX: 'auto', marginTop: '44px' }}>
              <table
                className="spec"
                style={{ width: '100%', minWidth: '960px', fontSize: 'var(--body)', lineHeight: '1.4' }}
              >
                <thead>
                  <tr>
                    <th scope="col" style={{ width: '18%', padding: '0 20px 18px 0' }}>
                      <br />
                    </th>
                    <th
                      scope="col"
                      style={{
                        width: '20.5%',
                        padding: '0 20px 18px 0',
                        textAlign: 'left',
                        fontFamily: 'Newsreader, Georgia, serif',
                        fontWeight: '400',
                        letterSpacing: '-0.02em',
                        fontSize: 'var(--subheading)',
                        lineHeight: '1.1',
                      }}
                    >
                      Banking
                    </th>
                    <th
                      scope="col"
                      style={{
                        width: '20.5%',
                        padding: '0 20px 18px 0',
                        textAlign: 'left',
                        fontFamily: 'Newsreader, Georgia, serif',
                        fontWeight: '400',
                        letterSpacing: '-0.02em',
                        fontSize: 'var(--subheading)',
                        lineHeight: '1.1',
                      }}
                    >
                      Real estate
                    </th>
                    <th
                      scope="col"
                      style={{
                        width: '20.5%',
                        padding: '0 20px 18px 0',
                        textAlign: 'left',
                        fontFamily: 'Newsreader, Georgia, serif',
                        fontWeight: '400',
                        letterSpacing: '-0.02em',
                        fontSize: 'var(--subheading)',
                        lineHeight: '1.1',
                      }}
                    >
                      E-commerce
                    </th>
                    <th
                      scope="col"
                      style={{
                        width: '20.5%',
                        padding: '0 20px 18px 0',
                        textAlign: 'left',
                        fontFamily: 'Newsreader, Georgia, serif',
                        fontWeight: '400',
                        letterSpacing: '-0.02em',
                        fontSize: 'var(--subheading)',
                        lineHeight: '1.1',
                      }}
                    >
                      Hospitals
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                        fontWeight: '600',
                        color: '#FF9A96',
                      }}
                    >
                      What starts a call
                    </th>
                    <td
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                      }}
                    >
                      A loan or card enquiry
                    </td>
                    <td
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                      }}
                    >
                      A portal, ad or website enquiry
                    </td>
                    <td
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                      }}
                    >
                      A cash-on-delivery order or an abandoned cart
                    </td>
                    <td
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                      }}
                    >
                      An appointment or package enquiry
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                        fontWeight: '600',
                        color: '#FF9A96',
                      }}
                    >
                      What it finds out
                    </th>
                    <td
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                      }}
                    >
                      Product, employment, a good time to call
                    </td>
                    <td
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                      }}
                    >
                      Budget, home size, moving date
                    </td>
                    <td
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                      }}
                    >
                      Address, delivery day, how to pay
                    </td>
                    <td
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                      }}
                    >
                      Department or package, preferred day, language
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                        fontWeight: '600',
                        color: '#FF9A96',
                      }}
                    >
                      What it sends
                    </th>
                    <td
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                      }}
                    >
                      Document checklist
                    </td>
                    <td
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                      }}
                    >
                      Floor plan, price sheet, quotation
                    </td>
                    <td
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                      }}
                    >
                      Order update, payment link
                    </td>
                    <td
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                      }}
                    >
                      Package details, appointment reminder
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                        fontWeight: '600',
                        color: '#FF9A96',
                      }}
                    >
                      Your lead stages
                    </th>
                    <td
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                      }}
                    >
                      Enquiry, documents, review, decision
                    </td>
                    <td
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                      }}
                    >
                      New, qualified, site visit, quotation, booked
                    </td>
                    <td
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                      }}
                    >
                      Order placed, confirmed, delivered, repeat
                    </td>
                    <td
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                      }}
                    >
                      Enquiry, booked, visited, follow-up
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                        fontWeight: '600',
                        color: '#FF9A96',
                      }}
                    >
                      When a person steps in
                    </th>
                    <td
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                      }}
                    >
                      Rates, eligibility and complaints
                    </td>
                    <td
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                      }}
                    >
                      Price negotiation and site visits
                    </td>
                    <td
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                      }}
                    >
                      Refunds and damaged orders
                    </td>
                    <td
                      style={{
                        padding: '18px 20px 20px 0',
                        borderTop: '1px solid #5A524F',
                        verticalAlign: 'top',
                        textAlign: 'left',
                      }}
                    >
                      Anything medical or urgent
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div
              style={{
                marginTop: '40px',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '18px 28px',
              }}
            >
              <p style={{ margin: '0', fontSize: 'var(--body)', color: '#D6D0CD' }}>Also yours to decide</p>
              <ul
                style={{
                  listStyle: 'none',
                  margin: '0',
                  padding: '0',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '10px',
                }}
              >
                <li
                  style={{
                    border: '1px solid #A9A39F',
                    padding: '9px 16px 10px',
                    fontSize: 'var(--body)',
                    fontWeight: '600',
                  }}
                >
                  Voice and languages
                </li>
                <li
                  style={{
                    border: '1px solid #A9A39F',
                    padding: '9px 16px 10px',
                    fontSize: 'var(--body)',
                    fontWeight: '600',
                  }}
                >
                  Questions
                </li>
                <li
                  style={{
                    border: '1px solid #A9A39F',
                    padding: '9px 16px 10px',
                    fontSize: 'var(--body)',
                    fontWeight: '600',
                  }}
                >
                  Lead scoring
                </li>
                <li
                  style={{
                    border: '1px solid #A9A39F',
                    padding: '9px 16px 10px',
                    fontSize: 'var(--body)',
                    fontWeight: '600',
                  }}
                >
                  Messages
                </li>
                <li
                  style={{
                    border: '1px solid #A9A39F',
                    padding: '9px 16px 10px',
                    fontSize: 'var(--body)',
                    fontWeight: '600',
                  }}
                >
                  Quotation format
                </li>
                <li
                  style={{
                    border: '1px solid #A9A39F',
                    padding: '9px 16px 10px',
                    fontSize: 'var(--body)',
                    fontWeight: '600',
                  }}
                >
                  Stages and fields
                </li>
                <li
                  style={{
                    border: '1px solid #A9A39F',
                    padding: '9px 16px 10px',
                    fontSize: 'var(--body)',
                    fontWeight: '600',
                  }}
                >
                  Handover rules
                </li>
                <li
                  style={{
                    border: '1px solid #A9A39F',
                    padding: '9px 16px 10px',
                    fontSize: 'var(--body)',
                    fontWeight: '600',
                  }}
                >
                  CRM connections
                </li>
              </ul>
            </div>
          </section>
        </div>
        <section
          id="example"
          style={{
            maxWidth: '1320px',
            margin: '0 auto',
            paddingLeft: 'clamp(20px, 4.6vw, 64px)',
            paddingRight: 'clamp(20px, 4.6vw, 64px)',
            boxSizing: 'border-box',
            paddingTop: 'clamp(60px, 5vw, 72px)',
            paddingBottom: 'clamp(60px, 5vw, 72px)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '24px 64px',
            }}
          >
            <h2
              style={{
                fontFamily: 'Newsreader, Georgia, serif',
                fontWeight: '400',
                letterSpacing: '-0.02em',
                margin: '0',
                maxWidth: '720px',
                fontSize: 'var(--heading)',
                lineHeight: '1.04',
                textWrap: 'balance',
              }}
            >
              Four businesses, four calls
            </h2>
            <div
              role="group"
              aria-label="Choose an industry"
              style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}
            >
              {v.tabs.map((t, i) => (
                <Fragment key={i}>
                  <button
                    type="button"
                    aria-pressed={t.on}
                    onClick={t.pick}
                    style={{
                      minHeight: '48px',
                      padding: '0 clamp(13px, 1.4vw, 20px)',
                      border: '1px solid #171413',
                      borderRadius: '0',
                      background: t.bg,
                      color: t.fg,
                      fontFamily: 'inherit',
                      fontSize: 'var(--body)',
                      fontWeight: '600',
                      cursor: 'pointer',
                    }}
                  >
                    {t.name}
                  </button>
                </Fragment>
              ))}
            </div>
          </div>
          <div className="demo" style={{ marginTop: '44px' }}>
            <div
              style={{
                background: '#171413',
                color: '#FFFFFF',
                padding: 'clamp(22px, 2.6vw, 38px)',
                boxSizing: 'border-box',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '20px',
                  marginBottom: '24px',
                }}
              >
                <p style={{ margin: '0', fontSize: 'var(--body)', lineHeight: '1.4', color: '#D6D0CD' }}>
                  Example conversation, not a real recording
                </p>
                <div
                  aria-hidden="true"
                  style={{ flex: 'none', display: 'flex', alignItems: 'center', gap: '3px', height: '34px' }}
                >
                  <span className="bar" style={{ height: '8px', animationDelay: '-0.0s' }}></span>
                  <span className="bar" style={{ height: '14px', animationDelay: '-0.9s' }}></span>
                  <span className="bar" style={{ height: '24px', animationDelay: '-0.4s' }}></span>
                  <span className="bar" style={{ height: '16px', animationDelay: '-1.3s' }}></span>
                  <span className="bar" style={{ height: '30px', animationDelay: '-0.8s' }}></span>
                  <span className="bar" style={{ height: '22px', animationDelay: '-0.3s' }}></span>
                  <span className="bar" style={{ height: '12px', animationDelay: '-1.2s' }}></span>
                  <span className="bar" style={{ height: '6px', animationDelay: '-0.7s' }}></span>
                  <span className="bar" style={{ height: '10px', animationDelay: '-0.2s' }}></span>
                  <span className="bar" style={{ height: '20px', animationDelay: '-1.1s' }}></span>
                  <span
                    className="bar"
                    style={{ height: '34px', animationDelay: '-0.6s', background: '#E0262F' }}
                  ></span>
                  <span className="bar" style={{ height: '26px', animationDelay: '-0.1s' }}></span>
                  <span className="bar" style={{ height: '18px', animationDelay: '-1.0s' }}></span>
                  <span className="bar" style={{ height: '28px', animationDelay: '-0.5s' }}></span>
                  <span className="bar" style={{ height: '12px', animationDelay: '-0.0s' }}></span>
                  <span className="bar" style={{ height: '8px', animationDelay: '-0.9s' }}></span>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {v.call.map((l, i) => (
                  <Fragment key={i}>
                    <div
                      style={{
                        maxWidth: '88%',
                        alignSelf: l.side,
                        boxSizing: 'border-box',
                        padding: '14px 20px 16px',
                        background: l.bg,
                        color: l.fg,
                      }}
                    >
                      <p style={{ margin: '0', fontSize: 'var(--body)', fontWeight: '600', color: l.tag }}>
                        {l.who}
                      </p>
                      <p style={{ margin: '4px 0 0', fontSize: 'var(--body)', lineHeight: '1.45' }}>
                        {l.text}
                      </p>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
            <div
              style={{ background: '#E6E4E1', padding: 'clamp(22px, 2.6vw, 38px)', boxSizing: 'border-box' }}
            >
              <p style={{ margin: '0 0 24px', fontSize: 'var(--body)', lineHeight: '1.4', color: '#3B3634' }}>
                What happens next, without anyone typing
              </p>
              {v.sent.map((m, i) => (
                <Fragment key={i}>
                  <p
                    style={{
                      fontFamily: 'Newsreader, Georgia, serif',
                      fontWeight: '400',
                      letterSpacing: '-0.02em',
                      margin: '0',
                      borderTop: '1px solid #A9A39F',
                      padding: '18px 0 20px',
                      fontSize: 'var(--subheading)',
                      lineHeight: '1.18',
                    }}
                  >
                    {m}
                  </p>
                </Fragment>
              ))}
            </div>
          </div>
        </section>
        <div style={{ background: '#C9151E', color: '#FFFFFF' }}>
          <section
            aria-label="Proof at scale"
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: 'clamp(48px, 4.6vw, 66px)',
              paddingBottom: 'clamp(52px, 5vw, 72px)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              gap: '18px 64px',
            }}
          >
            <p
              style={{
                fontFamily: 'Newsreader, Georgia, serif',
                fontWeight: '400',
                margin: '0',
                fontSize: 'var(--heading)',
                lineHeight: '0.88',
                letterSpacing: '-0.04em',
                whiteSpace: 'nowrap',
              }}
            >
              2.5 crore+
            </p>
            <p
              style={{
                flex: '1 1 340px',
                minWidth: '0',
                maxWidth: '480px',
                margin: '0',
                fontSize: 'var(--body)',
                lineHeight: '1.4',
              }}
            >
              grievance and feedback calls handled every month for a state government
            </p>
          </section>
        </div>
        <section
          style={{
            maxWidth: '1320px',
            margin: '0 auto',
            paddingLeft: 'clamp(20px, 4.6vw, 64px)',
            paddingRight: 'clamp(20px, 4.6vw, 64px)',
            boxSizing: 'border-box',
            paddingTop: 'clamp(60px, 5vw, 72px)',
            paddingBottom: 'clamp(60px, 5vw, 72px)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '36px 80px',
          }}
        >
          <div style={{ flex: '1 1 340px', minWidth: '0' }}>
            <h2
              style={{
                fontFamily: 'Newsreader, Georgia, serif',
                fontWeight: '400',
                letterSpacing: '-0.02em',
                margin: '0',
                maxWidth: '460px',
                fontSize: 'var(--heading)',
                lineHeight: '1.04',
                textWrap: 'balance',
              }}
            >
              It knows what to do next
            </h2>
            <p
              style={{
                margin: '24px 0 0',
                maxWidth: '400px',
                fontSize: 'var(--body)',
                lineHeight: '1.5',
                color: '#3B3634',
              }}
            >
              Calls and messages share one conversation, so every customer picks up where they left off.
            </p>
          </div>
          <ul
            style={{
              flex: '2 1 560px',
              minWidth: '0',
              listStyle: 'none',
              margin: '0',
              padding: '0',
              borderBottom: '1px solid #A9A39F',
            }}
          >
            <li className="rule" style={{ borderTop: '1px solid #A9A39F', padding: '18px 0 20px' }}>
              <p
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.14',
                }}
              >
                Nobody picks up
              </p>
              <p style={{ margin: '0', fontSize: 'var(--body)', lineHeight: '1.45', color: '#3B3634' }}>
                A WhatsApp or SMS goes out straight away.
              </p>
            </li>
            <li className="rule" style={{ borderTop: '1px solid #A9A39F', padding: '18px 0 20px' }}>
              <p
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.14',
                }}
              >
                They ask for the brochure
              </p>
              <p style={{ margin: '0', fontSize: 'var(--body)', lineHeight: '1.45', color: '#3B3634' }}>
                It arrives on WhatsApp during the call.
              </p>
            </li>
            <li className="rule" style={{ borderTop: '1px solid #A9A39F', padding: '18px 0 20px' }}>
              <p
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.14',
                }}
              >
                They reply to a message later
              </p>
              <p style={{ margin: '0', fontSize: 'var(--body)', lineHeight: '1.45', color: '#3B3634' }}>
                Route Push calls them back.
              </p>
            </li>
            <li className="rule" style={{ borderTop: '1px solid #A9A39F', padding: '18px 0 20px' }}>
              <p
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.14',
                }}
              >
                They are ready to buy
              </p>
              <p style={{ margin: '0', fontSize: 'var(--body)', lineHeight: '1.45', color: '#3B3634' }}>
                A person on your team joins the call.
              </p>
            </li>
            <li className="rule" style={{ borderTop: '1px solid #A9A39F', padding: '18px 0 20px' }}>
              <p
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.14',
                }}
              >
                They get frustrated
              </p>
              <p style={{ margin: '0', fontSize: 'var(--body)', lineHeight: '1.45', color: '#3B3634' }}>
                The call is handed over, and nothing has to be repeated.
              </p>
            </li>
          </ul>
        </section>
        <div id="languages" style={{ background: '#171413', color: '#FFFFFF' }}>
          <section
            style={{
              maxWidth: '1320px',
              margin: '0 auto',
              paddingLeft: 'clamp(20px, 4.6vw, 64px)',
              paddingRight: 'clamp(20px, 4.6vw, 64px)',
              boxSizing: 'border-box',
              paddingTop: 'clamp(60px, 5vw, 72px)',
              paddingBottom: 'clamp(60px, 5vw, 72px)',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '24px 72px' }}>
              <h2
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  flex: '1.7 1 480px',
                  minWidth: '0',
                  fontSize: 'var(--heading)',
                  lineHeight: '1.04',
                  textWrap: 'balance',
                }}
              >
                It speaks the way your customers do
              </h2>
              <p
                style={{
                  flex: '1 1 320px',
                  minWidth: '0',
                  margin: '0 0 6px',
                  fontSize: 'var(--body)',
                  lineHeight: '1.5',
                  color: '#D6D0CD',
                }}
              >
                People can talk normally or press a key. You choose the languages for each campaign.
              </p>
            </div>
            <ul className="langs" style={{ listStyle: 'none', margin: '44px 0 0', padding: '0' }}>
              <li style={{ borderTop: '1px solid #5A524F', padding: '16px 0 6px' }}>
                <p
                  lang="hi"
                  style={{
                    margin: '0',
                    height: '84px',
                    display: 'flex',
                    alignItems: 'center',
                    fontFamily:
                      "Newsreader, 'Noto Serif Devanagari', 'Noto Serif Telugu', 'Noto Serif Tamil', 'Noto Serif Kannada', 'Noto Naskh Arabic', serif",
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.3',
                    whiteSpace: 'nowrap',
                  }}
                >
                  हिन्दी
                </p>
                <p style={{ margin: '4px 0 0', fontSize: 'var(--body)', color: '#D6D0CD' }}>Hindi</p>
              </li>
              <li style={{ borderTop: '1px solid #5A524F', padding: '16px 0 6px' }}>
                <p
                  lang="te"
                  style={{
                    margin: '0',
                    height: '84px',
                    display: 'flex',
                    alignItems: 'center',
                    fontFamily:
                      "Newsreader, 'Noto Serif Devanagari', 'Noto Serif Telugu', 'Noto Serif Tamil', 'Noto Serif Kannada', 'Noto Naskh Arabic', serif",
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.3',
                    whiteSpace: 'nowrap',
                  }}
                >
                  తెలుగు
                </p>
                <p style={{ margin: '4px 0 0', fontSize: 'var(--body)', color: '#D6D0CD' }}>Telugu</p>
              </li>
              <li style={{ borderTop: '1px solid #5A524F', padding: '16px 0 6px' }}>
                <p
                  lang="ta"
                  style={{
                    margin: '0',
                    height: '84px',
                    display: 'flex',
                    alignItems: 'center',
                    fontFamily:
                      "Newsreader, 'Noto Serif Devanagari', 'Noto Serif Telugu', 'Noto Serif Tamil', 'Noto Serif Kannada', 'Noto Naskh Arabic', serif",
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.3',
                    whiteSpace: 'nowrap',
                  }}
                >
                  தமிழ்
                </p>
                <p style={{ margin: '4px 0 0', fontSize: 'var(--body)', color: '#D6D0CD' }}>Tamil</p>
              </li>
              <li style={{ borderTop: '1px solid #5A524F', padding: '16px 0 6px' }}>
                <p
                  lang="kn"
                  style={{
                    margin: '0',
                    height: '84px',
                    display: 'flex',
                    alignItems: 'center',
                    fontFamily:
                      "Newsreader, 'Noto Serif Devanagari', 'Noto Serif Telugu', 'Noto Serif Tamil', 'Noto Serif Kannada', 'Noto Naskh Arabic', serif",
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.3',
                    whiteSpace: 'nowrap',
                  }}
                >
                  ಕನ್ನಡ
                </p>
                <p style={{ margin: '4px 0 0', fontSize: 'var(--body)', color: '#D6D0CD' }}>Kannada</p>
              </li>
              <li style={{ borderTop: '1px solid #5A524F', padding: '16px 0 6px' }}>
                <p
                  lang="ur"
                  style={{
                    margin: '0',
                    height: '84px',
                    display: 'flex',
                    alignItems: 'center',
                    fontFamily:
                      "Newsreader, 'Noto Serif Devanagari', 'Noto Serif Telugu', 'Noto Serif Tamil', 'Noto Serif Kannada', 'Noto Naskh Arabic', serif",
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.3',
                    whiteSpace: 'nowrap',
                  }}
                >
                  اردو
                </p>
                <p style={{ margin: '4px 0 0', fontSize: 'var(--body)', color: '#D6D0CD' }}>Urdu</p>
              </li>
              <li style={{ borderTop: '1px solid #5A524F', padding: '16px 0 6px' }}>
                <p
                  lang="en"
                  style={{
                    margin: '0',
                    height: '84px',
                    display: 'flex',
                    alignItems: 'center',
                    fontFamily:
                      "Newsreader, 'Noto Serif Devanagari', 'Noto Serif Telugu', 'Noto Serif Tamil', 'Noto Serif Kannada', 'Noto Naskh Arabic', serif",
                    fontSize: 'var(--subheading)',
                    lineHeight: '1.3',
                    whiteSpace: 'nowrap',
                  }}
                >
                  English
                </p>
                <p style={{ margin: '4px 0 0', fontSize: 'var(--body)', color: '#D6D0CD' }}>English</p>
              </li>
            </ul>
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
              paddingTop: 'clamp(60px, 5vw, 72px)',
              paddingBottom: 'clamp(60px, 5vw, 72px)',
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
                textWrap: 'balance',
              }}
            >
              One platform behind every conversation
            </h2>
            <div className="four" style={{ marginTop: '44px' }}>
              <div style={{ borderTop: '1px solid #171413', paddingTop: '18px' }}>
                <h3
                  style={{
                    margin: '0 0 12px',
                    fontSize: 'var(--body)',
                    lineHeight: '1.25',
                    fontWeight: '600',
                  }}
                >
                  Calling
                </h3>
                <p
                  style={{ margin: '0 0 9px', fontSize: 'var(--body)', lineHeight: '1.4', color: '#3B3634' }}
                >
                  Inbound and outbound calls
                </p>
                <p
                  style={{ margin: '0 0 9px', fontSize: 'var(--body)', lineHeight: '1.4', color: '#3B3634' }}
                >
                  Local caller ID
                </p>
                <p
                  style={{ margin: '0 0 9px', fontSize: 'var(--body)', lineHeight: '1.4', color: '#3B3634' }}
                >
                  Truecaller business identity
                </p>
                <p
                  style={{ margin: '0 0 9px', fontSize: 'var(--body)', lineHeight: '1.4', color: '#3B3634' }}
                >
                  Broadcasts and IVR menus
                </p>
              </div>
              <div style={{ borderTop: '1px solid #171413', paddingTop: '18px' }}>
                <h3
                  style={{
                    margin: '0 0 12px',
                    fontSize: 'var(--body)',
                    lineHeight: '1.25',
                    fontWeight: '600',
                  }}
                >
                  Messaging
                </h3>
                <p
                  style={{ margin: '0 0 9px', fontSize: 'var(--body)', lineHeight: '1.4', color: '#3B3634' }}
                >
                  WhatsApp Business
                </p>
                <p
                  style={{ margin: '0 0 9px', fontSize: 'var(--body)', lineHeight: '1.4', color: '#3B3634' }}
                >
                  SMS
                </p>
                <p
                  style={{ margin: '0 0 9px', fontSize: 'var(--body)', lineHeight: '1.4', color: '#3B3634' }}
                >
                  RCS
                </p>
                <p
                  style={{ margin: '0 0 9px', fontSize: 'var(--body)', lineHeight: '1.4', color: '#3B3634' }}
                >
                  Email
                </p>
              </div>
              <div style={{ borderTop: '1px solid #171413', paddingTop: '18px' }}>
                <h3
                  style={{
                    margin: '0 0 12px',
                    fontSize: 'var(--body)',
                    lineHeight: '1.25',
                    fontWeight: '600',
                  }}
                >
                  Understanding
                </h3>
                <p
                  style={{ margin: '0 0 9px', fontSize: 'var(--body)', lineHeight: '1.4', color: '#3B3634' }}
                >
                  Intent and sentiment
                </p>
                <p
                  style={{ margin: '0 0 9px', fontSize: 'var(--body)', lineHeight: '1.4', color: '#3B3634' }}
                >
                  Hot, warm and cold scoring
                </p>
                <p
                  style={{ margin: '0 0 9px', fontSize: 'var(--body)', lineHeight: '1.4', color: '#3B3634' }}
                >
                  A written summary of every call
                </p>
                <p
                  style={{ margin: '0 0 9px', fontSize: 'var(--body)', lineHeight: '1.4', color: '#3B3634' }}
                >
                  Common objections, tagged
                </p>
              </div>
              <div style={{ borderTop: '1px solid #171413', paddingTop: '18px' }}>
                <h3
                  style={{
                    margin: '0 0 12px',
                    fontSize: 'var(--body)',
                    lineHeight: '1.25',
                    fontWeight: '600',
                  }}
                >
                  Your systems
                </h3>
                <p
                  style={{ margin: '0 0 9px', fontSize: 'var(--body)', lineHeight: '1.4', color: '#3B3634' }}
                >
                  CRM and helpdesk connections
                </p>
                <p
                  style={{ margin: '0 0 9px', fontSize: 'var(--body)', lineHeight: '1.4', color: '#3B3634' }}
                >
                  Open APIs and webhooks
                </p>
                <p
                  style={{ margin: '0 0 9px', fontSize: 'var(--body)', lineHeight: '1.4', color: '#3B3634' }}
                >
                  Live campaign dashboards
                </p>
                <p
                  style={{ margin: '0 0 9px', fontSize: 'var(--body)', lineHeight: '1.4', color: '#3B3634' }}
                >
                  Access roles, audit trails
                </p>
              </div>
            </div>
          </section>
        </div>
        <section
          id="questions"
          style={{
            maxWidth: '1320px',
            margin: '0 auto',
            paddingLeft: 'clamp(20px, 4.6vw, 64px)',
            paddingRight: 'clamp(20px, 4.6vw, 64px)',
            boxSizing: 'border-box',
            paddingTop: 'clamp(60px, 5vw, 72px)',
            paddingBottom: 'clamp(60px, 5vw, 72px)',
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
            Before you ask
          </h2>
          <div className="two" style={{ marginTop: '40px' }}>
            <div style={{ borderTop: '1px solid #A9A39F', padding: '20px 0 10px' }}>
              <h3
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.15',
                }}
              >
                Our industry is not listed. Can you set it up?
              </h3>
              <p
                style={{
                  margin: '12px 0 0',
                  maxWidth: '560px',
                  fontSize: 'var(--body)',
                  lineHeight: '1.55',
                  color: '#3B3634',
                }}
              >
                Yes. The questions, messages, stages and scoring are all built around how you sell.
              </p>
            </div>
            <div style={{ borderTop: '1px solid #A9A39F', padding: '20px 0 10px' }}>
              <h3
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.15',
                }}
              >
                Will it work with our CRM?
              </h3>
              <p
                style={{
                  margin: '12px 0 0',
                  maxWidth: '560px',
                  fontSize: 'var(--body)',
                  lineHeight: '1.55',
                  color: '#3B3634',
                }}
              >
                Yes, through open APIs. You can also run everything from the Route Push dashboard.
              </p>
            </div>
            <div style={{ borderTop: '1px solid #A9A39F', padding: '20px 0 10px' }}>
              <h3
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.15',
                }}
              >
                Who controls the data?
              </h3>
              <p
                style={{
                  margin: '12px 0 0',
                  maxWidth: '560px',
                  fontSize: 'var(--body)',
                  lineHeight: '1.55',
                  color: '#3B3634',
                }}
              >
                Access depends on each person’s role, and activity is logged. Customers can opt out of calls.
              </p>
            </div>
            <div style={{ borderTop: '1px solid #A9A39F', padding: '20px 0 10px' }}>
              <h3
                style={{
                  fontFamily: 'Newsreader, Georgia, serif',
                  fontWeight: '400',
                  letterSpacing: '-0.02em',
                  margin: '0',
                  fontSize: 'var(--subheading)',
                  lineHeight: '1.15',
                }}
              >
                What does it cost?
              </h3>
              <p
                style={{
                  margin: '12px 0 0',
                  maxWidth: '560px',
                  fontSize: 'var(--body)',
                  lineHeight: '1.55',
                  color: '#3B3634',
                }}
              >
                It depends on your call volume and setup. Talk to us and we will quote for exactly that.
              </p>
            </div>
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
              Tell us where your leads go quiet
            </h2>
            <p>We will show you how Route Push would handle your next enquiry. The first audit is free.</p>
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
                  background: '#171413',
                  color: '#FFFFFF',
                  border: '1px solid #171413',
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
                    fill: '#25D366',
                    marginRight: '12px',
                  }}
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Chat on WhatsApp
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
        <Footer routePush />
        <FloatingActions />
      </div>
    );
  }
}
