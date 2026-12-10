# 🥗 Omnifood: Never Cook Again

A responsive landing page for **Omnifood**, a fictional AI-powered healthy-meal subscription. It's built from scratch with semantic HTML and modern CSS, and uses a small amount of vanilla JavaScript for behaviour.

## ✨ Features

- **Fully responsive**: five `em`-based breakpoints, from large desktops down to small phones
- **Mobile navigation** with an animated menu/close toggle that closes after you pick a link
- **Sticky header** that appears once the hero scrolls out of view (IntersectionObserver)
- **Reveal-on-scroll** sections and steps (respects `prefers-reduced-motion`)
- **Smooth scrolling** for every in-page link through a single delegated listener
- **Working sign-up form**: Netlify Forms with honeypot spam protection, so submissions show up in the Netlify dashboard with no backend
- **Installable**: web app manifest and favicons
- Accessible markup: labelled form fields, `aria-label`/`aria-expanded` on the menu button, and `role="img"` for decorative CSS images

## 🛠️ Built with

- **HTML5**: semantic sections, `<figure>`, `<picture>`
- **CSS3**: custom layout system (Flexbox + Grid), `rem`/`em` sizing, transitions
- **JavaScript (ES modules)**: IntersectionObserver and event delegation
- **Ionicons** for icons, **Rubik** from Google Fonts

## 📁 Structure

```
Omnifood-Project/
├── index.html
├── app.js                   # mobile nav, sticky header, smooth scroll, reveal
├── intersectionObserver.js  # reusable reveal-on-scroll helper (ob)
├── manifest.webmanifest
├── css/
│   ├── general.css          # reset, typography, reusable components
│   ├── styles.css           # section styles
│   └── queries.css          # responsive breakpoints
└── assets/
    ├── icons/
    └── images/
```

## 🚀 Run locally

`app.js` is an ES module, so serve the folder instead of opening the file directly:

```bash
git clone https://github.com/hossam43/Omnifood-Project.git
cd Omnifood-Project
npx serve .
```

**Deploying the form:** on Netlify, the `data-netlify="true"` form is detected automatically at deploy time. Submissions appear under *Site → Forms*.

## 🙏 Credits

Design and project idea from Jonas Schmedtmann's course *Build Responsive Real-World Websites with HTML and CSS*. The reusable reveal helper, form handling and later refinements are my own additions.

## 👤 Author

**Hossam Ayman** · [Portfolio](https://master--hossam-ayman.netlify.app/) · [GitHub](https://github.com/hossam43)
