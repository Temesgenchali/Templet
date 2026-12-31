
#templet
# NexusAI — SaaS & AI Tool Landing Page Template

A lightweight, conversion-focused landing page template built with **Vanilla HTML5, CSS3, and JavaScript**. Designed for AI wrappers, micro-SaaS founders, and developer tools that need to launch fast with zero build steps or framework dependencies.

---

## ✨ Key Features

- **Zero-Build Architecture:** Pure HTML, CSS, and JS—no Node.js, npm, or bundlers required.
- **Interactive Prompt Sandbox:** Built-in hero demo widget where visitors can test sample outputs.
- **Dynamic Pricing Toggle:** Working Monthly / Yearly billing switch with automatic discount updates.
- **Easy Theme Customization:** Change brand colors and border radii from a single `:root` block in `style.css`.
- **Fully Responsive:** Mobile-first navigation menu and adaptive bento-grid layout.
- **Clean, Commented Code:** Clearly labeled sections (`NAVBAR`, `HERO`, `FEATURES`, `PRICING`, `FAQ`) for fast editing.

---

## 📁 Folder Structure

```text
nexusai-template/
├── index.html      # Main page structure and content
├── style.css       # Theme variables, layout, and responsive styles
├── script.js       # Mobile menu, demo sandbox, pricing toggle, and FAQ logic
└── README.md       # Documentation and setup guide
```

---

## 🚀 Quick Start

1. **Unzip** the downloaded folder onto your device.
2. Double-click `index.html` to preview the site immediately in any web browser.
3. Open the folder in your preferred code editor (VS Code, Sublime Text, or a cloud IDE) to customize your copy and branding.

---

## 🎨 Customization Guide

### 1. Change Brand Colors
Open `style.css` and edit the CSS variables at the top of the file:

```css
:root {
  --bg-main: #0b0f19;        /* Page background */
  --bg-card: #131926;        /* Card and section backgrounds */
  --border: #232d42;         /* Subtle borders */
  --primary: #6366f1;        /* Main brand accent color */
  --primary-hover: #4f46e5;  /* Button hover color */
  --text-main: #f8fafc;      /* Primary headings and body text */
  --text-muted: #94a3b8;     /* Secondary descriptions */
  --radius: 12px;            /* Card corner roundness */
}
```

### 2. Update Interactive Demo Responses
Open `script.js` and edit the `sampleResponses` object to match your product's actual use cases:

```javascript
const sampleResponses = {
  saas: "Your custom product output #1...",
  email: "Your custom product output #2...",
  code: "Your custom product output #3..."
};
```
*(Remember to also update the `<option>` labels inside `<select id="promptSelect">` in `index.html`.)*

### 3. Edit Pricing Amounts
In `index.html`, locate the `.amount` elements inside the Pricing section and update the `data-monthly` and `data-yearly` attributes:

```html
<span class="amount" data-monthly="19" data-yearly="15">19</span>
```

---

## 🌐 Free Deployment Options

Because this template uses static files, you can deploy it for free in under 2 minutes:

- **GitHub Pages:** Push the files to a GitHub repository, go to **Settings > Pages**, and select your `main` branch.
- **Netlify Drop:** Drag and drop your project folder directly onto [https://netlify.com](https://netlify.com).
- **Vercel:** Import your GitHub repository into Vercel with default static settings.

---

## 📄 License

**Standard Commercial License**
- **Allowed:** Use this template for unlimited personal or commercial client websites and SaaS products.
- **Not Allowed:** Resell, redistribute, or sublicense the raw source code as a competing template or UI kit.

---

## 💬 Support

Have a question or found a bug? Reach out via the support email listed on your purchase receipt.
