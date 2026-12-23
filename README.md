# Namrata Kunwar - Portfolio

My personal portfolio website. I'm a Computer Engineering student from Nepal and I want to become a software developer.

Live: https://namrata-kunwar-portfolio.vercel.app

![Screenshot of the portfolio](docs/screenshot.png)

## About me

- Computer Engineering student
- Interested in software development, web development and AI / machine learning
- From Nepal

## What I'm learning

| Area | Skills |
|---|---|
| Languages | Python, C, C++, JavaScript |
| Web | HTML, CSS, Tailwind CSS, Django |
| Tools | Git, GitHub |

## Built with

React, Vite, Tailwind CSS, Framer Motion and Lucide icons.

## Features

- A small pixel robot that walks across the screen and talks when you click it
- Light and dark mode (it remembers your choice)
- Works on phones, tablets and laptops
- Scroll animations, turned off if your device is set to reduce motion
- Sections: About, Skills, Interests, Goals and Contact
- Click to copy my email

## Running it

You need [Node.js](https://nodejs.org).

```bash
git clone https://github.com/namratak12/namrata-kunwar-portfolio.git
cd namrata-kunwar-portfolio
npm install
npm run dev
```

Then open http://localhost:5173.

## Folder structure

```
index.html              page title and meta tags
public/                 profile photo, favicon, robots.txt
docs/                   screenshot for this README
src/
  data/portfolio.js     all the text, skills and links
  App.jsx               puts the sections together in order
  main.jsx              entry point
  index.css             colours, fonts and shared styles
  sections/             one file for each part of the page
    Navbar.jsx
    Hero.jsx
    About.jsx
    Skills.jsx
    Interests.jsx
    Goals.jsx
    Contact.jsx
    Footer.jsx
  components/           smaller pieces used by the sections
    PixelRobot.jsx      the robot
    BackToTop.jsx
    SocialLinks.jsx
    SectionHeading.jsx
    Reveal.jsx
    Toast.jsx
  hooks/                dark mode and active section
  lib/icons.jsx         icons
```

To change the text on the site I only edit `src/data/portfolio.js`. Colours are at the top of `src/index.css`.

## Contact

- Email: [namratakunwar91@gmail.com](mailto:namratakunwar91@gmail.com)
- GitHub: [namratak12](https://github.com/namratak12)
