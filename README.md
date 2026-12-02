# Jamal Oladele - Web Development Portfolio

## Homework 8 and capstone draft checks — December 2, 2026

The contact form has four required, explicitly labeled fields. Its submit listener prevents navigation, checks empty values and email format, and displays errors in the page. Typing clears that field's previous error and removes its summary link; submitting again checks the complete value. Keyboard tests covered submission, invalid email, immediate clearing while typing, and corrected valid entries. No message is sent or saved.

Fresh WAVE checks of Home, Projects, and About / Contact reported zero errors and zero contrast errors. Home and About each have one reviewed noscript notice explaining the JavaScript-off behavior. The portfolio draft is live on GitHub Pages and includes working learning-tip and task-list interactions. The optional API-fetch extension is not included in this submission.

## JavaScript interactions (Homework 7 and Milestone 4)

The Home page learning planner uses `querySelector` and `addEventListener` to rotate learning tips, update a styled task preview as you type, and add tasks with `createElement` and `appendChild`. Each task has a keyboard-accessible Remove button. Entries are displayed as text and remain only until the page reloads. The script is in `planner.js`; no inline click handlers are used.

The About / Contact practice form uses `contact.js` to prevent invalid submissions, display linked inline errors, and clear errors as entries are corrected. It validates all four required fields, email format, and message length without alerts or a page reload.

November 27 browser checks covered changing tips, live preview styling, empty-task feedback, adding literal HTML text safely, removing a task with Enter, empty contact fields, invalid email, and corrected valid data. The contact form confirmed that no message was sent or saved; the browser reported no JavaScript errors in those tested states.

A three-page portfolio developed from the original Milestone 1 skeleton and wireframe.

- Live site: https://joladele-pg.github.io/portfolio-site/
- Repository: https://github.com/joladele-pg/portfolio-site
- Pages: Home, Projects/Work, and About/Contact.

## Styling and responsive layout (Milestone 2)

All pages link to `styles.css`. The original wireframe's navy #0f172a, blue #2563eb, off-white #f8fafc, and slate #334155 palette is used throughout, with Poppins headings and Open Sans body text from Google Fonts and system-font fallbacks.

Type selectors (`body`, `h1`), class selectors (`.card`, `.hero`), and ID selectors (`#main-content`, `#contact-form`) are demonstrated. Cards, notes, and the form deliberately use margin, padding, and borders. The spacing scale uses 8, 16, 24, 32, 48, and 64px at the default font size.

Grid arranges cards and split sections; Flexbox arranges navigation/actions. Below 640px content stacks. At 640px cards/form fields use two columns. At 1024px project cards use three columns, the hero splits, and navigation becomes a horizontal header. Chromium checks at 320px, 768px, and 1200px found no horizontal overflow on any page.

## Gestalt principles (Milestone 3)

1. **Proximity:** A project's title, description, skills, and link stay close together within its card; larger spaces separate different projects.
2. **Similarity:** Repeated borders, numbered labels, headings, and skill tags identify cards as comparable project entries and support scanning.
3. **Common region:** Card boundaries, the dark approach panel, and the form fieldset explicitly enclose related information.

## Accessibility improvements and user benefits

- Added a keyboard-visible skip link on all three pages to bypass repeated navigation and focus the main landmark.
- Preserved one h1 per page, a logical h2/h3 outline, English document language, descriptive titles, and named navigation.
- Replaced the placeholder contact address with a clearly described practice form, avoiding an apparently real contact destination that could not reach the owner.
- Added four explicitly labeled text fields, plus fieldset/legend for related radio choices, so assistive technology can identify controls and grouping.
- Added visible inline errors linked with aria-describedby and aria-invalid; a focused error summary links to the affected fields so users can locate and correct problems.
- Added a polite status message and explicit practice-form notice so users know validation succeeded without mistakenly believing a message was delivered.
- Added visible focus outlines, wrapping navigation, fluid containers, and responsive grids for keyboard and narrow-screen access.
- Selected text/background colors meeting calculated WCAG AA normal-text contrast, supporting users with low vision.

These improvements are not claims that the original skeleton generated WAVE errors. The form validates locally; it does not send or store messages.

## Contrast verification

WCAG relative-luminance calculations:

| Text | Background | Ratio |
|---|---|---|
| Navy #0f172a | White #ffffff | 17.85:1 |
| Slate #334155 | Off-white #f8fafc | 9.90:1 |
| Secondary text #475569 | Off-white #f8fafc | 7.24:1 |
| White #ffffff | Button blue #2563eb | 5.17:1 |
| Link blue #1d4ed8 | Pale blue #eff6ff | 6.16:1 |
| Light text #cbd5e1 | Navy #0f172a | 12.02:1 |
| Error red #991b1b | Error background #fff7f7 | 7.87:1 |

## Verification

All three pages passed local file/fragment-link, heading, label/reference, and horizontal-overflow checks. Form tests covered empty submission (four errors and focused summary), invalid email (one targeted error), and valid test data (no errors and an honest practice confirmation). Published-page WAVE and WebAIM Contrast Checker results appear below. Automated scans alone do not establish complete accessibility.

## Files and local use

`index.html`, `projects.html`, and `about.html` are the semantic pages; `styles.css` is the shared design system; `contact.js` implements accessible local validation. `wireframe.png` and `wireframe.svg` preserve the original site plan. Open index.html or serve the directory with a static web server.

## Published-page verification - November 15, 2026

WAVE checks of the published updated pages reported **0 errors and 0 contrast errors**. All 16 text/background pairs also passed normal-text WCAG AA in the official WebAIM Contrast Checker API; the lowest result was 4.93:1. Exact checker responses and source links are saved in [the contrast report](docs/webaim-contrast-checks.json). The earlier calculated ratios above use ordinary rounding; WebAIM displays truncated ratios.

Keyboard activation of the skip link moved focus to main-content. Checks at 320px, 768px, and 1200px found no horizontal overflow. Static link, fragment, heading, and label/reference checks passed. These checks cover the tested states and do not establish complete WCAG conformance.

### WAVE alert review

The styled version initially generated a redundant-link alert because the brand and adjacent Home navigation item had the same destination. The brand is now plain text and Home remains the single navigation link. The contact page retains a reviewed noscript notice explaining the JavaScript-off behavior; that notice is an alert for manual review, not an accessibility error. The default submit button stays disabled until local validation is installed, preventing misleading submission when JavaScript is unavailable.

## Homework 5

[Design critique PDF with annotated screenshots](docs/homework-5-design-critique.pdf)

## Final published WAVE scans

| Page | Errors | Contrast errors | Alerts |
|---|---|---|---|
| Home | 0 | 0 | 0 |
| Projects/Work | 0 | 0 | 0 |
| About/Contact | 0 | 0 | 1 reviewed noscript notice |

[Home scan](docs/evidence/wave-portfolio-home-after.png), [Projects scan](docs/evidence/wave-portfolio-projects-after.png), and [Contact scan](docs/evidence/wave-portfolio-about-after.png). The contact notice explains why the practice button is disabled when JavaScript is unavailable. [Recorded summaries](docs/wave-final-results.json).
