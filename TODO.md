# Provable Site — Revision TODO

## General Notes

- [x] Letter spacing: mono +3% (Caption S token), sans -2% (Body L token)
- [ ] Buttons: full black color, lighten 10% on hover (current grey isn't working)

## Top Nav

- [ ] Tweaks from Figma: https://www.figma.com/design/q61fvhYmYwlqNIlNrGNXrx/
- [x] Medium weight (500) for mono fonts via text-12-mono token
- [ ] Adjusted opacity on un-hovered mono items/button text, full opacity on hover
- [ ] Hover effect still 1px too high
- [x] Add same hover effect to "We're Hiring" as nav elements
- [ ] Keep nav fixed during scroll, logo appears/blurs in and shifts content across smoothly (not popping in)
- [ ] Add progressive background blur behind nav (overlaps content sometimes)

## Nav Dropdown

- [x] Dropdown margins snap out after resize or short time
- [x] Sometimes doesn't blur bg behind page
- [x] Reduce opacity on non-link titles (64% titles, 40% subtext)
- [x] Reduce gap between text and subtext in titles

### Products
- [x] Change "Overview" to "Our Apps"
- [x] Match header size on Shield/Explorer cards to Company dropdown
- [ ] Developers: Leo logo as in designs, linked with right arrow to https://www.leo-lang.org/

### Updates
- [x] Chevron alignment next to Blog too high
- [x] Add another blog post / "latest" to fill empty gap
- [x] X blue and Discord purple hover effects

### Company
- [x] Add subtext to Careers/Terms/Privacy (placeholder)
- [x] Reduce CTA button size, add hover to card, lower "Privacy is the next frontier" opacity

## Logo

- [ ] Hit right and left margins as in Figma, match gaps above/below

## Your Money Your Rules

- [x] Font size/spacing/opacity match Figma (12px mono, opacity-48, tracking-0.36px)
- [x] Lower opacity and speed of line animation
- [x] Glow mask effect matching Provable logo
- [x] Glow effect on moving line animation

## Hero — Bottom Left

- [x] Spacing between text and button (mt-12 → mt-20)
- [x] Chevron/arrow buttons: asymmetric padding (pl-24 pr-16)

## Hero — Bottom Right

- [ ] Match opacities and font sizes to Figma
- [ ] Hover state + popup nav (forward/back, swipe)

## Hero — General

- [x] Remove max-width from hero and nav
- [ ] Move white fade down — interfering with content

## Shield Section

- [ ] More space between title and subtext
- [ ] Updated screenshots coming

## Explorer

- [ ] Text changes as in Shield section
- [ ] White BG export to be consistent with Shield and Leo

## Leo

- [ ] Text changes as above
- [ ] Reduce text size inside code blocks

## Links

- [x] Reduce gap between icons and titles (gap-8 → gap-6)
- [x] Remove animated lines section below Leo links

## 3 Features

- [x] Tighten spacing between title and body (mt-12 → mt-10)

## Complete ZK Toolkit

- [x] Tweak ZK Toolkit copy (shortened)
- [x] Make text slightly less wide (lg:max-w-[80%])

## 2 Blocks

- [x] Tighten spacing between title and body inside cards (mb-16 → mb-12)
- [ ] Secondary buttons feel dark vs Figma
- [ ] Add bg blur to cards, lines animation continues behind cards

## Partner Logos

- [x] Vertically centre "Our Partners"/"Backed by..." text to logos

## Blog Section

- [x] Fix widow — "From" on second line (whitespace-pre-line)
- [ ] Featured block image quality seems low (asset issue?)

## Community

- [ ] Add hover effects to cards (same as nav dropdown community cards)

## Footer

- [x] Add opacity-50 to Provable logo in footer

---

## Blog Home — Desktop

- [ ] "Read the latest..." title on one line where possible, line break feels off
- [ ] Animate lines in BG slowly
- [x] Add image load effect (blur-sm transition on BlurImage)
- [x] Reduce height of tags (h-48 → h-40) and darken selected state to match text colour
- [ ] Switch to 2-col at top (featured + latest), then 3-col for rest — removes grid gaps on desktop/responsive
- [x] Increase gap between image and tag (e.g. "Blog", "Aleo") — too tight
- [x] Move tag closer to the title (gap-12 → gap-4)
- [ ] Aspect ratio of grid images doesn't match assets, larger ones seem low quality (asset issue or over-compressed?)
- [x] Hide filters with only 1 post — removes duplicates
- [ ] Match card adjustments to homepage blog section versions too

## Blog Home — Tablet

- [ ] Lock aspect ratio of cards, maybe 1-col for first posts (or all) — assets getting messed up
- [ ] Footer vanishes on tablet + mobile (shows newsletter input but no button or anything else)

## Blog Home — Mobile

- [ ] Menu icon gets covered by X when opened (also on homepage)
- [ ] Make all fonts same size on mobile — one being bigger is jarring
- [ ] Make gaps between posts more consistent

## Blog Post

- [ ] Overall looks good
- [ ] Some assets still cut off by aspect ratio
- [ ] Same grid logic work needed for "read more" posts when responding
- [ ] H1 title responds too much, breaks hierarchy with other text
- [x] H1 area + subtitle bounded to max-w-[720px] matching content width
- [x] Gap above title on mobile reduced (16rem → 10rem)

---

## Responsive — Tablet (50% width)

- [ ] Mono font consistency
- [ ] Body font in header 22 → 20
- [ ] Hero: nav per mocks, symbol top left, wordmark without symbol below, tilt animation
- [ ] Spacing tweaks at top/bottom sections
- [ ] Bottom fade transition — hard white line visible
- [ ] Menu: Shield/Explorer symbol too big vs text, reduce gap below title
- [ ] Menu: remove © 2026 Provable, just fading logo
- [ ] Shield/Explorer/Leo: bigger titles on tablet, smaller subtext, reduce button height
- [ ] Shield: one screen (mobile), second popup "Also on Chrome"
- [ ] Leo: logo too small vs text, gap too large
- [ ] 3 Features: single row on tablet, reuse link section text styles, smaller icons
- [ ] ZK Toolkit: match title sizes, bring animation in (happening off-screen)
- [ ] Blog: title too small, post title fonts inconsistent
- [ ] Community: gap above too small, title too small, same row for tablet

## Responsive — Phone

- [ ] Mono font down to 11, body header down to 19
- [ ] Hero: match Figma mock, fix fade out, fix bottom margin jumping on scroll
- [ ] Shield: wallet screen 80% size, fade out effect
- [ ] Explorer: subtext too narrow (4 lines too dense), pattern overlapping search, tag positioning
- [ ] 3 Features: stack smaller tablet variant
- [ ] ZK Toolkit: adjust margins/size/gap, show animation (getting cut off)
- [ ] Blog/Community: notes from responsive
