# DeUS ATS — Complete Design Specification

**Product:** DeUS ATS — AI-powered Applicant Tracking System  
**Tagline:** Transforming Digital World  
**Viewport:** 1440px fixed width  
**Font:** Inter (Google Fonts) — weights 400/500/600/700/800  
**Total screens:** 44 HTML files at `http://localhost:3333`  
**Entry point:** `index.html` — links to all 44 screens

---

## 1. Color Tokens

| Token | Hex | Use |
|-------|-----|-----|
| `--navy` | `#1B2B4B` | Sidebar bg, primary text anchor |
| `--navy-light` | `#243a63` | Sidebar hover, gradient end in hero banners |
| `--navy-dark` | `#0f1a2e` | Deep backgrounds |
| `--red` (primary accent) | `#4F46E5` | Buttons, active nav, badges — indigo |
| `--orange` (accent light) | `#6366F1` | Gradient end, partner header bg |
| `--gradient` | `linear-gradient(135deg, #4F46E5 0%, #6366F1 100%)` | CTA buttons, active nav pill, KPI top border, progress bars, avatars, logo icon |
| `--bg` | `#F1F5F9` | Page background |
| `--surface` | `#FFFFFF` | Cards, modals, inputs |
| `--surface-2` | `#F8FAFC` | Table headers, input backgrounds |
| `--border` | `#E2E8F0` | All borders and dividers |
| `--border-strong` | `#CBD5E1` | Stronger dividers |
| `--text-primary` | `#0F172A` | Headings, values |
| `--text-secondary` | `#475569` | Labels, body copy |
| `--text-muted` | `#94A3B8` | Placeholders, timestamps, captions |
| `--success` | `#10B981` | Green: Shortlisted, Active, positive delta |
| `--warning` | `#F59E0B` | Amber: Draft, Screening, unsaved |
| `--error` | `#EF4444` | Red: Rejected, Closed, delete |
| `--info` | `#3B82F6` | Blue: Interview, info toasts |

---

## 2. Layout Shell (all authenticated screens)

Every screen from `04-dashboard.html` through `15-jd-detail.html` uses this fixed shell:

```
┌──────────────────────────────────────────────────────────────────┐
│ SIDEBAR 240px fixed  │ HEADER fixed top, height 64px             │
│ bg: #1B2B4B          │ bg: white, border-bottom: #E2E8F0         │
│                      │ Left: breadcrumb + page title (17px 700)  │
│ Logo block (top)     │ Right: bell icon-btn · search icon-btn    │
│ Section label MAIN   │        · avatar-lg                        │
│ Nav items            ├───────────────────────────────────────────┤
│ Section label RESOURCES│ MAIN CONTENT                            │
│ Nav items            │ margin-left: 240px, margin-top: 64px      │
│ Section label ADMIN  │ padding: 28px                             │
│ Nav items            │                                           │
│ Footer: user chip    │                                           │
└──────────────────────┴───────────────────────────────────────────┘
```

### Sidebar structure
- **Logo block:** 32×32px gradient square icon (sun/rays SVG, white stroke) + "DeUS ATS" (16px 700 white) + "TRANSFORMING DIGITAL WORLD" (9px 500 uppercase 1.5px letter-spacing, 45% white opacity)
- **Section label:** 10px 600 uppercase, 1.2px letter-spacing, 30% white
- **Nav item:** flex row — 16×16px icon + label text + optional nav-badge (right). Normal: 65% white text, 13.5px 500. Hover: 7% white bg. Active: gradient pill bg, white text 600, indigo shadow
- **Nav badge:** small pill with gradient bg, white text, 10px 700 (used on Job Descriptions: 12, Candidates: 48)
- **Footer user chip:** gradient avatar (32×32px, initials) + name (13px 600 white) + role (11px, 40% white) + "⋯" icon

### Sidebar nav items — exact order
**MAIN** section label  
→ Dashboard  
→ Job Descriptions `badge: 12`  
→ Candidates `badge: 48`

**RESOURCES** section label  
→ Templates  
→ Company  
→ Partners  
→ Trackers

**ADMINISTRATION** section label  
→ Master Data  
→ Admin Hub  
→ User Management

**Footer (bottom):** Arjun Rao · Administrator · initials "AR"

### Header — right actions
Bell icon-btn with red notification dot → `dropdown-01-notifications.html`  
Search icon-btn  
Unified account chip beside the bell: small label "Role" + bold value "Admin" + vertical divider + avatar  
Avatar-lg (initials "AR") → `dropdown-02-profile-menu.html`

---

## 3. Component Reference

### Buttons
| Class | Appearance |
|-------|-----------|
| `.btn.btn-primary` | Indigo gradient bg, white text, `box-shadow: 0 2px 8px rgba(79,70,229,0.3)`, hover: stronger shadow + translateY(-1px) |
| `.btn.btn-ghost` | Transparent, `1px solid #E2E8F0`, secondary text color |
| `.btn.btn-secondary` | White bg, navy border, hover fills navy |
| `.btn.btn-danger` | `#FEF2F2` bg, `#EF4444` text, `#FCA5A5` border |
| `.btn-sm` | `6px 12px` padding, 12px font |
| `.btn-xs` | `4px 10px` padding, 11px font, 5px radius |
| `.btn-icon` | Square, `8px` padding |

### Badges
`.badge` pill (3px 9px, 11.5px 600, full radius) + variant:
- `.badge-success` — `#ECFDF5` bg, `#059669` text
- `.badge-warning` — `#FFFBEB` bg, `#D97706` text
- `.badge-error` — `#FEF2F2` bg, `#DC2626` text
- `.badge-info` — `#EFF6FF` bg, `#2563EB` text
- `.badge-neutral` — grey bg, muted text
- `.badge-navy` — `rgba(27,43,75,0.08)` bg, navy text
- Add `.badge-dot` for a colored leading dot (6×6px circle)

### Cards
- `.card` — white, `border-radius: 14px`, `border: 1px solid #E2E8F0`, `box-shadow: 0 1px 2px rgba(0,0,0,0.06)`
- `.kpi-card` — same + 3px gradient top border (`::before` pseudo-element) + absolute icon top-right (44×44, 12% opacity)
- `.card-header` — `padding: 18px 20px 0`, flex row space-between
- `.card-body` — `padding: 18px 20px`

### Inputs & Forms
- `.input` — `padding: 9px 12px`, `border: 1.5px solid #E2E8F0`, `border-radius: 6px`. Focus: navy border + `0 0 0 3px rgba(27,43,75,0.08)`
- `.label` — 12.5px 600 secondary text, above input
- `.input-group` — flex column, gap 5px
- `.select` — same as input + SVG chevron bg-image, `appearance: none`, `padding-right: 30px`
- `.textarea` — same as input, `resize: vertical`, `line-height: 1.5`
- `.search-bar` — flex row, icon + borderless input, `1.5px solid #E2E8F0` outer border, `min-width: 260px`
- `.form-grid-2` — `grid-template-columns: 1fr 1fr`, `gap: 14px`

### Tables
- `thead tr` — `background: #F8FAFC`
- `th` — 11.5px 700, uppercase, 0.6px letter-spacing, muted text, border-bottom
- `td` — 13.5px, `13px 14px` padding, border-bottom, `vertical-align: middle`
- Row hover — `#FAFBFC`
- Last row: no border

### Score Pills
- `.score-pill` — 52×24px pill, 12px 700, centered
- `.score-high` — green bg/text (≥70%)
- `.score-mid` — amber bg/text (40–69%)
- `.score-low` — red bg/text (<40%)

### Tags (skill chips)
`.tag` — `rgba(27,43,75,0.07)` bg, navy text, pill, 11.5px 600, `border: 1px solid rgba(27,43,75,0.12)`

