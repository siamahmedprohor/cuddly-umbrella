# Portfolio Website - Customization Guide

Complete guide to customize every aspect of your portfolio to match your brand and content.

## 📋 Table of Contents

1. [Personal Information](#personal-information)
2. [Colors & Branding](#colors--branding)
3. [Typography](#typography)
4. [Content Sections](#content-sections)
5. [Images & Media](#images--media)
6. [Navigation & Links](#navigation--links)
7. [Advanced Customization](#advanced-customization)

---

## 🎯 Personal Information

### Update Your Name and Title

**File**: `index.html`

**Find** (around line 120-140):
```html
<h1 class="hero-title fade-in">Hello, I'm <span class="accent">Your Name</span></h1>
<p class="hero-subtitle fade-in-delay-1">Full-Stack Developer & UI/UX Designer</p>
```

**Replace with**:
```html
<h1 class="hero-title fade-in">Hello, I'm <span class="accent">John Doe</span></h1>
<p class="hero-subtitle fade-in-delay-1">Senior Full-Stack Developer</p>
```

### Update Logo Text

**Find** (around line 43):
```html
<div class="logo">
    <a href="#home">YN</a>
</div>
```

**Replace with**:
```html
<div class="logo">
    <a href="#home">JD</a>
</div>
```

### Update Contact Information

**Find** (around line 490-540):
```html
<p><a href="mailto:hello@yourname.com">hello@yourname.com</a></p>
<p><a href="tel:+1234567890">+1 (234) 567-890</a></p>
<p>San Francisco, CA</p>
```

**Replace with your actual information**:
```html
<p><a href="mailto:john@example.com">john@example.com</a></p>
<p><a href="tel:+15559876543">+1 (555) 987-6543</a></p>
<p>New York, NY</p>
```

### Update Meta Information

**Find** (around line 6-20):
```html
<meta name="description" content="Professional portfolio showcasing projects, skills, and expertise. Hire me for your next project.">
<meta name="author" content="Your Name">
<title>Portfolio | Your Name - Web Developer & Designer</title>
```

**Replace with**:
```html
<meta name="description" content="John Doe's portfolio - Senior Full-Stack Developer. Specializing in React, Node.js, and cloud architecture.">
<meta name="author" content="John Doe">
<title>Portfolio | John Doe - Full-Stack Developer</title>
```

---

## 🎨 Colors & Branding

### Primary Brand Color

**File**: `css/styles.css`

**Find** (around line 5-20):
```css
:root {
    /* Colors */
    --color-primary: #0066ff;      /* Change this */
    --color-secondary: #667eea;
    --color-accent: #ff6b6b;
```

**Replace with your brand colors**:

Examples:
```css
/* Modern Blue */
--color-primary: #0066ff;

/* Teal / Turquoise */
--color-primary: #1abc9c;

/* Purple */
--color-primary: #7c3aed;

/* Red / Coral */
--color-primary: #ff6b6b;

/* Green */
--color-primary: #10b981;

/* Orange */
--color-primary: #f59e0b;
```

### Secondary Color

```css
--color-secondary: #667eea;  /* Change this for gradient effects */
```

### Accent Color (Used for alerts, warnings)

```css
--color-accent: #ff6b6b;  /* Usually red or orange */
```

### Update All Three Colors

```css
:root {
    /* Your custom brand colors */
    --color-primary: #6366f1;      /* Indigo blue */
    --color-secondary: #a855f7;     /* Purple */
    --color-accent: #ec4899;        /* Pink */
    --color-text: #1f2937;
    --color-text-light: #6b7280;
    --color-bg: #ffffff;
    --color-bg-light: #f9fafb;
    --color-border: #e5e7eb;
    /* ... rest of variables ... */
}
```

### Dark Mode Colors (Optional)

**Find** (around line 600):
```css
@media (prefers-color-scheme: dark) {
    :root {
        --color-bg: #0f172a;
        --color-bg-light: #1e293b;
        --color-text: #f1f5f9;
        --color-text-light: #cbd5e1;
        --color-border: #334155;
    }
}
```

---

## 🔤 Typography

### Change Font Family

**File**: `css/styles.css`

**Find** (around line 20):
```css
--font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
```

### Popular Google Fonts

Visit [Google Fonts](https://fonts.google.com) and add to `index.html`:

```html
<!-- In <head> section, replace existing font link with: -->
<link rel="preload" as="font" href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" crossorigin>
```

Then update CSS:
```css
--font-family: 'Poppins', -apple-system, BlinkMacSystemFont, sans-serif;
```

### Font Recommendations

| Google Font | Best For | Use Case |
|-------------|----------|----------|
| **Poppins** | Modern, friendly | Tech startups, creatives |
| **Playfair Display** | Elegant, upscale | Designers, luxury brands |
| **Roboto** | Clean, professional | Tech companies, solid brands |
| **IBM Plex Serif** | Editorial, classic | Writers, designers |
| **JetBrains Mono** | Code-focused, technical | Developers, engineers |
| **Outfit** | Contemporary, bold | Modern startups, designers |

### Adjust Font Sizes

```css
:root {
    --font-size-xs: 0.75rem;        /* 12px */
    --font-size-sm: 0.875rem;       /* 14px */
    --font-size-base: 1rem;         /* 16px */
    --font-size-lg: 1.125rem;       /* 18px */
    --font-size-xl: 1.25rem;        /* 20px */
    --font-size-2xl: 1.5rem;        /* 24px */
    --font-size-3xl: 2rem;          /* 32px */
    --font-size-4xl: 2.5rem;        /* 40px */
    --font-size-5xl: 3rem;          /* 48px */
}
```

---

## 📝 Content Sections

### About Section

**Find** (around line 200-250):
```html
<section id="about" class="about">
    <div class="container">
        <h2 class="section-title">About Me</h2>
        
        <div class="about-wrapper">
            <!-- ... content ... -->
            <h3>Who I Am</h3>
            <p>
                I'm a passionate full-stack developer with 5+ years of experience...
            </p>
```

**Replace with your information**:
```html
<h3>Who I Am</h3>
<p>
    I'm a creative designer with 8+ years of experience building beautiful user 
    experiences for startups and Fortune 500 companies. I specialize in interaction 
    design, prototyping, and design systems that scale.
</p>
<p>
    When I'm not designing, you can find me mentoring junior designers, 
    speaking at design conferences, or exploring new design tools.
</p>
```

### Update Stats Section

**Find** (around line 240-260):
```html
<div class="about-stats">
    <div class="stat">
        <h4>50+</h4>
        <p>Projects Completed</p>
    </div>
    <div class="stat">
        <h4>30+</h4>
        <p>Happy Clients</p>
    </div>
    <div class="stat">
        <h4>5+</h4>
        <p>Years Experience</p>
    </div>
</div>
```

**Customize with your stats**:
```html
<div class="stat">
    <h4>120+</h4>
    <p>Websites Built</p>
</div>
<div class="stat">
    <h4>45</h4>
    <p>Articles Published</p>
</div>
<div class="stat">
    <h4>8+</h4>
    <p>Years Experience</p>
</div>
```

### Projects Section

Each project card follows this structure:

```html
<div class="project-card">
    <div class="project-image">
        <img src="assets/project-1.jpg" alt="Project name" loading="lazy">
        <!-- ... overlay ... -->
    </div>
    <div class="project-info">
        <h3>Project Title</h3>
        <p>Project description with key features and impact.</p>
        <div class="project-tags">
            <span class="tag">Technology</span>
        </div>
    </div>
</div>
```

**To add a new project**:

Copy the entire `.project-card` div and update:
1. `src="assets/project-X.jpg"` - Update image path
2. `alt="Project name"` - Descriptive alt text
3. `<h3>Project Title</h3>` - Your project name
4. `<p>Project description...</p>` - 2-3 sentence description
5. `<span class="tag">Tech</span>` - Technologies used

**To link to project details**:

Update the link in the overlay:
```html
<a href="https://github.com/yourname/project" class="btn btn-sm btn-light">View Project</a>
```

Or for modal popup:
```html
<a href="#" onclick="openProjectModal('project-name')" class="btn btn-sm btn-light">View Project</a>
```

### Skills Section

#### Modify Skill Categories

**Find** the `.skill-category` sections and update:

```html
<div class="skill-category">
    <h3>Category Name</h3>
    <div class="skill-list">
        <div class="skill-item">
            <div class="skill-name">
                <span>Skill Name</span>
                <span class="skill-level">85%</span>
            </div>
            <div class="skill-bar">
                <div class="skill-progress" style="width: 85%;"></div>
            </div>
        </div>
    </div>
</div>
```

#### Update Tech Stack

**Find** (around line 440):
```html
<div class="tech-icons">
    <div class="tech-icon" title="JavaScript">
        <!-- ... icon ... -->
    </div>
</div>
```

Update icon titles and labels to match your technologies.

### Testimonials Section

**Template for adding testimonial**:

```html
<div class="testimonial-card">
    <div class="stars">
        <span>★★★★★</span>
    </div>
    <p class="testimonial-text">
        "Insert client testimonial here. Make it specific and authentic."
    </p>
    <div class="testimonial-author">
        <div class="author-avatar">
            <img src="assets/avatar-#.jpg" alt="Client Name">
        </div>
        <div class="author-info">
            <h4>Client Name</h4>
            <p>Title, Company</p>
        </div>
    </div>
</div>
```

---

## 📸 Images & Media

### Required Images

Create an `assets/` folder with these images:

1. **hero-image.jpg** (500x600px)
   - Professional headshot or lifestyle image

2. **about-image.jpg** (600x400px)
   - Professional photo or illustration

3. **project-1.jpg through project-6.jpg** (500x350px each)
   - Project screenshots or previews

4. **avatar-1.jpg, avatar-2.jpg, avatar-3.jpg** (100x100px each)
   - Circular testimonial avatar images

5. **og-image.jpg** (1200x630px)
   - For social media sharing (Twitter, Facebook, LinkedIn)

6. **favicon.svg & favicon.png** (256x256px)
   - Website icon in two formats

### Image Best Practices

1. **Optimize before uploading**:
   - Use [TinyPNG](https://tinypng.com) or [Squoosh](https://squoosh.app)
   - Aim for 100-300KB per image
   - JPG for photos, PNG for graphics

2. **Use descriptive alt text**:
   ```html
   <img src="assets/project-1.jpg" alt="E-commerce platform dashboard showing product analytics">
   ```

3. **Add loading="lazy"** for performance:
   ```html
   <img src="assets/image.jpg" alt="Description" loading="lazy">
   ```

4. **Responsive images**:
   ```html
   <picture>
       <source media="(max-width: 768px)" srcset="assets/project-small.jpg">
       <img src="assets/project.jpg" alt="Project description">
   </picture>
   ```

---

## 🔗 Navigation & Links

### Update Social Media Links

**Find** (around line 480-530):
```html
<a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
```

**Replace with your profiles**:
```html
<a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
<a href="https://github.com/yourprofile" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
<a href="https://twitter.com/yourprofile" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
<a href="https://instagram.com/yourprofile" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
```

### Update Footer Links

**Find** (around line 550-600):
```html
<div class="footer-section">
    <h4>Quick Links</h4>
    <ul>
        <li><a href="#hero">Home</a></li>
        <li><a href="#about">About</a></li>
        <!-- ... -->
    </ul>
</div>
```

Add additional links as needed.

### Add New Navigation Menu Items

**Find** (around line 45-55):
```html
<ul class="nav-menu" id="navMenu">
    <li><a href="#home" class="nav-link">Home</a></li>
    <li><a href="#about" class="nav-link">About</a></li>
    <!-- ... -->
</ul>
```

**Add new items before closing `</ul>`**:
```html
<li><a href="#blog" class="nav-link">Blog</a></li>
<li><a href="#resume" class="nav-link">Resume</a></li>
```

---

## 🎛️ Advanced Customization

### Add Custom CSS Class

**File**: `css/styles.css`

Add at bottom:
```css
/* Custom Styles */
.custom-section {
    background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
    padding: var(--spacing-4xl) 0;
    color: white;
}

.custom-button {
    background-color: var(--color-primary);
    padding: var(--spacing-lg) var(--spacing-2xl);
    border-radius: var(--radius-xl);
    transition: all var(--transition-normal);
}

.custom-button:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-lg);
}
```

### Modify Spacing

Adjust padding/margins globally:

```css
:root {
    /* Increase all spacing */
    --spacing-xs: 0.5rem;      /* was 0.25rem */
    --spacing-sm: 1rem;        /* was 0.5rem */
    --spacing-md: 2rem;        /* was 1rem */
    --spacing-lg: 3rem;        /* was 1.5rem */
    /* ... etc ... */
}
```

### Add Transitions

Change animation speed:

```css
:root {
    --transition-fast: 100ms ease-in-out;      /* was 150ms */
    --transition-normal: 200ms ease-in-out;    /* was 250ms */
    --transition-slow: 300ms ease-in-out;      /* was 350ms */
}
```

### Customize Border Radius

Make design more/less rounded:

```css
:root {
    --radius-sm: 0.25rem;      /* Less rounded */
    --radius-md: 0.375rem;
    --radius-lg: 0.5rem;
    /* OR */
    --radius-sm: 0.75rem;      /* More rounded */
    --radius-md: 1rem;
    --radius-lg: 1.5rem;
}
```

### Add New Section

**Template**:

```html
<section id="new-section" class="new-section">
    <div class="container">
        <h2 class="section-title">Section Title</h2>
        <p class="section-subtitle">Optional subtitle</p>
        
        <!-- Your content here -->
    </div>
</section>
```

**Add CSS**:

```css
.new-section {
    padding: var(--spacing-4xl) 0;
    background-color: var(--color-bg-light);
}

.new-section h2 {
    font-size: var(--font-size-3xl);
    margin-bottom: var(--spacing-xl);
}
```

### Enable Dark Mode Toggle

Add button to navbar:

```html
<button id="darkModeToggle" class="dark-mode-btn">🌙</button>
```

Add to `js/script.js`:

```javascript
const darkModeToggle = document.getElementById('darkModeToggle');

darkModeToggle.addEventListener('click', () => {
    document.documentElement.setAttribute(
        'data-theme',
        document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'
    );
});
```

### Add Smooth Scroll Behavior

Already implemented! Just works across all sections.

---

## ✨ Quick Tips

1. **Use CSS Variables**: Always use CSS variables (-- color-primary, etc.) instead of hard-coding colors

2. **Consistent Spacing**: Use spacing variables (--spacing-md, --spacing-lg) for consistent layout

3. **Mobile First**: Test changes on mobile devices (use browser DevTools)

4. **A/B Test Colors**: Try multiple color schemes before deciding

5. **Get Feedback**: Share with friends or colleagues for feedback

6. **Validate HTML**: Use [W3C Validator](https://validator.w3.org/) to check HTML

7. **Check Performance**: Use [PageSpeed Insights](https://pagespeed.web.dev/) regularly

---

**Need help? Check the main README.md or DEPLOYMENT_GUIDE.md!**
