/**
 * ============================================================
 *  PORTFOLIO CONTENT — edit this file to update the whole site.
 * ============================================================
 *  Text inside quotes '…' is what shows on the website.
 *  Change the text, keep the quotes and the comma after them.
 */

export const personal = {
  name: 'Namrata Kunwar',
  firstName: 'Namrata',
  initials: 'NK',
  title: 'Aspiring Software Developer',
  location: 'Nepal',
  availability: '', // set to '' to hide
  headline: 'Turning Curiosity Into Code and Ideas Into Possibilities.',

  // PHOTO: public/profile.jpg — replace that file to change it. Set to '' to hide the photo.
  photo: 'profile.jpg',

  // ✏️ YOUR DETAILS — replace these
  email: 'namratakunwar91@gmail.com',
  phone: '', // optional, e.g. '+977 98XXXXXXXX' — leave '' to hide
  github: 'https://github.com/namratak12',
  linkedin: '', // leave '' to hide the LinkedIn icon
};

export const about = {
  // One sentence, shown large.
  statement:
    'I’m a Computer Engineering student who loves figuring out how things work — and turning ideas into clean, useful software.',
  // The short profile card next to it. label: value
  profile: [
    { label: 'Studying', value: 'Computer Engineering' },
    { label: 'Based in', value: 'Nepal' },
    { label: 'Focus', value: 'Software, Web, AI & ML' },
    { label: 'Languages', value: 'Python, C, C++, JavaScript' },
  ],
};

/**
 * SKILLS — add or remove freely.
 * group: Languages, Web or Tools (any new group name makes a new column)
 * icon: Code2, Globe, Layers, Wrench, Database
 */
export const skills = [
  { name: 'Python', group: 'Languages', icon: 'Code2' },
  { name: 'C', group: 'Languages', icon: 'Code2' },
  { name: 'C++', group: 'Languages', icon: 'Code2' },
  { name: 'JavaScript', group: 'Languages', icon: 'Code2' },
  { name: 'HTML', group: 'Web', icon: 'Globe' },
  { name: 'CSS', group: 'Web', icon: 'Globe' },
  { name: 'Tailwind CSS', group: 'Web', icon: 'Globe' },
  { name: 'Django', group: 'Web', icon: 'Layers' },
  { name: 'Git', group: 'Tools', icon: 'Wrench' },
  { name: 'GitHub', group: 'Tools', icon: 'Wrench' },
  { name: 'SQL', group: 'Languages', icon: 'Database' },
];

/** INTERESTS — shown as a grid of tiles */
export const interests = [
  { title: 'Software Development', icon: 'Terminal' },
  { title: 'Web Development', icon: 'Globe' },
  { title: 'Artificial Intelligence', icon: 'Brain' },
  { title: 'Machine Learning', icon: 'Cpu' },
  { title: 'Problem Solving', icon: 'Puzzle' },
  { title: 'Emerging Technologies', icon: 'Sparkles' },
];

/** GOALS — the areas you want to work in and what you bring */
export const goals = {
  roles: ['Software Development', 'Web Development', 'AI / Machine Learning'],
  strengths: [
    { icon: 'Cpu', title: 'Engineering foundation', text: 'Computer Engineering background, from hardware to code.' },
    { icon: 'Puzzle', title: 'Problem solver', text: 'I break problems down and work through them step by step.' },
    { icon: 'Sparkles', title: 'Quick to adapt', text: 'Eager to pick up new tools and contribute to a real team.' },
  ],
};

/**
 * CERTIFICATIONS — hidden while empty. Add entries like:
 * { title: 'Certificate name', issuer: 'Issuer', date: 'Mar 2027', url: 'https://…' },
 */
export const certifications = [];

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'goals', label: 'Goals' },
  { id: 'contact', label: 'Contact' },
];

export const site = {
  tagline: 'Curious by nature, developer in the making.',
  url: 'https://namrata-kunwar-portfolio.vercel.app',
};
