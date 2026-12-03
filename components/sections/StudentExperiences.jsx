export default function StudentExperiences() {
  return (
    <section className="section sc" id="student-experiences">
      <div className="wrap">
        <div className="center rv">
          <span className="eyebrow">Student videos</span>
          <h2>Student Experiences</h2>
          <p className="lead" style={{ marginTop: "12px" }}>Discover the experiences and journeys of children participating in Brain Shakti Academy.</p>
        </div>
        <div className="ig-grid swipe" data-ig="student"></div>
        <div className="center">
          <button type="button" className="btn-more" id="moreStudents" aria-expanded="false" hidden></button>
        </div>
      </div>
    </section>
  );
}
