import { Link } from 'react-router';
import { PATHS } from '../routes.js';
import SitePage from '../components/SitePage.jsx';
import PageStyles from '../components/PageStyles.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import FloatingActions from '../components/FloatingActions.jsx';

const css = `body{margin:0}
.fo{background:#171413;color:#fff}.fo .in{padding-top:56px;padding-bottom:100px}.fo a{color:#fff;text-decoration:none}
.nf{max-width:1320px;margin:0 auto;box-sizing:border-box;padding:clamp(80px,10vw,150px) clamp(20px,4.6vw,64px)}
.nf h1{font-family:Newsreader,Georgia,serif;font-weight:400;font-size:var(--heading);line-height:1;letter-spacing:-.03em;margin:0}
.nf p{margin:24px 0 32px;font-size:var(--body);line-height:1.5}
.nf a{display:inline-flex;align-items:center;min-height:54px;padding:0 28px;background:#C9151E;color:#fff;font-size:var(--body);font-weight:600;text-decoration:none}`;

export default class NotFound extends SitePage {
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
        <main className="nf">
          <h1>This page is not here.</h1>
          <p>The address may have changed. Start again from the homepage.</p>
          <Link to={PATHS.home}>Go to the homepage</Link>
        </main>
        <Footer />
        <FloatingActions />
      </div>
    );
  }
}
