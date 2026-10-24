<div align="center">

<img src="docs/assets/sree-banner.svg" alt="Sree Works — eco-friendly food packaging storefront" width="100%">

# Sree Works

**A responsive storefront demo for eco-friendly food packaging.**

Browse sample paper cups, bagasse takeaway boxes, and aluminium food containers in a lightweight static shopping experience built with HTML, CSS, and vanilla JavaScript.

<p>
  <a href="https://saikiran0078.github.io/sree-works/"><strong>View Live Demo</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/SaiKiran0078/sree-works"><strong>Source Code</strong></a>
</p>

<p>
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-Markup-E34F26?style=for-the-badge&logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-Styling-1572B6?style=for-the-badge&logo=css3&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=222">
  <img alt="License" src="https://img.shields.io/badge/License-MIT-2E7D32?style=for-the-badge">
</p>

</div>

---

## Overview

Sree Works is a front-end e-commerce prototype for an eco-friendly food-packaging storefront. It demonstrates product discovery and a simple shopping flow across a homepage, product detail pages, cart, wishlist, and checkout screen.

**This is a demo, not a production store.** It has no backend, database, authentication, order processing, or payment integration. Cart and wishlist data are stored in the visitor's browser using `localStorage`; sample prices and product information are for demonstration only.

## Features

- Responsive storefront layout for desktop and mobile screens
- Auto-rotating hero carousel with manual controls
- Product catalogue and 12 individual product detail pages
- Product quantity selection and cart add/update/remove interactions
- Wishlist add/remove interactions and live item counts
- Cart and wishlist state persisted in the same browser and site origin
- Bundled product images, shared styles, and favicon
- Automated static validation and GitHub Pages deployment with GitHub Actions

## Product collection

<table>
  <tr>
    <td align="center" width="33%">
      <img src="images/8oz-Premium-Ripple-Paper-Cups-500.jpg" alt="Premium ripple paper cups" width="180"><br>
      <strong>Paper cups</strong><br>
      <sub>Ripple cups for hot drinks</sub>
    </td>
    <td align="center" width="33%">
      <img src="images/Bagasse-7x5-Clamshell-Takeaway-Box-250.jpg" alt="Bagasse takeaway box" width="180"><br>
      <strong>Bagasse boxes</strong><br>
      <sub>Takeaway and food-service packaging</sub>
    </td>
    <td align="center" width="33%">
      <img src="images/No-6a-Aluminium-Foil-Food-Containers-500.jpg" alt="Aluminium foil food containers" width="180"><br>
      <strong>Food containers</strong><br>
      <sub>Aluminium containers for food service</sub>
    </td>
  </tr>
</table>

## Tech stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure and content |
| CSS3 | Layout, responsive styles, and visual theme |
| Vanilla JavaScript | Carousel, cart, product, and wishlist interactions |
| `localStorage` | Browser-local demo cart and wishlist state |
| Python standard library | Static project and local-reference validation |
| GitHub Actions / GitHub Pages | Automated validation and static hosting |

## Project structure

```text
sree-works/
├── .github/
│   ├── ISSUE_TEMPLATE/       # Issue templates
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── workflows/pages.yml   # Validate and deploy to GitHub Pages
├── css/                      # Storefront and commerce-page styles
├── docs/
│   ├── assets/               # README banner artwork
│   └── PROJECT_STRUCTURE.md  # Short structure reference
├── images/                   # Product imagery
├── js/                       # Storefront, cart, product, wishlist logic
├── products/                 # 12 product detail pages
├── tests/
│   └── validate_project.py   # Static file/reference validation
├── cart.html
├── checkout.html
├── favicon.svg
├── index.html                # Website entry point
├── wishlist.html
├── README.md
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
├── SECURITY.md
└── .gitignore
```

## Run locally

**Requirements:** Python 3, or Visual Studio Code with the Live Server extension.

1. Clone or download this repository.
   ```bash
   git clone https://github.com/SaiKiran0078/sree-works.git
   cd sree-works
   ```
2. Start a local server from the folder containing `index.html`.
   ```bash
   python -m http.server 8000
   ```
   On Windows, you can also run `py -m http.server 8000`.
3. Visit [http://localhost:8000](http://localhost:8000).

Stop the server with `Ctrl+C`. Running through a local web server is recommended so relative asset paths work consistently.

## Validate the project

Run these commands from the repository root:

```bash
python tests/validate_project.py
node --check js/site.js
node --check js/cart.js
node --check js/product-page.js
node --check js/wishlist.js
```

The Python script checks required files, local HTML references, the expected product pages, and product gallery images. Node checks JavaScript syntax; neither replaces testing the site in a browser.

### Browser smoke test

- [ ] Homepage and product images load.
- [ ] Hero carousel controls and indicators work.
- [ ] Product detail pages load and quantity selection works.
- [ ] Cart quantities can be updated and items removed.
- [ ] Wishlist items can be added and removed.
- [ ] Cart and wishlist state persists after refreshing.
- [ ] Layout works at desktop and mobile widths.
- [ ] Browser developer tools show no unexpected errors or missing assets.

## Deployment

A GitHub Actions workflow at `.github/workflows/pages.yml` validates the site before deploying the repository root to GitHub Pages.

**Expected live URL:** [https://saikiran0078.github.io/sree-works/](https://saikiran0078.github.io/sree-works/)

If the link does not load yet:

1. Open the repository's **Settings → Pages** and confirm the publishing source is **GitHub Actions**.
2. Open the **Actions** tab and check the latest **Deploy Sree Works to GitHub Pages** run.
3. The site is published only after validation and deployment succeed. Use the URL shown in the workflow run or in **Settings → Pages** if GitHub reports a different address.

The README link points to the standard GitHub Pages project URL; it does not by itself enable or trigger deployment.

## Scope and limitations

| Current demo | Required for a real online store |
| --- | --- |
| Static sample catalogue and pricing | Managed catalogue, inventory, and pricing |
| Browser-local cart and wishlist | Server-side persistence and customer accounts |
| Demonstration checkout page | Server-side order processing and validation |
| No payment handling | Secure payment-provider integration |
| No authentication or order tracking | Secure account, order, and admin workflows |

Do not enter real customer details or payment information into this demo. Before accepting real orders, implement and test a backend, database, secure payment integration, server-side validation, privacy and terms pages, and appropriate security controls.

## Project documentation

- [Project structure](docs/PROJECT_STRUCTURE.md)
- [Changelog](CHANGELOG.md)
- [Contribution guidelines](CONTRIBUTING.md)
- [Security policy](SECURITY.md)
- [MIT License](LICENSE)

---

<div align="center">

**Sree Works** · Static storefront prototype

</div>
