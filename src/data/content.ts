export type Procedure = {
  slug: string
  title: string
  short: string
  summary: string
  details: string[]
}

export type Article = {
  slug: string
  title: string
  date: string
  excerpt: string
  body: string[]
}

export type Faq = {
  question: string
  answer: string
}

export const doctor = {
  name: 'Dr. Shimelis Megersa',
  shortName: 'Dr. Shimelis',
  initials: 'SM',
  specialty: 'Consultant Oral & Maxillofacial Surgeon',
  city: 'Addis Ababa, Ethiopia',
  currentHospital: 'Lancet General Hospital',
  photoUrl: '/images/dr-shimelis.png?v=10',
  phone: '',
  whatsapp: '',
  email: '',
}

export const hospitals = [
  { name: 'Lancet General Hospital', role: 'Consultant maxillofacial surgeon' },
  { name: 'Yekatit 12 Hospital Medical College', role: 'Clinical practice' },
  { name: 'Sheger Specialty Dental Clinic', role: 'Surgical care' },
  { name: 'Alert Comprehensive Specialized Hospital', role: 'Clinical practice' },
  { name: 'Addis Hiwot Hospital', role: 'Clinical practice' },
]

export const education = [
  {
    title: 'Doctor of Dental Medicine',
    place: 'Jimma University, Department of Dentistry',
  },
  {
    title: 'Residency in Maxillofacial Surgery',
    place: 'Jimma University',
  },
  {
    title: 'Subspecialty training in Oral and Maxillofacial Surgery',
    place: 'St. Paul’s Hospital Millennium Medical College',
  },
]

export const memberships = [
  'Ethiopian Dental Professionals Association',
  'Ethiopian Society of Oral and Maxillofacial Surgery',
]

export const hours = [
  { day: 'Monday', time: '8:00 AM – 4:00 PM' },
  { day: 'Wednesday', time: '9:00 AM – 5:00 PM' },
]

export const hoursNote =
  'Hours listed are for consultations at Lancet General Hospital. Additional locations are by appointment.'

export const biography = {
  lead: 'Dr. Shimelis Megersa is a consultant oral and maxillofacial surgeon in Addis Ababa, focused on surgery of the face, jaws, and mouth.',
  paragraphs: [
    'He provides care for patients with complex dental and medical conditions of the jaws and face, using individualized treatment plans rather than a one-size approach. His work covers orthognathic surgery, dental implant surgery, oral and maxillofacial pathology, facial trauma, temporomandibular joint surgery, and corrective jaw procedures.',
    'Dr. Shimelis received his Doctor of Dental Medicine from Jimma University, completed residency training in maxillofacial surgery at Jimma University, and continued subspecialty training in oral and maxillofacial surgery at St. Paul’s Hospital Millennium Medical College.',
    'He currently sees patients as a consultant maxillofacial surgeon at Lancet General Hospital, and has practiced at premier facilities in Ethiopia including Yekatit 12 Hospital Medical College, Sheger Specialty Dental Clinic, Alert Comprehensive Specialized Hospital, and Addis Hiwot Hospital.',
    'He is a member of the Ethiopian Dental Professionals Association and the Ethiopian Society of Oral and Maxillofacial Surgery. Patients can expect careful evaluation, clear explanation of options, and attention from consultation through recovery.',
  ],
}

