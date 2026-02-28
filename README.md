# Burgess Associates — Website

## Brand Architecture
- **Burgess Associates** — The LLC / advisory firm (this site)
- **jayburgess.com** — Jay Burgess personal brand site (separate)
- **Revuity Systems** — Technology arm / data & AI platform (referenced throughout)

## Tech Stack
- React 18
- CSS via inline styles + global `index.css`
- Google Fonts: Cormorant Garamond, DM Mono, Syne
- No external UI libraries

## Project Structure
```
src/
  App.jsx              # Main app, scroll reveal logic
  index.js             # Entry point
  index.css            # Global styles, design tokens, animations

  components/
    Cursor.jsx         # Custom gold cursor + ring
    Nav.jsx            # Fixed nav, scrolled state
    Footer.jsx         # Footer with brand links

  sections/
    Hero.jsx           # Full-screen hero
    Marquee.jsx        # Gold ticker bar
    About.jsx          # About + stats card
    Services.jsx       # 4 service cards (2x2 grid)
    GoodFit.jsx        # Good fit / not a fit + testimonial
    WhoWeServe.jsx     # 4 audience cards
    Results.jsx        # 4 result numbers
    Process.jsx        # 3-step process
    Perspective.jsx    # Strategy gap editorial
    Pricing.jsx        # 3 pricing tiers + all-engagements
    CTA.jsx            # Book a call CTA
```

## Design Tokens (CSS Variables)
```css
--black:      #080808
--off-black:  #111111
--dark:       #161616
--card:       #1a1a1a
--border:     #2a2a2a
--muted:      #444444
--mid:        #888888
--light:      #c8c8c8
--white:      #f0ede8
--gold:       #c9a84c
--gold-light: #e8c96a
```

## To Run Locally
```bash
npm install
npm start
```

## To Deploy (Netlify)
```bash
npm run build
# Drag /build folder to Netlify
```

## What Still Needs Work
- [ ] Replace `mailto:hello@burgessassociates.com` with real email
- [ ] Add Calendly or booking link to CTA buttons
- [ ] Add real headshot photo to About section
- [ ] Add real testimonials (placeholders in GoodFit.jsx)
- [ ] Mobile responsive styles (add media queries to each section)
- [ ] Connect contact form or booking system
- [ ] Add favicon and OG meta tags to public/index.html
- [ ] Verify Burgess Associates LLC name legally before launch

## Key Context for Claude Code
- Owner: Jay Burgess, Strategic Advisor, Los Angeles CA
- Target clients: Small biz owners through PE/VC — everyone deserves intelligence
- Core message: "Fortune 500-grade strategy accessible to every business"
- Pricing: $25k-45k/month retainer, $75k-300k project-based
- Powered by Revuity Systems (proprietary data/AI platform)
- Do NOT add sales language — this is advisory, not consulting
- Tone: Authoritative, warm, accessible. Not corporate, not startup.