### Modals
- `.modal-overlay` — fixed inset, `rgba(15,23,42,0.45)` + `backdrop-filter: blur(2px)`, flex center
- `.modal` — white, `border-radius: 20px`, 520px wide, max-height 85vh, flex column
- `.modal-wide` — extends to 640–760px (Create JD, Template Preview)
- `.modal-header` — `20px 24px` padding, border-bottom, flex space-between
- `.modal-body` — `24px` padding, scrollable, flex column gap 16px
- `.modal-footer` — `16px 24px` padding, border-top, flex end, gap 10px

### Progress Bar
`.progress-bar` — 6px tall, `#E2E8F0` track, `border-radius: 9999px`  
`.progress-fill` — gradient fill, same height and radius

### Pagination
`.pagination` + `.page-btn` (32×32px, 6px radius, `1px solid #E2E8F0`). Active: navy fill, white text.

### Tabs
`.tabs` — flex row, `border-bottom: 2px solid #E2E8F0`, `margin-bottom: 20px`  
`.tab` — `10px 18px` padding, 13.5px 500, muted text, `border-bottom: 2px solid transparent`, `margin-bottom: -2px`  
`.tab.active` — navy text 700, navy bottom border

### Accordion
`.accordion-item` — `border-bottom: 1px solid #E2E8F0`  
`.accordion-header` — `14px 20px` padding, flex space-between, hover: surface-2 bg  
`.accordion-title` — 13.5px 700, flex row with icon + badge

---

## 4. Screen Specifications

---

### `01-login.html` — Login

**Layout:** Two-panel full-viewport, no sidebar/header

**Left panel (520px, fixed):** `#1B2B4B` bg  
- Two decorative blurred circles: `rgba(79,70,229,0.12)` top-right 360px, `rgba(249,115,22,0.08)` bottom-left 280px  
- Gradient logo square 64×64px (`border-radius: 16px`), `box-shadow: 0 8px 32px rgba(79,70,229,0.4)`  
- "DeUS" wordmark 36px 900: "De" white, "US" gradient text  
- Tagline: "TRANSFORMING DIGITAL WORLD" 11px, 3px letter-spacing, 40% white  
- Headline: "Your intelligent hiring platform" 22px 700 white, line-height 1.3  
- Subtext: "AI-powered matching · Partner tracking · Real-time pipeline visibility" 14px, 55% white  
- Stats row (3-col grid, `margin-top: 48px`): each card is `rgba(255,255,255,0.05)` bg, 12px radius, centered  
  - "2.4k" / "Placements"  
  - "98%" / "Match Rate"  
  - "14d" / "Avg Time-to-Hire"

**Right panel (flex 1):** white bg, flex center  
- Form box `max-width: 400px`  
- "Welcome back" 26px 800, "Sign in to your DeUS ATS account" 14px muted  
- Email input (value: `priya.sharma@company.com`)  
- Password label row: "Password" left + "Forgot password?" navy link right  
- Password input with eye-icon toggle button (right-aligned inside input)  
- Remember me checkbox + "Remember me for 30 days" label  
- "Sign In" btn-primary full width, `padding: 12px`, `font-size: 14px`  
- Footer: "Don't have an account? Contact your admin"

---

### `login-error.html` — Login Error State

Same as `01-login.html` with:  
- Red error banner above form: `#FEF2F2` bg, `1.5px solid #FCA5A5` border, `border-radius: 10px`, `animation: shake 0.4s ease`  
  - Red info circle icon + "Invalid email or password" (13.5px 700, `#DC2626`) + "Please check your credentials and try again. Reset password?" (12.5px, `#B91C1C`)  
- Password input has `.input-error` class: `border-color: #EF4444`, focus ring red  
- Inline error below password: red info icon + "Incorrect password" (12px, red)

---

### `02-signup.html` — Sign Up

Same two-panel layout as `01-login.html`. Form fields: Full Name · Work Email · Password · Confirm Password · Company Name · "Create Account" btn-primary.

---

### `03-forgot-password.html` — Forgot Password

Same two-panel layout. Form: email input + "Send Reset Link" btn-primary + "Back to Sign In" ghost link.

---

### `04-dashboard.html` — Dashboard

**Active nav:** Dashboard  
**Header left:** breadcrumb "DeUS ATS / Dashboard", title "Dashboard"  
**Header right:** date chip "📅 April 2025" (`#F8FAFC` bg, `1px solid #E2E8F0`, `6px 12px` padding) · bell (red notif dot) · search · avatar AR

**Welcome row (flex, space-between):**  
- Left: "Good morning, Arjun 👋" (22px 800, `-0.5px` letter-spacing) + "Here's what's happening with your recruitment pipeline today." (13.5px muted)  
- Right: "Export Report" btn-ghost btn-sm (download icon) · "New Job Description" btn-primary btn-sm (plus icon)

**KPI Grid — 4 columns, `gap: 16px`, `margin-bottom: 24px`:**  
Each card: 3px gradient top border, icon (12% opacity, absolute top-right 44×44px), label (12px 600 uppercase muted), value (32px 800), change indicator

1. **Total Job Descriptions** — value: **24** — navy icon — "+3 this month" (green up arrow)
2. **Resumes Analyzed** — value: **312** — indigo-light icon — "+47 this week" (green up arrow)
3. **Active Candidates** — value: **48** — blue (`#3B82F6`) icon — "+8 this week" (green up arrow)
4. **Avg. Match Score** — value: **73%** — green (`#10B981`) icon — "-2% vs last week" (red down arrow)

**Charts Row — `grid-template-columns: 2fr 1fr`, `gap: 16px`, `margin-bottom: 24px`:**

Left card — "Resumes Analyzed" (card-title) + "Last 7 days activity" (card-subtitle):
- "312" (28px 800) + badge-success badge-dot "+47 this week"
- Period select: Last 7 days / Last 30 days / Last 90 days
- Bar chart — 7 bars (Mon–Sun), flex aligned to bottom, 100px height, gradient fill, 70% opacity normally, Saturday bar: 100% height + full opacity (today), other bars: 55%, 72%, 48%, 88%, 65%, 40%
- Day labels below: Mon, Tue, Wed, Thu, Fri, **Sat** (bold navy), Sun

Right card — "Pipeline Status" + "Candidate distribution":
- SVG donut (120×120px viewBox), 45px radius, 18px stroke-width — 4 arcs: Screening (indigo), Interview (indigo-light), Technical (blue), Offer Stage (green)
- Center overlay: "48" (22px 800) + "Total" (11px muted)
- Legend (flex column, gap 8px, margin-top 16px):  
  - ● Screening — **20** (indigo dot)  
  - ● Interview — **10** (indigo-light dot)  
  - ● Technical — **8** (blue dot)  
  - ● Offer Stage — **10** (green dot)

**Bottom Row — `grid-template-columns: 3fr 2fr`, `gap: 16px`:**

Left — "Recent Resume Comparisons" card + "Latest JD–CV match results" subtitle + "View all" btn-ghost btn-sm (→ `06-candidate-list.html`):  
Table columns: Candidate (avatar 28×28 + name + email) · Job Description · Score (score-pill) · Status (badge) · Date

| Candidate | JD | Score | Status | Date |
|-----------|-----|-------|--------|------|
| Priya Ramesh (PR) | Senior Frontend Dev | **89%** score-high | Shortlisted (green) | Apr 21 |
| Amit Kumar (AK) | Data Engineer | **67%** score-mid | Under Review (amber) | Apr 21 |
| Sneha Mehta (SM) | Product Manager | **91%** score-high | Shortlisted (green) | Apr 20 |
| Rohan Verma (RV) | DevOps Engineer | **44%** score-low | Rejected (red) | Apr 20 |
| Divya Gupta (DG) | Backend Developer | **78%** score-high | Interview (blue) | Apr 19 |

Right — two stacked cards:

Card 1 — "Pipeline Stages":  
Each row: stage name (110px fixed width) · progress-bar (flex 1) · count (28px right-align)
- Sourced — 100% fill — **48**
- Screened — 62% — **30**
- Interview — 37% — **18**
- Technical — 25% — **12**
- Offer Stage — 20% — **10**