export const procedures: Procedure[] = [
  {
    slug: 'orthognathic-surgery',
    title: 'Orthognathic & jaw corrective surgery',
    short: 'Surgery to align the jaws, improve bite, breathing, and facial balance.',
    summary:
      'Corrective jaw surgery is used when the upper and lower jaws do not meet properly. Treatment is planned with the patient’s function, comfort, and appearance in mind.',
    details: [
      'Addresses bite problems that braces alone cannot fully correct.',
      'May help with chewing, speech, and in selected cases breathing.',
      'Planning is individualized after clinical examination and imaging.',
    ],
  },
  {
    slug: 'dental-implants',
    title: 'Dental implant surgery',
    short: 'Surgical placement of implants to replace missing teeth with a stable foundation.',
    summary:
      'Implants can restore a single tooth or several missing teeth. When bone is limited, grafting may be part of the plan.',
    details: [
      'Used for single, multiple, or more extensive tooth replacement.',
      'Bone grafting is available when the jaw needs more support.',
      'The surgical plan is matched to the patient’s mouth and health.',
    ],
  },
  {
    slug: 'facial-trauma',
    title: 'Maxillofacial trauma',
    short: 'Care for jaw fractures, facial injuries, and related emergency reconstruction.',
    summary:
      'Injuries to the jaws and face need specialist repair so that bite, speech, and appearance can be restored as well as possible.',
    details: [
      'Includes jaw fractures and other injuries of the facial skeleton.',
      'Treatment aims to restore function as well as form.',
      'Urgent cases should be assessed at a hospital where Dr. Shimelis practices.',
    ],
  },
  {
    slug: 'tmj-surgery',
    title: 'TMJ surgery',
    short: 'Surgical care for selected temporomandibular joint problems.',
    summary:
      'Not every jaw-joint problem needs an operation. When surgery is appropriate, the goal is to reduce pain and improve jaw movement.',
    details: [
      'Evaluation comes first — many TMJ conditions are managed without surgery.',
      'Surgery is reserved for selected cases after a full assessment.',
      'Recovery guidance is part of the treatment plan.',
    ],
  },
  {
    slug: 'oral-pathology',
    title: 'Oral pathology & tumors',
    short: 'Diagnosis and surgical treatment of cysts, tumors, and other lesions of the mouth and jaws.',
    summary:
      'Lumps, cysts, and tumors in the mouth or jaws should be examined promptly. Treatment may include biopsy, removal, and reconstruction when needed.',
    details: [
      'Covers cysts, salivary gland tumors, and other oral lesions.',
      'Malignant tumors require coordinated, specialist care.',
      'Early assessment helps protect function and appearance.',
    ],
  },
  {
    slug: 'wisdom-teeth',
    title: 'Wisdom teeth & complex extractions',
    short: 'Removal of wisdom teeth and other teeth that are difficult or impacted.',
    summary:
      'Impacted or poorly positioned wisdom teeth can cause pain, infection, or damage to nearby teeth. Removal is planned to protect nerves and neighboring structures.',
    details: [
      'Indicated for pain, infection, crowding, or cysts around wisdom teeth.',
      'Complex extractions are handled with surgical technique, not force.',
      'Recovery time varies; most people improve over days to a few weeks.',
    ],
  },
  {
    slug: 'cleft-lip-palate',
    title: 'Cleft lip and palate',
    short: 'Surgical care as part of treatment for cleft lip and palate.',
    summary:
      'Cleft care is usually shared across a team. Surgical treatment of the lip, palate, and related jaw problems is part of that pathway.',
    details: [
      'Surgery is coordinated with other specialists when needed.',
      'Timing depends on the child’s age and the type of cleft.',
      'Families receive a clear explanation of the proposed sequence of care.',
    ],
  },
  {
    slug: 'reconstructive-surgery',
    title: 'Reconstructive surgery',
    short: 'Reconstruction after trauma, tumor surgery, or congenital differences.',
    summary:
      'After injury or removal of disease, reconstruction helps restore the jaws, face, and oral function as far as the case allows.',
    details: [
      'May follow trauma, tumor removal, or congenital conditions.',
      'Bone grafting and related techniques are used when indicated.',
      'The plan is discussed in detail before surgery.',
    ],
  },
]

export const signatureSlugs = [
  'orthognathic-surgery',
  'dental-implants',
  'facial-trauma',
  'tmj-surgery',
]

