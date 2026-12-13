// ============================================================
// პორტფოლიოს მონაცემები — ერთ ადგილას ინახება ყველა content
// ============================================================

export const ownerInfo = {
  name: 'საბა მჭედლიშვილი',
  subtitle: 'დამწყები ვებ-დეველოპერი (16 წლის) | Frontend ენთუზიასტი',
  photo: '/nle-choppa.jpg',
  photoAlt: 'NLE Choppa - Top Shotta',
  photoCaption: 'NLE Choppa - Top Shotta',
  quote: '„ყველა გამოცდილი დეველოპერი ოდესღაც დამწყები იყო."',
  bio: [
    'გამარჯობა! მე ვარ საბა მჭედლიშვილი, 16 წლის. ახლახან დავიწყე პროგრამირების შესწავლა და ძალიან მაინტერესებს ვებ-ტექნოლოგიები. ამ ეტაპზე აქტიურად ვსწავლობ HTML5-ს, CSS3-სა და JavaScript-ის საფუძვლებს.',
    'ჩემი მიზანია შევქმნა სუფთა, სემანტიკური და მომხმარებლისთვის მოსახერხებელი ვებ-გვერდები.',
  ],
};

export const skills = [
  {
    id: 1,
    title: 'HTML5',
    subtitle: 'სემანტიკური მარკირება',
    value: 85,
    description: 'სემანტიკური ელემენტები, ფორმები, ცხრილები და ხელმისაწვდომობა (A11y).',
  },
  {
    id: 2,
    title: 'CSS3',
    subtitle: 'სტილები და დიზაინი',
    value: 70,
    description: 'Flexbox, Grid, მედია მოთხოვნები (Media Queries) და რესფონსიული განლაგება.',
  },
  {
    id: 3,
    title: 'JavaScript',
    subtitle: 'საბაზისო ინტერაქციები',
    value: 50,
    description: 'DOM-თან მუშაობა, მოვლენების დამუშავება (Event Listeners) და ლოგიკა.',
  },
  {
    id: 4,
    title: 'Git & GitHub',
    subtitle: 'ვერსიების კონტროლი',
    value: 45,
    description: 'კოდის ატვირთვა, რეპოზიტორიების მართვა და GitHub Pages.',
  },
];

export const skillDetails = [
  'Semantic Tags: <header>, <nav>, <main>, <section>, <article>, <footer>',
  'CSS Variables, Flexbox, Media Queries (Mobile First & Desktop)',
  'ფორმის ვალიდაციები და ტიპები',
];

export const projects = [
  {
    id: 1,
    title: 'პირადი სავიზიტო გვერდი',
    technologies: 'HTML5, CSS3',
    description:
      'ჩემი პირველი საგანმანათლებლო პროექტი, სადაც შევქმენი მარტივი და სუფთა სტრუქტურის მქონე სავიზიტო ბარათი.',
    status: 'დასრულებული',
    statusDone: true,
  },
  {
    id: 2,
    title: 'რესფონსიული პორტფოლიო',
    technologies: 'HTML5, CSS3 (Variables, Flexbox), JavaScript',
    description:
      'პორტფოლიო, რომელიც სრულად მორგებულია მობილურ ეკრანებზე: გააჩნია ფუნქციური JavaScript ბურგერ მენიუ და Light/Dark თემის გადამრთველი.',
    status: 'მიმდინარე',
    statusDone: false,
  },
];

export const goals = [
  {
    category: 'მოკლევადიანი (3 თვე)',
    items: [
      { text: 'JavaScript ES6+ ღრმად შესწავლა', done: false },
      { text: 'პირველი GitHub რეპოზიტორიის გახსნა', done: true },
      { text: 'React-ის საფუძვლების შესწავლა', done: false },
    ],
  },
  {
    category: 'გრძელვადიანი (1 წელი)',
    items: [
      { text: 'Full-Stack პროექტის დასრულება', done: false },
      { text: 'Node.js-ის შესწავლა', done: false },
      { text: 'ღია კოდის პროექტში მონაწილეობა', done: false },
    ],
  },
];

export const learningTable = [
  { topic: 'HTML5 სემანტიკა', resource: 'MDN Web Docs', status: 'დასრულებული ✅' },
  { topic: 'CSS Flexbox', resource: 'CSS Tricks', status: 'დასრულებული ✅' },
  { topic: 'JavaScript DOM', resource: 'JavaScript.info', status: 'მიმდინარე 🔄' },
  { topic: 'Git საფუძვლები', resource: 'Pro Git Book', status: 'მიმდინარე 🔄' },
  { topic: 'React', resource: 'React.dev', status: 'დაგეგმილი 📋' },
];

export const contactInfo = {
  email: 'saba@example.com',
  github: 'https://github.com/saba',
  githubLabel: 'github.com/saba',
  location: 'თბილისი, საქართველო',
};

export const navItems = [
  { id: 'all',       label: 'ყველა' },
  { id: 'about',     label: 'ჩემ შესახებ' },
  { id: 'skills',    label: 'უნარები' },
  { id: 'projects',  label: 'პროექტები' },
  { id: 'employees', label: 'თანამშრომლები' },
  { id: 'goals',     label: 'სასწავლო მიზნები' },
  { id: 'contact',   label: 'კონტაქტი' },
];

