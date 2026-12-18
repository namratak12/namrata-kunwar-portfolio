# Namrata Kunwar · Portfolio

A minimal, single-page internship portfolio built with **React, Vite, Tailwind CSS v4, Framer Motion and Lucide icons**.

---

## Before you share it: add your details (5 minutes)

Open **`src/data/portfolio.js`** and replace these three lines with your real details:

```js
email: 'your.email@example.com',                       // ← your email
github: 'https://github.com/your-username',            // ← your GitHub profile
linkedin: 'https://www.linkedin.com/in/your-profile',  // ← your LinkedIn profile
```

Keep the quote marks `' '` and the comma at the end of each line. That's all you need to change.

Optional changes in the same file:

| What | How |
|---|---|
| Phone | Fill in `phone: ''`; leave it empty to hide it |
| Photo | Replace `public/profile.jpg` with another square photo (about 320×320 px), or set `photo: ''` to hide it |
| Status badge | Edit `availability: 'Open to internships'`, or set it to `''` to hide it |
| About sentence | Edit `about.statement` |
| Skills | Add or remove lines in `skills` |
| Internship section | Edit `internship.roles` and `internship.strengths` |
| Certifications | Hidden while empty. Add `{ title, issuer, date, url }` entries and they appear in the Internship section |

Colours live at the top of `src/index.css` (`:root` for light mode, `.dark` for dark mode).

---

## Run it on your computer

You need [Node.js](https://nodejs.org) (the LTS version).

```bash
npm install      # first time only
npm run dev      # then open http://localhost:5173
```

Changes you save in `portfolio.js` appear in the browser right away.

---

## Put it online for free (GitHub + Vercel)

**1. Push it to GitHub.** Create a new empty repository on github.com (for example `portfolio`), then run this in the project folder:

```bash
git init
git add .
git commit -m "My portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```

**2. Deploy on Vercel.** Sign in at [vercel.com](https://vercel.com) with GitHub, click **Add New → Project**, choose your `portfolio` repository, and click **Deploy**. About a minute later you'll have a live link like `https://portfolio-yourname.vercel.app`.

**3. Finish up.** Put your live link into `site.url` in `portfolio.js` and the two `your-portfolio.vercel.app` URLs in `index.html`, then run:

```bash
git add .
git commit -m "Add live URL"
git push
```

Every `git push` updates the live site automatically.

---

## What's inside

```
index.html               page title, description and social-preview tags (SEO)
public/                  profile.jpg, favicon, robots.txt
src/
  data/portfolio.js      ← all your text, links and skills
  components/            one file per section (Hero, About, Skills, Interests, Internship, Contact, Footer…)
  hooks/                 dark/light theme, active-section highlight
  lib/icons.jsx          icons + GitHub/LinkedIn logos
  index.css              colours, fonts, shared styles
```

**Features:** matching mauve light and dark themes (your choice is remembered), centred hero with a small circular photo, calm and professional motion (sections fade in gently once, with no moving backgrounds or flashy effects), skill and interest tags, an Internship section, a large "Let's talk" contact block with a copy-email button, sticky navigation, a mobile menu, a back-to-top button, self-hosted fonts and SEO metadata. It works on phones, tablets and desktops, and all motion turns off for visitors who choose "reduce motion".
