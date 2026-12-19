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

- A little pixel robot that walks across the screen, blinks, and says hello
- Light and dark themes (your choice is remembered)
- Responsive layout for phones, tablets, and desktops
- Gentle scroll animations that turn off for visitors who prefer reduced motion
- Sections: About, Skills, Interests, Internship, and Contact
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

```
index.html               page title and SEO tags
public/                  profile photo, favicon, robots.txt
src/
  data/portfolio.js      all text, links, and skills
  components/            one file per section (Hero, About, Skills, Contact…)
                         and PixelRobot.jsx, the walking robot
  hooks/                 theme and active-section helpers
  lib/icons.jsx          GitHub and LinkedIn icons
  index.css              colours, fonts, and shared styles
```

All the site's content lives in `src/data/portfolio.js`. Edit that file to update the site.

## Contact

- 📧 Email: [namratakunwar91@gmail.com](mailto:namratakunwar91@gmail.com)
- 🐙 GitHub: [@namratak12](https://github.com/namratak12)