Card 2 — "Recent Activity" (4 items with colored dot + text + timestamp):
- Green dot — "**Priya Ramesh** shortlisted for Senior Frontend Dev" — 2 hours ago
- Blue dot — "New JD uploaded: **React Native Developer**" — 4 hours ago
- Amber dot — "**Amit Kumar** moved to technical round" — Yesterday
- Indigo dot — "Offer sent to **Sneha Mehta**" — Yesterday

---

### `05-jd-management.html` — Job Descriptions

**Active nav:** Job Descriptions  
**Header:** breadcrumb "DeUS ATS / Job Descriptions", title "Job Descriptions"  
**Page header:** h1 "Job Descriptions" + "Manage and track all active, draft, and closed job postings." — right: "Upload JD" btn-ghost (upload icon, → `modal-02-upload-jd.html`) · "Create JD" btn-primary (plus icon, → `modal-01-create-jd.html`)

**Filter bar:** search input ("Search job descriptions...") · "All Status" select · "All Locations" select · "All Departments" select · grid-view btn-ghost btn-sm (right) · list-view btn-secondary btn-sm (right)

**Stats strip** (white card, `padding: 14px 20px`, `border-radius: 10px`):  
Green dot "Active: **8**" · divider · Amber dot "Draft: **3**" · divider · Grey dot "Closed: **1**" · divider · "Total CVs received: **312**"

**JD Card Grid — 3 columns, `gap: 16px`:**  
Each card: 3px gradient top border, hover: shadow-md + border-strong. Card sections: head (title + badge) → skill tags → 2×2 meta grid → footer (date + action buttons)

Cards (6 shown, pagination: "Showing 6 of 12"):

1. **Senior Frontend Developer** — TechCorp India Pvt Ltd — `badge-success` Active  
   Tags: React · TypeScript · Node.js · +3  
   Meta: Bangalore, India · 5–8 Years Exp · ₹18L–₹28L PA · 32 CVs received  
   Created Apr 10, 2025 — Buttons: View (eye icon) / Edit (pencil) / Delete (trash, danger)

2. **Data Engineer — Pipeline & ML** — DataSynth Analytics — Active  
   Tags: Python · Spark · Kafka · +2  
   Hyderabad / Remote · 4–7 Years · ₹15L–₹25L · 18 CVs — Apr 8

3. **Product Manager — B2B SaaS** — Nexus Product Labs — Active  
   Tags: Product Strategy · Roadmapping · +4  
   Mumbai · 6–10 Years · ₹22L–₹35L · 27 CVs — Apr 5

4. **DevOps Engineer — Cloud & CI/CD** — CloudBase Systems — `badge-warning` Draft (card opacity 0.8)  
   Tags: AWS · Kubernetes · Terraform  
   Remote/Hybrid · 3–6 Years · Salary TBD · 0 CVs — Draft Apr 18  
   Buttons: **Publish** (btn-primary btn-xs) · Edit · Delete

5. **React Native Mobile Developer** — AppFusion Digital — Active  
   Tags: React Native · Redux · iOS · +2  
   Pune · 3–5 Years · ₹12L–₹20L · 41 CVs — Mar 28

6. **Backend Engineer — Go/gRPC** — InfraGrid Tech — `badge-neutral` Closed (card opacity 0.65)  
   Tags: Golang · gRPC · PostgreSQL  
   Bangalore · 4–7 Years · ₹20L–₹30L · 54 CVs — Closed Mar 15  
   Buttons: View · **Reopen** (btn-primary btn-xs)

**Pagination:** "Showing 6 of 12 job descriptions" · prev · **1** (active, navy) · 2 · next

---

### `06-candidate-list.html` — Candidates

**Active nav:** Candidates  
**Header:** breadcrumb "DeUS ATS / Candidates", title "Candidate List"  
**Page header:** h1 "Candidates" + "All candidates across all job descriptions with match scores and pipeline status." — right: "Export CSV" btn-ghost · "Upload Resume" btn-primary (→ `modal-03-upload-cv.html`)

**Filter bar:** search ("Search by name, email, or skill...") · "All Job Descriptions" select · "All Stages" select · "Score: Any" select · "More Filters" btn-ghost btn-sm (filter icon)

**Table inside card** — columns: checkbox · Candidate (avatar 32×32 + name + email) · Contact (phone) · Job Description · Experience · Match Score (mini progress-bar 60px + score-pill) · Stage (badge) · Partner · Updated · Actions

Rows (6 shown of 48, "2 selected"):

| Avatar | Name | Phone | JD | Exp | Score | Stage | Partner |
|--------|------|-------|----|-----|-------|-------|---------|
| PR (gradient) | Priya Ramesh / priya.ramesh@gmail.com | +91 98765 43210 | Senior Frontend Dev | 6.5 Years | **89%** high | Shortlisted (green) | TalentBridge |
| SM (blue gradient) | Sneha Mehta / sneha.mehta@outlook.com | +91 87654 32109 | Product Manager | 8 Years | **91%** high | Interview (blue) | InnoRecruit |
| AK (green gradient) | Amit Kumar / amit.kumar@yahoo.in | +91 76543 21098 | Data Engineer | 5 Years | **67%** mid (amber bar) | Screening (amber) | TalentBridge |
| DG (purple gradient) | Divya Gupta / divya.gupta@gmail.com | +91 65432 10987 | Backend Developer | 4.5 Years | **78%** high | Technical (blue) | HireEdge |
| RV (red gradient) | Rohan Verma / rohan.verma@hotmail.com | +91 54321 09876 | DevOps Engineer | 3 Years | **44%** low (red bar) | Rejected (red) | — |
| KN (indigo/orange gradient) | Kavya Nair / kavya.nair@gmail.com | +91 91234 56789 | React Native Dev | 4 Years | **83%** high | Offer Stage (green) | InnoRecruit |

Row actions: eye icon btn-ghost-xs (→ `modal-04-candidate-detail.html`) · pencil icon btn-ghost-xs (→ `modal-05-edit-candidate.html`) · download icon btn-ghost-xs · (Rohan only) trash btn-danger-xs  
Table footer: "Showing 6 of 48 candidates · 2 selected (indigo link)" · pagination: prev · 1(active) · 2 · 3 · 4 · 5 · next

---

### `07-templates.html` — Document Templates

**Active nav:** Templates  
**Header:** breadcrumb "DeUS ATS / Templates", title "Document Templates"  
**Page header:** h1 "Document Templates" + "Create and manage offer letters, appointment letters, and recruitment documents." — right: "Upload Template" btn-ghost · "Create Template" btn-primary

**Tabs:** All Templates (active) · Offer Letters · Appointment Letters · NDAs · Custom

**Filter bar:** search ("Search templates...") · "All Types" select

**Template Grid — 4 columns, `gap: 16px`:**  
Each card: preview area (160px tall, gradient bg, centered white mini-document mockup with preview lines, status badge top-right) + body (name, meta: type + date, action buttons)

Cards:
1. **Standard Offer Letter** — Offer Letter, Updated Apr 15 — badge-success Active — Buttons: Preview / Download / Delete
2. **Senior Executive Offer** — Offer Letter, Created Apr 18 — badge-info New — Preview / Download / Delete
3. **Appointment Letter — Tech** — Appointment, Updated Apr 10 — badge-success Active — Preview / Download / Delete
4. **Create New Template** (dashed border card) — centered: dashed plus-icon box + "Create New Template" (13.5px 700) + "Start from scratch or upload a DOCX/PDF file" (12px muted)
5. **NDA — Recruitment Partner** — NDA, Draft Apr 5 — badge-warning Draft — Preview / **Finalize** (primary) / Delete
6. **Internship Offer Letter** — Offer Letter, Updated Mar 20 — badge-success Active — Preview / Download / Delete
7. **Contract Worker Agreement** — Custom, Updated Apr 2 — badge-success Active — Preview / Download / Delete
8. **Relieving Letter Template** — Custom, Updated Mar 28 — badge-success Active — Preview / Download / Delete

