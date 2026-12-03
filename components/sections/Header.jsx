export default function Header() {
  return (
    <header className="top">
      <div className="wrap">
        <a className="logo" href="#top" aria-label="Brain Shakti Academy"><img className="logo-emblem" src="/images/brand/emblem.jpg" alt="" width="48" height="48" />{" "}<span><b>Brain Shakti Academy</b><small>Discover the Extraordinary Within.</small></span></a>
        <nav className="site-nav" id="siteNav" aria-label="Page sections">
          <ul>
            <li><a href="#approach">Approach</a></li>
            <li><a href="#sessions">Sessions</a></li>
            <li><a href="#founder">Founder</a></li>
            <li><a href="#testimonials">Stories</a></li>
            <li><a href="#webinar">Webinar</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </nav>
        <div className="nav-end">
          <div className="lang-switch" role="group" aria-label="Language / భాష" data-no-i18n="">
            <button type="button" data-lang="en" aria-pressed="true">EN</button>
            <button type="button" data-lang="te" aria-pressed="false">తెలుగు</button>
          </div>
          <a className="btn btn-cta js-cta" href="#register">Register free</a>
          <button className="nav-toggle" id="navToggle" type="button" aria-expanded="false" aria-controls="siteNav" aria-label="Open menu"><span></span><span></span><span></span></button>
        </div>
      </div>
    </header>
  );
}
