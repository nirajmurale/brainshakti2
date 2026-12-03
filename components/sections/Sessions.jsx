export default function Sessions() {
  return (
    <section className="section ss" id="sessions">
      <div className="wrap">
        <div className="rv">
          <span className="eyebrow">What makes it different · Our teaching philosophy</span>
          <h2>Combining Ancient Yogic Wisdom with Modern Neuroscience</h2>
          <p className="lead" style={{ marginTop: "12px", maxWidth: "62ch" }}>A holistic learning approach that brings together traditional yogic practices and modern neuroscience-informed perspectives to create a unique learning experience for children.</p>
        </div>
        <div className="diff">
          <ul className="diff-list">
            <li className="rv">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="12" cy="12" r="1.5" fill="currentColor" />
              </svg>
              <div><b>Focus & concentration</b><span>Attention and awareness practices</span></div>
            </li>
            <li className="rv">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <rect x="3" y="5" width="8" height="6" rx="1" />
                <rect x="13" y="5" width="8" height="6" rx="1" />
                <rect x="3" y="13" width="8" height="6" rx="1" />
                <path d="M15 16l2 2 3-4" />
              </svg>
              <div><b>Memory & observation</b><span>Observation, recall and memory games</span></div>
            </li>
            <li className="rv">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2l.9-5.5-4-3.9 5.5-.8z" />
              </svg>
              <div><b>Creativity & confidence</b><span>Visualization, drawing and self-expression</span></div>
            </li>
            <li className="rv">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
              </svg>
              <div><b>Emotional awareness</b><span>Yoga, mindfulness and emotional awareness</span></div>
            </li>
            <li className="rv">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M12 4c2.5 3 2.5 7 0 10-2.5-3-2.5-7 0-10zM12 14c-4-.6-6.5-3.2-7-7 4 .5 6.5 3 7 7zM12 14c4-.6 6.5-3.2 7-7-4 .5-6.5 3-7 7zM5 19h14" />
              </svg>
              <div><b>Yogic discipline</b><span>Consistent, age-appropriate Sadhana</span></div>
            </li>
            <li className="rv">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <circle cx="8" cy="7" r="3" />
                <circle cx="17" cy="9" r="2.3" />
                <path d="M2 20c0-4 2.7-7 6-7s6 3 6 7M13.5 20c0-3 1.6-5 3.5-5s3.5 2 3.5 5" />
              </svg>
              <div><b>Parent involvement</b><span>Parents as partners at home</span></div>
            </li>
          </ul>
          <div className="photo-pair rv">
            <figure><img src="/images/sessions/blindfold-blocks.jpg" alt="A blindfolded child stacking coloured blocks while a teacher guides him" loading="lazy" style={{ objectPosition: "50% 40%" }} /></figure>
            <figure><img src="/images/sessions/group-meditation.jpg" alt="Children sitting cross-legged on yoga mats, meditating together" loading="lazy" style={{ objectPosition: "50% 42%" }} /></figure>
          </div>
        </div>
      </div>
    </section>
  );
}
