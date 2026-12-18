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
  availability: 'Open to internships', // set to '' to hide
  headline: 'Turning Curiosity Into Code and Ideas Into Possibilities.',

  // PHOTO: public/profile.jpg — replace that file to change it. Set to '' to hide the photo.
  photo: 'profile.jpg',

  // ✏️ YOUR DETAILS — replace these
  email: 'namratakunwaar91@gmail.com',
  phone: '', // optional, e.g. '+977 98XXXXXXXX' — leave '' to hide
  github: 'https://github.com/namratak12',
  linkedin: '', // leave '' to hide the LinkedIn icon
};

export const about = {
  // One sentence — it lights up word by word as visitors scroll.
  statement:
    'I’m a Computer Engineering student who loves figuring out how things work — and turning ideas into clean, useful software.',
  facts: ['Computer Engineering', 'Software & Web', 'AI & ML', 'Nepal'],
};

/** SKILLS — add or remove freely. icon: Code2, Globe, Layers, Wrench, Database */
export const skills = [
  { name: 'Python', icon: 'Code2' },
  { name: 'C', icon: 'Code2' },
  { name: 'C++', icon: 'Code2' },
  { name: 'JavaScript', icon: 'Code2' },
  { name: 'HTML', icon: 'Globe' },
  { name: 'CSS', icon: 'Globe' },
  { name: 'Tailwind CSS', icon: 'Globe' },
  { name: 'Django', icon: 'Layers' },
  { name: 'Git', icon: 'Wrench' },
  { name: 'GitHub', icon: 'Wrench' },
  { name: 'SQL', icon: 'Database' },
];

/** INTERESTS — shown as scrolling ribbons */
export const interests = [
  { title: 'Software Development', icon: 'Terminal' },
  { title: 'Web Development', icon: 'Globe' },
  { title: 'Artificial Intelligence', icon: 'Brain' },
  { title: 'Machine Learning', icon: 'Cpu' },
  { title: 'Problem Solving', icon: 'Puzzle' },
  { title: 'Emerging Technologies', icon: 'Sparkles' },
];

/** INTERNSHIP — the roles you're looking for and what you bring */
export const internship = {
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
  { id: 'internship', label: 'Internship' },
  { id: 'contact', label: 'Contact' },
];

export const site = {
  tagline: 'Curious by nature, developer in the making.',
  url: 'https://your-portfolio.vercel.app', // your live URL after deploying
};