Preview thumbnail descriptions (each):  
- Gradient-colored header line (4px, 70% width) + 5 grey lines of varying widths simulating document text  
- Each card bg uses a different tint: T1 grey/slate, T2 blue, T3 green, T5 amber/orange, T6 purple, T7 red/pink, T8 green

---

### `08-template-list.html` — Template List

**Active nav:** Templates  
**Page header:** h1 "Template List" + "All document templates — offer letters, appointment letters, NDAs, and custom documents." — right: "Grid View" btn-ghost (→ `07-templates.html`) · "Create Template" btn-primary

**Table inside card** — columns: checkbox · Template Name · Type (badge) · Department · Last Modified · Used · Status (badge) · Actions

Rows (7 shown, same templates as `07-templates.html`):

| Name | Type | Status | Actions |
|------|------|--------|---------|
| Standard Offer Letter | badge-navy Offer Letter | badge-success Active | Preview / Download / Delete |
| Senior Executive Offer | badge-navy Offer Letter | badge-info New | Preview / Download / Delete |
| Appointment Letter — Tech | badge-info Appointment | badge-success Active | Preview / Download / Delete |
| NDA — Recruitment Partner | badge-warning NDA | badge-warning Draft | Preview / **Finalize** / Delete |
| Internship Offer Letter | badge-navy Offer Letter | badge-success Active | Preview / Download / Delete |
| Contract Worker Agreement | badge-neutral Custom | badge-success Active | Preview / Download / Delete |
| Relieving Letter Template | badge-neutral Custom | badge-success Active | Preview / Download / Delete |

---

### `09-customers.html` — Customers (Customer CRM)

**Active nav:** Company  
**Header:** breadcrumb "DeUS ATS / Customers", title "Customer CRM"  
**Page header:** h1 "Customers" + "Manage client companies, offices, and contact persons." — right: "Export" btn-ghost · "Add Company" btn-primary (→ `modal-06-add-company.html`)

**Two-column CRM layout — `grid-template-columns: 340px 1fr`, `gap: 16px`:**

**Left panel (card, overflow hidden):**  
- Search bar at top ("Search companies..."), `border-bottom`, full width  
- Scrollable list of company items (max-height 680px):

Each company item: 34×34px colored initial-square (8px radius) + name (13.5px 600) + type · city (11.5px muted) + stats row (offices count + active JDs count)

| Initials | Color | Company | Type | City | Offices | JDs |
|----------|-------|---------|------|------|---------|-----|
| TC (navy tint) | `rgba(27,43,75,0.1)` | TechCorp India Pvt Ltd | IT Services | Bangalore | 3 | 4 Active |
| DS (blue tint) | `rgba(59,130,246,0.1)` | DataSynth Analytics | Data & AI | Hyderabad | 2 | 2 Active |
| NP (green tint) | `rgba(16,185,129,0.1)` | Nexus Product Labs | SaaS Product | Mumbai | 1 | 1 Active |
| CB (orange tint) | `rgba(249,115,22,0.1)` | CloudBase Systems | Cloud Infra | Remote | 2 | 1 Draft |
| AF (purple tint) | `rgba(139,92,246,0.1)` | AppFusion Digital | Mobile Apps | Pune | 1 | 2 Active |
| IG (red tint) | `rgba(239,68,68,0.1)` | InfraGrid Tech | Infrastructure | Bangalore | 1 | 0 Active |

TechCorp is `.active` (navy tint bg, navy border).

**Right panel — detail panel (navy gradient header, stats row, accordion offices):**

Header (`background: linear-gradient(135deg, #1B2B4B, #243a63)`, white text):  
- 44×44px initial square (15% white bg) + "TechCorp India Pvt Ltd" (20px 800) + "IT Services · Bangalore, India · Est. 2012"  
- Right: single "Manage Company" btn-sm (white bg, navy text)

Stats row (4 columns, `border-bottom`): **3** Offices · **12** Contacts · **4** Active JDs · **32** CVs Received

Control strip (`border-bottom`, pale navy tint):  
- eyebrow "READ-ONLY VIEW" + helper copy: "Update company details, offices, and contacts from one managed workflow instead of row-level quick edits."  
- Right-aligned supporting label: "Master data control"

Accordion (offices, max-height 480px, scrollable):

**Bangalore HQ** (expanded) — "5 Contacts" badge-navy — chevron-down only  
Office card (surface-2 bg): "🏢 Registered Office" + "14, Whitefield Main Road, ITPL, Bangalore — 560066, Karnataka, India"  
Contact rows:
- avatar RK (gradient) · Rajan Krishnamurthy · CTO · rajan@techcorp.in · +91 98001 23456 · **Primary** badge-navy · "Primary contact" helper
- avatar MJ (blue gradient) · Meera Joshi · HR Manager · meera@techcorp.in · +91 97002 34567 · "Managed in Company" helper
- avatar SK (green gradient) · Suresh Kumar · Director · suresh@techcorp.in · +91 96003 45678 · "Managed in Company" helper

**Mumbai Branch** (collapsed) — "3 Contacts" — chevron-right  
**Pune Development Center** (collapsed) — "4 Contacts" — chevron-right

ATS interaction note: default detail view is read-only. Offices and contacts are maintained from one top-level manage flow; no row-level quick edit or delete actions are shown in the browse state.

---

### `10-partners.html` — Recruitment Partners

**Active nav:** Partners  
**Header:** breadcrumb "DeUS ATS / Partners", title "Recruitment Partners"  
**Page header:** h1 "Recruitment Partners" + "Manage your network of recruitment and staffing partners." — right: "Export" btn-ghost · "Add Partner" btn-primary (→ `modal-09-add-partner.html`)

**Same two-column CRM layout as Customers (340px left, 1fr right):**

**Left panel:**  
- Search ("Search partners...")  
- Partner list items (same structure as customer items):

| Initials | Bg | Company | Type | Stats |
|----------|-----|---------|------|-------|
| TB (gradient) | indigo gradient | TalentBridge Consulting | Recruitment Agency · Pan India | 18 Candidates sent · 6 Placed |
| IR (blue gradient) | blue/indigo | InnoRecruit Solutions | Executive Search · Bangalore | 12 sent · 4 Placed |
| HE (green gradient) | green | HireEdge Partners | IT Staffing · Mumbai | 8 sent · 2 Placed |
| PS (amber gradient) | amber | PeopleSprint HR | HR Consulting · Hyderabad | 5 sent · 1 Placed |

TalentBridge is `.active`.

**Right panel — detail (indigo gradient header):**  
Header (`background: linear-gradient(135deg, #4F46E5, #6366F1)`, white text):  
- 44×44px "TB" square (20% white bg) + "TalentBridge Consulting" (20px 800) + "Recruitment Agency · Pan India · Since 2018"  
- Right: single "Manage Partner" btn-sm (white bg, partner accent text)

Stats row (4 cols): **18** Candidates Sent · **6** Successfully Placed · **33%** Placement Rate (green) · **3** Active JD Mappings

Control strip (`border-bottom`, pale indigo tint):  
- eyebrow "READ-ONLY VIEW" + helper copy: "Maintain partner profile, offices, and contacts from one managed workflow. JD mapping remains a separate operational action."  
- Right-aligned supporting label: "Partner master data"

Mapped JDs section (`border-bottom`):  
"Mapped Job Descriptions" label + badge-navy chips: "Senior Frontend Dev" · "Data Engineer" · "React Native Dev" · "+ Map JD" btn-ghost btn-xs

Accordion (offices, same pattern as Customers):

**Bangalore Office** (expanded) — "3 Contacts" badge-navy — chevron-down only  
Contact rows:
- avatar VR · Venkat Rao · Founder · venkat@talentbridge.in · +91 90001 11111 · **Primary** badge-navy · "Primary contact" helper
- avatar NP (indigo/orange) · Nisha Pillai · Sr. Recruiter · nisha@talentbridge.in · +91 80002 22222 · "Managed in Partner" helper

