export default function Hero() {
  return (
    <section className="hero hero-purple" aria-label="Introduction">
      <div className="hp-photo"><img src="/images/hero/hero-photo.jpg" alt="Sriramalakshmi Vegi guiding a discussion with children of different ages seated in a circle" loading="eager" fetchPriority="high" width="1672" height="735" /></div>
      <div className="hp-wrap">
        <div className="hp-copy">
          <h1 className="hp-title">Help Your Child Focus Better, Learn Better and Grow with{" "}<em>Confidence.</em></h1>
          <span className="hp-rule" aria-hidden="true"></span>
          <p className="hp-lead">Through guided activities, Brain Yoga and our signature blindfold training, children aged 5–17 build focus, confidence, memory and self-awareness, learning at their own pace in a calm and supervised setting.</p>
          <a className="btn btn-cta hp-cta js-cta" href="#register" id="heroCta"><span className="hp-cal" aria-hidden="true"></span><span className="hp-cta-txt">Register for the Free Brain Power 10X Webinar →<small className="cta-when">Saturday · 7:30–9:30 AM IST</small><small lang="te">ఉచిత వెబినార్ కోసం నమోదు చేసుకోండి</small></span></a>
        </div>
      </div>
      <svg className="hp-wave" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 70 C 260 20 420 140 720 96 S 1180 30 1440 80 V160 H0Z" fill="#EBDDF8" />
        <path d="M0 104 C 300 64 560 156 860 118 S 1250 76 1440 106 V160 H0Z" fill="#F7E6B0" opacity=".7" />
        <path d="M0 126 C 320 96 600 170 900 138 S 1260 110 1440 130 V160 H0Z" fill="#FFFCF7" />
      </svg>
      <div className="hp-strip">
        <ul className="hv3-strip hero-strip5" aria-label="Our five learning strands">
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="4.5" r="2" />
              <path d="M12 6.5v6M6 9.5l6 2 6-2M8.5 21l3.5-8.5L15.5 21" />
            </svg>
            <span>Brain Yoga</span>
          </li>
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2.5 10.5c3-2.5 16-2.5 19 0" />
              <path d="M4 10.5v2.2c0 1.8 3.6 3 8 3s8-1.2 8-3v-2.2" />
              <path d="M8 19l1.5-2.5M16 19l-1.5-2.5M12 20v-3" />
            </svg>
            <span>Intuition & Blindfold Training</span>
          </li>
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3h1V4H9zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3h-1V4h1z" />
            </svg>
            <span>Brain Power Development</span>
          </li>
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 4c2.5 3 2.5 7 0 10-2.5-3-2.5-7 0-10zM12 14c-4-.6-6.5-3.2-7-7 4 .5 6.5 3 7 7zM12 14c4-.6 6.5-3.2 7-7-4 .5-6.5 3-7 7zM4 19h16" />
            </svg>
            <span>Ashtanga Sadhana</span>
          </li>
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="8" cy="6.5" r="2.8" />
              <circle cx="17" cy="9" r="2.2" />
              <path d="M2.5 20c0-4 2.5-7 5.5-7s5.5 3 5.5 7M13.5 20c0-3 1.6-5 3.5-5s3.5 2 3.5 5" />
            </svg>
            <span>Conscious Parenting</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