export const articles: Article[] = [
  {
    slug: 'when-wisdom-teeth-need-a-surgeon',
    title: 'When wisdom teeth need a surgeon',
    date: 'March 2026',
    excerpt:
      'Not every wisdom tooth has to come out. Here is how a maxillofacial surgeon decides, and what recovery usually looks like.',
    body: [
      'Wisdom teeth are the last molars to appear. When there is enough space and they come through cleanly, they may be left alone. When they are impacted, partly erupted, or causing infection, a surgical extraction is often the safer path.',
      'A consultation typically includes an examination and imaging. The surgeon looks at the position of the tooth, nearby nerves, and whether there is already decay, a cyst, or damage to the second molar.',
      'Recovery is different for each person. Swelling and soreness are common in the first days. Many patients return to light activity within a week; more involved cases can take longer. You will receive written aftercare, including how to keep the site clean and when to call if something does not feel right.',
      'This article is for general information. Only an in-person assessment can say whether your wisdom teeth should be removed.',
    ],
  },
  {
    slug: 'what-to-expect-from-corrective-jaw-surgery',
    title: 'What to expect from corrective jaw surgery',
    date: 'February 2026',
    excerpt:
      'Orthognathic surgery is planned, not rushed. A look at evaluation, the operation, and the weeks that follow.',
    body: [
      'Corrective jaw surgery, or orthognathic surgery, repositions the jaws when the bite cannot be fully treated with orthodontics alone. People may be referred for difficulty chewing, facial imbalance, or related functional problems.',
      'The first visits are about diagnosis. Photographs, models or scans, and a discussion of goals come before any date is set. In many cases an orthodontist is part of the plan so that the teeth and jaws finish in a stable relationship.',
      'Hospital stay and recovery depend on the procedure. Soft foods, swelling, and limited jaw opening are expected at first. Follow-up visits check healing and the bite. Most people see function improve as swelling settles over weeks; full recovery can take longer.',
      'Bring your questions to the consultation. You should leave knowing why surgery is being offered, what alternatives exist, and what the recovery will ask of you.',
    ],
  },
  {
    slug: 'facial-injuries-specialist-care',
    title: 'Facial injuries: why specialist care matters',
    date: 'January 2026',
    excerpt:
      'A broken jaw is not only a bone injury. Bite, speech, and appearance all depend on how it is repaired.',
    body: [
      'Injuries to the face and jaws are different from injuries to an arm or leg. The pieces that are broken also have to meet so that teeth fit, the mouth opens, and the face looks like the person you know.',
      'A maxillofacial surgeon assesses fractures of the jaws, cheekbones, and related structures, and looks for injuries to teeth, nerves, and the airway. Treatment may involve wiring, plates, or other fixation, chosen so that the bite is restored as accurately as possible.',
      'If you or a family member has a facial injury, seek emergency care first. Ask to be seen by a surgeon who regularly treats maxillofacial trauma. After the acute repair, follow-up is important — small bite changes are easier to address early.',
      'This page does not replace emergency care. For a new injury, go to a hospital. For planned follow-up with Dr. Shimelis, use the appointment request on this site.',
    ],
  },
]

export const faqs: Faq[] = [
  {
    question: 'What are Dr. Shimelis Megersa’s areas of expertise?',
    answer:
      'He focuses on oral and maxillofacial surgery: wisdom tooth removal, dental implants, corrective jaw surgery, facial injuries, TMJ surgery, oral pathology, and related reconstructive procedures.',
  },
  {
    question: 'Where does he practice?',
    answer:
      'He is a consultant maxillofacial surgeon at Lancet General Hospital in Addis Ababa. He has also practiced at Yekatit 12 Hospital Medical College, Sheger Specialty Dental Clinic, Alert Comprehensive Specialized Hospital, and Addis Hiwot Hospital.',
  },
  {
    question: 'How do I book an appointment?',
    answer:
      'Use the appointment request on this website, or contact Lancet General Hospital to be scheduled. A phone or WhatsApp number will be added here once the doctor confirms it.',
  },
  {
    question: 'How long is recovery after surgery?',
    answer:
      'It depends on the procedure and the person. Some extractions settle in days; more involved jaw surgery can take one to twelve weeks for substantial recovery. You will receive a specific plan after your consultation.',
  },
  {
    question: 'Do I need a referral?',
    answer:
      'A referral from a dentist or physician is helpful, especially for complex surgery, but you may also request a consultation directly. Bring any X-rays or reports you already have.',
  },
]

export function getProcedure(slug: string) {
  return procedures.find((item) => item.slug === slug)
}

export function getArticle(slug: string) {
  return articles.find((item) => item.slug === slug)
}

export function signatureProcedures() {
  return procedures.filter((item) => signatureSlugs.includes(item.slug))
}