**Delhi Office** (collapsed) — "2 Contacts" — chevron-right

ATS interaction note: partner maintenance is centralized under one manage entry point. `Map JD` remains available in view mode because it is an operational assignment action, not master-data editing.

---

### `11-trackers.html` — Trackers

**Active nav:** Trackers  
**Header:** breadcrumb "DeUS ATS / Trackers", title "Trackers"  
**Page header:** h1 "Trackers" + "Track offer letters and candidate profiles through the recruitment lifecycle." — right: "Export" btn-ghost · "Add Entry" btn-primary (→ `modal-13-add-tracker.html`)

**Tabs:** Offer Tracking (active) · Profile Tracking (→ `trackers-profile-tab.html`)

**Filter bar:** search ("Search by candidate or company...") · "All Stages" select · "All Companies" select · "This Month" select

**Summary pill row (5 pills, flex wrap, gap 10px):**
- Blue dot "Offer Sent: **8**"
- Amber dot "Negotiating: **3**"
- Green dot "Accepted: **5**"
- Red dot "Declined: **2**"
- Navy dot "Joined: **4**"

**Table inside card** — columns: Candidate · Job Description · Company · CTC Offered · Offer Date · DOJ · Stage · Partner · Actions

Rows (5 shown of 22):

| Candidate | JD | Company | CTC | Offer Date | DOJ | Stage | Partner |
|-----------|-----|---------|-----|-----------|-----|-------|---------|
| SM (gradient) Sneha Mehta | Product Manager | Nexus Product Labs | ₹28L PA | Apr 19, 2025 | May 12, 2025 | Negotiating (amber) | InnoRecruit |
| PR (blue grad) Priya Ramesh | Senior Frontend Dev | TechCorp India | ₹24L PA | Apr 20, 2025 | May 5, 2025 | Accepted (green) | TalentBridge |
| KN (indigo/orange) Kavya Nair | React Native Dev | AppFusion Digital | ₹18L PA | Apr 18, 2025 | May 1, 2025 | Offer Sent (blue) | InnoRecruit |
| AJ (red grad) Aryan Joshi | Data Engineer | DataSynth Analytics | ₹22L PA | Apr 10, 2025 | — | Declined (red) | TalentBridge |
| RS (green grad) Rahul Sharma | Backend Developer | TechCorp India | ₹20L PA | Apr 5, 2025 | Apr 28, 2025 | Joined (navy) | HireEdge |

Row actions: View btn-ghost-xs · Update btn-ghost-xs (Declined row: View only)  
Footer: "Showing 5 of 22 entries" · pagination: prev · 1 (active) · 2 · 3 · next

---

### `trackers-profile-tab.html` — Trackers: Profile Tracking Tab

Same shell as `11-trackers.html` but **Profile Tracking** tab is active.

**Summary pills (5):** Submitted: **48** (blue) · Shortlisted: **19** (green) · Interview: **11** (indigo) · Offers Out: **6** (amber) · Rejected: **9** (red)

**Table columns:** checkbox · Candidate · JD / Role · Company · Partner · Submitted · Feedback · Stage · Actions (View / Update)

Sample rows (5):
- Priya Ramesh / Senior Frontend Dev / TechCorp India / TalentBridge / Apr 14 / "Strong match, moving forward" / Shortlisted (green)
- Sneha Mehta / Product Manager / Nexus Product Labs / InnoRecruit / Apr 10 / "Excellent communication" / Interview (blue)
- Amit Kumar / Data Engineer / DataSynth Analytics / TalentBridge / Apr 18 / "Good technical skills" / Submitted (grey)
- Kavya Nair / React Native Dev / AppFusion Digital / InnoRecruit / Apr 8 / "Outstanding portfolio" / Offer Stage (amber)
- Rohan Verma / DevOps Engineer / CloudBase Systems / HireEdge / Apr 16 / "Not a culture fit" / Rejected (red)

---

### `12-master-data.html` — Master Data

**Active nav:** Master Data  
**Header:** breadcrumb "DeUS ATS / Master Data", title "Master Data"

**Scrollable tabs (overflow-x auto):** Industries (active) · Currencies · Designations · (and more)

**Two-column card grid below tabs:**

Each card (`master-table-card`): header with title + entry count + "Export" link → table inside → inline-add row at bottom

Cards:
1. **Industries** — table: Name / Code / Actions — inline-add: "Industry name" input + "Code" input (80px) + Add btn
2. **Designations** — 12 entries — table: Name / Level — inline-add: "Designation name" + "Level" input
3. **Currencies** — 6 entries — table: Currency Name / Symbol / Rate — inline-add: "Currency name" + "Symbol" (70px)
4. **Departments** — 7 entries — inline-add: "Department name" input + Add btn-primary

---

### `13-admin-hub.html` — Admin Hub

**Active nav:** Admin Hub  
**Header:** breadcrumb "DeUS ATS / Admin Hub", title "Admin Hub" — right side shows "System Operational" badge-success badge-dot  
**Page header:** h1 "Admin Hub" + "System health, active users, and administrative controls. Admin access only." — right: "Refresh" btn-ghost btn-sm (refresh icon)

**Two-column grid (`grid-template-columns: 2fr 1fr`, `gap: 16px`):**

**Left — "Active Users" card** + "Currently logged in — last activity" + "View All" btn-ghost btn-sm:  
Table: User (avatar + name + email) · Module (last visited) · Time · Status

Sample rows:
- Arjun Rao / Admin Hub / 9:00 AM / Online (badge-success)
- (additional users with various module visits and online/away status)

**Right column (stacked cards):**

"System Metrics" card:
- CPU Usage: **78%** (amber label) + progress bar (78% amber fill)
- Memory: **64%** + progress bar
- AI Queue: **3 jobs** (badge-info)
- Last Backup: "Today, 2:00 AM" (green)

"Quick Actions" card (btn-ghost full-width, left-aligned, each with navy icon):
- Restart LLM Service (refresh icon)
- Download System Logs (download icon)

---

### `14-user-management.html` — User Management

**Active nav:** User Management  
**Header:** breadcrumb "DeUS ATS / User Management", title "User Management"  
**Page header:** h1 "User Management" + "Manage team members, roles, and permissions across your DeUS ATS instance." — right: "Export" btn-ghost · "Invite User" btn-primary (user-plus icon, → `modal-10-invite-user.html`)

**KPI strip (6 kpi-cards, flex, gap 14px, margin-bottom 20px, `flex: 1` each, padding 16px):**
Total Users **12** · Active **9** (green) · Inactive **3** (muted) · Admins **2** (indigo) · Recruiters **7** (blue) · Pending Invites **3** (amber)

**Filter bar:** search ("Search by name or email...") · "All Roles" select · "All Status" select

**Table inside card** — columns: checkbox · User (avatar 34×34 + name + email) · Role (badge) · Status (badge) · Last Login · Joined · Actions

Rows (7 shown of 12):

| Avatar | Name / Email | Role | Status | Last Login | Actions |
|--------|-------------|------|--------|-----------|---------|
| AR (gradient) | Arjun Rao / arjun.rao@deus.com | badge-error Administrator | Active (green) | Just now | Edit Role · "You" (muted ghost) |
| SK (purple gradient) | Sunita Krishnan / sunita.k@deus.com | badge-error Administrator | Active | 1 hour ago | Edit Role · Delete |
| RK (blue gradient) | Rekha Kumar / rekha.kumar@deus.com | badge-navy HR Manager | Active | 30 min ago | Edit Role · Delete |
| PS (indigo/orange) | Pradeep Singh / pradeep.s@deus.com | badge-info Recruiter | Active | Today 10:02 AM | Edit Role · Delete |
| NP (green gradient) | Nandita Pillai / nandita.p@deus.com | badge-info Recruiter | Active | Today 10:30 AM | Edit Role · Delete |
| VT (grey border avatar) | Vikram Tiwari / vikram.t@deus.com | badge-neutral Viewer | badge-neutral Inactive | 2 weeks ago | Edit Role · Delete |
| ? (dashed circle) | anita.s@deus.com / "Invite pending" (italic muted) | badge-info Recruiter | badge-warning Pending | — | Resend · Revoke |

