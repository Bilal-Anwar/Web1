# ITExperts Agency — Homepage Redesign Strategy
## Master Prompt Document for Claude Opus / Sonnet / Gemini 2.0 Flash

---

> **Purpose:** This document is a complete, unambiguous creative brief and technical specification for building the ITExperts Agency homepage redesign. Every section, component, interaction, color, font, spacing rule, and copy block is defined here. The output must feel like a **Framer award-winner** — on par with [landio.framer.website](https://landio.framer.website/), [orbai-template.framer.website](https://orbai-template.framer.website/), and [whenevr.framer.website](https://whenevr.framer.website/) — but applied to a **premium Canadian IT & Cybersecurity agency**.

---

## 0. EXTRACTED BRAND IDENTITY (from itexpertsagency.com)

### Brand Reality (Current Site)
- **Company:** ITExperts Agency
- **Location:** Toronto, Canada (also serves GTA & North America)
- **Phone:** 1-909-545-6727
- **Email:** support@itexpertsagency.com
- **Social:** Facebook, LinkedIn, Upwork
- **Tagline (current):** "Enterprise IT. Personalized."
- **Core promise:** 24/7 managed IT support, 100% satisfaction guarantee, 100% money-back guarantee
- **Team:** SME specialists with minimum 10 years experience each
- **Focus market:** Small to medium-sized businesses (SMBs)
- **Real client logos:** Performance Solution, Modern Sense Furniture, Meetpoint, Orion Technologies, Diesel Truck, Premium Sweets

### Actual Service Menu (from live site)
1. Managed IT Services
2. Cyber & Data Security (Security Consultation, Compliance, Server Hardening, SIEM, Disaster Recovery)
3. IT Infrastructure (Server Admin, Desktop Management, Network/NOC, Cloud, VoIP, Monitoring)
4. Microsoft 365 Solutions
5. AWS Solutions
6. IT Consulting / Business Development

### Technology Partners (real, from live site)
Cisco, Qualys, VMware, GFI, Veeam, ESET, Microsoft, AWS, Meraki, Barracuda, Seagate, CompTIA, Dell, Lenovo, IBM, Acer, Synology, Bitdefender, Ninja RMM

---

## 1. DESIGN SYSTEM

### 1.1 Color Palette

```css
:root {
  /* Backgrounds — layered dark depth */
  --bg-void:        #060608;   /* deepest background, hero */
  --bg-base:        #0A0A0F;   /* page base, nav, footer */
  --bg-surface:     #0F0F17;   /* card surfaces */
  --bg-elevated:    #141420;   /* hover states, elevated cards */
  --bg-border:      #1E1E2E;   /* card borders, dividers */

  /* Brand Green — Primary Accent */
  --green-primary:  #00E5A0;   /* CTAs, highlights, icons */
  --green-glow:     #00E5A080; /* glow effects, shadows */
  --green-dim:      #00B87A;   /* secondary green, hover darken */
  --green-subtle:   #00E5A015; /* very faint green tint backgrounds */

  /* Text Hierarchy */
  --text-primary:   #FFFFFF;   /* headlines, key labels */
  --text-secondary: #B0B0C0;   /* body copy, descriptions */
  --text-muted:     #6B6B80;   /* placeholders, overlines */
  --text-accent:    #00E5A0;   /* links, labels, tags */

  /* Semantic */
  --warning:        #FF9500;   /* vulnerability highlights */
  --danger:         #FF3B5C;   /* alert states */
  --info:           #38BDF8;   /* info tags */

  /* Gradients */
  --gradient-hero:  radial-gradient(ellipse 80% 60% at 70% 40%, #00E5A020 0%, transparent 70%);
  --gradient-cta:   linear-gradient(135deg, #00E5A0 0%, #00B87A 100%);
  --gradient-card:  linear-gradient(145deg, #141420 0%, #0F0F17 100%);
  --gradient-glow:  radial-gradient(circle at 50% 0%, #00E5A030 0%, transparent 60%);
}
```

### 1.2 Typography

```css
/* Import in <head> */
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

:root {
  /* Display / Headlines */
  --font-display: 'Syne', sans-serif;
  /* Body / UI */
  --font-body: 'DM Sans', sans-serif;

  /* Scale */
  --text-xs:   0.75rem;   /* 12px — labels, overlines */
  --text-sm:   0.875rem;  /* 14px — captions, footer links */
  --text-base: 1rem;      /* 16px — body */
  --text-lg:   1.125rem;  /* 18px — lead text */
  --text-xl:   1.25rem;   /* 20px — card titles */
  --text-2xl:  1.5rem;    /* 24px — subheadings */
  --text-3xl:  2rem;      /* 32px — section headings mobile */
  --text-4xl:  2.5rem;    /* 40px — section headings desktop */
  --text-5xl:  3.5rem;    /* 56px — hero subtitle */
  --text-6xl:  4.5rem;    /* 72px — hero headline */
  --text-hero: clamp(3rem, 6vw, 4.5rem); /* responsive hero */

  /* Weights */
  --weight-light:   300;
  --weight-regular: 400;
  --weight-medium:  500;
  --weight-semibold: 600;
  --weight-bold:    700;
  --weight-black:   800;

  /* Line Heights */
  --leading-tight: 1.1;
  --leading-snug:  1.3;
  --leading-normal: 1.6;
  --leading-relaxed: 1.8;

  /* Letter Spacing */
  --tracking-tight:  -0.03em;
  --tracking-normal: -0.01em;
  --tracking-wide:   0.08em;
  --tracking-wider:  0.15em;
}

/* Headline style */
.headline {
  font-family: var(--font-display);
  font-weight: var(--weight-black);
  letter-spacing: var(--tracking-tight);
  line-height: var(--leading-tight);
  color: var(--text-primary);
}

/* Overline/tag style */
.overline {
  font-family: var(--font-body);
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  color: var(--text-accent);
}
```

### 1.3 Spacing System

```css
:root {
  --space-1:   4px;
  --space-2:   8px;
  --space-3:   12px;
  --space-4:   16px;
  --space-5:   20px;
  --space-6:   24px;
  --space-8:   32px;
  --space-10:  40px;
  --space-12:  48px;
  --space-16:  64px;
  --space-20:  80px;
  --space-24:  96px;
  --space-32:  128px;

  /* Section vertical padding */
  --section-padding: clamp(80px, 10vw, 120px);

  /* Container max-widths */
  --container-sm:  640px;
  --container-md:  768px;
  --container-lg:  1024px;
  --container-xl:  1280px;
  --container-2xl: 1440px;
  --container-padding: clamp(20px, 5vw, 80px);
}
```

### 1.4 Border Radius & Elevation

```css
:root {
  --radius-sm:   6px;
  --radius-md:   12px;
  --radius-lg:   16px;
  --radius-xl:   24px;
  --radius-pill: 999px;

  /* Shadows / Glows */
  --shadow-card:       0 1px 3px rgba(0,0,0,0.5), 0 8px 24px rgba(0,0,0,0.3);
  --shadow-card-hover: 0 4px 24px rgba(0,229,160,0.15), 0 1px 3px rgba(0,0,0,0.6);
  --shadow-button:     0 0 20px rgba(0,229,160,0.4), 0 4px 12px rgba(0,0,0,0.3);
  --shadow-glow-green: 0 0 60px rgba(0,229,160,0.2);
}
```

### 1.5 Animation Tokens

```css
:root {
  --ease-out:    cubic-bezier(0.16, 1, 0.3, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);

  --duration-fast:   150ms;
  --duration-base:   250ms;
  --duration-slow:   400ms;
  --duration-slower: 700ms;
}
```

---

## 2. COMPONENT LIBRARY

### 2.1 Buttons

```html
<!-- PRIMARY CTA — Green gradient with glow -->
<button class="btn-primary">
  Get Your Free Security Audit
  <svg>→</svg>
</button>

<!-- SECONDARY — Ghost with border -->
<button class="btn-secondary">
  See Our Services
</button>

<!-- NAV CTA — Solid green, compact -->
<button class="btn-nav">
  Get Free Audit
</button>
```

```css
.btn-primary {
  background: var(--gradient-cta);
  color: #060608;
  font-family: var(--font-body);
  font-size: var(--text-base);
  font-weight: var(--weight-semibold);
  padding: 14px 28px;
  border-radius: var(--radius-pill);
  border: none;
  cursor: pointer;
  box-shadow: var(--shadow-button);
  transition: transform var(--duration-base) var(--ease-out),
              box-shadow var(--duration-base) var(--ease-out);
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 40px rgba(0,229,160,0.6), 0 8px 24px rgba(0,0,0,0.4);
}

.btn-secondary {
  background: transparent;
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: var(--text-base);
  font-weight: var(--weight-medium);
  padding: 13px 28px;
  border-radius: var(--radius-pill);
  border: 1px solid rgba(255,255,255,0.2);
  cursor: pointer;
  transition: border-color var(--duration-base), background var(--duration-base);
}
.btn-secondary:hover {
  border-color: var(--green-primary);
  background: rgba(0,229,160,0.05);
}

.btn-nav {
  background: var(--green-primary);
  color: #060608;
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: var(--weight-semibold);
  padding: 10px 20px;
  border-radius: var(--radius-md);
  border: none;
  cursor: pointer;
  transition: opacity var(--duration-base);
}
.btn-nav:hover { opacity: 0.85; }
```

### 2.2 Service Card

```html
<div class="service-card">
  <div class="service-card__icon">
    <!-- SVG 3D-style icon here -->
  </div>
  <h3 class="service-card__title">Managed IT Services</h3>
  <p class="service-card__desc">24/7 proactive monitoring and helpdesk support for your entire IT environment.</p>
  <a class="service-card__link" href="#">Learn More →</a>
</div>
```

```css
.service-card {
  background: var(--gradient-card);
  border: 1px solid var(--bg-border);
  border-radius: var(--radius-lg);
  padding: var(--space-8);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  transition: border-color var(--duration-slow) var(--ease-out),
              transform var(--duration-slow) var(--ease-out),
              box-shadow var(--duration-slow) var(--ease-out);
  position: relative;
  overflow: hidden;
}
.service-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--green-primary), transparent);
  opacity: 0;
  transition: opacity var(--duration-slow);
}
.service-card:hover {
  border-color: rgba(0,229,160,0.3);
  transform: translateY(-4px);
  box-shadow: var(--shadow-card-hover);
}
.service-card:hover::before { opacity: 1; }

.service-card__icon {
  width: 56px;
  height: 56px;
  border-radius: var(--radius-md);
  background: var(--green-subtle);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(0,229,160,0.2);
}

.service-card__title {
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: var(--weight-bold);
  color: var(--text-primary);
  margin: 0;
}

.service-card__desc {
  font-family: var(--font-body);
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
  margin: 0;
}

.service-card__link {
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: var(--weight-semibold);
  color: var(--text-accent);
  text-decoration: none;
  margin-top: auto;
  transition: gap var(--duration-base);
}
.service-card__link:hover { opacity: 0.8; }
```

### 2.3 Section Header Pattern

Every section uses this exact heading structure:

```html
<div class="section-header">
  <span class="overline">WHAT WE DO</span>
  <h2 class="section-title">Comprehensive IT Solutions</h2>
  <p class="section-desc">
    From endpoint security to cloud infrastructure — we handle it all.
  </p>
</div>
```

```css
.section-header {
  text-align: center;
  max-width: 640px;
  margin: 0 auto var(--space-16);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.section-title {
  font-family: var(--font-display);
  font-size: var(--text-4xl);
  font-weight: var(--weight-black);
  color: var(--text-primary);
  letter-spacing: var(--tracking-tight);
  line-height: var(--leading-tight);
  margin: 0;
}

/* Optional: highlight keyword in green */
.section-title .highlight {
  color: var(--green-primary);
}

.section-desc {
  font-family: var(--font-body);
  font-size: var(--text-lg);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
  margin: 0;
}
```

---

## 3. PAGE SECTIONS — COMPLETE SPECIFICATION

---

### SECTION 1 — NAVIGATION BAR

**Design Reference:** Landio.framer.website nav — clean, glassmorphic, sticky, minimal links  
**Height:** 72px  
**Position:** Fixed top, full-width  
**Behavior:** On scroll past 80px, add blur + stronger background (backdrop-filter: blur(20px))

**Structure:**
```
[Logo: ITExperts + green dot]   [Services | Solutions | About | Pricing | Resources]   [Get Free Audit →]
```

**Exact Styles:**
```css
nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  height: 72px;
  background: rgba(6, 6, 8, 0.7);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255,255,255,0.04);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--container-padding);
}

/* Logo */
.nav-logo {
  font-family: var(--font-display);
  font-size: 1.375rem;
  font-weight: var(--weight-black);
  color: var(--text-primary);
  letter-spacing: -0.04em;
  text-decoration: none;
}
.nav-logo .dot {
  color: var(--green-primary);
  font-size: 1.8rem;
  line-height: 0;
  vertical-align: middle;
}

/* Nav links */
.nav-links {
  display: flex;
  gap: var(--space-8);
  list-style: none;
}
.nav-links a {
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  color: var(--text-secondary);
  text-decoration: none;
  transition: color var(--duration-base);
  position: relative;
  padding-bottom: 2px;
}
.nav-links a::after {
  content: '';
  position: absolute;
  bottom: -2px; left: 0; right: 0;
  height: 1.5px;
  background: var(--green-primary);
  transform: scaleX(0);
  transition: transform var(--duration-base) var(--ease-out);
}
.nav-links a:hover { color: var(--text-primary); }
.nav-links a:hover::after { transform: scaleX(1); }
```

---

### SECTION 2 — HERO

**Design Reference:** orbai-template — large type, abstract 3D visual right, cinematic glow  
**Height:** 100vh minimum  
**Background:** Deep void (#060608) with CSS-generated particle mesh + radial green glow

**Layout:** 50/50 split — Text left, Visual right (stacked on mobile)

**HEADLINE COPY (exact):**
```
Enterprise-Grade IT.
Personalized for
Your Business.
```
- Font: Syne Black, clamp(3rem, 5.5vw, 4.5rem)
- Color: #FFFFFF
- Letter-spacing: -0.04em
- The word "Personalized" should be in green (#00E5A0) or use a gradient text effect

**SUBHEADLINE COPY (exact):**
```
24/7 managed IT services, cybersecurity, and cloud 
infrastructure — backed by 10+ years of expertise 
and a 100% satisfaction guarantee.
```
- Font: DM Sans Regular, 18px
- Color: #B0B0C0
- Max-width: 480px
- Margin-top: 24px

**TRUST SIGNAL (small, above headline):**
```
⬢  TORONTO'S TRUSTED IT PARTNER SINCE 2014
```
- Styled as pill badge: border 1px solid rgba(0,229,160,0.3), background rgba(0,229,160,0.08)
- Font: DM Sans 11px, uppercase, letter-spacing 0.15em
- Color: #00E5A0

**BUTTONS (below copy):**
- Primary: "Get Your Free Security Audit" — green gradient, pill shape, 16px font
- Secondary: "See Our Services" — ghost, white border

**SOCIAL PROOF ROW (below buttons):**
```
★★★★★  Rated 5.0 by 200+ businesses  |  🛡️ SOC 2 Compliant  |  ✓ 100% Money-Back
```
- Small gray text, 13px, with dividers

**HERO RIGHT — Visual Spec:**
Build entirely in CSS/SVG (no image dependency):
- Large floating shield shape: CSS clip-path polygon, semi-transparent green tinted background
- Inner lock icon: white SVG, glowing green
- 3 orbiting dot nodes: keyframe rotate animation, 8s infinite linear
- Connection lines: thin SVG lines, green, 0.3 opacity
- Overall: drop-shadow with green glow

**BACKGROUND EFFECTS:**
```css
.hero-bg {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 70% 60% at 75% 50%, rgba(0,229,160,0.07) 0%, transparent 60%),
    radial-gradient(ellipse 40% 40% at 20% 80%, rgba(56,189,248,0.04) 0%, transparent 50%),
    #060608;
}

/* Particle grid overlay */
.hero-bg::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(0,229,160,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0,229,160,0.03) 1px, transparent 1px);
  background-size: 60px 60px;
  mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%);
}
```

**SCROLL INDICATOR:**
```
↓  (animated bounce, white, 20px, absolute bottom center)
```

---

### SECTION 3 — TRUST / LOGO BAR

**Design Reference:** Landio trust bar — muted, monochrome, subtle  
**Background:** #0A0A0F with 1px top + bottom border at rgba(255,255,255,0.04)  
**Padding:** 40px vertical

**HEADER TEXT:**
```
Trusted by 200+ businesses across Toronto & North America
```
- Font: DM Sans 13px, #6B6B80, centered, uppercase, letter-spacing 0.12em

**CLIENT LOGOS — 6 clients (actual names from website):**
1. Performance Solution
2. Modern Sense Furniture  
3. Meetpoint
4. Orion Technologies
5. Diesel Truck
6. Premium Sweets

**Display:** Horizontal row, each as a styled wordmark in #3A3A50, 
hover: #6B6B80, transition 200ms. Justify: space-around with max-width 900px container.

**TECH PARTNER LOGOS (second row, smaller):**
Cisco · VMware · Microsoft · AWS · Dell · Veeam · Bitdefender
- Font: DM Sans 11px, #2E2E40, spaced evenly

---

### SECTION 4 — SERVICES GRID

**Design Reference:** Landio services — bento-style cards, hover lift, clear iconography  
**Background:** #0A0A0F  
**Padding:** var(--section-padding)

**SECTION HEADER:**
```
Overline: WHAT WE DO
Title: Comprehensive IT Solutions
Desc: From endpoint protection to cloud migration — we handle every layer of your IT.
```

**GRID:** CSS Grid, 3 columns desktop / 2 tablet / 1 mobile, gap: 20px

**6 CARDS — Exact Content:**

| # | Title | Description | Icon Style |
|---|-------|-------------|-----------|
| 1 | Managed IT Services | 24/7 helpdesk, proactive monitoring, and dedicated support for your entire IT environment. | Monitor + pulse line |
| 2 | Cybersecurity | Zero-trust frameworks, threat detection, and incident response to keep your data safe. | Shield + padlock |
| 3 | Cloud & Infrastructure | AWS, Azure, and on-prem infrastructure planning, migration, and ongoing management. | Cloud + server nodes |
| 4 | Microsoft 365 Solutions | M365 deployment, Teams optimization, and SharePoint automation for your workforce. | M logo + apps grid |
| 5 | AWS Solutions | Cloud-native architecture, cost optimization, and DevOps automation on AWS. | AWS cloud badge |
| 6 | IT Consulting | Strategic IT roadmaps, vendor selection, and technology assessments for SMBs. | Lightbulb + circuit |

**Icon Design Principle (CSS/SVG — no external images):**
- Icon container: 48×48px, border-radius 10px
- Background: radial-gradient(circle, rgba(0,229,160,0.15), rgba(0,229,160,0.05))
- Border: 1px solid rgba(0,229,160,0.25)
- Icon: SVG line icon, stroke: #00E5A0, strokeWidth: 1.5

**Card interaction:**
- Default: border #1E1E2E
- Hover: border rgba(0,229,160,0.3), translateY(-4px), top shimmer line appears

---

### SECTION 5 — HOW IT WORKS

**Design Reference:** Landio process steps — large numbered, clear visual, connected  
**Background:** #060608 with faint dot-grid pattern  
**Padding:** var(--section-padding)

**SECTION HEADER:**
```
Overline: OUR PROCESS
Title: From First Call to Full Coverage
Desc: We follow a proven 4-step framework to get your IT running perfectly — fast.
```

**LAYOUT:** Alternating left/right (zigzag) on desktop. Each step has image left + text right OR text left + image right.

**4 STEPS — Exact Content:**

**Step 01 — Free Consultation**
- Visual: Abstract CSS illustration — two overlapping circles (people silhouettes) with data lines between them, green ambient
- Title: "We Listen First"
- Body: "We start with a no-obligation consultation to understand your current IT setup, pain points, and business goals. No sales pitch — just clarity."
- Tag pill: "~30 Min Call"

**Step 02 — IT Assessment**
- Visual: CSS magnifying glass scanning a grid, orange dots (vulnerabilities) and green dots (strengths)
- Title: "Deep-Dive Audit"
- Body: "Our engineers perform a comprehensive assessment of your network, endpoints, security posture, and cloud configuration. You get a full findings report."
- Tag pill: "Detailed Report"

**Step 03 — Custom IT Plan**
- Visual: CSS blueprint grid with node diagram — servers, clouds, endpoints connected by green lines
- Title: "Built for Your Business"
- Body: "We design a tailored IT roadmap and service plan — no cookie-cutter packages. Everything is scoped to your size, budget, and growth trajectory."
- Tag pill: "Tailored Strategy"

**Step 04 — Ongoing Support**
- Visual: CSS headset icon with 24/7 clock, shield icon orbiting
- Title: "Always On, Always There"
- Body: "Once onboarded, our team becomes your IT department. 24/7 monitoring, sub-1-hour response SLAs, and a dedicated account manager — every day."
- Tag pill: "24/7 SLA"

**Connector:** Thin vertical green dashed line connecting step numbers on desktop.

**Step number circles:**
```css
.step-number {
  width: 48px; height: 48px;
  border-radius: 50%;
  background: var(--green-subtle);
  border: 1px solid var(--green-primary);
  display: flex; align-items: center; justify-content: center;
  font-family: var(--font-display);
  font-size: var(--text-base);
  font-weight: var(--weight-bold);
  color: var(--green-primary);
}
```

---

### SECTION 6 — STATS BAR

**Design Reference:** whenevr.framer.website stats section — big numbers, cinematic background  
**Background:** Dark gradient overlay over abstract CSS data-center visualization  
**Padding:** 80px vertical

**Background (CSS only):**
```css
.stats-bg {
  background:
    linear-gradient(180deg, #060608 0%, transparent 20%, transparent 80%, #060608 100%),
    linear-gradient(90deg, rgba(0,229,160,0.03) 1px, transparent 1px),
    linear-gradient(rgba(0,229,160,0.03) 1px, transparent 1px),
    #0A0A0F;
  background-size: auto, 40px 40px, 40px 40px;
}
```

**4 STATS — Exact Values:**

| Stat | Number | Label |
|------|--------|-------|
| 1 | 200+ | Businesses Served |
| 2 | 15,000+ | Tickets Resolved |
| 3 | 99.9% | Uptime SLA |
| 4 | 10+ | Years of Expertise |

**Number style:**
- Font: Syne Black, 64px desktop / 48px mobile
- Color: #00E5A0
- Counter animation: count up from 0 on scroll into view (JS IntersectionObserver)

**Label style:**
- Font: DM Sans Regular, 14px
- Color: #B0B0C0
- Margin-top: 8px

**Dividers:** 1px vertical lines, rgba(0,229,160,0.2), hidden on mobile (use margin instead)

---

### SECTION 7 — WHY CHOOSE US

**Design Reference:** Landio benefits — 3-column feature cards, icon-led  
**Background:** #0A0A0F  
**Padding:** var(--section-padding)

**SECTION HEADER:**
```
Overline: WHY ITEXPERTS
Title: The IT Partner You Actually Want
Desc: We're not a faceless helpdesk. We're a dedicated extension of your team.
```

**3 FEATURE CARDS:**

**Card 1 — 24/7 Expert Support**
- Icon: Headset SVG, green stroke
- Title: "Always Available"
- Body: "Day, night, weekend — our certified engineers are on call 24/7/365. Average response time under 15 minutes for critical issues."
- Metric badge: "< 15 min response"

**Card 2 — 100% Money-Back Guarantee**
- Icon: Shield + checkmark SVG
- Title: "Zero-Risk Promise"
- Body: "If you're not completely satisfied within the first 30 days, we'll refund every dollar. No questions, no hassle."
- Metric badge: "30-day guarantee"

**Card 3 — Dedicated Account Manager**
- Icon: Person + star SVG
- Title: "Your IT Ally"
- Body: "Every client gets a named account manager who knows your environment intimately — no ticket queues, no strangers answering your calls."
- Metric badge: "Named contact"

**Card extra styling:**
```css
.why-card .metric-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(0,229,160,0.08);
  border: 1px solid rgba(0,229,160,0.2);
  border-radius: var(--radius-pill);
  padding: 4px 12px;
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
  color: var(--green-primary);
  font-family: var(--font-body);
  letter-spacing: 0.05em;
  margin-top: auto;
}
```

---

### SECTION 8 — TECHNOLOGY PARTNERS

**Background:** #060608  
**Padding:** 60px vertical

**SECTION HEADER:**
```
Overline: TECHNOLOGY PARTNERS
Title: Best-in-Class Tools. Expert Hands.
```

**Logo grid:** 6 columns × 2 rows on desktop, all monochrome (#2E2E40), hover: #6B6B80

**Actual partners (from live site):**
Row 1: Cisco, VMware, Microsoft, AWS, Dell, Veeam
Row 2: Bitdefender, ESET, Barracuda, Meraki, Synology, CompTIA

---

### SECTION 9 — CTA BANNER

**Design Reference:** orbai-template CTA — full-width, dramatic, centered, generous space  
**Background:** Layered CSS gradient — dark base with green radial burst from top
```css
.cta-bg {
  background:
    radial-gradient(ellipse 60% 80% at 50% -20%, rgba(0,229,160,0.15) 0%, transparent 60%),
    linear-gradient(180deg, #0A0A0F 0%, #060608 100%);
  border-top: 1px solid rgba(0,229,160,0.1);
  border-bottom: 1px solid rgba(0,229,160,0.1);
}
```
**Padding:** 120px vertical

**HEADLINE:**
```
Ready to Secure and Scale
Your Business?
```
- Font: Syne Black, clamp(2.5rem, 5vw, 3.5rem)
- Color: #FFFFFF
- Text-align: center

**SUBTEXT:**
```
Book a free 30-minute consultation with one of our senior engineers. 
No commitment. No sales pressure. Just expert advice.
```
- DM Sans, 18px, #B0B0C0, max-width 520px

**BUTTONS:**
- Primary: "Book Your Free Consultation" (large green, pill)
- Below: "Or call us at 1-909-545-6727" — white text, 16px, with phone icon

---

### SECTION 10 — FOOTER

**Background:** #0A0A0F  
**Border-top:** 1px solid rgba(0,229,160,0.15)  
**Padding:** 80px top, 32px bottom

**LAYOUT:** 4 columns desktop, 2 columns tablet, 1 column mobile

**Column 1 — Brand:**
```
[ITExperts Logo — white text, green dot]
Enterprise IT. Personalized.
[14px, #6B6B80]

[LinkedIn icon]  [Facebook icon]  [Upwork icon]
— small 32px circle buttons, #1E1E2E bg, hover border: green
```

**Column 2 — Services:**
```
Services          [heading: DM Sans 11px uppercase #6B6B80]
Managed IT Services
Cybersecurity
Cloud & Infrastructure
Microsoft 365
AWS Solutions
IT Consulting
```

**Column 3 — Company:**
```
Company
About Us
Blog
Careers
Free Consultation
Contact Us
```

**Column 4 — Contact:**
```
Contact
📧 support@itexpertsagency.com
📞 1-909-545-6727
📍 Toronto, Ontario, Canada
```

**Footer Links style:**
```css
.footer-link {
  font-family: var(--font-body);
  font-size: var(--text-sm);
  color: var(--text-muted);
  text-decoration: none;
  transition: color var(--duration-base);
  line-height: 2;
}
.footer-link:hover { color: var(--green-primary); }
```

**Bottom bar:**
```
© 2026 ITExperts Agency. All rights reserved.  |  Terms of Use  |  Privacy Policy
```
- DM Sans 12px, #3A3A50, centered, border-top 1px solid rgba(255,255,255,0.04), padding-top 24px, margin-top 48px

---

## 4. ANIMATIONS & INTERACTIONS

### Scroll Reveal (apply to all section content)
```javascript
// IntersectionObserver — fade up on enter
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
```
```css
.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.7s var(--ease-out), transform 0.7s var(--ease-out);
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}
/* Stagger children */
.reveal-stagger > * { transition-delay: calc(var(--i, 0) * 100ms); }
```

### Counter Animation (stats section)
```javascript
function animateCounter(el, target, duration = 2000) {
  const start = performance.now();
  const update = (time) => {
    const progress = Math.min((time - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease out cubic
    el.textContent = Math.floor(eased * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = el.dataset.suffix
      ? target.toLocaleString() + el.dataset.suffix
      : target.toLocaleString();
  };
  requestAnimationFrame(update);
}
```

### Hero Shield Orbit
```css
@keyframes orbit {
  from { transform: rotate(0deg) translateX(80px) rotate(0deg); }
  to   { transform: rotate(360deg) translateX(80px) rotate(-360deg); }
}
.orbit-node {
  width: 8px; height: 8px;
  border-radius: 50%;
  background: var(--green-primary);
  box-shadow: 0 0 12px var(--green-glow);
  animation: orbit 6s linear infinite;
}
.orbit-node:nth-child(2) { animation-delay: -2s; animation-duration: 8s; }
.orbit-node:nth-child(3) { animation-delay: -4s; animation-duration: 10s; }
```

### Nav scroll state
```javascript
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (window.scrollY > 80) {
    nav.style.background = 'rgba(6,6,8,0.95)';
    nav.style.borderBottomColor = 'rgba(255,255,255,0.08)';
  } else {
    nav.style.background = 'rgba(6,6,8,0.7)';
    nav.style.borderBottomColor = 'rgba(255,255,255,0.04)';
  }
});
```

---

## 5. HTML DOCUMENT STRUCTURE

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ITExperts Agency — Managed IT Services Toronto | Cybersecurity</title>
  <meta name="description" content="24/7 managed IT services, cybersecurity, and cloud infrastructure for Toronto businesses. 200+ clients served. 100% money-back guarantee." />
  
  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />

  <!-- All CSS in <style> tags -->
</head>
<body>
  <!-- 01 Navigation -->
  <nav>...</nav>

  <main>
    <!-- 02 Hero -->
    <section id="hero">...</section>

    <!-- 03 Trust Bar -->
    <section id="trust">...</section>

    <!-- 04 Services -->
    <section id="services">...</section>

    <!-- 05 How It Works -->
    <section id="process">...</section>

    <!-- 06 Stats -->
    <section id="stats">...</section>

    <!-- 07 Why Choose Us -->
    <section id="why">...</section>

    <!-- 08 Technology Partners -->
    <section id="partners">...</section>

    <!-- 09 CTA Banner -->
    <section id="cta">...</section>
  </main>

  <!-- 10 Footer -->
  <footer>...</footer>

  <!-- JS at bottom -->
  <script>...</script>
</body>
</html>
```

---

## 6. QUALITY CHECKLIST

Before considering the output complete, verify every item:

- [ ] Zero white or light backgrounds anywhere — 100% dark theme
- [ ] All fonts loaded: Syne (display) + DM Sans (body) — no fallback to Arial/Inter
- [ ] Nav is sticky, glassmorphic, responds to scroll
- [ ] Hero has animated orbiting shield nodes
- [ ] Hero radial green glow visible in background
- [ ] Stats section numbers animate up on scroll using IntersectionObserver
- [ ] All service cards have hover lift + top shimmer line animation
- [ ] "How It Works" has step numbers in green circles with connector line
- [ ] CTA section has green radial glow from above
- [ ] Footer has 4 columns with all actual links
- [ ] Phone number 1-909-545-6727 appears in nav CTA area or hero, and footer
- [ ] Email support@itexpertsagency.com in footer
- [ ] All buttons have hover animations (translateY + glow shadow)
- [ ] Scroll reveal animations on all section content
- [ ] Fully responsive: mobile hamburger menu, stacked cards, readable text
- [ ] No external image dependencies — all visuals built with CSS/SVG
- [ ] Color consistency: #00E5A0 green used consistently for all accents
- [ ] Fonts: Syne for all headings, DM Sans for all body copy

---

## 7. TONE & COPY PRINCIPLES

- **Confident, not boastful.** State facts ("200+ clients", "10+ years") rather than vague claims.
- **Human, not corporate.** Avoid IT jargon in hero copy. Speak to the business owner, not the IT manager.
- **Action-first.** Every section ends with a clear next step.
- **Trust signals everywhere.** Weave in "100% money-back", "24/7", "10+ years" throughout — not just in a dedicated section.
- **Toronto-specific.** Mention Toronto and GTA where appropriate to drive local SEO and trust.

---

*End of Strategy Document — Version 1.0*  
*Prepared for ITExperts Agency Homepage Redesign*  
*Target models: Claude Opus 4.5, Claude Sonnet 4.5, Gemini 2.0 Flash*