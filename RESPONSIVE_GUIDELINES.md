# Responsive Design Checklist — Dr. Olatoye Site

This checklist captures responsive design lessons learned from real issues hit during this project.
It applies to EVERY new or modified section — do not skip it.

## The Checklist

1. ❌ **NEVER flex-nowrap + min-w-max on a row of items**
   - Unless the row is guaranteed to fit at every screen width.
   - Default to `flex-wrap` or an explicit grid with columns per breakpoint.
   - Why: Content gets clipped or pushed off-screen on tablets otherwise.

2. ❌ **Avoid min-h-[100dvh] or min-h-screen on content sections**
   - Only use on hero sections where full-height is intentional.
   - If you do use it, verify at 768–1024px that content fills the height — otherwise prefer natural content-based height with generous padding (`py-12 lg:py-20`).
   - Why: Creates large empty gaps below content at tablet widths.

3. ✅ **Headings/large text must use responsive text classes**
   - Pattern: `text-2xl sm:text-4xl lg:text-6xl` — never a single fixed size.
   - Why: A single large size dominates or overflows small screens.

4. ✅ **Badges/pills/buttons with text use whitespace-nowrap + w-fit**
   - Prevents awkward multi-line wrapping.
   - Only allow wrapping on very small screens by conscious choice.

5. ✅ **Grids of cards/items need explicit responsive column plan**
   - e.g. `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`
   - Applies to: stats bars, contact info, feature cards, testimonials.
   - Never leave to default wrap behavior.

6. ✅ **Test at ALL target widths before marking responsive "done"**
   - 375px (small mobile)
   - 390px (standard mobile)
   - 768px (tablet portrait)
   - 1024px (tablet landscape / small desktop)
   - 1440px (desktop)

7. ❌ **Check for horizontal overflow at every width**
   - No section should cause the page to scroll horizontally.
   - Spot-check: if a section has fixed-width elements or `min-w-*`, verify at 375px.

8. ✅ **Touch targets ≥ 44px on mobile**
   - Buttons, links, nav items must maintain comfortable tap size even as padding/font-size scales down.

## Breakpoint Reference
| Breakpoint | Tailwind Class | Target Devices |
|------------|---------------|----------------|
| 375px | (base, no prefix) | iPhone SE |
| 390px | (base, no prefix) | iPhone 14/15/16 |
| 640px | sm | Large phones / landscape |
| 768px | md | iPad portrait |
| 1024px | lg | iPad landscape / small laptop |
| 1280px | xl | Desktop |
| 1536px | 2xl | Wide desktop |

## Tailwind v4 Note
This project uses Tailwind v4 via `@tailwindcss/vite` plugin — `@import "tailwindcss"` in CSS.
No `tailwind.config.js`. Standard breakpoint values apply.
