# Design Guidelines: URL Shortener Web Application

## Design Approach
**Minimal System-Based with Modern SaaS Inspiration**
Drawing from Linear's clarity and Stripe's restraint, combined with Material Design principles for interactive feedback. Focus on speed, simplicity, and effortless URL shortening with zero friction.

## Typography System

**Font Families:**
- Primary: Inter (all text, optimized for readability at small sizes)
- Monospace: JetBrains Mono (for displaying URLs and shortened links)

**Type Scale:**
- Hero Heading: 3rem (48px), bold
- Section Headings: 2rem (32px), semibold
- Shortened URL Display: 1.5rem (24px), medium, monospace
- Body Text: 1rem (16px), regular
- Metadata/Labels: 0.875rem (14px), medium
- Small Text: 0.75rem (12px), regular

## Layout System

**Spacing Primitives:**
Core units: 2, 4, 8, 16, 24 (as in gap-2, p-4, mb-8, py-16, mt-24)

**Page Structure:**
- Hero section with centered CTA (50vh)
- Main shortening interface (full-width container, max-w-4xl)
- Features showcase (3-column grid on desktop)
- Footer with links and info (compact, py-8)

**Container Widths:**
- Hero content: max-w-3xl
- URL input form: max-w-2xl
- Result cards: max-w-xl
- Feature sections: max-w-6xl

## Component Library

### Hero Section
Large hero image (50vh) showing abstract digital connectivity visualization - clean tech aesthetic with gradient overlay for text contrast. Centered content card with semi-transparent blur background containing:
- Bold headline emphasizing instant URL shortening
- Brief one-line value proposition
- Prominent "Get Started" CTA with blur background (no hover states on blur buttons)

### URL Shortening Interface

**Input Component:**
- Large text input field (h-16) with rounded corners
- Monospace font for URL display
- Paste icon button on left side
- "Shorten" button integrated on right side (primary action)
- Clear button appears when text is entered
- Subtle border with focus glow effect

**Result Display:**
Elevated card (shadow-lg) appearing below input after shortening:
- Original URL (truncated with ellipsis, expandable)
- Shortened URL in large monospace font with highlight background
- Action buttons row: Copy (primary), QR Code, Share, Analytics
- Success animation on creation (subtle scale + fade-in)
- Toast notification on copy action

### Statistics Dashboard
Three-column card grid showing:
- Total links created (large number display)
- Total clicks tracked (with percentage change indicator)
- Links created today (real-time counter)
Each card: white background, subtle border, hover lift effect

### Recent Links List
Table-style layout with columns:
- Shortened URL (monospace, clickable)
- Original URL (truncated)
- Created date (relative time)
- Clicks count
- Quick actions (Copy, Delete icons)
Alternating row backgrounds for readability

### Feature Showcase
Three-column grid with icon-title-description cards:
- **Instant Shortening**: Lightning icon, no signup required messaging
- **Analytics**: Chart icon, track clicks and performance
- **QR Codes**: QR icon, automatic generation for every link
Each feature card includes supporting illustration/icon at top

### Footer Navigation
Compact multi-column layout:
- Column 1: Logo and tagline
- Column 2: Product links (Features, Pricing, API)
- Column 3: Resources (Documentation, Blog, Support)
- Column 4: Social links and contact
All links in small text (0.875rem) with hover underline

## Images

**Hero Section:**
Large hero image (1920x1080) showing abstract digital network, data streams, or connectivity visualization - modern tech aesthetic with blue/purple gradient overlay. Image spans 50vh with content centered over blur card.

**Feature Icons:**
Use Material Icons via CDN for all UI actions (content_copy, qr_code_2, share, analytics, delete, link, etc.). Size: 24px for buttons, 48px for feature cards.

**Empty State:**
Simple illustration when no links exist yet - friendly encouragement to create first shortened link.

## Layout Patterns

### Landing Page Structure
Single-column focused flow:
- Hero section with large image and CTA (50vh)
- URL shortening interface immediately below (centered, prominent)
- Live statistics cards (3-column grid with gap-8)
- Feature showcase section (3-column grid, py-24)
- Footer (full-width, py-8)

### URL Management Dashboard
For users with history:
- Minimal top navigation (logo, search, user menu)
- Centered shortening interface at top (sticky positioning)
- Recent links table below (full-width within max-w-6xl)
- Pagination at bottom for link history

### Result Success Screen
Centered elevated card appearing after shortening:
- Large checkmark animation (brief, single play)
- Shortened URL display (large, monospace)
- Copy button with success feedback
- Secondary actions (QR, Share, Analytics) below
- Divider line
- "Shorten another" link at bottom

## Visual Hierarchy

**Action Priority:**
1. URL input field and Shorten button (largest, most prominent)
2. Shortened URL display with copy action (high emphasis)
3. Secondary actions and navigation (medium emphasis)
4. Footer and supporting info (subtle, accessible)

**Interactive States:**
- Buttons: 2px border intensifies on hover, subtle shadow
- Input fields: Border color change + glow on focus (2px offset)
- Cards: Slight lift (translateY(-2px)) + shadow increase on hover
- Copy action: Success checkmark replaces icon for 2 seconds
- No distracting animations - instant, snappy interactions

## Responsive Breakpoints

**Desktop (1024px+):** Three-column feature grids, side-by-side layouts, full table view
**Tablet (768px-1023px):** Two-column grids, condensed table to cards
**Mobile (<768px):** Single column, stacked layouts, list view for links, simplified navigation

**Mobile Optimizations:**
- URL input expands to full-width with larger touch targets (h-16 minimum)
- Copy button remains easily accessible (44px x 44px minimum)
- Recent links convert to swipeable cards
- Bottom sheet for secondary actions (QR, Share, Analytics)

## Accessibility Standards

- Keyboard shortcuts: Cmd/Ctrl+K focuses URL input, Enter submits, Cmd/Ctrl+C copies result
- Clear focus indicators (2px outline, high contrast)
- Toast notifications for all copy/share actions with screen reader announcements
- High contrast text on all backgrounds (WCAG AA minimum)
- Error states clearly communicated (color + icon + text)
- All interactive elements meet 44px minimum touch target

This design creates a lightning-fast, focused URL shortening experience that prioritizes the core action while providing powerful features for users who need them.