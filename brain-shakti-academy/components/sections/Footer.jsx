export default function Footer() {
  return (
    <>
    <footer>
      <div className="wrap">
        <img className="foot-logo" src="/images/brand/logo.jpg" alt="Brain Shakti Academy · Discover the extraordinary within" width="180" height="186" loading="lazy" />
        <div className="fb">Brain Shakti Academy</div>
        <div>Founder: Sriramalakshmi Vegi · www.sriramalakshmi.com</div>
        <p className="vision">Brilliant Kids • Balanced Parents • Harmonious Families • Healthier Nation</p>
        <div className="links" id="footLinks"></div>
        <p className="disc">Brain Shakti Academy programmes are educational and wellness-oriented, not medical or psychological treatment. Children’s photos and videos are shared with parental permission. ©{" "}<span id="yr">2026</span>{" "}Brain Shakti Academy.</p>
      </div>
    </footer>
    <div className="sticky" id="sticky"><a className="btn btn-cta js-cta" href="#register">REGISTER FOR FREE WEBINAR</a></div>
    </>
  );
}
