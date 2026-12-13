# Siyamthanda Ndzipha — Portfolio

A personal portfolio showcasing my journey as a final-year software engineering
student, with a focus on backend development, cloud computing, and DevOps.

## About the site

The portfolio brings together my background, technical skills, projects, and
experience in one place. Visitors can explore:

- **About** — my studies, interests, and peer-tutoring experience.
- **Tech stack** — languages, frameworks, databases, cloud tools, and the
  development environments I use or am learning.
- **Projects** — Thembalethu BnB, HealthSafe, HairBySentle, DJ Ntsira,
  SportPredictor, and AWS cloud work.
- **Learning** — the areas I’m building on, from software foundations to cloud
  deployment.
- **Education & experience** — my studies and work supporting other learners.
- **Contact** — ways to connect and an optional message form.

## Features

- Responsive layout for desktop and mobile.
- Scroll-aware navigation, reading progress indicator, and back-to-top button.
- Animated page details that respect the visitor’s reduced-motion preference.
- Project and technology cards, with a downloadable CV.
- Contact form with client-side validation and a honeypot field.

## Run locally

The site is static and needs no build step or package installation. From the
repository root, start a local web server:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

The current page is a self-contained `index.html`; its styles, scripts, and
portfolio media are embedded in the page. Google Fonts are loaded externally.

## Contact form setup

The form is not connected by default. To enable submissions, set the
`data-endpoint` attribute on `#contactForm` in `index.html` to an HTTPS endpoint
that accepts a JSON `POST` with `name`, `email`, and `message` fields. The
endpoint must allow browser requests from the portfolio’s origin (CORS). The
page displays a GitHub contact fallback while no endpoint is configured.

## Deployment

Pushing to `main` triggers the GitHub Actions workflow in
`.github/workflows/deploy.yml`. It syncs the site to the `siyamthanda-portfolio-site`
S3 bucket in `eu-north-1`.


## Built with

- HTML
- CSS
- JavaScript
- AWS S3 and GitHub Actions for deployment

---

## Repository verification

WeThinkCode_ Repository Verification: `WTC-GZ9Q3H8B`
