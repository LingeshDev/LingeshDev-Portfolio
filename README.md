# LingeshDev Portfolio

Personal portfolio of **Lingeshwaran G**: Product & Data professional in Bengaluru (Product Management Assistant at ArivuPro, builder of ArivuHub, MSc AI & ML at Christ University).

Live: https://lingeshdev.netlify.app/

## What's inside

A static site, designed mobile-first with no build step:

```
index.html              page content, SEO meta tags and structured data
assets/css/styles.css   styles (mobile first, then 600px / 900px breakpoints)
assets/js/main.js       menu, scroll effects, project pop-ups, skill tabs, contact form
assets/Lingeshwaran_G_CV.pdf   downloadable CV
```

Sections: Hero · About · Now · Experience · Projects · Skills · Education & certifications · Journey · Off the clock · Contact.

The contact form posts to Formspree (`https://formspree.io/f/mlgpkeaw`) without reloading the page.

## Run locally

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080.

## Updating content

Everything is plain HTML in `index.html`. To change:

- **CV:** replace `assets/Lingeshwaran_G_CV.pdf` (keep the same file name).
- **"Now" section:** edit the cards under `id="now"` and the "Updated" date.
- **Projects:** each project is an `<article class="proj">`. The hidden `.proj__detail` block is what shows in the pop-up.
