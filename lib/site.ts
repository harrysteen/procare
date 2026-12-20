export const SITE = {
  name: "Dr. Sanjana's Procare Physiotherapy & Rehabilitation Clinic",
  short: "Dr. Sanjana's Procare",
  /** Public address of the site (set NEXT_PUBLIC_SITE_URL when deploying to another domain). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://drsanjanasprocare.com",
  phone: "+918125275636",
  /** WhatsApp number in wa.me format (country code, digits only). */
  whatsapp: "918125275636",
  email: "dr.sanjanasprocarephysiotherapy@gmail.com",
  locationShort: "Narsingi, Hyderabad",
  address:
    "First Floor, Krupa Suvinay, H. No. 3-33, Narsingi–Puppalaguda Main Road, Near Government High School, Narsingi, Hyderabad, Telangana 500089.",
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61590620142065#",
    instagram: "https://www.instagram.com/procarephysiotherapyrehab",
    maps: "https://maps.app.goo.gl/6Gtu1pTtafcAGwBL9",
    youtube: "https://www.youtube.com/channel/UCdcgUYprvPilogWlQu9ooLQ",
  },
  mapEmbed:
    "https://maps.google.com/maps?q=Dr.%20Sanjana%27s%20Procare%20Physiotherapy&t=m&z=15&output=embed&iwloc=near",
  writeReview:
    "https://admin.trustindex.io/api/googleWriteReview?place-id=ChIJo2_m38a8tikRS6sYdXyVbJE",
};

export const NAV = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
  { label: "Services", href: "/services/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "FAQs", href: "/faqs/" },
  { label: "Blogs", href: "/blogs/" },
  { label: "Contact Us", href: "/contact-us/" },
];

export const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
  { label: "Services", href: "/services/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Blogs", href: "/blogs/" },
];

export const FOOTER_SERVICES = [
  { label: "Neuro Rehabilitation", href: "/neuro-rehabilitation/" },
  { label: "Post-Operative Rehabilitation", href: "/post-operative-rehabilitation/" },
  { label: "Sports Injury Rehabilitation", href: "/sports-injury-rehabilitation/" },
  { label: "Pain Management", href: "/pain-management-functional-therapy/" },
  { label: "General Physiotherapy", href: "/general-physiotherapy-strengthening-care/" },
];

export const SERVICES = [
  {
    title: "Neuro Rehabilitation",
    text: "Specialized programs improving mobility, balance, coordination, and independence after neurological injuries.",
    img: "/images/189318.jpg",
    alt: "neuro rehabilitation",
    href: "/neuro-rehabilitation/",
  },
  {
    title: "Post-Operative Rehabilitation",
    text: "Structured recovery programs promoting healing, mobility, strength, and faster return to daily activities.",
    img: "/images/Post-Surgical-Rehab-imagw.jpg",
    alt: "Dr. Sanjana's Procare",
    href: "/post-operative-rehabilitation/",
  },
  {
    title: "Sports Injury Rehabilitation",
    text: "Comprehensive rehabilitation helping athletes recover safely, prevent re-injury, and regain peak performance.",
    img: "/images/Sports-injury-image.jpg",
    alt: "Dr. Sanjana's Procare",
    href: "/sports-injury-rehabilitation/",
  },
];

/** All six services, as shown on the Services page (home shows the first three). */
export const ALL_SERVICES = [
  ...SERVICES,
  {
    title: "General Physiotherapy & Strengthening Care",
    text: "Personalized physiotherapy services enhancing strength, flexibility, mobility, posture, and overall physical wellness.",
    img: "/images/Strength-Training-image.jpg",
    alt: "Dr. Sanjana's Procare",
    href: "/general-physiotherapy-strengthening-care/",
  },
  {
    title: "Pain Management & Functional Therapy",
    text: "Evidence-based therapies reducing pain, improving movement, and restoring functional daily living.",
    img: "/images/Knee-Pain-image.jpg",
    alt: "Dr. Sanjana's Procare",
    href: "/pain-management-functional-therapy/",
  },
  {
    title: "Orthopaedic & Musculoskeletal Rehabilitation",
    text: "Targeted treatments relieving pain, restoring movement, strengthening muscles, and enhancing function.",
    img: "/images/Orthopedic-Musculoskeletal-image.jpg",
    alt: "Dr. Sanjana's Procare",
    href: "/orthopaedic-musculoskeletal-rehabilitation/",
  },
];

