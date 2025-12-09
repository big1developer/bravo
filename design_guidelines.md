# Bravo Contracting & Maintenance Company - Design Guidelines

## Design Approach: Premium Corporate Engineering

**Selected Reference**: Inspired by industry leaders in corporate engineering and construction sectors - Bechtel, Fluor, AECOM, combined with premium SaaS aesthetics (Linear for typography, Stripe for restraint, Apple for polish).

**Core Principles**: 
- Premium, trustworthy, and stable visual language
- Sophisticated animations that enhance rather than distract
- Engineering precision meets corporate elegance
- Vision 2030 forward-thinking aesthetic

---

## Typography

**Font Families** (via Google Fonts):
- **Primary (Headings)**: Inter (700, 600, 500) - clean, modern, professional
- **Secondary (Body)**: Inter (400, 300) - excellent readability
- **Accent (Stats/Numbers)**: Space Grotesk (700) - technical, distinctive

**Hierarchy**:
- Hero Headline: 4xl-6xl (56-72px desktop), bold, tight leading (1.1)
- Section Headlines: 3xl-4xl (36-48px), semibold
- Subheadings: xl-2xl (24-32px), medium weight
- Body Text: base-lg (16-18px), regular weight, relaxed leading (1.6)
- Small Text/Captions: sm (14px), light weight

---

## Layout & Spacing System

**Tailwind Spacing Units**: 4, 6, 8, 12, 16, 20, 24, 32

**Container System**:
- Full-width sections: `w-full` with inner `max-w-7xl mx-auto px-6 lg:px-8`
- Content sections: `max-w-6xl mx-auto`
- Text-heavy areas: `max-w-4xl mx-auto`

**Vertical Rhythm**:
- Section padding: `py-16 md:py-24 lg:py-32`
- Component spacing: `space-y-12 md:space-y-16`
- Card padding: `p-6 md:p-8`

**Grid Patterns**:
- Services/Sectors: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8`
- Project Gallery: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6` with masonry effect
- Client Logos: `grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8`
- Stats Display: `grid-cols-2 lg:grid-cols-4 gap-6`

---

## Color Usage (Brand Palette)

**Primary Colors**:
- Deep Blue: Primary brand color for headers, CTAs, key accents
- White: Backgrounds, text on dark surfaces
- Gray Scale: Neutral backgrounds, borders, secondary text

**Accent Colors**:
- Orange: Energy, construction highlights, hover states
- Teal: Innovation, technology elements
- Green: Sustainability, growth metrics

**Application**:
- Hero section: Deep blue gradient overlay on imagery
- Service cards: White backgrounds with colored borders on hover
- CTA buttons: Deep blue primary, orange secondary
- Stats/Numbers: Accent colors for visual hierarchy

---

## Component Library

### Navigation
- Sticky header with blur backdrop (backdrop-blur-md)
- Logo left, navigation center, CTA button right
- Mobile: Hamburger menu with slide-in drawer
- Dropdown menus for Sectors/Services

### Hero Section
- Full-screen cinematic with parallax layers
- Gradient overlay for text readability
- Two-column layout: Headline/CTAs left, visual right
- Floating geometric shapes (diamond grids) with subtle animation

### Service/Sector Cards
- White background, rounded-lg (border-radius: 12px)
- Icon at top (60x60px, accent color)
- Hover: Lift effect (translateY(-4px)), colored left border (4px)
- Padding: p-8

### Project Cards
- Image thumbnail with overlay
- Category tag in top-left corner
- Hover: Image scale (1.05), overlay darkens
- Filterable by client type

### Stat Widgets
- Large number display (4xl-5xl)
- Animated count-up on scroll into view
- Icon or small graph visualization
- Descriptive label below

### Client Logos
- Grayscale by default (filter: grayscale(100%))
- Hover: Full color, scale(1.1)
- Padding: p-6, centered alignment

### Forms (Careers, Contact)
- Floating label inputs
- Focus: Border accent color, subtle shadow
- Submit button: Full-width on mobile, auto on desktop
- File upload: Custom styled with icon

---

## Animation Strategy

**Scroll Animations** (using intersection observer):
- Fade-up: Elements appear from 20px below, opacity 0→1 (duration: 0.6s)
- Stagger: Children animate sequentially (0.1s delay between)
- Parallax: Background images move at 0.5x scroll speed

**Lottie Animations** (via CDN):
- Hero: Construction crane, worker silhouettes (loop, 3s duration)
- Services: Rotating gear icons on card hover
- Stats: Progress circles, growth charts (trigger on scroll)
- Contact: Animated map pin

**Micro-interactions**:
- Button hover: Scale(1.02), shadow elevation
- Card hover: Lift effect, border glow
- Icon hover: Rotate or pulse (360deg, 0.3s)
- Image hover: Ken Burns effect (scale 1.1, 5s)

**Parallax Elements**:
- Hero: 3 layers (background skyline, mid-layer graphics, foreground text)
- Section backgrounds: Floating geometric shapes

---

## Images

**Hero Section**: 
- Large cinematic image: Riyadh skyline at dusk/night with construction cranes
- Overlay: Deep blue gradient (opacity 75%) for text contrast
- Secondary layer: Blueprint line-art animations (SVG, white 20% opacity)
- Floating elements: Diamond-shaped geometric frames with subtle glow

**About Section**:
- Chairman photo: Professional portrait (300x300px, rounded)
- Timeline graphics: Illustrative milestones from 1991-2024

**Services/Sectors**:
- Icon illustrations for each sector (Lottie animations)
- Background: Subtle construction texture or pattern

**Projects Gallery**:
- Diamond-grid layout showcasing:
  - Heavy machinery and equipment in action
  - Electrical panel installations
  - Landscaping transformations (before/after)
  - Sports facility work (stadiums)
  - Building facade maintenance
- Each image: 400x300px minimum, lightbox on click

**Client Logos Section**:
- Government ministry logos (provided on page 22)
- High-resolution PNGs with transparent backgrounds

**Careers Page**:
- Illustration: Engineering team collaboration (diverse, modern)
- Construction workers with digital overlays

**Contact Page**:
- Interactive map showing Riyadh service regions
- Office building exterior photo

---

## Page-Specific Layouts

### Home Page
- Hero (100vh): Cinematic parallax with 3 CTAs
- Quick Stats Bar: 4-column grid (30+ years, 500M+ SAR, 3000+ employees, sectors)
- Services Preview: 3-column cards with "View All" link
- Featured Projects: 2-column showcase
- Client Logos: 6-column grid
- CTA Section: Centered with background image

### About Us
- Company Story: Two-column (text + timeline)
- Chairman Message: Full-width with quote styling
- Vision/Mission/Values: Icon grid layout

### Sectors & Services
- Hero: Category overview
- Service Matrix: Filterable 3-column grid
- Detailed descriptions with expandable sections

### Projects
- Filter bar: Government/Private, Sector type
- Masonry grid: Varied heights based on content
- Project detail modal: Full specifications

### Gallery
- Diamond-grid pattern (staggered heights)
- Category filters: Equipment, Operations, Facilities
- Lightbox with thumbnails

### Careers
- Job listings: Card-based layout
- Application form: Two-column (personal info + professional)
- Benefits section: Icon grid

### Contact
- Split layout: Form (60%) + Info/Map (40%)
- Multiple contact methods prominently displayed

---

**Final Notes**: 
Every section should feel complete and premium. Use generous whitespace, maintain consistent vertical rhythm, and ensure all animations serve a purpose (guiding attention, providing feedback, or enhancing storytelling). The design must embody Bravo's 30+ years of excellence while projecting Vision 2030 innovation.