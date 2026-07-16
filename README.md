# NovaCloud — Static Website

A responsive landing page built with plain HTML, CSS, and JavaScript — no
frameworks or build tools required. Created as a practice project for
deploying static sites on AWS S3.

## Features

- Responsive navbar with mobile hamburger menu
- Hero section with SVG illustration
- Feature cards grid
- Animated stat counters (triggered on scroll)
- Contact form with client-side validation
- Smooth scrolling for in-page navigation
- Back-to-top button
- Fully responsive layout (mobile, tablet, desktop)

## Tech stack

- HTML5
- CSS3 (Flexbox, Grid, custom properties)
- Vanilla JavaScript (no dependencies)
- SVG graphics for logo, hero art, and icons

## Project structure

```
website/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── logo.svg
    ├── hero.svg
    ├── feature1.svg
    ├── feature2.svg
    ├── feature3.svg
    └── favicon.svg
```


## Deploying to AWS S3

1. Create an S3 bucket and uncheck "Block all public access"
2. Upload all files, keeping the folder structure intact
3. Enable **Static website hosting** in bucket Properties, set index
   document to `index.html`
4. Add a bucket policy allowing public `s3:GetObject` access
5. Your site is live at the bucket's website endpoint

