export default function Journey() {
  return (
    <section className="section ss" id="journey">
      <div className="wrap">
        <div className="center rv">
          <span className="eyebrow">How it works</span>
          <h2>Your Child’s Journey Towards Medha Shakti</h2>
        </div>
        <ol className="journey">
          <li className="j-step rv">
            <span className="j-num">1</span>
            {" "}
            <span className="j-kicker">Start here · Free</span>
            <h3>Brain Power 10X</h3>
            <p className="j-sub">Free introductory webinar</p>
            <ul>
              <li>Live and interactive</li>
              <li>Parents and children participate together</li>
              <li>Introduction to Brain Yoga and Intuition & Blindfold Training</li>
              <li>Telugu and simple English</li>
            </ul>
            <a className="btn btn-cta js-cta" href="#register">Reserve your free seat</a>
          </li>
          <li className="j-arrow" aria-hidden="true">
            <svg viewBox="0 0 48 24">
              <path d="M2 12h40M34 4l8 8-8 8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </li>
          <li className="j-step rv">
            <span className="j-num">2</span>
            {" "}
            <span className="j-kicker">Next step</span>
            <h3>Medha Shakti Yoga</h3>
            <p className="j-sub">Foundational programme</p>
            <ul>
              <li>2 weeks of guided training</li>
              <li>8 weeks of free practice sessions</li>
              <li>Parent involvement and continued practice</li>
            </ul>
            <p className="j-note">Full details are shared during the live webinar.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
