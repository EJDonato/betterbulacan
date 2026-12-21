# Brand and design guideline

Better Bulacan is part of the BetterGov.ph movement, so we use the **[BetterGov.ph design system](https://bettergov.ph/design/overview)** as it is. We don't invent our own colours, fonts or components. When a citizen moves from bettergov.ph to Better Bulacan, the site should look and work the same way.

This page doesn't repeat BetterGov's guidelines. It says how we apply them here. When the two disagree, **BetterGov's guidelines win**. Open an issue so we can fix this page.

| Read on bettergov.ph                                       | For                                                       |
| ---------------------------------------------------------- | --------------------------------------------------------- |
| [Brand guide](https://bettergov.ph/design)                 | The idea behind the look, the logo rules and the voice    |
| [Styles](https://bettergov.ph/design/styles)               | Type scale, colour tokens, layout, links                  |
| [Components](https://bettergov.ph/design/components)       | Button, eyebrow and flag, card, masthead, search and more |
| [Patterns](https://bettergov.ph/design/patterns)           | Finding a service, contact details, directory pages       |
| [Accessibility](https://bettergov.ph/design/accessibility) | What to check by hand on every page                       |

A visual summary is in [brand-board.html](brand-board.html) (open it in a browser) and [brand-board.png](brand-board.png).

## Licences: what we can and can't take

- **Code** (styles, tokens, components) is MIT. We can copy and adapt it. Keep the MIT notice when you copy a file.
- **Written guidelines** are CC BY-NC-ND 4.0. Link to them, don't copy or rewrite their text into this repo.
- **The BetterGov.ph name, logo and the coat of arms** are covered by neither licence. Don't use them.

## Our name

We have no symbol or logo of our own. Our name is set as text:

- **Better Bulacan**: two words, both capitalised, never shortened to "BB" in public text.
- Figtree Bold, in Ink `#0C1B33` on paper, or white on the navy band `#0A44BD`.
- Don't add the provincial seal, any government seal, the BetterGov.ph logo, or a politician's name, face or colour.
- On every page, the footer says we're a community project and not an official government website.

## Colour

We use BetterGov's palette unchanged. Most of every page is white paper. Blue is the only colour for things you can click, and red is only for urgent things.

| Role                 | Token          | Hex       | Use it for                                          |
| -------------------- | -------------- | --------- | --------------------------------------------------- |
| Headings, main text  | ed-ink         | `#0C1B33` | Titles and primary text                             |
| Body text            | ed-ink-2       | `#2B3A55` | Paragraphs                                          |
| Secondary text       | ed-ink-3       | `#252629` | Meta, captions                                      |
| Disabled, decoration | ed-ink-4       | `#8A95AA` | **Never text** (fails contrast)                     |
| Page                 | ed-paper       | `#FFFFFF` | Default background                                  |
| Tinted section       | ed-paper-2     | `#F4F7FC` | Light mastheads, tinted bands                       |
| Deeper tint          | ed-paper-3     | `#E6ECF5` | Wells                                               |
| Lines                | ed-rule        | `#DBE3EF` | Borders and dividers                                |
| Strong lines         | ed-rule-strong | `#9FB2CC` | Emphasised borders                                  |
| Clickable            | ed-navy        | `#0B4FD9` | Links, the primary button, active states            |
| Navy band            | ed-navy-2      | `#0A44BD` | Hero masthead, hover. Always flat, never a gradient |
| Dark navy            | ed-navy-ink    | `#08286E` | Emphasis text, hover surfaces                       |
| Navy tint            | ed-navy-tint   | `#E8EFFF` | Hover tint                                          |
| Urgent               | ed-red         | `#C8102E` | Advisories, emergencies                             |
| Urgent text          | ed-red-ink     | `#8C0A20` | Red text on light backgrounds                       |
| Editorial accent     | ed-sage        | `#4A6B5A` | Rare. Never clickable                               |
| Editorial accent     | ed-gold        | `#B8893A` | Rare. Never clickable, never text                   |
| Success              | success-700    | `#006939` | Confirmations                                       |
| Warning              | warning-500    | `#FFB900` | Warnings, with dark text and an icon                |
| Error                | error-600      | `#B42525` | Errors, destructive actions                         |

Never use colour alone to carry meaning. Add a word or an icon.

## Type

| Face           | Tailwind class  | Job                                                                    | Weights                   |
| -------------- | --------------- | ---------------------------------------------------------------------- | ------------------------- |
| Figtree        | `font-serif-ed` | Page titles, section headings, card titles, big numbers                | Semibold, bold            |
| Inter          | `font-sans-ed`  | Everything people read or use: body, nav, buttons, forms               | Regular, medium, semibold |
| JetBrains Mono | `font-mono-ed`  | Small uppercase labels: eyebrows, flags, table headers, "last checked" | Medium                    |

`font-serif-ed` is BetterGov's name for Figtree, kept from an older version. Figtree isn't a serif.

Sizes follow BetterGov's type scale: display 32–56px, section 24px, sub-heading 18px, lede 18px, body 17px, UI 14px, label 11px.

## Layout

- Full-width bands with a centred container, separated by thin rules. No drop shadows.
- **Square corners.** Cards, buttons and inputs don't get rounded corners.
- 4px spacing grid. Put every page inside the `Container` component, never a hand-written max width. Its gutters are `px-4 md:px-6 xl:px-8`. Its widths are `max-w-page` (94rem, for lists and card grids) and `max-w-page-narrow` (65rem, for reading pages).
- Reading pages (About, a service's steps) stay narrow: about 70 characters per line.

## Tokens and components in code

BetterGov's design system lives in its main repo, [bettergovph/bettergov](https://github.com/bettergovph/bettergov), under the MIT licence:

| What                                                                        | Where in bettergovph/bettergov                                      |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Colour, font and width tokens (`@theme`)                                    | `src/index.css`: `--color-ed-*`, `--font-*-ed`, `--container-page*` |
| Button, Card, Eyebrow, Flag, ArrowLink, BigSearch, SectionHeader, Container | `src/components/v2/ui/`                                             |
| PageMasthead, header, footer                                                | `src/components/v2/layout/`                                         |
| DetailHeader, OfficialsTable                                                | `src/components/v2/directory/`                                      |
| Fonts                                                                       | Google Fonts link in `index.html` (Figtree, Inter, JetBrains Mono)  |

The tokens become Tailwind classes: `bg-ed-paper`, `text-ed-ink`, `border-ed-rule`, `bg-ed-navy`, `font-mono-ed` and so on. Use these classes, never raw hex values.

**Porting a component** (one issue per component or small group):

1. Copy the file from `src/components/v2/` into `src/components/ui/`, with a lowercase, dash-separated name (`Button.tsx` becomes `button.tsx`).
2. Put this at the top of the file:
   `// Adapted from BetterGov.ph (https://github.com/bettergovph/bettergov), MIT License, Copyright (c) 2025-2026 BetterGov.ph contributors.`
3. Make it work in Next.js: `react-router-dom`'s `Link to=` becomes `next/link`'s `Link href=`, and import `cn` from `@/lib/utils`.
4. Keep the classes and variants as they are. If you think one should change, propose it to BetterGov first.

The shadcn/ui `button.tsx` in `src/components/ui/` has rounded corners and the default shadcn colours, so it doesn't match this system. Replace it with BetterGov's Button when we port components. The tokens go into `src/app/globals.css`, in place of the shadcn neutral theme.

### Where BetterGov's code and its guidelines disagree

We checked BetterGov's code against its own published guidelines (December 2026). In these places they disagree. We follow the **guideline**, because that's what was decided on purpose, and we report the gap upstream:

| BetterGov's code                                                                                                                | What we do                                                                                               |
| ------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `--font-sans` is Figtree, so any text without `font-sans-ed` shows in the display face                                          | Set `--font-sans` to Inter, so body text is Inter by default and only headings opt in to `font-serif-ed` |
| BigSearch and other inputs use `placeholder:text-ed-ink-4`, which is 3.0:1 contrast. The guideline says ink-4 is never for text | Use `placeholder:text-ed-ink-3` for placeholder text (example queries are text people need to read)      |
| The old `primary` (#0066EB), `secondary` (orange), `accent` and `gray` scales are still in `@theme` and still used              | Copy only the `ed-*` and status tokens, so there's one working blue                                      |
| Some components use `rounded-lg`                                                                                                | Square corners everywhere, as the guideline says                                                         |
| `Container` gutters are `px-4` (16px), while the guideline says 18px on phones                                                  | Use the code (`px-4 md:px-6 xl:px-8`) until BetterGov settles it                                         |

Two more things to watch:

- **`ed-ink-3` (#252629, "secondary text") is darker than `ed-ink-2` (#2B3A55, body copy).** The contrast is 15.1:1 against 11.4:1, so secondary text ends up stronger than body text. Use the tokens as documented, but don't expect meta text to look lighter.
- **Borders are below 3:1.** `ed-rule` is 1.3:1 and `ed-rule-strong` is 2.2:1 on white. When a border is the only thing that shows something is a control (an input, a clickable card), WCAG 1.4.11 needs 3:1. Make sure clickable cards also have a navy title or arrow link, and inputs have a navy or ink border, as BigSearch does.

## Which BetterGov piece each page uses

| Page                       | Patterns and components                                                                                     |
| -------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Home                       | Hero masthead (navy band), big search, cards for the main sections                                          |
| Provincial Services (list) | Directory listing page: masthead with the count, big search, flat category filters, one card grid           |
| Service detail             | Follow-a-process pattern: who it's for, fee and time first, requirements checklist, numbered steps          |
| Municipalities & Cities    | Directory listing page, with a "City" or "Municipality" flag on each entry                                  |
| LGU profile                | Contact pattern: phone, email, website, address, in that order, each verified, with the date it was checked |
| Transparency               | Directory listing page, with a document-type flag on each entry                                             |
| About                      | Long-form reading page                                                                                      |

The **source and last checked** line on every data page (issue #22) uses the mono label style. Example: `SOURCE · CITIZEN'S CHARTER 2025 · CHECKED 21 DEC 2026`.

## Voice

Follow BetterGov's voice: plain words, short sentences, the answer first, and English and Filipino treated as equals. Write for someone stressed, on a phone, with a slow connection.

## Accessibility

We aim for WCAG 2.2 AA. Following ADR [0002](../adr/0002-checks-run-locally-not-in-ci.md), these checks are done by hand on your computer before a PR, not by tests in the repo:

- Tab through the page with the keyboard only. Can you see where you are and reach everything?
- One `h1` per page, and no skipped heading levels.
- Every form field has a label. Link text says where it goes.
- Check the page at 320px wide and at 200% text size.
- Load it with the browser's network throttled to slow 3G.

## Changing this

Want something BetterGov's system doesn't have? First try to build it from what's there. If it's really needed, open an issue here, and consider proposing it to BetterGov on [GitHub](https://github.com/bettergovph/bettergov/issues) so the whole movement gets it.
