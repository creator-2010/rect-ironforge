# Iron Forge - Bodybuilding Program Landing Page

## Concept & Vision

A high-octane, adrenaline-pumping landing page for a premium bodybuilding program. The design channels the raw energy of a pre-workout surge — bold typography that hits like a punch, dynamic gradients that pulse with intensity, and motion that makes visitors feel the burn before they even start training. This isn't a fitness brochure; it's a battle cry.

## Design Language

### Aesthetic Direction
Dark, powerful base with explosive orange/red energy accents. Think weight room at midnight — shadows with spotlights. Glitch effects and grain textures for grit. Typography that commands attention.

### Color Palette
- `--bg-dark`: #0a0a0f (deep void black)
- `--bg-card`: #14141f (elevated surface)
- `--primary`: #ff4d00 (explosive orange)
- `--primary-glow`: #ff6b2c (orange highlight)
- `--accent`: #ffcc00 (gold/energy yellow)
- `--text`: #f5f5f7 (crisp white)
- `--text-muted`: #8a8a9a (subdued info)
- `--danger`: #ff2d55 (intense red for CTAs)

### Typography
- Headings: "Bebas Neue" (bold, condensed, commanding)
- Subheadings: "Oswald" (athletic, strong)
- Body: "Inter" (clean, readable)

### Spatial System
- Hero: Full viewport, dramatic vertical rhythm
- Sections: Alternating density — spacious hero → tight feature grid → breathing testimonial → compressed CTA
- 8px base unit, scale: 8, 16, 24, 32, 48, 64, 96, 128

### Motion Philosophy
- **Entrance**: Staggered reveals with scale + fade (elements punch in)
- **Hover**: Elements lift with shadow, subtle scale (1.02-1.05)
- **Scroll**: Parallax depth on hero image, section fade-ins
- **Ambient**: Gradient shift on hero, pulsing glow on CTAs, floating particles

### Visual Assets
- Icons: Lucide React (consistent stroke weight)
- Hero image: Dynamic gym/workout imagery (Unsplash)
- Decorative: Diagonal lines, geometric shapes, noise texture overlay

## Layout & Structure

### Hero Section (100vh)
- Massive headline with gradient text
- Subheadline with value prop
- Two CTAs: "Start Your Transformation" (primary) + "See Program Details" (ghost)
- Background: Dark gradient with subtle grid pattern + floating energy particles
- Animated counter stats: "500+ Athletes Transformed", "12-Week Program", "24/7 Support"

### Features Section
- Section title with accent underline
- 3-column grid of feature cards
- Each card: Icon, title, description
- Cards have subtle hover lift + border glow

### Program Overview
- Timeline/roadmap style layout
- 4 phases: Foundation → Strength → hypertrophy → Peak
- Each phase with icon, duration, key highlights
- Connected by flowing line

### Testimonials
- Horizontal scroll carousel or grid
- Before/after cards with names and quotes
- Star ratings
- Subtle parallax on scroll

### Pricing/CTA Section
- Single prominent pricing card
- What's included list
- Guarantee badge
- Big pulsing CTA button
- Trust badges (secure payment, money-back)

### Footer
- Minimal: Logo, social links, copyright

## Features & Interactions

### Hero
- On load: Headline scales from 0.8 → 1.0 with fade, staggered 100ms
- CTA buttons have pulse animation loop
- Stats counter animates numbers on scroll-into-view
- Background particles float continuously

### Feature Cards
- Default: Subtle border
- Hover: Border glows orange, card lifts 4px, shadow expands
- Click: Ripple effect

### Program Timeline
- Line draws in on scroll
- Phase nodes animate in sequence
- Hover on phase: Expands to show more detail

### Testimonials
- Auto-scroll carousel (pausable on hover)
- Cards fade in/out smoothly
- Star ratings pulse once on view

### Pricing Card
- Subtle breathing glow animation
- CTA button: Gradient shifts, scale on hover
- On click: Satisfying press feedback

### Mobile Responsive
- Single column layout below 768px
- Reduced particle count
- Touch-friendly tap targets (min 44px)
- Sticky CTA bar on mobile

## Component Inventory

### Button (Primary)
- Default: Gradient bg (#ff4d00 → #ff2d55), white text, rounded-lg
- Hover: Brightness 1.1, scale 1.02, shadow expands
- Active: Scale 0.98, darker
- Disabled: Grayscale, no hover effects

### Button (Ghost)
- Default: Transparent bg, orange border, orange text
- Hover: Orange bg at 10% opacity, border brightens
- Active: Orange bg at 20%

### Feature Card
- Default: Dark bg, subtle border, icon + title + text
- Hover: Orange glow border, lift transform
- Contains: Icon (48px), Title (Oswald 24px), Description (Inter 16px)

### Testimonial Card
- Dark bg with subtle gradient
- Avatar (48px circle), Name, Quote, Stars
- Quote in italic

### Phase Node
- Circle with icon
- Connected by animated line
- Expands on hover to show details

### Stats Counter
- Large number (Bebas Neue 64px)
- Label below (Inter 14px)
- Animates on view

## Technical Approach

- **Framework**: React with Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Bebas Neue, Oswald, Inter)
- **Images**: Unsplash API for hero/fallback

### Project Structure
```
/src
  /components
    Hero.jsx
    Features.jsx
    Program.jsx
    Testimonials.jsx
    Pricing.jsx
    Footer.jsx
    Button.jsx
    FeatureCard.jsx
    TestimonialCard.jsx
    PhaseNode.jsx
    StatCounter.jsx
  App.jsx
  index.css
  main.jsx
index.html
tailwind.config.js
vite.config.js
package.json
```
