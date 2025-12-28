# Source Tree Analysis
## Underground Sound Events Website

**Generated:** December 28, 2025  
**Analysis Type:** Complete File Structure Documentation

---

## Table of Contents

1. [Project Root Structure](#project-root-structure)
2. [File Inventory](#file-inventory)
3. [Critical Files](#critical-files)
4. [Directory Purpose](#directory-purpose)
5. [File Dependencies](#file-dependencies)
6. [Entry Points](#entry-points)
7. [Code Organization](#code-organization)

---

## Project Root Structure

```
/workspace/
│
├── index.html                  # Main HTML document (190 lines)
├── script.js                   # JavaScript functionality (240 lines)
├── styles.css                  # Complete styling (796 lines)
│
├── _bmad/                      # BMAD framework (ignore for development)
│   ├── _config/                # BMAD configuration files
│   ├── _memory/                # BMAD memory storage
│   ├── bmb/                    # BMAD Builder module
│   ├── bmm/                    # BMAD Method module
│   ├── cis/                    # BMAD CIS module
│   └── core/                   # BMAD core files
│
├── _bmad-output/               # Generated documentation (this folder)
│   ├── index.md                # Documentation index
│   ├── project-overview.md     # Project overview
│   ├── architecture.md         # Architecture documentation
│   ├── development-guide.md    # Developer guide
│   ├── source-tree-analysis.md # This file
│   └── project-scan-report.json# Workflow state
│
├── .cursor/                    # Cursor IDE configuration
│   └── rules/                  # Cursor rules
│
├── .gemini/                    # Gemini AI configuration
│   └── commands/               # Gemini commands
│
└── .git/                       # Git repository (if initialized)
    └── [Git internal files]
```

---

## File Inventory

### Source Files (Development)

| File | Size | Lines | Purpose | Last Modified |
|------|------|-------|---------|--------------|
| **index.html** | ~9KB | 190 | Main HTML structure, all page sections | - |
| **script.js** | ~7.6KB | 240 | All JavaScript functionality | - |
| **styles.css** | ~15KB | 796 | Complete styling and responsive design | - |

### Configuration & Infrastructure

| Path | Purpose | Required for Dev |
|------|---------|-----------------|
| `_bmad/` | BMAD framework for documentation generation | ❌ No |
| `_bmad-output/` | Generated documentation (this folder) | ❌ No |
| `.cursor/` | Cursor IDE rules and configuration | ❌ No |
| `.gemini/` | Gemini AI configuration | ❌ No |
| `.git/` | Git version control | ⚠️ Optional |

**Key Insight:** Only 3 files are required for the website to function: `index.html`, `script.js`, and `styles.css`.

---

## Critical Files

### 1. index.html

**Purpose:** Main HTML document containing all page content and structure

**Sections:**
```
Lines   1-11  : DOCTYPE, head, meta tags
Lines  12-30  : Navigation bar
Lines  31-48  : Hero section (landing)
Lines  49-76  : About section
Lines  77-86  : Events section (dynamically populated)
Lines  87-115 : Services section
Lines 116-161 : Contact section with form
Lines 162-186 : Footer
Lines 187-190 : Script tag (loads script.js)
```

**External Resources:**
- Stylesheet: `styles.css` (line 8)
- JavaScript: `script.js` (line 188)

**Key Features:**
- Semantic HTML5 elements
- Accessible navigation with ARIA labels
- Section IDs for anchor links (#home, #about, etc.)
- Contact form with validation attributes
- Mobile-responsive meta viewport

**Entry Point:** This is the main entry point for the application

---

### 2. script.js

**Purpose:** All JavaScript functionality including navigation, animations, and interactivity

**Module Breakdown:**

```javascript
Lines   1-5   : Variable declarations (navbar, hamburger, navMenu, navLinks)
Lines   8-14  : Navbar scroll effect
Lines  16-28  : Mobile menu toggle functionality
Lines  30-45  : Smooth scroll navigation
Lines  48-63  : Counter animation function
Lines  65-85  : Intersection Observer setup
Lines  88-100 : DOM content loaded event handlers
Lines 102-146 : Events data array (6 sample events)
Lines 149-170 : Event rendering function
Lines 173-194 : Contact form handling
Lines 196-220 : Active navigation link tracking
Lines 223-230 : Parallax effect on hero section
Lines 233-239 : Navigation link active state
```

**Key Functions:**

| Function | Lines | Purpose |
|----------|-------|---------|
| `animateCounter(element)` | 48-63 | Animates statistics numbers from 0 to target |
| `renderEvents()` | 149-170 | Generates event cards from eventsData array |
| Scroll listener | 8-14 | Adds .scrolled class to navbar on scroll |
| Mobile menu toggle | 16-28 | Opens/closes hamburger menu |
| Form submit handler | 175-194 | Handles contact form submission |
| IntersectionObserver callback | 71-84 | Triggers fade-in animations |

**Data Structures:**

```javascript
eventsData = [
  {
    date: String,        // Event date
    title: String,       // Event name
    type: String,        // Category (Hip-Hop, EDM, Fashion Show, Mixed)
    description: String, // Event description
    icon: String         // Emoji icon
  },
  // ... 6 events total
]
```

**Browser APIs Used:**
- DOM API (querySelector, createElement, addEventListener)
- Intersection Observer API (scroll-triggered animations)
- Window API (scroll events, page offset)

---

### 3. styles.css

**Purpose:** Complete styling including layout, components, animations, and responsive design

**Structure:**

```css
Lines   1-6   : CSS Reset (margin, padding, box-sizing)
Lines   8-20  : CSS Custom Properties (Design Tokens)
Lines  22-38  : Base HTML and body styles
Lines  40-103 : Navigation styling
Lines 105-118 : Hamburger menu
Lines 120-282 : Hero section (full-screen landing)
Lines 284-301 : Section base styles
Lines 302-368 : About section
Lines 369-470 : Events section
Lines 471-519 : Services section
Lines 520-629 : Contact section and form
Lines 630-685 : Footer
Lines 686-763 : Responsive breakpoint (768px)
Lines 765-782 : Responsive breakpoint (480px)
Lines 784-796 : Utility animations (.fade-in)
```

**Design System (CSS Variables):**

| Variable | Value | Usage |
|----------|-------|-------|
| `--primary-color` | #ff006e | Primary accent (pink) |
| `--secondary-color` | #8338ec | Secondary accent (purple) |
| `--accent-color` | #3a86ff | Tertiary accent (blue) |
| `--dark-bg` | #0a0a0a | Main background |
| `--dark-surface` | #1a1a1a | Card backgrounds |
| `--dark-surface-light` | #2a2a2a | Lighter surface |
| `--text-primary` | #ffffff | Primary text color |
| `--text-secondary` | #b0b0b0 | Secondary text color |
| `--gradient-1` | Pink → Purple | Primary gradient |
| `--gradient-2` | Purple → Blue | Secondary gradient |
| `--gradient-3` | Blue → Green | Tertiary gradient |

**Component Classes:**

| Class | Purpose | Lines |
|-------|---------|-------|
| `.navbar` | Fixed navigation bar | 41-54 |
| `.hero` | Full-screen landing section | 121-159 |
| `.section-title` | Section headings | 289-300 |
| `.event-card` | Event display card | 380-393 |
| `.service-card` | Service offering card | 482-489 |
| `.stat-card` | Statistics counter card | 337-344 |
| `.contact-form` | Contact form container | 590-594 |
| `.btn-primary` | Primary button style | 223-227 |
| `.btn-secondary` | Secondary button style | 234-238 |
| `.fade-in` | Scroll animation utility | 785-788 |

**Responsive Breakpoints:**

```css
/* Tablet and below (768px) */
@media (max-width: 768px) {
  - Show hamburger menu
  - Stack navigation vertically
  - Single column layouts
  - Smaller typography
}

/* Mobile phones (480px) */
@media (max-width: 480px) {
  - Further reduce text sizes
  - Optimize button sizes
  - Adjust spacing
}
```

---

## Directory Purpose

### Application Files (Root Level)

```
/workspace/
├── index.html    # 🌟 ENTRY POINT - Main HTML document
├── script.js     # ⚙️ FUNCTIONALITY - All JavaScript code
└── styles.css    # 🎨 PRESENTATION - All CSS styling
```

**Deployment Note:** Only these 3 files need to be deployed to production.

### Infrastructure Directories

```
_bmad/              # BMAD documentation framework
├── Purpose: Automated documentation generation
├── Used by: AI agents for workflow automation
└── Deployment: ❌ Do not deploy (development only)

_bmad-output/       # Generated documentation
├── Purpose: Project documentation and guides
├── Used by: Developers and AI assistants
└── Deployment: ❌ Do not deploy (reference only)

.cursor/            # Cursor IDE configuration
├── Purpose: IDE-specific rules and settings
├── Used by: Cursor IDE
└── Deployment: ❌ Do not deploy

.gemini/            # Gemini AI configuration
├── Purpose: AI assistant configuration
├── Used by: Gemini AI agents
└── Deployment: ❌ Do not deploy

.git/               # Git version control
├── Purpose: Source control history
├── Used by: Git version control
└── Deployment: ❌ Do not deploy
```

---

## File Dependencies

### Dependency Graph

```
index.html (ENTRY POINT)
    ├── depends on: styles.css
    └── depends on: script.js
        └── depends on: index.html (DOM elements)

styles.css
    └── no dependencies

script.js
    └── depends on: index.html (DOM structure)
```

**Circular Dependency Note:**
- `index.html` loads `script.js`
- `script.js` manipulates DOM from `index.html`
- This is intentional and standard for web applications

### Load Order

```
1. Browser requests index.html
2. Browser parses HTML
3. Browser requests styles.css (line 8 of index.html)
4. Browser applies CSS
5. Browser finishes parsing HTML
6. Browser requests script.js (line 188 of index.html)
7. script.js executes after DOM is ready
```

**Performance Note:** Script is loaded at the end of `<body>` to avoid blocking page render.

---

## Entry Points

### 1. Primary Entry Point: index.html

**How to Access:**
```
Browser URL → index.html
```

**What Happens:**
1. HTML loads and renders structure
2. CSS loads and applies styling
3. JavaScript executes and adds interactivity
4. User can interact with the page

### 2. Section Anchor Points

The application supports deep linking to specific sections:

```
http://yoursite.com/#home      → Hero section
http://yoursite.com/#about     → About section  
http://yoursite.com/#events    → Events section
http://yoursite.com/#services  → Services section
http://yoursite.com/#contact   → Contact section
```

**Implementation:** Handled by:
- HTML: Section IDs (`<section id="about">`)
- JavaScript: Smooth scroll behavior (script.js lines 30-45)

### 3. Mobile Menu Entry Point

**Trigger:** Click hamburger icon (mobile devices only)

**Implementation:**
- HTML: `<button class="hamburger" id="hamburger">`
- CSS: Hidden on desktop, visible on mobile (< 768px)
- JavaScript: Toggle functionality (script.js lines 17-20)

---

## Code Organization

### HTML Organization

**Pattern:** Sectional layout with semantic HTML5

```html
<!DOCTYPE html>
<html>
  <head>
    <!-- Meta, title, links -->
  </head>
  <body>
    <!-- Fixed navigation -->
    <nav>...</nav>
    
    <!-- Page sections in order -->
    <section id="home">...</section>
    <section id="about">...</section>
    <section id="events">...</section>
    <section id="services">...</section>
    <section id="contact">...</section>
    
    <!-- Footer -->
    <footer>...</footer>
    
    <!-- Scripts last -->
    <script src="script.js"></script>
  </body>
</html>
```

### JavaScript Organization

**Pattern:** Procedural with functional modules (no classes)

```javascript
// 1. Variable declarations
const navbar = ...;
const hamburger = ...;

// 2. Event listeners
window.addEventListener('scroll', ...);
hamburger.addEventListener('click', ...);

// 3. Function definitions
function animateCounter(element) { ... }
function renderEvents() { ... }

// 4. Data structures
const eventsData = [ ... ];

// 5. Initialization
document.addEventListener('DOMContentLoaded', () => {
  // Setup code
});
```

### CSS Organization

**Pattern:** Progressive specificity (general → specific)

```css
/* 1. Reset & Base */
*, body, html { ... }

/* 2. Design Tokens */
:root { ... }

/* 3. Layout Components */
.navbar, .hero, .container { ... }

/* 4. Content Components */
.event-card, .service-card { ... }

/* 5. Utilities */
.fade-in, .btn { ... }

/* 6. Responsive */
@media (max-width: 768px) { ... }
```

---

## File Size Analysis

### Current Sizes (Unoptimized)

| File | Size | Gzipped (est.) | % of Total |
|------|------|----------------|------------|
| index.html | ~9 KB | ~3 KB | 28% |
| script.js | ~7.6 KB | ~2.5 KB | 24% |
| styles.css | ~15 KB | ~4 KB | 48% |
| **Total** | **~31.6 KB** | **~9.5 KB** | **100%** |

### Optimized Sizes (Minified + Gzipped)

| File | Minified | Gzipped | Savings |
|------|----------|---------|---------|
| index.html | ~6 KB | ~2.5 KB | 72% |
| script.js | ~4 KB | ~1.5 KB | 80% |
| styles.css | ~10 KB | ~3 KB | 80% |
| **Total** | **~20 KB** | **~7 KB** | **~77%** |

**Performance Impact:**
- Current: Loads in < 1 second on 3G
- Optimized: Loads in < 0.5 seconds on 3G

---

## Integration Points

### Current: None (Static Site)

The application currently has no external integrations:
- ❌ No backend API
- ❌ No database
- ❌ No third-party services
- ❌ No analytics (yet)

### Prepared for Future Integration

**Form Submission Endpoint:**
```javascript
// Current: script.js line 173
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = { ... };
  console.log('Form submitted:', formData);
  // TODO: Replace with API call
  // fetch('/api/contact', { method: 'POST', body: formData })
});
```

**Events API:**
```javascript
// Current: script.js line 102-146
const eventsData = [ ... ];  // Hardcoded

// Future: Replace with API call
// fetch('/api/events')
//   .then(res => res.json())
//   .then(data => renderEvents(data));
```

---

## Best Practices Observed

✅ **Separation of Concerns**
- HTML for structure
- CSS for presentation
- JavaScript for behavior

✅ **Progressive Enhancement**
- Core content accessible without JavaScript
- JavaScript enhances experience

✅ **Mobile-First Design**
- Base styles for mobile
- Media queries for larger screens

✅ **Semantic HTML**
- Proper use of `<section>`, `<nav>`, `<header>`, `<footer>`
- Descriptive IDs and classes

✅ **Performance**
- Script loaded at end of body
- CSS loaded in head
- Minimal external dependencies

✅ **Maintainability**
- Clear file organization
- Descriptive naming
- Logical code structure

---

## Future Considerations

### If Project Grows

**Consider Adding:**

1. **Build System**
   ```
   /src/
     ├── index.html
     ├── js/
     │   ├── navigation.js
     │   ├── animations.js
     │   └── events.js
     ├── css/
     │   ├── base.css
     │   ├── components.css
     │   └── responsive.css
   /dist/ (built files)
   ```

2. **Module Structure**
   - ES6 modules for JavaScript
   - CSS modules or preprocessor (Sass)
   - Component-based architecture

3. **Asset Management**
   ```
   /assets/
     ├── images/
     ├── fonts/
     └── icons/
   ```

4. **Testing Structure**
   ```
   /tests/
     ├── unit/
     ├── integration/
     └── e2e/
   ```

### Migration Path

**Current → Intermediate:**
- Add package.json
- Add bundler (Vite or Webpack)
- Split JavaScript into modules
- Add Sass for CSS

**Intermediate → Advanced:**
- Add framework (React/Vue)
- Add TypeScript
- Add testing suite
- Add CI/CD pipeline

---

## Summary

**Current State:**
- ✅ Simple, flat structure
- ✅ Only 3 files to manage
- ✅ No build process
- ✅ Easy to understand and modify
- ✅ Ready for immediate deployment

**Strengths:**
- Minimal complexity
- Fast load times
- Easy to debug
- No dependency management

**When to Refactor:**
- If file sizes exceed 1000 lines
- If adding multiple developers
- If building complex features
- If needing code reuse across projects

---

**For more information:**
- [Project Overview](./project-overview.md)
- [Architecture Documentation](./architecture.md)
- [Development Guide](./development-guide.md)

**Document Version:** 1.0  
**Last Updated:** December 28, 2025
