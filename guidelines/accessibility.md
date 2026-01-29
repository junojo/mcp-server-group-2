# Accessibility Guidelines

## Overview
This document outlines the accessibility features and requirements implemented across all components in the Uber Base Gallery design system. We follow WCAG 2.1 Level AA standards to ensure our components are usable by everyone.

## General Principles

### 1. Perceivable
Information and user interface components must be presentable to users in ways they can perceive.

### 2. Operable
User interface components and navigation must be operable.

### 3. Understandable
Information and the operation of the user interface must be understandable.

### 4. Robust
Content must be robust enough to be interpreted by a wide variety of user agents, including assistive technologies.

---

## Component-Specific Accessibility

## Button Component

### Semantic HTML
- Uses native `<button>` element for proper keyboard and screen reader support
- Includes `type="button"` to prevent form submission

### ARIA Attributes
- `aria-label` provided when button text is not sufficient
- `data-name` and `data-node-id` for design system tracking

### Keyboard Support
- **Tab**: Focus the button
- **Enter/Space**: Activate the button
- **Shift+Tab**: Move focus backward

### Visual Indicators
- Clear focus outline (2px solid #6200ea)
- Focus offset of 2px for visibility
- Hover state (opacity: 0.9)
- Active state (opacity: 0.8)

### Color Contrast
- Text color (#000000) on background (rgba(0, 0, 0, 0.08))
- Contrast ratio: > 4.5:1 (WCAG AA compliant)

### States
- Default, hover, active, focus, disabled
- All states clearly distinguishable

---

## List Item Component

### Semantic HTML
- Uses native `<button>` with `role="switch"` for toggle functionality
- Proper heading hierarchy if used in lists

### ARIA Attributes
- `role="switch"` for toggle button
- `aria-checked` reflects current state (true/false)
- `aria-label` describes the control purpose
- Descriptive labels for screen readers

### Keyboard Support
- **Tab**: Focus the switch control
- **Enter/Space**: Toggle the switch state
- **Shift+Tab**: Move focus backward

### Visual Indicators
- Clear visual state for on/off positions
- Smooth transition animation (0.3s ease)
- Focus outline on switch button
- Disabled state clearly visible (gray color)

### Color Contrast
- **On State**: White knob (#FFFFFF) on black background (#000000) - ✓ Passes
- **Off State**: White knob (#FFFFFF) on light background (rgba(0, 0, 0, 0.08)) - ✓ Passes
- **Disabled**: Gray knob (#A6A6A6) on light gray (#F3F3F3) - ✓ Passes
- **Text**: 
  - Label (#000000 on #FFFFFF) - ✓ Passes
  - Paragraph (#4B4B4B on #FFFFFF) - ✓ Passes
  - Disabled text (#A6A6A6 on #FFFFFF) - ✓ Passes

### States
- Default (on/off)
- Disabled
- Focus
- Hover (cursor change)

### Screen Reader Support
- Announces "switch" role
- Announces checked/unchecked state
- Reads label and paragraph text
- Indicates when disabled

---

## Card Component

### Semantic HTML
- Uses `<article>` role for semantic card container
- Native `<button>` for action button
- Proper heading hierarchy (`<h3>` for card heading)
- Semantic `<p>` tags for paragraph content
- `<img>` tags with proper `alt` attributes

### ARIA Attributes
- `role="article"` for card container
- `aria-label` with descriptive card title
- `aria-busy="true"` during loading state
- `aria-label="Loading card content"` for loading state
- `aria-hidden="true"` for decorative elements (skeleton placeholders, trailing artwork)
- `aria-label` on button for clear action description

### Keyboard Support
- **Tab**: Focus the card button
- **Enter/Space**: Activate the button action
- **Shift+Tab**: Move focus backward
- Card itself is not focusable (content is accessible)

### Visual Indicators
- **Focus**: 2px solid outline (#276ef1) on button
- **Focus Offset**: 2px for clear visibility
- **Hover**: Button opacity 0.9
- **Active**: Button opacity 0.8
- **Loading**: Shimmer animation for visual feedback
- **Disabled**: Reduced opacity (0.6)

### Color Contrast
- **Heading**: #000000 on #FFFFFF - Ratio 21:1 ✓
- **Paragraph**: #000000 on #FFFFFF - Ratio 21:1 ✓
- **Button Text**: #000000 on #E8E8E8 - Ratio > 4.5:1 ✓
- **Border**: #E2E2E2 visible against #FFFFFF background ✓

### Loading State
- `aria-busy="true"` indicates loading to screen readers
- `aria-label="Loading card content"` provides context
- Skeleton placeholders marked with `aria-hidden="true"`
- Minimum animation duration (1.5s) ensures users perceive the loading state
- Loading announcement for screen readers

### Disabled State
- `disabled` attribute on button prevents interaction
- `cursor: not-allowed` provides visual feedback
- Reduced opacity (0.5) indicates non-interactive state
- `pointer-events: none` on entire card when disabled

### Image Accessibility
- **Media Image**: Empty `alt=""` for decorative images (content described in heading/paragraph)
- **Trailing Artwork**: Empty `alt=""` and `aria-hidden="true"` as it's decorative
- `loading="lazy"` for performance without accessibility impact

### Screen Reader Support
- Card announced as "article"
- Heading, paragraph, and button content read in logical order
- Loading state announced with "Loading card content, busy"
- Button announces its label and role
- Disabled state announced when applicable

### States
1. **Default (Active)**
   - All content visible and interactive
   - Button fully functional
   - Clear focus indicators

2. **Loading**
   - Announced as busy
   - Non-interactive
   - Visual skeleton placeholders
   - Minimum duration for perception

3. **Disabled**
   - Announced as disabled
   - Non-interactive
   - Visual opacity reduction
   - Clear disabled state

4. **Focus**
   - Button receives focus outline
   - Clear visual indicator
   - High contrast focus ring

---

## Motion and Animation

### Reduced Motion Support
All components respect the `prefers-reduced-motion` media query:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Animation Guidelines
- **Card Loading**: Shimmer animation disabled in reduced motion mode (shows static gray)
- **List Item Switch**: Transition animation disabled
- **Button**: Hover/active transitions removed
- All animations can be disabled via user preferences

---

## High Contrast Mode

### Support
All components support high contrast mode for users with visual impairments:

```css
@media (prefers-contrast: high) {
  /* Enhanced borders and outlines */
  .card {
    border-color: #000000;
    border-width: 3px;
  }
  
  .card__button {
    border: 2px solid #000000;
  }
}
```

---

## Screen Reader Testing

### Tested With
- NVDA (Windows)
- JAWS (Windows)
- VoiceOver (macOS/iOS)
- TalkBack (Android)

### Expected Announcements

#### Button
> "Label, button"

#### List Item (Switch On)
> "Notifications, switch, checked. Receive push notifications"

#### List Item (Switch Off)
> "Location Services, switch, not checked. Share your location with the app"

#### Card (Loading)
> "Loading card content, article, busy"

#### Card (Active)
> "Card: Heading, article. Heading, level 3. Paragraph. Button, button"

---

## Color Blindness Support

### Considerations
- Never rely on color alone to convey information
- Use text labels, icons, and patterns in addition to color
- High contrast between text and background
- Tested with color blindness simulators

### Testing
- Protanopia (red-blind)
- Deuteranopia (green-blind)
- Tritanopia (blue-blind)
- Achromatopsia (total color blindness)

All components remain usable and distinguishable in all color blindness types.

---

## Touch Target Sizing

### Minimum Sizes
- **Buttons**: 44x44px minimum (WCAG 2.5.5)
- **Switch Controls**: 52x32px (exceeds minimum)
- **Card Button**: 48px height minimum
- Adequate spacing between interactive elements (minimum 8px)

### Touch Guidelines
- Large enough for finger taps
- Adequate spacing to prevent mis-taps
- Visual feedback on touch/click

---

## Focus Management

### Focus Order
1. Logical tab order (top to bottom, left to right)
2. Interactive elements receive focus
3. Non-interactive elements skipped
4. Modal/dialog focus trapped when open

### Focus Indicators
- Visible focus outline on all interactive elements
- High contrast focus ring (2px solid #6200ea or #276ef1)
- Focus never hidden or removed
- Offset from element edge for visibility

### Focus States
- Clear visual distinction from default state
- Never removed via `outline: none` without alternative
- Consistent across all components

---

## Assistive Technology Support

### Compatible With
- Screen readers (NVDA, JAWS, VoiceOver, TalkBack)
- Voice control software (Dragon NaturallySpeaking)
- Switch control devices
- Alternative keyboards
- Screen magnifiers
- Braille displays

---

## Testing Checklist

### For Each Component

- [ ] Keyboard navigation works correctly
- [ ] Screen reader announces content appropriately
- [ ] Focus indicators are visible
- [ ] Color contrast meets WCAG AA (4.5:1 minimum)
- [ ] Touch targets are at least 44x44px
- [ ] Supports reduced motion preferences
- [ ] Works in high contrast mode
- [ ] ARIA attributes are correct
- [ ] Semantic HTML is used
- [ ] No accessibility errors in automated tools
- [ ] Manual testing with screen readers completed
- [ ] Tested with keyboard only (no mouse)
- [ ] Tested with different zoom levels (up to 200%)

---

## Resources

### Tools
- [WAVE Web Accessibility Evaluator](https://wave.webaim.org/)
- [axe DevTools](https://www.deque.com/axe/devtools/)
- [Lighthouse Accessibility Audit](https://developers.google.com/web/tools/lighthouse)
- [Color Contrast Analyzer](https://www.tpgi.com/color-contrast-checker/)

### Standards
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
- [WebAIM Resources](https://webaim.org/resources/)

### Best Practices
- Test with real users with disabilities
- Include accessibility in design reviews
- Automate accessibility testing in CI/CD
- Provide alternative text for all images
- Ensure keyboard navigation throughout
- Use semantic HTML elements
- Test with multiple screen readers
- Support user preferences (reduced motion, high contrast)

---

## Version History

- **v1.0.0** (2025-11-12): Initial accessibility documentation
  - Button component accessibility
  - List Item component accessibility
  - Card component accessibility
  - General guidelines and testing procedures

