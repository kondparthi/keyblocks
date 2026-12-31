import { Link } from 'react-router';
import { PATHS } from '../routes.js';
import { img } from '../lib/images.js';

// current: which menu item is highlighted
export default function Header({ current }) {
  return (
    <header className="sh">
      <div
        className="in"
        style={{
          maxWidth: '1320px',
          margin: '0 auto',
          paddingLeft: 'clamp(20px, 4.6vw, 64px)',
          paddingRight: 'clamp(20px, 4.6vw, 64px)',
          boxSizing: 'border-box',
        }}
      >
        <Link className="lo" to={PATHS.home} aria-label="Keyblocks Strategy Consulting, home">
          <img src={img('keyblocks-strategy-consulting.png')} alt="Keyblocks Strategy Consulting" />
        </Link>
        <nav className="nv" aria-label="Main">
          <Link to={PATHS.home}>Home</Link>
          <Link
            className={current === 'about' ? 'cu' : undefined}
            aria-current={current === 'about' ? 'page' : undefined}
            to={PATHS.about}
          >
            About
          </Link>
          <div className="dd">
            <Link
              className={current === 'services' || current === 'route-push' ? 'dt cu' : 'dt'}
              aria-current={current === 'services' ? 'page' : undefined}
              to={PATHS.services}
              aria-haspopup="true"
              aria-expanded="false"
            >
              Services
              <svg viewBox="0 0 12 8" aria-hidden="true">
                <path d="M1.5 1.5L6 6l4.5-4.5" />
              </svg>
            </Link>
            <div className="su">
              <div
                className="mg"
                style={{
                  maxWidth: '1320px',
                  margin: '0 auto',
                  paddingLeft: 'clamp(20px, 4.6vw, 64px)',
                  paddingRight: 'clamp(20px, 4.6vw, 64px)',
                  boxSizing: 'border-box',
                }}
              >
                <div className="mc">
                  <Link className="mh" to={PATHS.strategy}>
                    Strategy
                  </Link>
                  <p>Know where to grow</p>
                  <ul>
                    <li>
                      <Link to={PATHS.strategy} data-card="c-brand">
                        <span className="bt" data-t="Business and brand strategy">
                          Business and brand strategy
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.strategy} data-card="c-reach">
                        <span className="bt" data-t="Market reach">
                          Market reach
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.strategy} data-card="c-sales">
                        <span className="bt" data-t="Digital and sales strategy">
                          Digital and sales strategy
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.strategy} data-card="c-audit">
                        <span className="bt" data-t="Business audits">
                          Business audits
                        </span>
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="mc">
                  <Link className="mh" to={PATHS.branding}>
                    Marketing and branding
                  </Link>
                  <p>Get found, get chosen, get enquiries</p>
                  <ul className="c2">
                    <li>
                      <Link to={PATHS.branding} data-card="identity">
                        <span className="bt" data-t="Brand identity">
                          Brand identity
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.branding} data-card="packaging">
                        <span className="bt" data-t="Packaging">
                          Packaging
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.branding} data-card="social">
                        <span className="bt" data-t="Social media and reels">
                          Social media and reels
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.branding} data-card="influencer">
                        <span className="bt" data-t="Influencer marketing">
                          Influencer marketing
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.branding} data-card="search">
                        <span className="bt" data-t="SEO and AI search">
                          SEO and AI search
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.branding} data-card="ads">
                        <span className="bt" data-t="Google and Meta ads">
                          Google and Meta ads
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.branding} data-card="pr">
                        <span className="bt" data-t="Public relations">
                          Public relations
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.branding} data-card="outdoor">
                        <span className="bt" data-t="Outdoor advertising">
                          Outdoor advertising
                        </span>
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="mc">
                  <Link className="mh" to={PATHS.technology}>
                    Technology
                  </Link>
                  <p>Act on every enquiry</p>
                  <ul>
                    <li>
                      <Link to={PATHS.technology} data-card="c-web">
                        <span className="bt" data-t="Websites and online stores">
                          Websites and online stores
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.technology} data-card="c-app">
                        <span className="bt" data-t="Web and mobile applications">
                          Web and mobile applications
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.technology} data-card="c-crm">
                        <span className="bt" data-t="CRM and integrations">
                          CRM and integrations
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.technology} data-card="c-bot">
                        <span className="bt" data-t="AI chatbots and automation">
                          AI chatbots and automation
                        </span>
                      </Link>
                    </li>
                    <li className="hl">
                      <Link to={PATHS.routePush}>
                        <span className="bt" data-t="Route Push">
                          Route Push
                        </span>
                        <small>AI calling</small>
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="mf">
                <div
                  style={{
                    maxWidth: '1320px',
                    margin: '0 auto',
                    paddingLeft: 'clamp(20px, 4.6vw, 64px)',
                    paddingRight: 'clamp(20px, 4.6vw, 64px)',
                    boxSizing: 'border-box',
                  }}
                >
                  <Link to={PATHS.services}>See all services</Link>
                  <Link to={PATHS.audit}>Not sure what you need? Book a free audit</Link>
                </div>
              </div>
            </div>
          </div>
          <Link
            className={current === 'work' ? 'cu' : undefined}
            aria-current={current === 'work' ? 'page' : undefined}
            to={PATHS.work}
          >
            Work
          </Link>
          <Link
            className={current === 'careers' ? 'cu' : undefined}
            aria-current={current === 'careers' ? 'page' : undefined}
            to={PATHS.careers}
          >
            Careers
          </Link>
          <Link
            className={current === 'contact' ? 'ct cu' : 'ct'}
            aria-current={current === 'contact' ? 'page' : undefined}
            to={PATHS.audit}
          >
            Contact us
          </Link>
        </nav>
        <details className="mn">
          <summary>
            <svg className="a" viewBox="0 0 26 20" aria-hidden="true">
              <path d="M2 3h22M2 10h22M2 17h22" />
            </svg>
            <svg className="b" viewBox="0 0 26 20" aria-hidden="true">
              <path d="M5 2l16 16M21 2L5 18" />
            </svg>
            Menu
          </summary>
          <nav className="pn" aria-label="Main menu">
            <Link to={PATHS.home}>Home</Link>
            <Link
              className={current === 'about' ? 'cu' : undefined}
              aria-current={current === 'about' ? 'page' : undefined}
              to={PATHS.about}
            >
              About
            </Link>
            <details className="sv">
              <summary>
                Services
                <svg className="pm" viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M1 9h16" />
                  <path className="v" d="M9 1v16" />
                </svg>
              </summary>
              <div className="sl">
                <details>
                  <summary>
                    Strategy
                    <svg className="pm" viewBox="0 0 18 18" aria-hidden="true">
                      <path d="M1 9h16" />
                      <path className="v" d="M9 1v16" />
                    </svg>
                  </summary>
                  <ul>
                    <li>
                      <Link to={PATHS.strategy} data-card="c-brand">
                        <span className="bt" data-t="Business and brand strategy">
                          Business and brand strategy
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.strategy} data-card="c-reach">
                        <span className="bt" data-t="Market reach">
                          Market reach
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.strategy} data-card="c-sales">
                        <span className="bt" data-t="Digital and sales strategy">
                          Digital and sales strategy
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.strategy} data-card="c-audit">
                        <span className="bt" data-t="Business audits">
                          Business audits
                        </span>
                      </Link>
                    </li>
                  </ul>
                </details>
                <details>
                  <summary>
                    Marketing and branding
                    <svg className="pm" viewBox="0 0 18 18" aria-hidden="true">
                      <path d="M1 9h16" />
                      <path className="v" d="M9 1v16" />
                    </svg>
                  </summary>
                  <ul>
                    <li>
                      <Link to={PATHS.branding} data-card="identity">
                        <span className="bt" data-t="Brand identity">
                          Brand identity
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.branding} data-card="packaging">
                        <span className="bt" data-t="Packaging">
                          Packaging
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.branding} data-card="social">
                        <span className="bt" data-t="Social media and reels">
                          Social media and reels
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.branding} data-card="influencer">
                        <span className="bt" data-t="Influencer marketing">
                          Influencer marketing
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.branding} data-card="search">
                        <span className="bt" data-t="SEO and AI search">
                          SEO and AI search
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.branding} data-card="ads">
                        <span className="bt" data-t="Google and Meta ads">
                          Google and Meta ads
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.branding} data-card="pr">
                        <span className="bt" data-t="Public relations">
                          Public relations
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.branding} data-card="outdoor">
                        <span className="bt" data-t="Outdoor advertising">
                          Outdoor advertising
                        </span>
                      </Link>
                    </li>
                  </ul>
                </details>
                <details>
                  <summary>
                    Technology
                    <svg className="pm" viewBox="0 0 18 18" aria-hidden="true">
                      <path d="M1 9h16" />
                      <path className="v" d="M9 1v16" />
                    </svg>
                  </summary>
                  <ul>
                    <li>
                      <Link to={PATHS.technology} data-card="c-web">
                        <span className="bt" data-t="Websites and online stores">
                          Websites and online stores
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.technology} data-card="c-app">
                        <span className="bt" data-t="Web and mobile applications">
                          Web and mobile applications
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.technology} data-card="c-crm">
                        <span className="bt" data-t="CRM and integrations">
                          CRM and integrations
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to={PATHS.technology} data-card="c-bot">
                        <span className="bt" data-t="AI chatbots and automation">
                          AI chatbots and automation
                        </span>
                      </Link>
                    </li>
                    <li className="hl">
                      <Link to={PATHS.routePush}>
                        <span className="bt" data-t="Route Push">
                          Route Push
                        </span>
                        <small>AI calling</small>
                      </Link>
                    </li>
                  </ul>
                </details>
                <Link className="al" to={PATHS.services}>
                  See all services
                </Link>
              </div>
            </details>
            <Link
              className={current === 'work' ? 'cu' : undefined}
              aria-current={current === 'work' ? 'page' : undefined}
              to={PATHS.work}
            >
              Work
            </Link>
            <Link
              className={current === 'careers' ? 'cu' : undefined}
              aria-current={current === 'careers' ? 'page' : undefined}
              to={PATHS.careers}
            >
              Careers
            </Link>
            <Link
              className={current === 'contact' ? 'ct cu' : 'ct'}
              aria-current={current === 'contact' ? 'page' : undefined}
              to={PATHS.audit}
            >
              Contact us
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