export const FAQS = [
  {
    q: "1. How can physiotherapy help relieve chronic neck pain, back pain, and other musculoskeletal conditions effectively?",
    a: "Physiotherapy helps reduce pain, improve mobility, strengthen supporting muscles, correct movement patterns, and address the underlying causes of musculoskeletal conditions for long-term relief and improved function.",
  },
  {
    q: "2. When should I seek orthopaedic physiotherapy treatment for joint pain, muscle injuries, or mobility problems?",
    a: "You should consult a physiotherapist if pain, stiffness, weakness, or movement limitations affect your daily activities, work, exercise routine, or overall quality of life.",
  },
  {
    q: "3. Can physiotherapy help manage arthritis symptoms and improve joint mobility without surgery or medications?",
    a: "Yes, physiotherapy can help reduce joint stiffness, improve flexibility, strengthen surrounding muscles, enhance mobility, and support better joint function through personalized rehabilitation programs.",
  },
  {
    q: "4. What treatments are included in orthopaedic and musculoskeletal rehabilitation programs at your clinic?",
    a: "Treatment may include exercise therapy, manual therapy, posture correction, mobility training, strengthening exercises, pain management techniques, and functional rehabilitation based on individual needs.",
  },
  {
    q: "5. How long does it take to recover from conditions like sciatica, frozen shoulder, or muscle injuries?",
    a: "Recovery time varies depending on the severity of the condition, overall health, and treatment consistency, but personalized physiotherapy can significantly improve recovery outcomes and functional abilities.",
  },
];

export const GALLERY = [
  { src: "/images/Procare-Physiotherapy-Clinic-Building.jpeg", w: 438, h: 750, alt: "Procare Physiotherapy Clinic Building" },
  { src: "/images/Procare-Physiotherapy-Clinic-Reception.jpeg", w: 532, h: 934, alt: "Procare Physiotherapy Clinic Reception" },
  { src: "/images/Procare-Physiotherapy-Clinic-Entrance.jpeg", w: 535, h: 502, alt: "Procare Physiotherapy Clinic Entrance" },
];

export const COUNTERS = [
  { value: 9, suffix: "+", label: "Years of Experience" },
  { value: 20, suffix: "K+", label: "Recoveries Done" },
  { value: 15, suffix: "+", label: "Services Provided" },
  { value: 99, suffix: "%", label: "Success Rate" },
];

export const REVIEWS = [
  { name: "Subhasish Patro", text: "" },
  {
    name: "Sreeram sagar",
    text: "I had a fantastic experience at this clinic. The physiotherapist was highly skilled and dedicated to ensuring I saw the best possible results for my recovery. The management team was very professional and approachable, making the entire process smooth and welcoming. Additionally, the clinic is equipped with top-notch, modern equipment that really enhances the treatment. I highly recommend this place to anyone looking for quality care!",
  },
  {
    name: "Shasi Kumar",
    text: "I visited this clinic for physiotherapy after my hand fracture, and I must say the experience has been excellent. The physiotherapist is very professional, knowledgeable, and patient. They explained every step of the treatment clearly and guided me through the exercises with care. The therapy sessions have really helped me regain strength and movement in my hand, and I can feel the improvement with each visit.",
  },
  {
    name: "mounica vemala",
    text: "Sanjana treated me after my wrist fracture surgery for post-op mobilisation, and I honestly couldn’t have asked for better care. She’s extremely skilled and knew exactly how to guide me through each stage of recovery. Her approach is gentle but effective, and she made sure I was comfortable and confident throughout the process. Thanks to her, I regained good movement in my wrist much faster than expected. Truly grateful for her support — highly recommend her!",
  },
  {
    name: "Afia Fathima",
    text: "I had an excellent experience with Dr.Sanjana! From the moment I walked in, I felt welcomed and supported. They took the time to thoroughly assess my Kid's condition and explained the treatment plan in detail. The sessions were professional, effective, and tailored to my needs. I saw noticeable improvements in my Kid's mobility and pain levels after just a few sessions. Highly recommend Dr. Sanjana for anyone in need of top-notch care and personalized attention!",
  },
  {
    name: "Kumar Mattaparthi",
    text: "Since 2 months I m suffering with sever ankle pain. I was even recommend to stop my work and take rest for 2 to 3 monts by another doctor. Which I followed for 1 month but still was suffering same. After taking treatment by Dr. Sanjana I was able to continue my work within 2 days and I felt 80 % relief within 8 days. I would highly recommend Dr. sanjana.",
  },
  {
    name: "Sanjay Puppala",
    text: "My mother had a frozen shoulder since 6months. Since we have consulted Dr. Sanjana within 10 days pain has gone down and shoulder has been healed 70%. I would highly recommend to consult Dr. Sanjana.",
  },
  {
    name: "kanduru venkatesh",
    text: "Sanjana mam is the best physiotherapist I have come across recent times. She has sound knowledge in musculoskeletal system. Her patience is really appreciable. I am gaining my knee range after operation gradually. Thanks to mam for her efforts in treating me.",
  },
  {
    name: "raj gopi",
    text: "Dr.Sanjana mam is one of the best I’ve seen so far. My wife Consulted her on multiple pain issues, She’s really put up concentration on every miner detail, The way she starts treatment and take it to peak level is very impressive, Within short span of time we started seeing the result, She explains in detail about the pain causing reasons and exercises to overcome them, Very affordable prices comparing to market, Very friendly nature Cons : It’s a bit hard to find the location for first time visitor, a board/sign with directions might help Thank you so much Dr. Sanjana for putting an end to long time pains Good luck 👍🏻",
  },
];

/** wa.me link that opens a chat with the clinic, optionally with a prefilled message. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${SITE.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