Footer: "Showing 7 of 12 users" · pagination: **1** · 2

---

### `15-jd-detail.html` — JD Detail

**Active nav:** Job Descriptions  
**Header:** breadcrumb "Job Descriptions / Senior Frontend Developer", title "Job Description Detail" — right: "← Back to JDs" btn-ghost btn-sm · "Edit" btn-ghost btn-sm · "Upload CV" btn-primary btn-sm · avatar AR

**Hero banner** (`background: linear-gradient(135deg, #1B2B4B, #243a63)`, `border-radius: 14px`, `padding: 24px 28px`, `margin-bottom: 20px`):  
- Two decorative blurred circles (indigo and orange, absolute positioned)
- Left: badge-success badge-dot "Active" (mb 10px) + "Senior Frontend Developer" (26px 900 white) + meta row (75% opacity): TechCorp India · Bangalore · 5–8 Years · ₹18L–₹28L
- Right: "32" (36px 900 white) + "CVs Received" (12px, 60% opacity)

**Two-column layout (`grid-template-columns: 1fr 380px`, `gap: 16px`):**

**Left column:**

Card 1 — "Job Description":
- **Role Overview** (section-title): 2 paragraphs about TechCorp India, senior frontend role, responsibilities
- **Key Responsibilities** (section-title): 6 bullet points (6×6 indigo dot bullets):
  - Lead frontend architecture decisions with React + TypeScript
  - Collaborate with UX designers, pixel-perfect responsive interfaces
  - Mentor junior developers, conduct code reviews
  - Optimize performance, cross-browser compatibility
  - Integrate with RESTful APIs and GraphQL endpoints
  - Write unit and integration tests
- **Required Skills** (section-title): tag chips — React 18+ · TypeScript · Node.js · GraphQL · Tailwind CSS · Jest · Webpack · Git · REST APIs · Performance Optimization
- **Nice to Have** (section-title): faded tag chips — Next.js · AWS · Docker · Storybook · Figma

Card 2 — "Matched Candidates" + "Ranked by AI match score" + "Upload CV" btn-primary btn-sm:  
Table: Candidate · Experience · Match Score (score-pill + mini progress-bar) · Key Skills (tags) · Stage · Actions (View / Resume)

| Candidate | Exp | Score | Skills | Stage |
|-----------|-----|-------|--------|-------|
| PR Priya Ramesh | 6.5 yrs | **89%** high | React, TypeScript, +5 | Shortlisted (green) |
| MS (blue grad) Mihir Shah | 5 yrs | **82%** high | React, Node.js, +4 | Interview (blue) |
| AV (indigo/orange) Ananya Verma | 7 yrs | **71%** mid | Vue.js, React, +3 | Screening (amber) |

Footer: "View all 32 candidates →" (indigo link)

**Right column (3 stacked cards):**

Card 1 — "Quick Stats" (5 rows, each with label + bold value, border-bottom between):  
Total CVs **32** · Avg Match Score **73%** (green) · Shortlisted **8** · In Interview **4** · Offer Stage **1**

Card 2 — "JD Details" (5 items with uppercase muted label + value below):  
Department: "Engineering — Frontend"  
Hiring Manager: avatar RK (24×24) + "Rajan Krishnamurthy"  
Employment Type: "Full-time · Permanent"  
Posted Date: "April 10, 2025"  
Mapped Partners: badge-navy "TalentBridge" · badge-navy "InnoRecruit" · "+ Add" btn-ghost (2px 8px padding)

Card 3 — Actions (4 full-width stacked buttons):  
- Upload New CV — btn-primary, centered (upload icon)
- Edit Job Description — btn-ghost, centered (pencil icon)
- Export Report — btn-ghost, centered (download icon)
- Close Job Description — btn-danger, centered (X icon, → `modal-16-close-jd-confirm.html`)

---

## 5. Modal Screens

Each modal file: modal shown **fully open** over a dimmed parent stub (`opacity: 0.35`, `pointer-events: none`). Modal is centered via `.modal-overlay`.

---

### `modal-01-create-jd.html` — Create Job Description

**Width:** modal-wide (640px)  
**Header:** "Create Job Description" + "Fill in the details to post a new job opening" (12.5px muted)  
**Step tabs (3):** "1 Basics" (active, indigo underline) · "2 Description" · "3 Skills & Files"

**Step 1 — Basics fields:**
- Job Title * (pre-filled: "Senior Frontend Developer")
- Department select (Engineering selected)
- Company / Customer select (TechCorp India Pvt Ltd selected)
- Location (pre-filled: "Bangalore, India")
- Experience Range (pre-filled: "5–8 Years")
- Salary Range (pre-filled: "₹18L – ₹28L PA")
- Employment Type select (Full-time)
- Priority select (High)

**Footer:** Cancel btn-ghost · Save Draft btn-ghost · **Publish JD** btn-primary (checkmark icon)

---

### `modal-02-upload-jd.html` — Upload JD Document

**Header:** "Upload Job Description"  
**Content:**
- AI Extract toggle (ON, right-aligned in header area)
- File preview chip: PDF icon + "Senior_Frontend_JD_TechCorp.pdf" + "2.4 MB" + green checkmark + × remove btn
- Drop zone: upload icon + "Drop another PDF or DOCX here, or **browse**" (indigo link)
- "Extract with AI" toggle (ON, with description: "Automatically detect job title, skills, salary and more")
- Extraction progress: label "Extracting fields…" + progress-bar at 68% + animated shimmer
- Green "Extraction Complete" panel: "✓ 7 fields detected" + field list (Job Title, Company, Location, Experience, Salary, Skills ×6, Requirements list)

**Footer:** Cancel · **Extract & Create JD** btn-primary

---

### `modal-03-upload-cv.html` — Upload Resume

**Header:** "Upload Resume / CV"  
**Fields:**
- Select Job Description dropdown (Senior Frontend Developer — TechCorp India selected)
- Candidate Name (Arjun Mehta)
- Email (arjun.mehta@gmail.com) · Phone (+91 98765 43210) — 2-col
- Current Location (Bangalore, India) · Years of Experience (6) — 2-col
- Current Designation (Senior Software Engineer)
- File drop zone: shows "Arjun_Mehta_Resume.pdf" chip (1.8MB, × remove)
- "Extract & Score with AI" toggle (ON)

**Footer:** Cancel · **Upload & Analyze** btn-primary

---

### `modal-04-candidate-detail.html` — Candidate Detail

**Style:** fixed right panel (520px wide, full height), shown open. Dimmed main content behind.

**Top section:**
- Avatar 60×60px gradient circle, initials "AM"
- "Arjun Mehta" (18px 800)
- "Senior Software Engineer" (13.5px muted)
- "TalentBridge" badge-navy

**Score ring** (SVG circle, 80×80px area):
- Outer track circle, inner filled arc (stroke-dasharray proportional to 80/100)
- Green stroke for 80%
- Center: "80" (22px 800) + "Match Score" (10px muted)

**Pipeline stepper** (horizontal, 5 steps):  
Applied ✓ (completed, navy bg) → Screened ✓ (completed) → Interview ● (current, indigo highlight) → Offer ○ (future, grey) → Hired ○

**Contact info grid (2 columns):**  
Email / Phone / Location / Experience / Current CTC / Notice Period — each: muted label + value

**Linked JD chip:** "Senior Frontend Developer" with "TechCorp India" subtext inside badge-navy

**Skills:** tag chips — React 18 · TypeScript · Node.js · GraphQL · Tailwind CSS · Jest · REST APIs · Git

**Notes textarea** (pre-filled): "Strong React background, has worked on high-traffic applications. Good communication skills. Recommended for technical round."

