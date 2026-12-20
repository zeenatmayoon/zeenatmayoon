# Zeenat Mayoon — Academic & Research Portfolio (HTML, CSS & JS)

A standalone, zero-dependency static version of your portfolio built with pure **HTML5**, **CSS3**, and **vanilla JavaScript**. No Node.js, npm, or build step is required.

## Files

```text
zeenat-mayoon-portfolio-html/
├── index.html          # Semantic HTML structure & SEO metadata
├── styles.css          # Full responsive styling (Deep Navy, Off-White, Muted Teal)
├── data.js             # ← Edit your personal info, links, projects & certificates here
├── script.js           # Dynamic rendering, navigation, accordions, modal & contact form
├── README.md
└── images/
    ├── profile-placeholder.svg
    ├── project-black-hole.jpg
    ├── project-rain-prediction.jpg
    ├── project-quantum-circuit.jpg
    └── certificates/
        └── .gitkeep
```

## 1. Run Locally

Simply **double-click `index.html`** to open it in any web browser. It works cleanly directly from disk (`file://`) with zero setup.

## 2. Update Personal Information

Open `data.js` and edit:
- `profile.email` (and set `emailIsPlaceholder: false`)
- `profile.linkedin.href` & `profile.linkedin.handle`
- `profile.github.href` & `profile.github.handle`
- Your photo: save it to `images/profile.jpg` and update `profileImage: "images/profile.jpg"`

## 3. Add Project Repositories & Certificates

- **Projects:** Update `repoUrl` and `demoUrl` inside `projects` in `data.js`.
- **Certificates:** Put certificate images in `images/certificates/` and set `certificateImage` (for example `"images/certificates/bluequbit-2026.jpg"`) inside `achievements` in `data.js`.

## 4. Enable Live Contact Form Emails

Create a free form at [Formspree](https://formspree.io), copy your endpoint URL (e.g. `https://formspree.io/f/xxxxxxxx`), and paste it into `formspreeEndpoint` at the top of `data.js`. Without an endpoint, the form still validates input and gives visitors a one-click `mailto:` option.

## 5. Deploy for Free

### GitHub Pages
1. Push all files inside `zeenat-mayoon-portfolio-html/` to a new GitHub repository.
2. Go to **Settings → Pages → Source**, choose **Deploy from a branch** (`main` / `/ (root)`), and save.

### Vercel (or Netlify)
1. Push the folder to GitHub (or drag-and-drop it into Netlify Drop).
2. In Vercel, import the repository with Framework Preset set to **Other** (no build command needed) and click **Deploy**.
