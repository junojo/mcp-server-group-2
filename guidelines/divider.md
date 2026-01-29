# Divider Component Guidelines

## Overview

A minimal divider component from the Uber Base Gallery design system. This divider features a 1px horizontal line that can be displayed in two variants: full-width or half-width (starting from an offset), following Uber's design language for content separation.

## Figma Reference

### Divider Full
- **File**: Uber UI Design (Community)
- **Node ID**: `10:232`
- **Figma URL**: https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=10-232

### Divider Half
- **File**: Uber UI Design (Community)
- **Node ID**: `7:105`
- **Figma URL**: https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=7-105

## Visual Specifications

### Colors

- **Line Color**: `#E2E2E2` (black-10)

### Layout

#### Full Variant
- **Height**: 1px
- **Width**: 100% (max 376px)
- **Position**: Line spans entire width

#### Half Variant
- **Height**: 1px
- **Width**: 100% (max 376px)
- **Position**: Line starts 57px from the left
- **Responsive**: Starts at 15% from left on screens < 376px

## Usage

### React Component

```jsx
import Divider from './components/Divider';

function App() {
  return (
    <div>
      {/* Full-width divider */}
      <Divider type="full" />
      
      {/* Half-width divider (with offset) */}
      <Divider type="half" />
      
      {/* Default is full */}
      <Divider />
    </div>
  );
}
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `type` | `string` | `"full"` | Type of divider: `"full"` or `"half"` |
| `className` | `string` | `""` | Additional CSS classes to apply |

### Examples

#### Content Separator
```jsx
<div className="content">
  <section>
    <h2>Section 1</h2>
    <p>Content here...</p>
  </section>
  
  <Divider type="full" />
  
  <section>
    <h2>Section 2</h2>
    <p>Content here...</p>
  </section>
</div>
```

#### List Item Separator
```jsx
<ul className="list">
  <li>
    <img src="avatar.jpg" alt="User" />
    <span>User Name</span>
  </li>
  
  <Divider type="half" />
  
  <li>
    <img src="avatar2.jpg" alt="User 2" />
    <span>User Name 2</span>
  </li>
</ul>
```

## Accessibility

- Uses `role="separator"` for screen readers
- Includes `aria-orientation="horizontal"` to indicate direction
- Purely decorative, doesn't interfere with keyboard navigation
- Sufficient contrast with background (WCAG AA compliant)

## Responsive Behavior

The component adapts to different screen sizes:

- **Desktop/Tablet (> 376px)**: Fixed maximum width of 376px
- **Mobile (< 376px)**: 
  - Full-width divider spans 100%
  - Half divider starts at 15% from left (proportional)

## File Structure

```
src/components/
  ├── Divider.jsx      # Component implementation
  └── Divider.css      # Component styles
```

## Use Cases

### Full Divider
- Separating major sections of content
- Between different types of information
- At page or card boundaries
- Full-width lists

### Half Divider
- Between list items with icons/avatars on the left
- In chat or message lists
- Separating items where left alignment context exists
- When maintaining visual hierarchy with left-side content

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- IE11+ with minor CSS adjustments
- No dependencies required
- Fully responsive

## Design Tokens

```css
/* Colors */
--divider-color: #E2E2E2;  /* black-10 */

/* Layout */
--divider-height: 1px;
--divider-max-width: 376px;
--divider-half-offset: 57px;
--divider-half-offset-mobile: 15%;
```

## Notes

- The divider is purely presentational and doesn't affect document flow
- Use semantic HTML headings and sections for content structure
- The half variant is designed for use with content that has left-aligned elements (avatars, icons, etc.)
- Component uses max-width to prevent excessive stretching on large screens

## Best Practices

✅ **DO:**
- Use full dividers between major content sections
- Use half dividers in lists with left-aligned avatars/icons
- Consider vertical spacing around dividers
- Use sparingly to avoid visual clutter

❌ **DON'T:**
- Overuse dividers - white space often works better
- Mix full and half dividers in the same list
- Use dividers as the only way to separate content
- Forget to test responsiveness on mobile devices

## Future Considerations

- Add vertical orientation support
- Add thickness variants (thin, medium, thick)
- Add color variants for different themes
- Add dashed or dotted line styles
- Create gradient dividers
- Add animation on scroll/reveal

## Related Components

- **ListItem**: Often uses half divider for separation
- **Card**: May use full divider to separate sections
- **MessageCard**: Can use half divider between messages

## Version History

- **v1.0.0**: Initial release with full and half variants