**Activity timeline** (4 items, colored dot + title + timestamp):
- Indigo dot — "CV Uploaded" — Apr 21, 9:14 AM
- Green dot — "AI Scored: 80%" — Apr 21, 9:15 AM
- Blue dot — "Stage moved to Interview" — Apr 20, 3:30 PM
- Grey dot — "Note added by Rekha Kumar" — Apr 19, 11:00 AM

**Footer:** Close btn-ghost · Move Stage btn-ghost · Schedule Interview btn-primary

---

### `modal-05-edit-candidate.html` — Edit Candidate

**Header:** "Edit Candidate"  
**Tabs:** Personal · Professional (active) · Recruitment  
**Professional tab fields (2-col grids):**
- Current Designation · Current Company
- Total Experience (years · months) — 2-col
- Current CTC · Expected CTC — 2-col
- Notice Period select · Source select (Partner/Job Board/Referral/Direct)

**Footer:** Cancel · **Save Changes** btn-primary

---

### `modal-06-add-company.html` — Add Company

**Header:** "Add Company"  
**Fields:** Company Name · Industry select · Company Type select (Client/Prospect/Partner) · Website · Company Size select · City · State · Country · Account Manager select · Notes textarea  
**Footer:** Cancel · **Add Company** btn-primary

---

### `modal-07-add-office.html` — Add Office

**Header:** "Add Office" + parent context chip (e.g. "TechCorp India Pvt Ltd" badge-navy)  
**Fields:** Office Name · Address Line 1 · Address Line 2 · City / State / Pincode (3-col) · Country · Office Phone  
**Footer:** Cancel · **Add Office** btn-primary

---

### `modal-08-add-contact.html` — Add Contact

**Header:** "Add Contact" + breadcrumb context "TechCorp India › Bangalore HQ"  
**Fields:** Salutation select / First Name / Last Name (3-col) · Designation · Email · Phone · "Mark as Primary Contact" toggle  
**Footer:** Cancel · **Add Contact** btn-primary

---

### `modal-09-add-partner.html` — Add Partner

**Header:** "Add Partner"  
**Partner type selector — 3 horizontal cards:**
- Agency (selected — indigo border, indigo tint bg, radio checked)
- Executive Search
- Staffing
(Each has icon, name, short description)

**Fields:** Company Name · City · Website · Commission % · Payment Terms select · Notes textarea  
**Footer:** Cancel · **Add Partner** btn-primary

---

### `modal-10-invite-user.html` — Invite User

**Header:** "Invite User"  
**Email Address** input  
**Role selector — 4 cards (2×2 grid):**
- Admin — "Full system access, no restrictions"
- HR Manager (selected — indigo border + light indigo bg) — "Manage JDs, candidates, and partners"
- Recruiter — "Upload CVs, update pipeline stages"
- Viewer — "Read-only access to all modules"

**Optional Message** textarea  
**Footer:** Cancel · **Send Invitation** btn-primary

---

### `modal-11-edit-role.html` — Edit Role

**Header:** "Edit User Role"  
**User context card:** avatar PS + "Priya Sharma" + "priya.sharma@deustech.com" + current "HR Manager" badge-navy  
**Role radio options (4, vertical):** Admin · HR Manager (currently selected) · Recruiter · Viewer — each with radio + label + description  
**Info note:** "Changes take effect immediately after saving."  
**Footer:** Cancel · **Save Changes** btn-primary

---

### `modal-12-create-template.html` — Create Template

**Header:** "Create Template"  
**Fields:**
- Template Name (pre-filled: "Senior Engineer Offer Letter")
- Template Type select (Offer Letter selected)
- Department select
- Description textarea
- File upload drop zone (shows "Offer_Letter_v3.docx" chip)
- Published/Draft toggle (Published ON)

**Footer:** Cancel · **Create Template** btn-primary

---

### `modal-13-add-tracker.html` — Add Tracker Entry

**Header:** "Add Tracker Entry"  
**Fields:**
- Select Candidate dropdown (Kavya Nair selected)
- Select Job Description dropdown (React Native Developer — AppFusion Digital selected)
- Company (auto-filled: "AppFusion Digital", read-only appearance)
- Partner select (InnoRecruit)
- CTC Offered (₹18,00,000)
- Offer Date (2025-04-22) · Expected DOJ (2025-05-15) — 2-col
- Tracker Stage select (Offer Sent)
- Notes textarea

**Footer:** Cancel · **Add Entry** btn-primary

---

### `modal-14-map-partners.html` — Map Partners to JD

**Header:** "Map Partners to JD"  
**Context sub-header:** "Senior Frontend Developer — TechCorp India" (badge chip)  
**Search input:** "Search partners..."  
**Scrollable partner list with checkboxes:**
- ✅ TalentBridge — Agency — Mumbai — "Already mapped" (green badge)
- ✅ InnoRecruit — Executive Search — Bangalore — "Already mapped" (green badge)
- ☐ HireEdge — Staffing — Delhi
- ☐ PeakTalent Solutions — Agency — Hyderabad
- ☐ NexusHire — Executive Search — Chennai

**Footer:** "2 of 5 selected" count + Cancel · **Save Mapping** btn-primary

---

### `modal-15-delete-confirm.html` — Delete Confirmation

**Width:** 480px (not wide)  
**Content (centered):**
- Large circle icon (pink/red tint bg, red trash SVG)
- "Delete this job description?" (18px 800)
- Item name chip (navy tint bg): "Senior Frontend Developer — TechCorp India"
- Warning box (red-tint bg, red border): "This action cannot be undone. The following will also be removed:"
  - 12 candidate applications
  - All uploaded CVs will be unlinked
  - Partner mappings will be removed

**Footer:** Cancel btn-ghost · **Yes, Delete** btn-danger

---

### `modal-16-close-jd-confirm.html` — Close JD Confirmation

**Width:** 480px  
**Content (centered):**
- Amber warning icon circle
- "Close this job description?" (18px 800)
- Item name chip: "Senior Frontend Developer — TechCorp India"
- Consequences (3 items with icons):
  - Red X icon — "No new CVs can be uploaded to this JD"
  - Green check icon — "Existing candidates are preserved in the pipeline"
  - Blue info icon — "Status changes to 'Closed' — can be reopened anytime"

**Footer:** Cancel btn-ghost · **Close JD** amber/warning styled btn

---

### `modal-17-template-preview.html` — Template Preview

**Width:** 760px modal-wide  
**Header:** "Template Preview" + "Offer_Letter_v3.docx" file chip (DOCX icon + filename)

**Document area:** `#F1F5F9` background, white A4 page (595px wide, centered, `box-shadow`, `border-radius: 4px`):
- DeUS logo (small) + company address (top right of doc)
- Date: April 22, 2025
- "OFFER OF EMPLOYMENT" (centered, bold, uppercase)
- "Dear `{{CANDIDATE_NAME}}`," — placeholder highlighted amber (`rgba(245,158,11,0.15)` bg, amber text)
- Body paragraphs with highlighted placeholders: `{{POSITION}}`, `{{START_DATE}}`, `{{CTC_AMOUNT}}`, `{{REPORTING_MANAGER}}`
- Signature block: two lines (company signatory + date)
- Page counter: "1 of 2" (muted, bottom-right)

**Footer:** Close Preview btn-ghost · **Download** btn-primary

---

### `modal-18-manage-company.html` — Manage Company

**Header:** "Manage Company"  
**Context strip:** company avatar "TC" + "TechCorp India Pvt Ltd" + meta ("IT Services · Bangalore, India · Est. 2012") + stat chips for **3 Offices**, **12 Contacts**, **4 Active JDs**  
**Mode tabs:** use the same line-tab pattern as the rest of the system: Company Details (active) · Offices (3) · Contacts (12)  
**Guidance note:** Explain that quick edits are intentionally removed from the browse state and all master-data maintenance happens through this governed flow  
**Form content:** Reuse company detail fields from Add Company, but prefilled for editing, plus relationship status and account owner  
**Footer:** `Archive Company` danger btn · `Cancel` btn-ghost · **Save Changes** btn-primary

