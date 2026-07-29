# Plan: Footer CTA Strip Component

<!-- plan-metadata
status: in_progress
created: 2026-07-27
updated: 2026-07-27
project: dr-olatoye-site
project_path: C:\Users\User\Desktop\Dr Olatoye\dr-olatoye-site
tasks_total: 4
tasks_completed: 0
-->

## Overview

Build the CTA strip (dark navy blue bottom bar) for the Dr. Olatoye site footer. This is the first section of a multi-part footer. The component is a full-width horizontal bar split into two sides: left (rocket icon + CTA text linking to WhatsApp) and right (permanent link with globe icon). It stacks vertically on mobile.

## Confidence Gate

| Dimension | Score | Notes |
|-----------|-------|-------|
| Scope | 2 | Single component, single section, bounded |
| Acceptance Criteria | 2 | Exact colors, text, layout, and breakpoints specified |
| Constraints | 2 | React 19, Vite 8, Tailwind v4 via `@tailwindcss/vite` |
| Architecture Fit | 2 | One component file, simple flex layout, no new deps |
| Dependencies | 2 | Zero new dependencies needed |
| Edge Cases | 2 | Mobile stacking, text wrapping, link target behavior |

All dimensions scored 2. Proceeding.

## File Structure

```
src/
  components/
    Footer.jsx          (CREATE - CTA strip component)
  App.jsx               (MODIFY - import and render Footer)
  index.css             (NO CHANGE - Tailwind v4 import already present)
```

## Risk Assessment

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| WhatsApp links may change | Low | Low | Extract to constants at top of file for easy updates |
| Emoji rendering varies across OS | Low | Low | Use inline SVG for globe; rocket emoji is universally supported |
| Text overflow on narrow screens | Medium | Low | Use `break-words` and responsive text sizing |

---

## Task 1: Create the Footer Component

**Covers:** CTA strip UI, layout, responsive behavior, WhatsApp links

**Files:**
- Create: `src/components/Footer.jsx`

- [ ] **Step 1: Create the component file with full CTA strip implementation**

Create `src/components/Footer.jsx` with this exact content:

```jsx
const WHATSAPP_PRIMARY = "https://wa.me/2348054104962";
const WHATSAPP_SECONDARY = "https://wa.me/2347032288611";
const PERMANENT_LINK = "www.DrOlatoye.com";

function GlobeIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block w-4 h-4 mr-1 align-middle"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="w-full">
      {/* CTA Strip */}
      <div className="bg-[#02254b] px-4 py-8 sm:px-8 sm:py-10">
        <div className="mx-auto max-w-6xl flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-12">
          {/* Left side: Rocket + CTA */}
          <div className="flex-1 text-center md:text-left">
            <a
              href={WHATSAPP_PRIMARY}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-block"
            >
              <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                <span className="text-3xl" role="img" aria-label="Rocket">
                  🚀
                </span>
                <h3 className="text-lg font-bold text-white sm:text-xl lg:text-2xl">
                  READY TO TAKE YOUR SCHOOL TO THE NEXT LEVEL?
                </h3>
              </div>
              <p className="text-sm text-blue-200 sm:text-base">
                Click the WhatsApp Button Now and Let&apos;s Talk!
              </p>
            </a>
          </div>

          {/* Right side: Permanent Link */}
          <div className="flex-1 text-center md:text-left">
            <div className="inline-block">
              <p className="text-xs font-medium tracking-wider text-blue-300 uppercase mb-1">
                Your Permanent Link
              </p>
              <a
                href={`https://${PERMANENT_LINK}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xl font-bold text-yellow-400 transition-colors hover:text-yellow-300 sm:text-2xl"
              >
                <GlobeIcon />
                {PERMANENT_LINK}
              </a>
              <p className="text-xs text-blue-300 mt-1 sm:text-sm">
                Save this link. Share it anywhere. Anytime.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Verify the file was created correctly**

Run: Check that `src/components/Footer.jsx` exists and contains the component.

---

## Task 2: Update App.jsx to Render Footer

**Covers:** Integrate Footer into the app

**Files:**
- Modify: `src/App.jsx`

- [ ] **Step 1: Import and render the Footer component**

Replace the entire content of `src/App.jsx` with:

```jsx
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <h1 className="text-3xl font-bold text-center pt-10">Dr. Olatoye Site</h1>

      {/* Footer pushed to bottom */}
      <div className="mt-auto">
        <Footer />
      </div>
    </div>
  );
}

export default App;
```

Note: The parent `div` has `min-h-screen` but no `flex flex-col`, so the footer sits naturally after the content. As we add more sections, we can wrap in a flex column layout to pin the footer to the bottom. For now, the CTA strip is always visible since the page content is minimal.

- [ ] **Step 2: Verify the import is correct**

Confirm `src/App.jsx` imports `Footer` from `./components/Footer` and renders it inside the page.

---

## Task 3: Start Dev Server and Verify

**Covers:** Visual verification of the CTA strip

- [ ] **Step 1: Start the dev server**

Run from the project root:
```bash
npm run dev
```

- [ ] **Step 2: Open in browser and check desktop layout**

Navigate to `http://localhost:5173`. Verify:
- Dark navy blue (#02254b) full-width bar at the bottom
- Left side: rocket emoji + bold white headline + lighter subtitle
- Right side: "YOUR PERMANENT LINK" label, yellow "www.DrOlatoye.com" with globe icon, small caption below
- Both sides horizontally aligned with space between them
- WhatsApp link on the CTA text opens in a new tab
- Globe URL opens in a new tab

- [ ] **Step 3: Test mobile responsive layout**

Resize browser to 375px width (or use Chrome DevTools device toolbar):
- Left and right sides stack vertically (rocket section on top, link section below)
- Text is centered on mobile
- Font sizes reduce appropriately
- Nothing overflows or gets clipped

- [ ] **Step 4: Verify no console errors**

Check browser DevTools console for any React or Tailwind errors.

---

## Task 4: Lint Check

**Covers:** Code quality

- [ ] **Step 1: Run the linter**

Run from the project root:
```bash
npm run lint
```

Fix any issues reported by oxlint before considering this task complete.

---

## Design Decisions

1. **Inline SVG for Globe icon** - Chose SVG over emoji for the globe because globe emoji renders inconsistently across Windows/macOS/Linux. The rocket emoji is universally recognizable and renders well everywhere.

2. **CSS custom properties NOT needed** - Tailwind's arbitrary value syntax (`bg-[#02254b]`) handles the one-off navy color cleanly. We'll define custom properties in `index.css` later when we have a full design token system.

3. **Single `Footer.jsx` file** - As noted in requirements, we keep the entire footer in one file for now. The CTA strip is the only section. When we add the green section and testimonial section, we can split into sub-components within this file or create separate files under `src/components/footer/`.

4. **WhatsApp link on the entire left side** - The whole left block (rocket + headline + subtitle) is wrapped in an `<a>` tag. This makes the entire area clickable, which is better UX than just the text. The link opens in a new tab with `rel="noopener noreferrer"` for security.

5. **Responsive breakpoints** - Uses `md:` (768px) as the breakpoint for switching from stacked (mobile) to side-by-side (desktop). This matches Tailwind's standard `md` breakpoint which aligns with tablet-width.

6. **`flex-1` on both sides** - Both sides get equal flex basis on desktop. The left side naturally takes more visual weight due to the larger text and emoji, but the 50/50 split keeps things balanced.
