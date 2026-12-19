# AutoWorld Complete Student Project

## Exactly 10 HTML pages
1. `index.html` — Home
2. `about.html` — About AutoWorld
3. `catalogue.html` — 10-car catalogue with brand/price search and sorting
4. `car-details.html` — click any car image/card for full details
5. `dealers.html` — dealer locator filtered by brand
6. `warranty.html` — sample brand-wise warranty schemes
7. `finance.html` — finance calculator using the brief's 60% finance / 40% down payment rule
8. `finance-schemes.html` — finance partner details, sample interest rates, duration and terms
9. `compare.html` — compare any two vehicles
10. `contact.html` — company contact details and front-end enquiry form

## Slicing structure
- `components/navbar.html` is the one shared navbar used on all 10 pages.
- `components/footer.html` is the one shared footer used on all 10 pages.
- `js/components.js` loads both components with `fetch()` (PHP-style include/slicing approach using plain JavaScript).
- Each page's content and page-specific JavaScript remain separate.

## Technologies
HTML5, CSS3, modern Vanilla JavaScript (ES6+).

## How to run
Because shared components use `fetch()`, do not open pages directly with `file://`.
Open the project folder in VS Code and run `index.html` with Live Server, or from this folder run:

## Images and data
- The supplied design reference is included at `images/design-reference.png` if it was available in the chat.
- The 10 vehicle photos are direct Unsplash image URLs in `js/data.js`. Internet access is required to load them.
- Prices, specifications, dealer contacts, bank names, finance rates and warranty schemes are sample educational data, not verified real offers. Replace them with verified details before any real publication.
- Contact form is front-end only; no email is sent without a backend.
