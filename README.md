# 🌐 Lingeshwaran G — Personal Portfolio

> **Live Site →** [lingeshmax.netlify.app](https://lingeshmax.netlify.app/)

A modern, fully responsive personal portfolio website built to showcase my work as a **Data Analyst & AI/ML Professional**. Designed with a dark theme inspired by [n8n.io](https://n8n.io), featuring smooth animations, interactive components, and a job-search focused contact flow.

---

## ✨ Preview

![Portfolio Preview](https://img.shields.io/badge/Status-Live-3ecf8e?style=for-the-badge&logo=netlify&logoColor=white)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## 📁 Project Structure

```
portfolio/
├── index.html              # Main HTML — all sections & markup
└── assets/
    ├── css/
    │   └── styles.css      # All styles — variables, components, responsive
    └── js/
        └── main.js         # Nav, scroll, animations, form handler
```

---

## 🗂️ Sections

| Section | Description |
|---|---|
| **Hero** | Left-aligned title, subtitle, CTA buttons, animated stats, pulsing visual |
| **About** | Bio, skill pills, education cards (MSc AI/ML + B.E. CSE) |
| **What I Do** | 6 service cards — BI, EDA, ML, Data Cleaning, Reporting, Product Ops |
| **Skills** | 12 skill cards with animated progress bars (AI/ML focused) |
| **Experience** | Timeline — ArivuPro (Current) + Shiash Info Solutions (Internship) |
| **Projects** | 3 ML/Data projects with GitHub links |
| **Power BI** | 50+ dashboards showcase — F1, Spotify, HR |
| **Certifications** | 6 certs — Microsoft & IBM with live credential links |
| **Achievements** | Key stats — 50+ dashboards, 10K+ LinkedIn, Top Performer |
| **Contact** | Open-to-work panel + contact links + Formspree form |

---

## ⚙️ Features

- 🌑 **Dark theme** with dot-grid background pattern (n8n-inspired)
- ⚡ **Left-aligned hero** with pulsing concentric ring visual
- 🎯 **Skill bars** animated on scroll via IntersectionObserver
- 🔁 **Scroll reveal** — staggered fade-up on all cards and sections
- 🖱️ **Button effects** — shimmer sweep + glow on hover + press feedback
- 📱 **Fully responsive** — mobile, tablet, desktop
- 🍔 **Mobile hamburger nav** with outside-click close
- 📬 **Contact form** connected to Formspree (no backend needed)
- 🔗 **Clickable certifications** — opens credential in new tab
- 🏎️ **Smooth scroll** with active nav link highlighting

---

## 🚀 Getting Started

No build tools or dependencies required — pure HTML, CSS, JS.

```bash
# Clone the repo
git clone https://github.com/LingeshDev/portfolio.git

# Open directly in browser
open index.html
```

Or just drag `index.html` into any browser.

---

## 📬 Contact Form Setup

The form uses **Formspree** — no backend or server needed.

The action is already configured:
```html
<form action="https://formspree.io/f/mlgpkeaw" method="POST">
```

To use your own Formspree endpoint:
1. Go to [formspree.io](https://formspree.io) → Create a new form
2. Replace the action URL with your own endpoint
3. Verify your email in Formspree dashboard

---

## 🎨 Design System

| Token | Value |
|---|---|
| Background | `#0d0d14` |
| Card | `#141420` |
| Accent | `#ff6340` |
| Text | `#eaeaf5` |
| Muted | `#a0a0c0` |
| Green | `#3ecf8e` |
| Font — Headings | Syne (800) |
| Font — Body | DM Sans (300–500) |

All design tokens are defined as CSS custom properties in `:root` inside `styles.css` — easy to theme.

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

Feel free to use it as a template — just give credit! 🙌

---

## 🔗 Connect

**Lingeshwaran G** — Data Analyst & AI/ML Professional

[![Portfolio](https://img.shields.io/badge/Portfolio-lingeshmax.netlify.app-FF6340?style=flat-square)](https://lingeshmax.netlify.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-lingeshdev-0077B5?style=flat-square&logo=linkedin)](https://linkedin.com/in/lingeshdev/)
[![Email](https://img.shields.io/badge/Email-hello.lingeshdev@gmail.com-EA4335?style=flat-square&logo=gmail)](mailto:hello.lingeshdev@gmail.com)
