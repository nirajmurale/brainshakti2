export default function Testimonials() {
  return (
    <section className="section ss" id="testimonials">
      <div className="wrap">
        <div className="center rv">
          <span className="eyebrow">Parent Experience</span>
          <h2>Real Experiences. Real Families.</h2>
          <p className="lead" style={{ marginTop: "12px" }}>Hear from parents who have experienced their children’s learning journey with Brain Shakti Academy.</p>
        </div>
        <div className="t-sub" id="what-parents-say">
          <h3 className="t-sub-h"><span>01</span>What Parents Say</h3>
          <div className="text-grid swipe" data-text=""></div>
          <div className="center">
            <button type="button" className="btn-more" id="moreReviews" aria-expanded="false" hidden></button>
          </div>
        </div>
        <div className="t-sub" id="parent-videos">
          <h3 className="t-sub-h"><span>02</span>Parent Video Reviews</h3>
          <div className="ig-grid swipe" data-ig="parent"></div>
        </div>
        <p className="swipe-hint" aria-hidden="true">Swipe the video rows to see more →</p>
        <p className="note">Shared with parents’ permission. These are experiences reported by individual families; every child’s progress is different.</p>
        <div className="ctas" style={{ justifyContent: "center", marginTop: "22px" }}><a className="btn btn-cta js-cta" href="#register">Reserve your free seat</a></div>
      </div>
    </section>
  );
}
