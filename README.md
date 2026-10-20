<div align="center">

<img src="docs/assets/sree-banner.svg" alt="Sree Works — eco-friendly packaging storefront" width="100%">

# 🌿 Sree Works

### A responsive storefront concept for eco-friendly food packaging.

A lightweight front-end shopping demo for paper cups, bagasse takeaway boxes, and aluminium food containers, built with HTML, CSS, and vanilla JavaScript.

<p>
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-Markup-E34F26?style=for-the-badge&logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-Styling-1572B6?style=for-the-badge&logo=css3&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=222">
  <img alt="License" src="https://img.shields.io/badge/License-MIT-2E7D32?style=for-the-badge">
</p>

**[Features](#-features) · [Run locally](#-run-locally) · [Deploy to GitHub Pages](#-deploy-to-github-pages)**

</div>

---

## About the project

Sree Works is a responsive storefront prototype that demonstrates a simple product-browsing and shopping flow. It is a static front-end project: there is no backend, database, user authentication, or payment processor.

> [!IMPORTANT]
> **Demo only.** Cart and wishlist information is stored in the current browser with `localStorage`. Checkout is not connected to a server or payment provider. Product descriptions and prices are sample content; do not use this demo to collect real customer or payment information.

## ✨ Features

- **Responsive storefront:** branded layout for desktop and smaller screens.
- **Auto-rotating hero carousel:** three slides, manual navigation, and animated heading, supporting text, and call-to-action when a slide becomes active.
- **Product catalogue:** browse the collection and open individual product detail pages.
- **Product details:** product images, descriptions, and quantity selection.
- **Shopping cart:** add items, adjust quantities, and remove items.
- **Wishlist:** save and remove products, with product-card wishlist controls and a styled empty state.
- **Live cart and wishlist badges:** counts refresh when the stored shopping data changes.
- **Browser persistence:** cart and wishlist remain available in the same browser and site origin.
- **No build step:** no framework, package installation, or bundler required.
- **GitHub Pages workflow:** validation runs before the static site is deployed.

## 🛍️ Product collection

<table>
  <tr>
    <td align="center" width="33%">
      <img src="images/8oz-Premium-Ripple-Paper-Cups-500.jpg" alt="Premium ripple paper cups" width="180"><br>
      <strong>Paper cups</strong><br><sub>Ripple cups for hot drinks</sub>
    </td>
    <td align="center" width="33%">
      <img src="images/Bagasse-7x5-Clamshell-Takeaway-Box-250.jpg" alt="Bagasse takeaway box" width="180"><br>
      <strong>Bagasse boxes</strong><br><sub>Takeaway and food-service packaging</sub>
    </td>
    <td align="center" width="33%">
      <img src="images/No-6a-Aluminium-Foil-Food-Containers-500.jpg" alt="Aluminium foil food containers" width="180"><br>
      <strong>Food containers</strong><br><sub>Foil containers for food service</sub>
    </td>
  </tr>
</table>

## 🧰 Technology

- **HTML5** for page structure
- **CSS3** for layout, responsive styling, and visual design
- **Vanilla JavaScript** for the carousel and shopping interactions
- **`localStorage`** for demo cart and wishlist state
- **Python standard library** for repository validation
- **GitHub Actions** for validation and GitHub Pages deployment

## 📁 Project structure

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/       # Bug and feature request templates
│   ├── workflows/pages.yml   # Validate and deploy to GitHub Pages
│   └── PULL_REQUEST_TEMPLATE.md
├── css/                      # Storefront, theme, and commerce styles
├── docs/                     # Project notes and README banner artwork
├── images/                   # Product images
├── js/                       # Site, cart, product-page, and wishlist logic
├── products/                 # 12 product detail pages
├── tests/validate_project.py # Static file and local-reference checks
├── cart.html
├── checkout.html
├── index.html                # Homepage / GitHub Pages entry point
├── wishlist.html
├── README.md
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
└── SECURITY.md
```

## 🚀 Run locally

### Option 1: Python (recommended)

1. Install Python 3 if needed.
2. Download or clone this repository.
3. Open a terminal in the repository root—the folder containing `index.html`.
4. Start a local web server:

   ```bash
   python -m http.server 8000
   ```

   On Windows, you can also run `py -m http.server 8000`.

5. Open [http://localhost:8000](http://localhost:8000).
6. Stop the server with `Ctrl+C` when finished.

### Option 2: Visual Studio Code

Open the repository folder in VS Code and use the Live Server extension to open `index.html`.

> **Tip:** Run the server from the folder containing `index.html` so relative asset paths work as expected.

## 🧪 Validate before committing

From the repository root, run the built-in checks:

```bash
python tests/validate_project.py
node --check js/site.js
node --check js/cart.js
node --check js/product-page.js
node --check js/wishlist.js
```

The Python check verifies required project files, HTML local references, the expected product pages, and product gallery images. The Node commands check JavaScript syntax; they do not replace testing the website in a browser.

### Manual browser checklist

- [ ] Homepage loads and product images appear.
- [ ] Hero carousel advances automatically and its heading/text animate on slide changes.
- [ ] Previous/next controls and carousel dots work.
- [ ] Open a product detail page and change its quantity.
- [ ] Add a product to the cart, update quantity, and remove it.
- [ ] Add and remove wishlist items; verify wishlist hearts and badge counts update.
- [ ] Refresh pages and verify cart/wishlist state persists.
- [ ] Check desktop and mobile layouts.
- [ ] Check browser developer tools for console errors or missing files.
- [ ] After deployment, open the published GitHub Pages URL and test links again.

## 🌐 Deploy to GitHub Pages

A GitHub Actions workflow is included at `.github/workflows/pages.yml`. It validates the project and JavaScript syntax before deployment.

1. Push the project files to a GitHub repository's `main` or `master` branch.
2. In the repository, open **Settings → Pages**.
3. Set the deployment source to **GitHub Actions**.
4. Open the **Actions** tab and wait for the workflow to finish successfully.
5. Open the published URL shown in the workflow run or **Settings → Pages**.

For a repository named `sree-works`, the URL format is `https://YOUR-USERNAME.github.io/sree-works/`. Replace `YOUR-USERNAME` with your GitHub username. The URL becomes available after deployment succeeds.

## ⚠️ Current limitations

| Included in this demo | Needed for a production store |
| --- | --- |
| Browser-local cart and wishlist | Server-side cart and customer accounts |
| Static sample products and prices | Database-backed catalogue, inventory, and pricing |
| Demonstration checkout | Server-side order creation and validation |
| No payment processing | A trusted payment provider and secure integration |
| No authentication or order management | Secure accounts, admin tools, and order tracking |

Before accepting real orders, add a backend, database, server-side validation, secure payment integration, appropriate privacy/terms pages, and security testing. Never commit API keys, passwords, or other secrets to GitHub.

## 🤝 Contributing and security

- Read [CONTRIBUTING.md](CONTRIBUTING.md) before proposing changes.
- Use the repository issue templates for bugs and feature requests.
- For sensitive security concerns, follow [SECURITY.md](SECURITY.md) rather than posting details publicly.

## 📄 License

This project is distributed under the [MIT License](LICENSE).

---

<div align="center">

Made with 🌿 for a more thoughtful packaging experience.

</div>
