# Design Specification — Five Flavours Cafe (Adapted from Kanchipuram Kaapi)

## 1. Layout & Section Architecture
- **Max-width container**: `1260px` centered with `24px` horizontal padding (`16px` at `<=640px`).
- **Header & Nav Behavior**: Sticky top bar (`position: sticky; top: 0; z-index: 1000;`), solid Rice Cream (`#F4E4BE`) background with a `20px` repeating decorative border strip (`14px` on mobile) at the very top edge and a `3px solid #352018` bottom border. Three-zone flexbox row: circular logo + bold uppercase wordmark (`FIVE FLAVOURS`), 6 uppercase single-line nav links (`Home`, `Story`, `Menu`, `Reviews`, `Gallery`, `Visit Us`) with animated left-origin crimson underline on hover/active, and right action cluster (Instagram icon square button + `Get Directions` primary crimson CTA button; collapses to hamburger toggle + full-width mobile drawer with Hindi sublabels at `<=1060px`).
- **Section Cadence (11 Sections)**:
  1. **Sticky Header** (`.site-header` + `.silk-strip`)
  2. **Hero Poster** (`.hero-section`, `#A32926` crimson with subtle brown halftone dot grid `18px`, `1.15fr / 0.85fr` grid, `padding: 56px 0 72px`) — Hindi kicker, 3-line stacked display headline with yellow shadow accent word, Hindi tagline, subcopy, 2 CTA buttons (`Explore Menu`, `Get Directions`), and right visual frame with rising SVG steam, floating hero SVG illustration, tilted polaroid photo inset (`-5deg`), and rotated green neighbourhood stamp (`4deg`).
  3. **Continuous Marquee Band** (`.marquee-band`, `#352018` coffee brown bg, `#DDA72C` turmeric yellow text, `14px` vertical padding, `28s` linear infinite scroll, pauses on hover).
  4. **Story / About Section** (`.about-section`, `#F4E4BE` cream bg, `1.05fr / 0.95fr` grid, `padding: 84px 0`) — Editorial story copy, 3-column fact strip (`Neighbourhood`, `Vibe`, `Daily Brew`), and right green poster card (`10px 10px 0` shadow) housing the real Google Maps storefront photo, mini illustration strip, and overlapping top-right yellow mandala corner badge.
  5. **Culture / Ambiance Section** (`.culture-section`, `#264B37` forest green bg bounded top/bottom by `20px` decorative strips, `0.9fr / 1.1fr` grid, `padding-block: 76px`) — Left crimson-framed barista/cafe illustration, right mandala badge, 3-line display headline (`CRAFT. CALM. COMFORT.`), narrative copy, and 3 numbered pillar cards (`01`, `02`, `03`) with translucent brown background and `2px solid #DDA72C` borders.
  6. **Menu Highlights Section** (`.menu-section`, `#DDA72C` turmeric yellow bg, `padding: 84px 0`) — Split header (`1.15fr / 0.85fr`), interactive category filter tab row, and 4 full-width asymmetrical showcase bands alternating alignment (`.menu-band` / `.menu-band-reverse`, `330px 1fr` / `1fr 330px`) and surface colors (`cream`, `red`, `green`, `cream`), each with a framed real food photo + overlapping corner SVG icon badge (`88x76px`) + 2-column dashed price list.
  7. **Reviews Section** (`.reviews-section`, `#F4E4BE` cream bg, `padding: 84px 0`) — Split header with `4.4` rating summary box (`6px 6px 0` shadow) and Google Maps CTA, followed by a 3-column equal-height review grid (`cream`, `green`, `yellow` cards).
  8. **Gallery Section** (`.gallery-section`, `#352018` coffee brown bg, `padding: 84px 0`) — Split header with filter tabs (`All Frames`, `Café & Food`, `Jaipur Art`), 3-column asymmetric collage (`gallery-wide` spanning 2 cols, `gallery-tall` spanning 2 rows) with `#F4E4BE` 3px border and `#DDA72C` `7px 7px 0` hard shadow, opening a modal lightbox on click.
  9. **Instagram Section** (`.instagram-section`, `#A32926` crimson bg, `0.95fr / 1.05fr` grid, `padding: 84px 0`) — Left editorial invite for `@five__flavours`, right 2-column 3-tile collage (tall green photo tile spanning 2 rows + yellow Hindi/art tile + cream photo tile).
  10. **Visit Us / Hours / Map / Contact Section** (`.visit-section`, `#F4E4BE` cream bg, `1.1fr / 0.9fr` grid, `padding: 84px 0`) — Left ivory detail card (logo, address, daily opening hours `11:00 AM – 11:00 PM`, phone `+91 89490 03443`, `Get Directions` + `Copy Address` buttons, live status feedback) paired with right crimson poster frame holding an interactive Mansarovar Google Map + Jaipur jharokha accent and yellow bottom banner.
  11. **Oversized Graphic Footer** (`.site-footer`, `#264B37` green bg with `#352018` bottom strip) — Left oversized stacked wordmark + Hindi script + circular logo (`72x72px`), right 2-column `Explore` & `Connect` link lists, and bottom bilingual bar.

