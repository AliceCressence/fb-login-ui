# Facebook UI Clone

A faithful front-end recreation of Facebook's core authentication flow — built with **pure HTML, CSS, and vanilla JavaScript**. No frameworks, no build tools, no dependencies.

---

## Overview

This project replicates three screens from Facebook's web interface:

| Page | File | Description |
|------|------|-------------|
| Splash screen | `index.html` | Animated intro that auto-navigates to the login page |
| Login page | `login.html` | Two-panel layout with login form |
| Registration page | `signup.html` | Card-style sign-up form |

---

## Project Structure

```
fb-login-ui/
│
├── index.html          # Entry point — splash/loading screen
├── login.html          # Login page (two-column layout)
├── signup.html         # New account registration page
│
├── styles/
│   ├── base.css        # CSS custom properties, global reset, typography
│   ├── loader.css      # Splash screen layout and animations
│   ├── login.css       # Login page grid layout and card styles
│   └── signup.css      # Signup form layout and field styles
│
├── scripts/
│   └── app.js          # Splash redirect, dynamic selects, form feedback
│
└── README.md
```

---

## Pages Breakdown

### 1. Splash Screen (`index.html`)
- Facebook logo animates in with a spring-style **pop** (`cubic-bezier`) on page load.
- Three bouncing loading dots give real-world "app loading" feedback.
- A "from meta" wordmark fades in at the bottom of the screen.
- After **2.4 seconds** the page fades out and automatically redirects to `login.html`.

### 2. Login Page (`login.html`)
- **Left panel** — Facebook wordmark, tagline, and a simple illustrated placeholder showing connections between people.
- **Right panel** — Login card with:
  - Email / phone input
  - Password input
  - Log In button
  - Forgotten password link
  - Divider, then a "Create new account" call-to-action
- Extensive **footer** with language selectors and legal / navigation links.
- On screens narrower than 768 px the two-column layout collapses into a single centred column; the promo image is hidden.

### 3. Registration Page (`signup.html`)
- Sticky header bar with a **back arrow** (returns to `login.html`) and Meta wordmark.
- Card-style form with:
  - **First / Last name** — side-by-side using a 2-column CSS Grid row
  - Mobile or email input
  - Password input
  - **Date of birth** — Month / Day / Year dropdowns in a 3-column grid. Day and Year options are injected by `app.js` at runtime so values stay current.
  - **Gender** — three styled radio options (Female / Male / Custom) using a custom-styled radio group
  - Legal consent copy with linked terms
  - Sign Up submit button
- "Already have an account?" link at the bottom points back to `login.html`.

---

## Technologies

| Technology | How it is used |
|------------|----------------|
| **HTML5** | Semantic page structure, accessible form elements (`aria-label`, roles) |
| **CSS3** | CSS Grid, Flexbox, custom properties, `@keyframes` animations, `appearance: none` custom selects |
| **Vanilla JavaScript (ES6)** | Splash redirect with fade, `<option>` injection for birth day/year dropdowns, client-side form validation feedback |
| **SVG** | Facebook logo, Meta wordmark, illustrated promo art — all inline, no image files required |

Zero external libraries. Zero npm packages. Zero build step.

---

## Design Decisions

- **CSS custom properties** (`--blue-primary`, `--border-color`, etc.) are declared in `base.css` and inherited by every page stylesheet, making it trivial to update the colour palette in one place.
- **CSS Grid** drives the two-column login layout, the side-by-side name fields, and the three-column birthday dropdowns. Flexbox handles button alignment, footer link wrapping, and card internals.
- **Facebook's exact colour tokens** are used: `#1877F2` (brand blue), `#42B72A` (sign-up green), `#F0F2F5` (page background), `#CED0D4` (input borders).
- All `<select>` elements have `appearance: none` with a CSS-drawn chevron so they look consistent across browsers.
- Animations follow a **staggered reveal** pattern — the logo enters, then the dots, then the Meta wordmark — so the splash feels intentional rather than all-at-once.
- Form inputs show a red border and retain focus when fields are left blank on submit; valid submissions show a loading state on the button.

---

## How to Run

No installation needed. Open the project in any modern browser:

**Option A — Direct file open**
```bash
open index.html
# or double-click index.html in your file manager
```

**Option B — Local server (recommended)**
```bash
# Using Node.js serve
npx serve .

# or Python 3
python3 -m http.server 8080
```
Then visit: `http://localhost:8080`

---

## User Flow

```
index.html
   │
   └── (2.4 s delay + fade) ──► login.html
                                     │
                       ┌─────────────┴──────────────┐
                       │                            │
               [Log in form]              [Create new account]
                       │                            │
               (stays on page)               signup.html
                                                    │
                                          [Already have one?]
                                                    │
                                              login.html
```

---

## Browser Support

Works in all modern evergreen browsers:

- Google Chrome 90+
- Mozilla Firefox 90+
- Microsoft Edge 90+
- Safari 14+
- Mobile Chrome & Safari (responsive layout active below 768 px)

---

## License

Built for educational purposes. Facebook and Meta brand assets are the property of Meta Platforms, Inc. This project is not affiliated with or endorsed by Meta.