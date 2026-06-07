# TODO — IT HUB Website Compliance & Styling

## Plan (approved)
- [x] 1) Ensure required assets exist under `/public/assets/`:
  - [x] Copy `public/buisness-card.png` → `public/assets/business-card.png` (keep existing files)
  - [x] Verify/copy `public/assets/hero-video.mp4` and `public/assets/hexa-mousepad.png` exist (may require copying from `public/`)
- [ ] 2) Update `src/components/About.tsx` to use `/assets/business-card.png` (done but verify)
- [ ] 3) Update `src/components/Products.tsx`:
  - [x] Use `/assets/hexa-mousepad.png` (not `/HEXA Gaming Mouse Pad.png`)
  - [x] Remove all remote/Unsplash images
  - [ ] Convert section styling to light professional theme (no neon/dark)
  - [x] Keep Framer Motion subtle + loading performance (keep lazy loading)
- [ ] 4) Convert the rest of the sections to match color/style rules (light, subtle shadows, no neon):
  - [ ] `src/components/Services.tsx`
  - [ ] `src/components/Rentals.tsx`
  - [ ] `src/components/WhyChooseUs.tsx`
  - [ ] `src/components/Testimonials.tsx`
  - [ ] `src/components/Contact.tsx`
  - [ ] `src/components/Footer.tsx`
  - [ ] `src/components/BookingForm.tsx`
  - [ ] `src/components/SkeletonLoaders.tsx`
  - [ ] `src/components/FloatingWidgets.tsx` (ensure non-neon)
- [ ] 5) Verify build + run:
  - [ ] `npm run build`
  - [ ] Smoke test: hero video renders, local images load, booking modal works

## Notes
- Do not delete any existing assets.
- Do not use AI/generated or remote images.

