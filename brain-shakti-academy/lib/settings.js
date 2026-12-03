/* ================== EDITABLE SETTINGS ==================
   Everything the team will change lives here. */
export const FOUNDER_IMG = "/images/founder/sriramalakshmi-vegi.jpg"; // supplied founder photograph (also saved as /images/founder/sriramalakshmi-vegi.jpg)
export const SETTINGS = {
  registrationWhatsApp: "919347676816",  // WhatsApp number that receives registrations (country code + number, no + or spaces). Confirm this number uses WhatsApp.
  registrationEndpoint: "",   // Optional: also send a copy to a CRM / Google Sheet webhook. Form handler URL (TagMango / CRM / Google Apps Script / Zapier webhook); receives a JSON POST
  whatsappGroupLink: "https://chat.whatsapp.com/DmDZhqD1paAJkKS1oZCeqb?s=cl&p=a&iam=2",  // webinar group: the registration form's submit button opens this invite
  phone: "+91 93476 76816", email: "jnanajyoti.wellness@gmail.com",
  social: { instagram: "https://www.instagram.com/sriramalakshmi21_brainyoga", youtube: "https://youtube.com/@jnanajyoti08", facebook: "https://www.facebook.com/share/1FRhRDsMMG/" },
  privacyUrl: "",              // link to your Privacy Policy
  mode: "draft",               // "draft" shows "To confirm" labels on unverified facts; switch to "live" once confirmed
  facts: [
    { value: "7+ years", label: "Of experience", confirmed: true },
    { value: "3,000+", label: "Students guided", confirmed: true },
    { value: "National award", label: "Best National Women Health Trainer Award 2026", confirmed: true }
  ],
  recordNames: ["India Book of Records", "Abdul Kalam World Book of Records"],   // exactly as printed on certificates
  photos: { founder: FOUNDER_IMG, founder2: FOUNDER_IMG, record1: "", record2: "" },
  // Written parent testimonials. Add only real words from parents, with their permission.
  // Empty entries show a "to be added" card in draft mode and are hidden in live mode.
  logo: "",   // Client logo: put the file in images/brand/ and set e.g. "images/brand/brain-shakti-logo.png". Empty = current text mark.
  blindfoldVideo: "",   // Optional: an Instagram link to a blindfold-training video; it replaces the image in the Signature Blindfold section.
  // Instagram videos (links exactly as supplied). Student and parent videos are kept separate.
  // A video written as { url: "...", tall: true } gets a tall, phone-shaped card. Use it for
  // full-screen phone videos that otherwise play small in the left part of the card.
  instagram: {
    student: [
      { url: "https://www.instagram.com/reel/DeZXx1Xz5oh/?knvt=MWQ3cTlmcWxrbDBtcw==", tall: true },
      { url: "https://www.instagram.com/reel/De4ESS9Tnu8/?bqrl=MW1oa3h5NGIyanJnMA==", tall: true },
      { url: "https://www.instagram.com/reel/DgP6pXIzcFw/?fqnt=aGVuczdhcWtuN2d0", tall: true },
      "https://www.instagram.com/reel/DWeUlK2E2Uq/?gwpx=MWI1aGtyb2NlMmM4Yg%3D%3D",
      "https://www.instagram.com/reel/DUdNecfEy-B/?fqnt=MTI5MXdvYm9kZmNpZQ%3D%3D"
    ],
    parent: [
      "https://www.instagram.com/reel/DaiQ-eWzzto/",
      "https://www.instagram.com/reel/DY7Ii6_I3nk/",
      "https://www.instagram.com/reel/DYroMrSzfh-/"
    ]
  },
  // Genuine parent messages supplied by the academy. Lightly formatted; meaning unchanged.
  // The first three are shown; the rest appear with "Read more parent testimonials". show: false hides one completely.
  // who: shown as the attribution. Use "Parent of a student" where permission to name the child is not given.
  reviews: [
    { who: "Sahasra’s Mother", text: "Hari om mam.\n\nThis is Sahasra’s mother.\n\nBrain Yoga is really helping my child. Focus and concentration improved a lot. She is more calm and active now. Thank you so much." },
    { who: "Parent of a student", lang: "te-Latn", text: "Hai andi, blindfold activities chala bagunnayi. Ma papa ki first konchem bhayam vesindi, but tarvata chala confident ga chesindi. Focus chala improve ayyindi. Thank you." },
    { who: "Prajwal’s Mother", text: "Namaste madam.\n\nI am Prajwal’s mother.\n\nI am very happy that Prajwal is a student under your guidance.\n\nThere has been a lot of change in him since he first joined.\n\nSeeing him read and write while blindfolded makes us very happy. When others appreciate him for these activities, it makes us proud.\n\nI also hope he continues improving in his studies.\n\nThank you so much, ma’am, for everything." },
    { who: "Mokshita’s Mother", text: "Hari Om Madam.\n\nI am Mokshita’s mother, writing to express our sincere gratitude for the positive impact your classes have had on our daughter.\n\nSince coming under your guidance, we have observed a remarkable transformation in her overall development. She has shown substantial improvement in her self-confidence, listening skills and obedience. Additionally, her ability to learn and grasp new concepts has grown considerably.\n\nWe truly appreciate your dedication, patience and effective teaching methods. Thank you for playing such a vital role in her academic and personal growth.\n\nThank you." },
    { who: "Saharsh’s Mother", text: "Hi mam,\n\nThis is Saharsh’s mother. He is 6 years old.\n\nWhen I was looking for a place that could help him learn to sit and focus for some time, I came across your profile.\n\nI sincerely thank you for your efforts in training my child’s skills. Saharsh is receiving appreciation from people around us, which is helping build his confidence in achieving success in academics as well.\n\nLooking forward to seeing his confidence grow further in his studies and school performance.\n\nHari Om." },
    { who: "Devanshi’s Mother", text: "Hari Om Madam.\n\nI am Devanshi’s mother.\n\nBefore joining, she used to write questions in exams in the place of answers. No matter how many times I explained it to her, she struggled to understand and realise her mistakes.\n\nNow, for the first time, Devanshi has started writing answers correctly, and we are very happy to see this change.\n\nThank you so much." },
    { who: "Rishi’s Mother (Shanthi)", text: "Dear Sri Rama Lakshmi garu,\n\nI am the mother of Rishi, aged 9.\n\nThank you so much for your guidance and support. Watching my son perform blindfold activities so confidently made me very proud, and I know it is because of your patience and training.\n\nWe truly appreciate all the efforts you put into your students.\n\nThis is a great opportunity for children to participate in blindfold activities and practise focus and concentration.\n\nI highly recommend the program.\n\nOnce again, thank you, Rama Lakshmi garu." }
  ]
};
