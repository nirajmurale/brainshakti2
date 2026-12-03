export default function Registration() {
  return (
    <section className="section sc" id="register">
      <div className="wrap reg">
        <div className="reg-side rv">
          <span className="eyebrow">Registration</span>
          <h2>Reserve your family’s free seat</h2>
          <p className="te-line">Register now for the free webinar.</p>
          <p className="reg-when"><span className="reg-when-ico" aria-hidden="true"></span>Saturday · 7:30–9:30 AM IST</p>
          <ol>
            <li><b>Fill in the form</b>{" "}and tap Register.</li>
            <li><b>WhatsApp opens with a pre-filled message.</b>{" "}Tap{" "}<b>Send</b>{" "}to complete your registration.</li>
            <li><b>Join our WhatsApp group</b>{" "}to receive the webinar link and reminders.</li>
            <li><b>Attend live</b>{" "}with your child on the day.</li>
          </ol>
          <p className="small muted" style={{ marginTop: "18px" }} id="sideSupport"></p>
        </div>
        <div>
          <form id="regForm" noValidate>
            <h3>Register for Brain Power 10X</h3>
            <p className="te" lang="te">ఉచిత వెబినార్ నమోదు</p>
            <div className="field">
              <label htmlFor="pname">Parent name</label>
              <input type="text" id="pname" name="parent_name" autoComplete="name" required />
              <p className="err">Please enter your name.</p>
            </div>
            <div className="field">
              <label htmlFor="wa">WhatsApp number</label>
              <div className="phone">
                <select id="cc" name="country_code" aria-label="Country code">
                  <option value="+91">🇮🇳 +91</option>
                  <option value="+1">🇺🇸 +1</option>
                  <option value="+44">🇬🇧 +44</option>
                  <option value="+61">🇦🇺 +61</option>
                  <option value="+971">🇦🇪 +971</option>
                  <option value="+65">🇸🇬 +65</option>
                  <option value="+974">🇶🇦 +974</option>
                  <option value="+966">🇸🇦 +966</option>
                  <option value="+64">🇳🇿 +64</option>
                  <option value="+49">🇩🇪 +49</option>
                </select>
                <input type="tel" id="wa" name="whatsapp" autoComplete="tel-national" inputMode="numeric" required pattern="[0-9 ]{7,14}" />
              </div>
              <p className="err">Please enter a WhatsApp number of 7 to 14 digits.</p>
            </div>
            <div className="field">
              <label htmlFor="email">Email address</label>
              <input type="email" id="email" name="email" autoComplete="email" required />
              <p className="err">Please enter an email address like name@example.com.</p>
            </div>
            <div className="field" id="ageField">
              <fieldset className="ages">
                <legend>Child’s age group</legend>
                <label><input type="radio" name="child_age_group" value="5–8 years" required /><span>5–8 years</span></label>
                <label><input type="radio" name="child_age_group" value="9–12 years" /><span>9–12 years</span></label>
                <label><input type="radio" name="child_age_group" value="13–17 years" /><span>13–17 years</span></label>
              </fieldset>
              <p className="err">Please choose your child’s age group.</p>
            </div>
            <div className="field">
              <label className="consent"><input type="checkbox" id="consent" name="consent" required />{" "}<span>I agree to receive communication about the Brain Power 10X webinar from Brain Shakti Academy by WhatsApp, email and phone, including the joining link and reminders.{" "}<a href="#" className="js-privacy">Privacy Policy</a></span></label>
              <p className="err">Please tick the box so we can send you the webinar details.</p>
            </div>
            <input type="hidden" name="utm_source" />
            <input type="hidden" name="utm_medium" />
            <input type="hidden" name="utm_campaign" />
            <input type="hidden" name="utm_content" />
            <input type="hidden" name="utm_term" />
            <div className="wa-howto" role="note"><b>How registration works</b><span>Tapping Register opens WhatsApp with a message already written for you.{" "}<b>Your seat is reserved only after you tap Send in WhatsApp.</b></span></div>
            <button className="btn btn-cta" type="submit" id="regBtn">REGISTER FOR FREE<small>Continue on WhatsApp</small></button>
            <div className="status" id="regStatus" role="status" aria-live="polite"></div>
          </form>
          <div className="done" id="done" tabIndex="-1" aria-live="polite">
            <div className="tick">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#E5B323" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12l5 5L20 7" />
              </svg>
            </div>
            <h3>You’re registered! Join the WhatsApp group</h3>
            <p style={{ margin: "6px 0 0" }}>WhatsApp has opened the group invite. Tap{" "}<b>Join group</b>{" "}to get the live session link and reminders.</p>
            <p className="small" id="waBlocked" hidden style={{ marginTop: "8px" }}><b>WhatsApp didn’t open?</b>{" "}Use the button below.</p>
            <ol>
              <li><b>Join the WhatsApp group now.</b>{" "}The live session link and reminders are shared there.</li>
              <li><b>On the day,</b>{" "}join the live session using the link shared in the WhatsApp group.</li>
              <li><b>Attend live with your child.</b>{" "}The session is interactive and won’t be recorded.</li>
            </ol>
            <div className="ctas" style={{ justifyContent: "center", marginTop: "16px" }}><a className="btn wa-btn" id="waGroup" href="#" target="_blank" rel="noopener">JOIN THE WHATSAPP GROUP</a>{" "}<a className="btn btn-cta" id="waResend" href="#" target="_blank" rel="noopener">SEND MY DETAILS ON WHATSAPP</a></div>
            <p style={{ marginTop: "12px" }}>
              <button type="button" className="linkbtn" id="editDetails">Edit my details</button>
            </p>
            <p className="small muted" style={{ marginTop: "14px" }} id="doneSupport"></p>
          </div>
        </div>
      </div>
    </section>
  );
}
