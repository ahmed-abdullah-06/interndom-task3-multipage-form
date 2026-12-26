# Ahmed — Frontend Portfolio

A responsive three-page portfolio website built from scratch with **HTML, CSS and vanilla JavaScript** — no frameworks, no build tools. It includes a shared navigation and footer, an animated mobile menu, a fully validated contact form, and a light/dark theme that persists across pages and refreshes.

Built as **Task 3** of the **Interndom Frontend Development internship**.

---

## Pages

| Page | File | What's on it |
| --- | --- | --- |
| Home | `index.html` | Hero, short introduction, focus areas, featured build, call to action |
| About | `about.html` | Bio, profile card, skills, learning timeline, call to action |
| Contact | `contact.html` | Contact details, validated message form, success state |

The navbar and footer are identical on all three pages, with the current page highlighted in both.

---

## Features

- **Shared header and footer** on every page, with working links and active-page highlighting (`aria-current="page"`).
- **Responsive navigation** — full pill menu on desktop, animated hamburger dropdown on mobile.
  - The three bars morph into an **X** when the menu is open.
  - Closes on link click, outside click, `Escape`, and when resizing to desktop.
- **Contact form validation** in plain JavaScript:
  - Name — required, at least 3 characters.
  - Email — required, validated with a regular expression.
  - Message — required, at least 10 characters, with a live character counter.
  - Inline error messages under each field, red border/focus ring on invalid fields, `aria-invalid` and `aria-live` support.
  - On success: a confirmation message is shown, the form is cleared, and the counter resets. Invalid fields focus the first error.
- **Light / dark theme toggle** in the navbar.
  - Colors are driven by CSS custom properties for both themes.
  - The choice is saved in `localStorage` and restored on every page and after refresh.
  - Falls back to the operating system preference when no choice has been saved.
  - Updates the browser `theme-color` and announces the action via the button label.
- **Fully responsive** layout for mobile, tablet and desktop with no horizontal scrolling.
- **Accessible details** — skip link, semantic landmarks, keyboard-friendly navigation, visible focus styles, labelled fields, reduced-motion support.
- **Small touches** — sticky blurred header, scroll-reveal animations, hover states, custom 404-free internal links, dynamic footer year.

---

## Tech used

- **HTML5** — semantic structure and landmarks
- **CSS3** — custom properties, Flexbox, Grid, `clamp()` fluid type, transitions and transforms
- **Vanilla JavaScript (ES6+)** — DOM APIs, `localStorage`, `IntersectionObserver`, form validation
- **Google Fonts** — [Sora](https://fonts.google.com/specimen/Sora) for headings and [Inter](https://fonts.google.com/specimen/Inter) for body text
- **No dependencies, no build step**

---

## Project structure

```text
Task 3/
├── index.html      # Home
├── about.html      # About
├── contact.html    # Contact
├── style.css       # Shared design system and all page styles
├── script.js       # Shared theme, navigation, reveal and form logic
├── README.md
└── .gitignore
```

The theme is applied by `script.js` loaded in the `<head>`, so the saved theme is set **before the page paints** (no flash of the wrong theme).

---

## How to run

The site works by opening `index.html` directly, but a local server is recommended so that `localStorage` and fonts behave consistently in every browser.

### Option 1 — VS Code Live Server
1. Open the project folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` → **Open with Live Server**.

### Option 2 — Python
From the project folder:

```bash
python -m http.server 5500
```

Then visit <http://localhost:5500>.

### Option 3 — Node.js
```bash
npx serve .
```

Then open the URL printed in the terminal.

> Replace the placeholder social links (`github.com/your-username`, `linkedin.com/in/your-username`) and the email address (`hello@example.com`) with your own before publishing.

---

## Theme persistence

1. On load, `script.js` reads `theme` from `localStorage`.
2. If no value exists, it uses `prefers-color-scheme`.
3. Clicking the navbar toggle flips `data-theme` on `<html>` and stores the new value.
4. Because the stylesheet targets `[data-theme="dark"]`, the whole page updates instantly.

To test: switch to dark mode, open another page or refresh — the theme stays dark. Clear the key with `localStorage.removeItem("theme")` in DevTools to return to the system preference.

---

## Form validation rules

| Field | Rule | Example error |
| --- | --- | --- |
| Full name | Required, 3+ characters after trimming | "Your name must be at least 3 characters long." |
| Email | Required, matches `^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$` | "Enter a valid email, for example name@example.com." |
| Message | Required, 10+ characters after trimming | "Your message must be at least 10 characters long." |

There is **no backend**. The form validates locally, shows a success message, and clears itself. To collect real submissions, connect the form to a service such as Formspree, Netlify Forms, or your own API.

---

## Customization

- **Name/brand:** search for `Ahmed` in the three HTML files.
- **Colors:** edit the CSS variables at the top of `style.css` under `:root` and `[data-theme="dark"]`.
- **Links:** replace `your-username` in the GitHub/LinkedIn URLs and update `hello@example.com`.
- **Validation limits:** update the `validate` functions in `script.js` and the matching `minlength`/`maxlength` attributes in `contact.html`.
- **Fonts:** swap the Google Fonts `<link>` and the `--font-display` / `--font-body` tokens.

---

## Push to GitHub — step by step

1. Create a **new public repository** on GitHub, for example `interndom-task-3-portfolio`. Do **not** add a README, `.gitignore` or license if you want a clean first push.

2. Open a terminal in this project folder and run:

```bash
git init
git add .
git status
git commit -m "feat: responsive 3-page portfolio with theme toggle and form validation"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

3. If the GitHub repository was created **with** a README (or anything else), merge that first push before pushing:

```bash
git pull --rebase origin main
git push -u origin main
```

4. Refresh the repository page on GitHub and confirm all project files are there.

### Faster option with GitHub CLI

```bash
gh auth login
gh repo create interndom-task-3-portfolio --public --source=. --remote=origin --push
```

### Using SSH instead of HTTPS

```bash
git remote set-url origin git@github.com:<your-username>/<repo-name>.git
git push -u origin main
```

### Publish it live (optional)

- **GitHub Pages:** Settings → Pages → Source: `Deploy from a branch` → Branch: `main`, folder `/ (root)` → Save. Your site will be at `https://<your-username>.github.io/<repo-name>/`.
- **Netlify:** drag the project folder onto the Netlify dashboard, or connect the repository. No build command is needed; the publish directory is the project root.

---

## Notes

- Placeholder links and the demo email address are intentional — update them with your real profiles.
- Fonts load from Google Fonts; without an internet connection the site falls back to the system font stack.
- The contact form is a front-end demonstration and does not transmit data.
