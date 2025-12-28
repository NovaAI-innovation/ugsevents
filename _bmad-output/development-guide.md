# Development Guide
## Underground Sound Events Website

**Last Updated:** December 28, 2025  
**For Developers:** New to the project or making updates

---

## Table of Contents

1. [Quick Start](#quick-start)
2. [Prerequisites](#prerequisites)
3. [Project Setup](#project-setup)
4. [Development Workflow](#development-workflow)
5. [File Structure](#file-structure)
6. [Code Style & Conventions](#code-style--conventions)
7. [Making Changes](#making-changes)
8. [Testing](#testing)
9. [Deployment](#deployment)
10. [Common Tasks](#common-tasks)
11. [Troubleshooting](#troubleshooting)

---

## Quick Start

**Get up and running in 60 seconds:**

```bash
# 1. Clone or navigate to the repository
cd /workspace

# 2. Open in browser
# Option A: Using a simple HTTP server
python3 -m http.server 8000
# Then visit: http://localhost:8000

# Option B: Using Node.js http-server (if installed)
npx http-server . -p 8000

# Option C: Using PHP built-in server
php -S localhost:8000

# Option D: Just open the file directly
# File > Open > index.html (in your browser)
```

That's it! No build process, no npm install, no dependencies.

---

## Prerequisites

### Required

- **Web Browser** (Chrome 90+, Firefox 88+, Safari 14+, or Edge 90+)
- **Text Editor** (VS Code, Sublime, Atom, or any code editor)

### Optional (Recommended)

- **Local HTTP Server** (for development)
  - Python 3.x (includes `http.server`)
  - Node.js (for `http-server` or `live-server`)
  - PHP (includes built-in server)
- **Live Reload Extension** (for auto-refresh during development)
  - VS Code: Live Server extension
  - Browser: LiveReload extension
- **Browser DevTools** (built into all modern browsers)

### For Production Deployment (Optional)

- **Minification Tools:**
  - `html-minifier` (npm package)
  - `terser` (for JavaScript minification)
  - `csso` (for CSS minification)
- **Git** (for version control)
- **Hosting Account** (Netlify, Vercel, GitHub Pages, etc.)

---

## Project Setup

### 1. Get the Code

```bash
# If using Git
git clone <repository-url>
cd underground-sound-events

# If you have the files already
cd /workspace
```

### 2. Verify Files

Ensure you have these three files:

```bash
ls -la
# Should show:
# index.html
# script.js
# styles.css
```

### 3. Start Development Server

**Method 1: Python (Recommended)**
```bash
python3 -m http.server 8000
```

**Method 2: Node.js**
```bash
# Install http-server globally (once)
npm install -g http-server

# Start server
http-server . -p 8000
```

**Method 3: VS Code Live Server**
```
1. Install "Live Server" extension
2. Right-click index.html
3. Select "Open with Live Server"
```

### 4. Open in Browser

Visit: `http://localhost:8000`

---

## Development Workflow

### Standard Workflow

```
1. Start local server
   ↓
2. Open browser to localhost
   ↓
3. Make changes to files
   ↓
4. Refresh browser (or auto-reload)
   ↓
5. Test changes
   ↓
6. Repeat steps 3-5
   ↓
7. Commit changes (if using Git)
```

### Live Reload Setup

**Option A: VS Code Live Server**
- Automatically reloads on file save
- No configuration needed

**Option B: Browser Extension**
```bash
# Install live-server (better than http-server)
npm install -g live-server

# Run with auto-reload
live-server . --port=8000
```

**Option C: Manual Refresh**
- Save file
- Switch to browser
- Press `Ctrl+R` (or `Cmd+R` on Mac)

---

## File Structure

```
/workspace/
│
├── index.html              # Main HTML file
│   ├── Navigation          # Lines 12-30
│   ├── Hero Section        # Lines 32-48
│   ├── About Section       # Lines 50-76
│   ├── Events Section      # Lines 78-86
│   ├── Services Section    # Lines 88-115
│   ├── Contact Section     # Lines 117-161
│   └── Footer              # Lines 163-187
│
├── script.js               # All JavaScript
│   ├── Navigation Logic    # Lines 1-45
│   ├── Animation System    # Lines 47-100
│   ├── Events Data & Render# Lines 102-170
│   ├── Form Handling       # Lines 172-194
│   └── Initialization      # Lines 196-240
│
└── styles.css              # All styles
    ├── Reset & Variables   # Lines 1-38
    ├── Navigation Styles   # Lines 40-118
    ├── Hero Styles         # Lines 120-282
    ├── Section Styles      # Lines 283-301
    ├── About Styles        # Lines 302-368
    ├── Events Styles       # Lines 369-470
    ├── Services Styles     # Lines 471-519
    ├── Contact Styles      # Lines 520-629
    ├── Footer Styles       # Lines 630-685
    └── Responsive Styles   # Lines 686-796
```

---

## Code Style & Conventions

### HTML Conventions

```html
<!-- Use semantic HTML5 elements -->
<section id="about">  <!-- Good: semantic and has ID for navigation -->
<div class="wrapper"> <!-- Bad: use <section> or <article> instead -->

<!-- Use descriptive class names -->
<div class="event-card">      <!-- Good: describes purpose -->
<div class="box1">            <!-- Bad: not descriptive -->

<!-- Keep attributes in consistent order -->
<a href="#contact" class="nav-link" aria-label="Contact">
   ^href first   ^class second   ^aria-* third
```

### CSS Conventions

```css
/* Use CSS custom properties for design tokens */
:root {
  --primary-color: #ff006e;   /* Good: reusable variable */
}

.button {
  background: var(--primary-color);  /* Good: uses variable */
  background: #ff006e;               /* Bad: hardcoded color */
}

/* Use BEM-inspired naming */
.event-card { }              /* Block */
.event-card__title { }       /* Element */
.event-card--featured { }    /* Modifier */

/* Group related properties */
.element {
  /* Layout */
  display: flex;
  position: relative;
  
  /* Spacing */
  margin: 1rem;
  padding: 2rem;
  
  /* Visual */
  background: var(--dark-bg);
  border-radius: 8px;
  
  /* Typography */
  font-size: 1.2rem;
  color: var(--text-primary);
}
```

### JavaScript Conventions

```javascript
// Use descriptive variable names
const eventsData = [...];     // Good: describes content
const arr1 = [...];           // Bad: not descriptive

// Use camelCase for variables and functions
const eventCard = document.createElement('div');  // Good
const event_card = document.createElement('div'); // Bad

// Use const by default, let when reassignment needed
const apiUrl = 'https://...';  // Good: won't change
let counter = 0;               // Good: will change

// Comment complex logic
// Animate counter from 0 to target over 2 seconds
const animateCounter = (element) => {
  const target = parseInt(element.getAttribute('data-target'));
  // ... implementation
};

// Use template literals for strings with variables
const html = `<div class="event-card">${title}</div>`;  // Good
const html = '<div class="event-card">' + title + '</div>';  // Bad

// Use arrow functions for callbacks
navLinks.forEach(link => {     // Good: concise
  link.addEventListener(...);
});
```

### Formatting

- **Indentation:** 4 spaces (consistent throughout project)
- **Line Length:** Try to keep under 100 characters
- **Semicolons:** Used consistently in JavaScript
- **Quotes:** Single quotes in JavaScript, double quotes in HTML
- **Trailing Commas:** Use in multi-line arrays/objects

---

## Making Changes

### Adding a New Event

**Location:** `script.js` (lines 102-146)

```javascript
// Find the eventsData array and add a new object:
const eventsData = [
    {
        date: 'June 15, 2024',
        title: 'Your New Event',
        type: 'Hip-Hop',
        description: 'Description of your event...',
        icon: '🎤'
    },
    // ... existing events
];
```

**Steps:**
1. Open `script.js`
2. Locate `eventsData` array (line ~103)
3. Add new event object
4. Save file
5. Refresh browser
6. Verify event appears in Events section

### Changing Colors

**Location:** `styles.css` (lines 8-20)

```css
:root {
    --primary-color: #ff006e;     /* Change this for main accent */
    --secondary-color: #8338ec;   /* Change this for secondary accent */
    --accent-color: #3a86ff;      /* Change this for tertiary accent */
    /* ... other colors ... */
}
```

**Steps:**
1. Open `styles.css`
2. Find `:root` section at the top
3. Change color hex values
4. Save file
5. Colors update throughout entire site automatically

### Modifying Navigation Links

**Location:** `index.html` (lines 17-23)

```html
<ul class="nav-menu" id="navMenu">
    <li><a href="#home" class="nav-link">Home</a></li>
    <li><a href="#about" class="nav-link">About</a></li>
    <!-- Add more links here -->
</ul>
```

**Steps:**
1. Open `index.html`
2. Find `<ul class="nav-menu">`
3. Add new `<li><a>` element
4. Ensure `href` matches a section `id`
5. Save and refresh

### Updating Company Information

**Locations:**
- Company name: `index.html` line 15, 36, 169
- Email: `index.html` line 128
- Social links: `index.html` lines 132-136

### Adding a New Section

```html
<!-- Add before footer in index.html -->
<section id="new-section" class="new-section">
    <div class="container">
        <h2 class="section-title">New Section</h2>
        <div class="new-section-content">
            <!-- Your content here -->
        </div>
    </div>
</section>
```

Then add styles in `styles.css`:
```css
.new-section {
    background-color: var(--dark-bg);
    padding: 100px 0;
}
```

---

## Testing

### Manual Testing Checklist

**Desktop Testing:**
- [ ] All navigation links work
- [ ] Smooth scroll functions correctly
- [ ] Mobile menu toggle (resize browser to < 768px)
- [ ] All animations trigger on scroll
- [ ] Counters animate when visible
- [ ] Form validation works
- [ ] All hover effects work
- [ ] Contact form submission shows alert

**Mobile Testing:**
- [ ] Open on actual mobile device or emulator
- [ ] Test all breakpoints: 320px, 480px, 768px, 1024px
- [ ] Hamburger menu works
- [ ] Touch interactions work
- [ ] No horizontal scroll
- [ ] Text is readable
- [ ] Buttons are tappable (not too small)

**Browser Testing:**
- [ ] Test in Chrome
- [ ] Test in Firefox
- [ ] Test in Safari (if on Mac)
- [ ] Test in Edge

### Using Browser DevTools

**Open DevTools:**
- Chrome/Edge: `F12` or `Ctrl+Shift+I` (Windows) / `Cmd+Opt+I` (Mac)
- Firefox: `F12` or `Ctrl+Shift+I`

**Responsive Design Mode:**
- Chrome: `Ctrl+Shift+M` (Windows) / `Cmd+Opt+M` (Mac)
- Test various device sizes

**Console Tab:**
- Check for JavaScript errors (should be none)
- View form submission logs

**Network Tab:**
- Verify all files load successfully
- Check file sizes
- Measure load time

**Lighthouse Audit:**
1. Open DevTools
2. Go to "Lighthouse" tab
3. Select "Performance, Accessibility, Best Practices, SEO"
4. Click "Analyze page load"
5. Review scores (should be 90+)

---

## Deployment

### Pre-Deployment Checklist

- [ ] Test all functionality locally
- [ ] Check for console errors
- [ ] Verify all links work
- [ ] Test on multiple devices
- [ ] Update contact email if needed
- [ ] Run Lighthouse audit

### Option 1: GitHub Pages

```bash
# 1. Create GitHub repository
# 2. Push code
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main

# 3. Enable GitHub Pages
# Go to: Settings > Pages > Source: main branch > Save

# Site will be live at: https://username.github.io/repo-name/
```

### Option 2: Netlify

```bash
# Method A: Drag and Drop (Easiest)
# 1. Go to https://app.netlify.com/drop
# 2. Drag your folder
# 3. Done!

# Method B: GitHub Integration
# 1. Connect GitHub repository
# 2. Configure build settings (none needed for this project)
# 3. Deploy

# Method C: Netlify CLI
npm install -g netlify-cli
netlify deploy --prod --dir=.
```

### Option 3: Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod

# Follow prompts
```

### Option 4: Traditional Web Host

```bash
# 1. Use FTP client (FileZilla, Cyberduck)
# 2. Connect to your hosting
# 3. Upload all three files to public_html or www folder
# 4. Done!
```

### Production Optimization (Optional)

**Minify Files:**
```bash
# Install tools
npm install -g html-minifier terser csso-cli

# Minify HTML
html-minifier --collapse-whitespace --remove-comments \
  --remove-optional-tags index.html -o index.min.html

# Minify JavaScript
terser script.js -c -m -o script.min.js

# Minify CSS
csso styles.css -o styles.min.css

# Update index.html to reference .min files
# Then deploy minified version
```

---

## Common Tasks

### Task: Change Hero Background Color

1. Open `styles.css`
2. Find `.hero` selector (line ~121)
3. Modify `background` property:
```css
.hero {
    background: linear-gradient(135deg, #0a0a0a 0%, #your-color 50%, #your-color2 100%);
}
```

### Task: Add New Service Card

1. Open `index.html`
2. Find Services section (line ~88)
3. Add new card:
```html
<div class="service-card">
    <div class="service-icon">🎵</div>
    <h3>Your Service</h3>
    <p>Description of your service...</p>
</div>
```

### Task: Change Animation Speed

1. Open `styles.css`
2. Find the animation or transition
3. Modify duration:
```css
/* For fade-in animation */
.fade-in {
    transition: opacity 0.6s ease, transform 0.6s ease;
    /* Change 0.6s to your desired duration */
}
```

### Task: Disable Parallax Effect

1. Open `script.js`
2. Find parallax scroll listener (line ~223)
3. Comment it out:
```javascript
// window.addEventListener('scroll', () => {
//     const scrolled = window.pageYOffset;
//     const hero = document.querySelector('.hero');
//     if (hero) {
//         hero.style.transform = `translateY(${scrolled * 0.5}px)`;
//         hero.style.opacity = 1 - scrolled / 800;
//     }
// });
```

### Task: Add Google Analytics

1. Get GA tracking ID from Google Analytics
2. Open `index.html`
3. Add before closing `</head>`:
```html
<!-- Global site tag (gtag.js) - Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_TRACKING_ID');
</script>
```

---

## Troubleshooting

### Problem: Page is blank / doesn't load

**Solutions:**
- Check browser console for errors (F12)
- Verify all three files are in the same directory
- Make sure file names are correct (case-sensitive on some systems)
- Try opening in different browser
- Check if HTTP server is running (if using one)

### Problem: Styles don't apply

**Solutions:**
- Check `<link>` tag in index.html:
  ```html
  <link rel="stylesheet" href="styles.css">
  ```
- Verify `styles.css` is in same directory
- Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
- Check browser console for 404 errors

### Problem: JavaScript not working

**Solutions:**
- Check `<script>` tag at bottom of index.html:
  ```html
  <script src="script.js"></script>
  ```
- Open browser console, check for errors
- Verify `script.js` is in same directory
- Make sure script tag is before closing `</body>`

### Problem: Mobile menu doesn't toggle

**Solutions:**
- Check console for JavaScript errors
- Verify hamburger button has ID: `id="hamburger"`
- Verify nav menu has ID: `id="navMenu"`
- Clear browser cache and refresh

### Problem: Animations don't trigger

**Solutions:**
- Check if Intersection Observer is supported (should be in modern browsers)
- Open console, look for errors
- Verify elements have class `.fade-in`
- Check if `observer.observe()` is called

### Problem: Forms submission doesn't work

**Note:** Currently, form submission only shows an alert. This is expected behavior.

**To add real functionality:**
- You need a backend API
- See [Architecture Documentation](./architecture.md) for backend integration guide

### Problem: Changes not reflecting

**Solutions:**
- Hard refresh: `Ctrl+Shift+R` or `Cmd+Shift+R`
- Clear browser cache
- Check if you're editing the correct file
- Verify file is saved (check for * in editor tab)
- If using Live Server, restart it

---

## Getting Help

### Resources

- **MDN Web Docs:** https://developer.mozilla.org/
- **CSS Tricks:** https://css-tricks.com/
- **JavaScript Info:** https://javascript.info/
- **Can I Use:** https://caniuse.com/ (browser compatibility)

### Browser DevTools Documentation

- **Chrome:** https://developer.chrome.com/docs/devtools/
- **Firefox:** https://firefox-source-docs.mozilla.org/devtools-user/
- **Safari:** https://developer.apple.com/safari/tools/

### Related Documentation

- [Project Overview](./project-overview.md) - High-level project information
- [Architecture Documentation](./architecture.md) - Technical architecture details
- [Source Tree Analysis](./source-tree-analysis.md) - Detailed file structure

---

**Happy Coding! 🎉**

If you encounter issues not covered here, check the browser console first, then review the related documentation above.
