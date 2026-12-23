// All the text on the site lives here, so I only have to edit one file.

export const personal = {
  name: 'Namrata Kunwar',
  firstName: 'Namrata',
  initials: 'NK',
  title: 'Aspiring Software Developer',
  location: 'Nepal',
  availability: '', // empty = hidden
  headline: 'Turning Curiosity Into Code and Ideas Into Possibilities.',

  // photo is in public/, empty = no photo
  photo: 'profile.jpg',

  // contact
  email: 'namratakunwar91@gmail.com',
  phone: '', // empty = hidden
  github: 'https://github.com/namratak12',
  linkedin: '', // empty = hidden
};

export const about = {
  statement: 'I’m a Computer Engineering student from Nepal, still learning and building one small project at a time.',
  text: [
    'Right now I’m getting better at Python, C and C++, and learning the basics of web development with HTML, CSS and JavaScript.',
    'I like understanding how things work before I use them. I’m also curious about AI and machine learning and want to learn more about them.',
  ],
  // profile card next to the sentence
  profile: [
    { label: 'Studying', value: 'Computer Engineering' },
    { label: 'Based in', value: 'Nepal' },
    { label: 'Interested in', value: 'Software, Web, AI & ML' },
    { label: 'Learning', value: 'Python, C, C++, JavaScript' },
  ],
};

// group = which column it goes in, icon names are in lib/icons.jsx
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

// interests
export const interests = [
  { title: 'Software Development', icon: 'Terminal' },
  { title: 'Web Development', icon: 'Globe' },
  { title: 'Artificial Intelligence', icon: 'Brain' },
  { title: 'Machine Learning', icon: 'Cpu' },
  { title: 'Problem Solving', icon: 'Puzzle' },
  { title: 'Emerging Technologies', icon: 'Sparkles' },
];

// goals
export const goals = {
  roles: ['Software Development', 'Web Development', 'AI / Machine Learning'],
  strengths: [
    { icon: 'Cpu', title: 'Engineering foundation', text: 'Computer Engineering background, from hardware to code.' },
    { icon: 'Puzzle', title: 'Problem solver', text: 'I break problems down and work through them step by step.' },
    { icon: 'Sparkles', title: 'Quick to adapt', text: 'Eager to pick up new tools and contribute to a real team.' },
  ],
};

// certifications: { title, issuer, date, url } (section hides when empty)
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