## 2. Typography
- **Display & Body Sans**: `'Poppins', sans-serif` (weights `500, 600, 700, 800, 900`).
- **Catchy Hindi Display & Devanagari Script**: `'Rozha One'` / `'Yatra One'` for bold retro poster Hindi headlines/kickers paired with `'Noto Sans Devanagari', 'Poppins', sans-serif` (weights `600, 700, 800`) for clean Devanagari legibility (`lang="hi"`).
- **Scale & Hierarchy**:
  - Hero `h1`: `clamp(3rem, 6.8vw, 6rem)`, weight `900`, line-height `0.92`, tracking `-0.03em`.
  - Section `h2`: `clamp(2.25rem, 4.8vw, 4.1rem)`, weight `900`, line-height `0.96`, tracking `-0.025em`, `text-wrap: balance`.
  - Culture `h2`: `clamp(2.8rem, 5.8vw, 5rem)`, weight `900`, line-height `0.92`.
  - Menu Dish `h3`: `clamp(1.75rem, 3.4vw, 2.75rem)`, weight `900`, line-height `0.98`.
  - Body text: `16px` (`1rem`), weight `500`, line-height `1.6`; lead paragraphs `1.2rem` weight `700`.
  - Metadata / Nav / Buttons: uppercase `0.78rem–0.95rem`, weights `700–900`, tracking `+0.03em` to `+0.08em`, tabular numerals (`font-variant-numeric: tabular-nums`) for prices and ratings.

## 3. Exact Color Palette
- `--cream`: `#F4E4BE` (primary light canvas & light button text)
- `--ivory`: `#FAF2DC` (cards, review/visit surfaces, photo frames)
- `--red`: `#A32926` (hero & Instagram canvas, primary CTAs, hover `#8E211E`)
- `--yellow`: `#DDA72C` (menu section canvas, accent words, active filter text, gallery shadows, hover `#EBB53B`)
- `--green`: `#264B37` (culture section, footer, storefront card, stamps)
- `--brown`: `#352018` (marquee, gallery canvas, footer bottom bar, all 3px borders & hard offset shadows, primary ink)
- `--ink`: `#24140E` (deep body copy & lightbox backdrop `rgba(36, 20, 14, 0.88)`)

## 4. Imagery Style
- **Borders & Shadows**: `3px solid #352018` structural borders (`2px` inner photo borders), `2px` crisp corner radius, hard unblurred drop shadows (`6px 6px 0 #352018`, `10px 10px 0 #352018`, or `7px 7px 0 #DDA72C` in the dark gallery).
- **Composition**: Editorial cafe photos (`4:3` aspect ratio, `object-fit: cover`) paired directly with flat screen-print SVG illustrations (`object-fit: contain`), tilted polaroid inset (`-5deg`), overlapping SVG badges on menu cards, and `scale(1.04)` zoom on gallery hover.

## 5. Animations & Interactions
- **Easing & Durations**: `--ease-snappy: cubic-bezier(0.16, 1, 0.3, 1)`. Buttons translate `(-2px, -2px)` with `8px 8px 0` shadow on hover (`160ms`) and `(3px, 3px)` pressed state. Nav links animate `scaleX(0 -> 1)` underline in `180ms`.
- **Page-Load Sequence**: `.js-ready .hero-stagger` elements fade and slide up (`18px -> 0`) over `600ms` with `40ms / 110ms / 180ms / 240ms / 300ms` stagger delays (`160ms` on visual).
- **Continuous Loops**: `marqueeScroll` (`28s linear infinite`, pauses on hover), `steamRise` (`3.2s ease-in-out infinite`, staggered `0s / 0.6s / 1.2s`), `floatGentle` (`4.8s ease-in-out infinite`).
- **Scroll & Interactive**: `IntersectionObserver` (`threshold: 0.12`, `rootMargin: 0px 0px -40px 0px`) triggers `.is-visible` (`520ms`); scroll-spy updates active nav underline (`rootMargin: -35% 0px -55% 0px`); menu & gallery tabs filter items via `hidden` + `aria-selected`; gallery lightbox traps focus and closes on Backdrop click or `Escape`; `Copy Address` writes to clipboard with live status confirmation. All animations disable gracefully under `prefers-reduced-motion: reduce`.

## 6. Responsive Breakpoints
- **`<= 1060px`**: Desktop nav and header CTA hide; hamburger button + full-width drawer appear. All multi-column grids (`hero`, `about`, `culture`, `menu-header`, `menu-band`, `reviews`, `gallery-header`, `instagram`, `visit`, `footer`) collapse to `1fr`; `.menu-band-reverse` resets DOM order; `.gallery-collage` switches to 2 columns and removes row/column spans.
- **`<= 640px`**: Container padding tightens to `16px`; decorative strip shrinks to `14px`; section vertical padding tightens to `56px`; `hero-photo-inset` shrinks to `104px`; `about-facts`, `menu-price-grid`, `gallery-collage`, `instagram-collage`, and `footer-links-grid` stack to `1fr`; CTA buttons expand to `width: 100%`.
