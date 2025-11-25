# Portfolio App - Responsive Design Overview

## 🎯 Screen Size Breakpoints

### Mobile (< 640px)
- Single column layouts
- Stacked components
- Hamburger menu navigation
- Compact padding and spacing
- Smaller font sizes
- Full-width elements

### Tablet (640px - 1024px)
- Transition layouts
- 2-column grids where appropriate
- Medium spacing and fonts
- Mobile-first adaptations

### Desktop (≥ 1024px)
- Full 2-column layouts
- Larger spacing
- Optimal font sizes
- Side-by-side components

## 📱 Mobile Menu (< 768px)

```
┌─────────────────────┐
│ <Sampad />      [☰] │  Header with hamburger
├─────────────────────┤
│ About Me            │  Mobile menu (expanded)
│ Skills              │
│ Portfolio           │
│ Contact             │
│ [Download CV]       │
└─────────────────────┘
```

## 🖥️ Desktop Navigation (≥ 768px)

```
┌────────────────────────────────────────────┐
│ <Sampad />  About  Skills  Portfolio  Contact  [CV] │
└────────────────────────────────────────────┘
```

## 📐 Layout Examples

### Hero Section

**Mobile:**
```
┌─────────────────┐
│   Hi, I'm...    │
│   Description   │
│   [Icons]       │
│                 │
│    [Image]      │
└─────────────────┘
```

**Desktop:**
```
┌──────────────────┬──────────────┐
│   Hi, I'm...     │   [Image]    │
│   Description    │              │
│   [Icons]        │              │
└──────────────────┴──────────────┘
```

### Portfolio Section

**Mobile:**
```
┌─────────────────┐
│    [Image]      │
│                 │
│   Title         │
│   Description   │
│   [Tags]        │
└─────────────────┘
(Repeats for each)
```

**Desktop:**
```
┌──────────────┬──────────────┐
│   [Image]    │   Title      │
│              │   Desc       │
│              │   [Tags]     │
└──────────────┴──────────────┘

┌──────────────┬──────────────┐
│   Title      │   [Image]    │
│   Desc       │              │
│   [Tags]     │              │
└──────────────┴──────────────┘
```

## 🎨 Responsive Features by Component

### Hero (Top Section)
- Sticky header with z-50
- Hamburger toggle for mobile
- Desktop nav hidden on mobile (md:hidden)
- Responsive padding: px-4 sm:px-6 lg:px-8
- Title responsive: text-xl sm:text-2xl

### About
- 1 column (mobile) → 2 columns (desktop)
- Layered background hidden on mobile
- Image sizing: w-48 sm:w-60 lg:w-72
- Text scaling at each breakpoint

### Skills
- 3-column grid on mobile
- 3-4 columns tablet
- 6 columns desktop
- Responsive icon sizes: w-7 sm:w-10
- Flexible sections for learning/future

### Portfolio
- Flex-col (mobile) → flex-row (desktop)
- Alternating image/text layout
- Full-width images on mobile
- Half-width on desktop
- Responsive gaps and padding

### Contact
- Full-width cards on mobile
- Proper text truncation
- Responsive icon sizes
- Stacking social icons

## 🔄 Animation Details

### Hamburger Menu
- 3 horizontal lines
- Top line: rotates 45° when open
- Middle line: opacity 0 (fades out)
- Bottom line: rotates -45° when open
- Smooth transition: 300ms cubic-bezier

### Menu Interactions
- Click icon to toggle
- Click link to close automatically
- ESC key would be nice addition

## 📊 Typography Scaling

```
Component          Mobile      Tablet      Desktop
─────────────────────────────────────────────────
Hero Title         3xl        4xl         5xl
Section Headers    2xl        3xl         4xl
Project Titles     lg         xl          2xl
Body Text          sm         base        base
Caption/Small      xs         xs          sm
```

## 🎯 Spacing Scaling

```
Component          Mobile      Tablet      Desktop
─────────────────────────────────────────────────
Section Padding    px-4        px-6        px-8
Section Gap        py-10       py-16       py-20
Component Gap      gap-6       gap-8       gap-10
Internal Gap       gap-2       gap-3       gap-4
```

## ✨ Special Considerations

1. **Touch Targets:** All clickable elements have minimum 44x44px on mobile
2. **Text Readability:** Line height and font sizes optimized per screen size
3. **Image Quality:** All images use object-cover for consistent scaling
4. **Overflow Prevention:** All text uses proper truncation or wrapping
5. **Navigation:** Mobile-first approach with progressive enhancement

## 🧪 Browser Compatibility

Tested for:
- Chrome (latest)
- Firefox (latest)
- Safari (iOS 14+)
- Edge (latest)

All Tailwind classes are standard and widely supported.