---

### `modal-19-manage-partner.html` — Manage Partner

**Header:** "Manage Partner"  
**Context strip:** partner avatar "TB" + "TalentBridge Consulting" + meta ("Recruitment Agency · Pan India · Since 2018") + stat chips for **18 Candidates Sent**, **6 Placed**, **3 Active JD Mappings**  
**Mode tabs:** use the same line-tab pattern as the rest of the system: Partner Details (active) · Offices (2) · Contacts (5)  
**Guidance note:** Explain that partner master data is maintained here, while JD mapping remains an operational action on the partner profile  
**Form content:** Reuse partner detail fields from Add Partner, but prefilled for editing and keeping the hiring model cards  
**Footer:** `Archive Partner` danger btn · `Cancel` btn-ghost · **Save Changes** btn-primary

---

## 6. Dropdown & Panel Screens

---

### `dropdown-01-notifications.html` — Notifications Panel

**Layout:** fixed right panel (380px wide, full height), slides from right. Dimmed page behind.

**Panel header:** "Notifications" (16px 700) + "Mark all as read" (indigo link, 12px) + × close btn

**6 notification items** (flex row: colored dot/icon · content · timestamp · unread red dot):
1. 🔴 unread — avatar PR (gradient) · **Priya Ramesh shortlisted** for Senior Frontend Dev · "TalentBridge · 2 hours ago"
2. 🔴 unread — upload icon · **New JD uploaded**: React Native Developer · "System · 4 hours ago"
3. 🔴 unread — avatar KN · **Offer letter sent** to Kavya Nair · "InnoRecruit · Yesterday 3:42 PM"
4. 🔴 unread — warning icon · **JD "DevOps Engineer"** has been open for 30 days (overdue warning) · "System · Yesterday"
5. ○ read — avatar AK · Amit Kumar moved to Technical round · "2 days ago"
6. ○ read — briefcase icon · New partner added: PeakTalent Solutions · "3 days ago"

**Panel footer:** "View all notifications →" centered indigo link

---

### `dropdown-02-profile-menu.html` — Profile Menu

**Layout:** 230px dropdown positioned top-right, below header avatar. Dimmed page behind.

**Top user chip:** avatar AR (gradient, 40×40px) + "Arjun Rao" (13px 600) + "HR Manager" (11px muted)

Divider

**Menu items** (each: icon + label, `9px 14px` padding):
- My Profile (user icon)
- Settings (settings icon)
- Help & Support (help-circle icon)
- What's New (star icon) + "New" badge-info (10px, right-aligned)

Divider

- Sign Out (log-out icon, `var(--error)` red text)

---

### `dropdown-03-more-actions.html` — Row More Actions Menu

**Layout:** 220px dropdown, positioned adjacent to a table row. Adjacent stage submenu also shown.

**Main menu:**
- View Details (eye icon)
- Edit (pencil icon)
- Download Resume (download icon)
- Move Stage → (chevron-right icon) — this item is **hovered** (surface-2 bg)

Divider

- Reject (warning icon)
- Delete (trash icon, red danger text)

**Stage submenu (180px, shown to the right of "Move Stage"):**
- Applied (grey)
- Screening (grey)
- Interview ✓ (current stage, navy checkmark)
- Technical (grey)
- Offer Stage (grey)

Divider

- Rejected (red text)

---

## 7. Empty State Screens

Each is a full authenticated page (sidebar + header + main content showing zero-data state).

---

### `empty-01-jd.html` — No Job Descriptions

Full shell, main area centered:
- Large circle (indigo-tint bg, 80px) with document SVG icon
- "No job descriptions yet" (18px 700)
- "Start by creating your first JD or uploading an existing document." (13px muted, max-width 300px centered)
- Two CTA buttons: "Upload JD" btn-ghost · "Create your first JD" btn-primary
- 3 feature tip cards below (horizontal flex): "AI-powered extraction" · "Smart CV matching" · "Partner sourcing" — each with small icon, title, 1-line description

---

### `empty-02-candidates.html` — No Candidates / No Results

Full shell, filter bar visible with active filter chips: "Stage: Shortlisted ×" · "Last 7 days ×" · "Clear All Filters" indigo link

Table structure visible but empty state inside table body:
- Search/empty icon (large, muted)
- "No results for 'react developer'" (15px 700)
- "Try adjusting your filters or search terms." (13px muted)
- Two CTAs: "Clear All Filters" btn-ghost · "Upload Resume" btn-primary

---

### `empty-03-templates.html` — No Templates

Full shell, main area:
- "No templates created yet" (18px 700)
- 4 dashed-border cards in a row (template type starters):
  - Offer Letter (document icon)
  - Job Description (briefcase icon)
  - Email Template (mail icon)
  - Feedback Form (clipboard icon)
  - Each has: icon + type name + "Create" btn-ghost

---

## 8. Global Feedback Screens

---

### `toast-notifications.html` — Toast Reference Sheet

App shell behind (dimmed, 45% opacity). All 4 toast variants stacked `position: fixed; top: 20px; right: 20px`, `flex-direction: column; gap: 10px`.

Each toast: `min-width: 340px; max-width: 420px`, `border-radius: 14px`, `border: 1px solid`, `box-shadow: shadow-md`, with progress bar at bottom (absolute, 3px tall, animates width from 100% → 0%).

**1. Success toast** (`#F0FDF4` bg, `#A7F3D0` border):  
Green check-circle icon · "JD published successfully" (13.5px 700, `#065F46`) · "'Senior Frontend Developer — TechCorp India' is now live and accepting CVs" (12.5px `#047857`) · × close · green progress bar (4s shrink)

**2. Warning toast** (`#FFFBEB` bg, `#FDE68A` border):  
Amber triangle icon · "Unsaved changes" (700, `#92400E`) · "You have unsaved edits to 'Data Engineer JD'. Click anywhere to continue or **save now**" · × close · amber progress bar (8s)

**3. Error toast** (`#FEF2F2` bg, `#FCA5A5` border):  
Red X-circle icon · "Upload failed — file too large" (700, `#991B1B`) · "The file exceeds the 10 MB limit. Please compress the PDF and try again. Max size: 10 MB" · × close · red progress bar (5s)

**4. Info toast** (`#EFF6FF` bg, `#BFDBFE` border):  
Blue info-circle icon + spinning gear icon (CSS `animation: spin 1s linear infinite`) · "Resume extraction in progress…" (700, `#1E40AF`) · "AI is parsing 'Arjun_Mehta_Resume.pdf' and matching it against Senior Frontend Developer JD" · mini progress bar inside body (62% fill, `rgba(37,99,235,0.15)` track, `#2563EB` fill) · × close · blue progress bar (infinite, 999s)

---

## 9. Interaction Model

Navigation is pure HTML — every button does `location.href = 'target.html'`. No SPA, no JS framework.  
All wiring lives in `_interactions.js` (included before `</body>` in every HTML file via `<script src="_interactions.js"></script>`).  
Cancel / Close buttons inside modal files call `history.back()`.

Bell icon (any page) → `dropdown-01-notifications.html`  
Avatar (any page) → `dropdown-02-profile-menu.html`

---

## 10. File Naming Convention

```
01–03               Auth screens (login, signup, forgot password)
04–15               Core app screens (dashboard through JD detail)
modal-01–19         Modal overlays (each shown fully open)
dropdown-01–03      Panels and context menus
trackers-*          Tab content variants
empty-01–03         Empty / zero-data states
login-error.html    Auth error state
toast-notifications.html  Global feedback reference
index.html          Hub — links to all 44 screens
_tokens.css         Design system (all CSS variables and components)
_interactions.js    Button wiring (all page navigation)
```

---

## 11. Running Locally

```bash
cd ui-mockups
node serve.js    # → http://localhost:3333
```

Open `http://localhost:3333/index.html` to see the hub with all 44 screens linked.
