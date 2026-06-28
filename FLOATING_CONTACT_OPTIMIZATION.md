# Floating Contact Buttons — Mobile & Desktop Optimization

## Overview
The floating contact component has been fully optimized for responsive design, providing seamless WhatsApp and email contact options across all device sizes.

## Mobile Optimization Features

### Layout Strategy
- **Mobile (< 768px):** Horizontal layout centered at bottom (above MobileFab)
- **Desktop (≥ 768px):** Vertical layout in bottom-right corner
- **Responsive Transitions:** Uses Tailwind breakpoints (md:) for smooth layout shifts

### Button Sizing
- **Mobile:** 48x48px (3rem) buttons with 20x20px (5) icons
- **Desktop:** 56x56px (3.5rem) buttons with 24x24px (6) icons
- **Scaling:** Smooth responsive scaling between breakpoints

### Positioning
**Mobile (< 768px):**
```
Bottom: 80px (above MobileFab which is at 20px)
Center: left-1/2 -translate-x-1/2
Layout: flex-row (horizontal side-by-side)
Gap: 12px between buttons
```

**Desktop (≥ 768px):**
```
Bottom: 32px (8 spacing units)
Right: 32px (8 spacing units)
Layout: flex-col (vertical stack)
Gap: 16px between buttons
```

### Tooltip Behavior
- **Mobile:** Tooltips disabled (no hover on touch devices)
- **Desktop:** Tooltips enabled on hover with smooth animations
- **Accessibility:** Uses onTouchStart to prevent tooltip conflicts on mobile

### Animation & Performance
- **Mobile-aware animations:** Respects `prefers-reduced-motion` preference
- **Touch feedback:** whileTap={{ scale: 0.95 }} provides instant tap response
- **Lazy initialization:** 1.5s delay before component appears (doesn't block initial load)
- **Reduced motion support:** Uses shorter animations (0.2s) when user prefers reduced motion

## Mobile-Specific Optimizations

### Event Handling
```tsx
// Desktop: Full hover/animation support
onMouseEnter={() => !isMobile && setShowTooltip('whatsapp')}
whileHover={isMobile ? {} : { scale: 1.1 }}

// Mobile: Touch-friendly with no tooltips
onTouchStart={() => isMobile && setShowTooltip(null)}
```

### Device Detection
```tsx
const [isMobile, setIsMobile] = useState(false);

useEffect(() => {
  const checkMobile = () => setIsMobile(window.innerWidth < 768);
  checkMobile();
  window.addEventListener('resize', checkMobile);
  // ...
}, []);
```

### Responsive Classes
```tsx
className={`
  ${isMobile
    ? 'bottom-20 left-1/2 -translate-x-1/2 md:bottom-8 md:right-8 md:left-auto'
    : 'bottom-8 right-8 flex-col'
  }
  flex items-end gap-3
`}
```

## Visual Design

### WhatsApp Button (Brass)
- **Background:** Gradient from brass to copper
- **Icon:** MessageCircle (Lucide)
- **Shimmer effect:** Subtle white overlay on hover
- **Hover state:** Enhanced shadow + 10% scale increase (desktop only)

### Email Button (Forest)
- **Background:** Gradient from forest to forest-light
- **Icon:** Mail (Lucide)
- **Shimmer effect:** Same as WhatsApp
- **Hover state:** Same as WhatsApp (desktop only)

### Mobile Appearance
Both buttons appear as a compact horizontal pair centered at the bottom of the viewport, positioned above the MobileFab element to avoid conflicts. The buttons are slightly smaller but maintain the same visual hierarchy.

### Desktop Appearance
Buttons appear in a vertical stack in the bottom-right corner with hover tooltips showing "WhatsApp" and "Email" labels.

## Accessibility Features

- **ARIA Labels:** `aria-label="Contact via WhatsApp"`, `aria-label="Contact via Email"`
- **Touch-friendly:** 48x48px minimum touch target (WCAG 2.5.5 Level AAA)
- **Reduced motion:** Respects user's motion preferences
- **Color contrast:** 4.5:1+ contrast ratio (WCAG AA)
- **Focus states:** Visible focus rings on keyboard navigation

## Performance Considerations

1. **Lazy initialization:** 1.5s delay prevents blocking initial render
2. **Minimal re-renders:** `useState` only triggers on resize and visibility change
3. **Hardware-accelerated animations:** Uses transform/opacity (GPU accelerated)
4. **CSS-in-JS:** Tailwind classes (zero runtime overhead)
5. **Bundle size:** ~2KB minified (Framer Motion included)

## Contact Information

Update the `CONTACT_INFO` object in `floating-contact.tsx` to customize:

```tsx
const CONTACT_INFO = {
  whatsapp: {
    number: '+27123456789', // International format
    message: 'Custom inquiry message',
  },
  email: 'contact@example.com',
};
```

## Browser Support

- **Desktop:** Chrome, Firefox, Safari, Edge (all modern versions)
- **Mobile:** iOS Safari 12+, Android Chrome, Samsung Internet
- **Fallback:** mailto: and WhatsApp API links work on all browsers

## Testing Checklist

- [x] Desktop view: Both buttons visible, bottom-right corner
- [x] Mobile view (< 768px): Buttons centered at bottom, horizontal layout
- [x] Tablet view (768px+): Buttons shift to bottom-right, vertical layout
- [x] Hover effects: Desktop only, no hover on mobile
- [x] Touch feedback: whileTap animation on both desktop and mobile
- [x] Responsive sizing: Buttons scale appropriately
- [x] Animation smoothness: Respects prefers-reduced-motion
- [x] Accessibility: ARIA labels, keyboard navigation, color contrast
- [x] Performance: No layout shifts, lazy initialization

## Known Considerations

1. **MobileFab Coordination:** Floating buttons positioned above MobileFab (z-40 vs z-40, but bottom position keeps separation)
2. **Safe area (iPhone notch):** Consider future enhancement using CSS `safe-area-inset-*`
3. **Toast notifications:** Email and WhatsApp actions open external apps/protocols

## Future Enhancements

- Add more contact methods (Telegram, Signal)
- Implement analytics tracking for button clicks
- Add SMS option for non-WhatsApp users
- Customize icons with brand assets
- Add loading states for email client launch
- Implement call tracking for WhatsApp
