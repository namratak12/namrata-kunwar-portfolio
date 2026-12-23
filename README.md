# Namrata Kunwar · Portfolio

**Turning curiosity into code and ideas into possibilities.**

My personal portfolio website. I'm a Computer Engineering student from Nepal and an aspiring software developer.

🔗 **Live site:** [namrata-kunwar-portfolio.vercel.app](https://namrata-kunwar-portfolio.vercel.app)

[![Screenshot of the portfolio homepage](docs/screenshot.png)](https://namrata-kunwar-portfolio.vercel.app)

---

## About me

- 🎓 Computer Engineering student
- 💻 Interested in software development, web development, and AI / machine learning
- 📍 Nepal

## Skills

| Area | Skills |
|---|---|
| Languages | Python, C, C++, JavaScript, SQL |
| Web | HTML, CSS, Tailwind CSS, Django |
| Tools | Git, GitHub |

## Built with

- **React**: the user interface
- **Vite**: development server and build tool
- **Tailwind CSS**: styling
- **Framer Motion**: animations
- **Lucide**: icons
- **Vercel**: hosting

## Features

- A little pixel robot that walks across the screen, blinks, and talks when clicked
- Light and dark themes (your choice is remembered)
- Responsive layout for phones, tablets, and desktops
- Gentle scroll animations that turn off for visitors who prefer reduced motion
- Sections: About, Skills, Interests, Goals, and Contact
- One-click email and copy-email button
- SEO tags for search engines and link previews

## Run it locally

You need [Node.js](https://nodejs.org) (LTS version).

```bash
git clone https://github.com/namratak12/namrata-kunwar-portfolio.git
cd namrata-kunwar-portfolio
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

## Project structure

Every file starts with a one-line comment saying what it does.

```
index.html                 page title and SEO tags
public/                    files served as-is
  profile.jpg              your photo (replace this file to change it)
  favicon.svg              the little icon in the browser tab
  robots.txt               note for search engines
docs/screenshot.png        the picture at the top of this README
src/
  data/portfolio.js        ALL the text, links and skills: edit this to update the site
  App.jsx                  the whole page, top to bottom (section order)
  main.jsx                 starting point: loads fonts and styles
  index.css                colours (light and dark), fonts, shared styles
  sections/                one file per part of the page, in page order
    Navbar.jsx             top bar and mobile menu
    Hero.jsx               first screen: photo, name, headline
    About.jsx              about sentence and profile card
    Skills.jsx             Languages / Web / Tools columns
    Interests.jsx          "What keeps me curious" tiles
    Goals.jsx              areas, strengths, certifications
    Contact.jsx            "Let's talk", email and links
    Footer.jsx             bottom of the page
  components/              small pieces used by the sections
    PixelRobot.jsx         the walking, talking robot
    BackToTop.jsx          scroll-to-top button
    SocialLinks.jsx        GitHub / email / LinkedIn buttons
    SectionHeading.jsx     label + heading at the top of a section
    Reveal.jsx             fade-in on scroll
    Toast.jsx              small pop-up message
  hooks/                   light/dark mode and "which section is on screen"
  lib/icons.jsx            icon list, plus GitHub and LinkedIn logos
```

### Where do I change…

| I want to change… | Open |
|---|---|
| Any text, skill, interest, email or link | `src/data/portfolio.js` |
| My photo | replace `public/profile.jpg` |
| Colours | top of `src/index.css` |
| What the robot says | `CLICK_LINES` in `src/components/PixelRobot.jsx` |
| The order of sections | `src/App.jsx` |

## Contact

- 📧 Email: [namratakunwar91@gmail.com](mailto:namratakunwar91@gmail.com)
- 🐙 GitHub: [@namratak12](https://github.com/namratak12)
