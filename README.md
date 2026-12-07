# personal-portfolio

Personal portfolio for **Paula Beasley**, marketing professional and digital strategist.

**Live site:** https://pbeasleywv.github.io/personal-portfolio/

## Version 2: Bootstrap redesign

The original one-page site (semantic HTML + custom CSS) has been rebuilt with **Bootstrap 5.3** (loaded from the jsDelivr CDN), with a custom stylesheet that keeps the plum, coral and apricot brand.

### Bootstrap features used
- **Navbar**: fixed, collapses to a hamburger menu on mobile, with scrollspy highlighting the current section
- **Grid**: `row` / `col-*` and `row-cols-*` layouts that go from 1 to 2 to 4 columns
- **Components**: Navbar, Cards, Buttons, Badges, Modals, Carousel, Accordion, Forms (with validation), Alerts
- **Utilities**: spacing (`py-5`, `g-4`, `gap-3`), flexbox (`d-flex`, `justify-content-*`), alignment (`text-lg-start`) and display helpers
- **Responsive images**: `img-fluid` and `card-img-top`

### Extra features
- Bootstrap Icons
- Dark mode toggle that remembers the visitor's choice
- Smooth scrolling navigation and a back-to-top button
- Fade-up scroll animations (turned off when the visitor's device asks for reduced motion)

## File structure
```
personal-portfolio/
├── index.html
├── 404.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── main.js
└── images/
    ├── favicon.svg
    ├── profile.svg
    └── project-*.svg
```
