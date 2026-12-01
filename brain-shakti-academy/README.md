# Brain Power 10X: Brain Shakti Academy landing page

## What's in this folder
- **index.html**: the complete landing page. Everything (styles, scripts and the founder photo) is inside this one file, so it works on its own.
- **images/founder/sriramalakshmi-vegi.jpg**: the founder photograph, for other uses.

## Putting it online
Upload `index.html` to your hosting (for example at www.sriramalakshmi.com/brain-power-10x/). No other setup is needed. Open it directly in a browser to preview.

## Editing details
Open `index.html` in any text editor and search for `EDITABLE SETTINGS`. Change only the values in quotes:

| Setting | What it does |
|---|---|
| `registrationWhatsApp` | The WhatsApp number that receives registrations (country code + number, no + or spaces). Currently 919347676816. Please confirm it uses WhatsApp. |
| `registrationEndpoint` | Optional: a Google Sheet / CRM webhook that also receives each registration. |
| `whatsappGroupLink` | The group link shown after registering. |
| `phone`, `email`, `social` | Contact details in the footer and registration area. |
| `privacyUrl` | Link to your Privacy Policy (shown in the consent line and footer). |
| `mode` | "draft" shows "To confirm" labels on unverified facts; change to "live" once confirmed. |
| `facts` | Years of experience, student count and award. Set `confirmed: true` when verified. |
| `reviews` | The written parent testimonials (three shown, alternating with the parent videos; `show: false` keeps a message saved but hidden) (`who` = attribution, `text` = the parent's message; blank lines separate paragraphs). Add only genuine messages, with permission. |
| `instagram` | Links for the three Student Experiences videos and the three parent review videos. Videos play from Instagram only when tapped; nothing is downloaded. |
| `logo` | The client logo. Add the file to `images/brand/` (e.g. `brain-shakti-logo.png`) and set the path here; it replaces the text mark in the header. |
| `blindfoldVideo` | Optional Instagram link to a blindfold-training video; it replaces the illustrative image in the Signature Blindfold section. |
| `photos` | Image paths for the founder, activity and certificate photos. |

## How registration works
1. The parent fills in the form and taps **Register for free**.
2. WhatsApp opens with their details already written in a message to `registrationWhatsApp`.
3. The parent taps **Send**. The page then shows the next steps and the WhatsApp group button.

## Still to confirm before launch
- The registration WhatsApp number
- Student count (the brief says 1,000+; the current website says 3,000+)
- Exact award name and awarding organisation
- Privacy Policy link
- Written permission from each parent to show their child's first name (otherwise change `who` to "Parent of a student")
