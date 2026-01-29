# Button Component Guidelines

## Overview

A minimal button component from the Uber Base Gallery design system. This button features a light gray background with black text in a pill-shaped design, following Uber's design language.

## Figma Reference

- **File**: Uber ✖ Base Gallery
- **Node ID**: `21149:269420`
- **Design Date**: Current
- **Figma URL**: https://www.figma.com/design/Nvkcrc7Tz7xoGp2GQ72MPY/Uber-%E2%9D%96-Base-Gallery?node-id=21149-269420&m=dev

## Visual Specifications

### Colors

- **Background**: `rgba(0, 0, 0, 0.08)` (Background++/DEPRECATED_backgroundOverlayLight)
- **Text**: `#000000` (Content / contentPrimary)

### Typography

- **Font Family**: Uber Move Text (falls back to system fonts)
- **Font Weight**: 500 (Medium)
- **Font Size**: 12px (Label/X Small)
- **Line Height**: 16px
- **Text Align**: Center
- **Font Style**: Normal

### Layout

- **Border Radius**: 28px (pill-shaped)
- **Minimum Width**: 52px
- **Horizontal Padding**: 8px (content area)
- **Vertical Padding**: 6px (button)
- **Content Gap**: 8px

### States

- **Default**: Opacity 100%
- **Hover**: Opacity 90%
- **Active**: Opacity 80%

## Usage

### React Component

```jsx
import Button from './components/Button';

function App() {
  const handleClick = () => {
    console.log('Button clicked!');
  };

  return (
    <Button 
      label="Click Me" 
      onClick={handleClick} 
    />
  );
}
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | `"Label"` | The text displayed on the button |
| `onClick` | `function` | - | Event handler for click events |
| `className` | `string` | `""` | Additional CSS classes to apply |

## Accessibility

- Uses semantic `<button>` element
- Supports keyboard navigation (Enter/Space)
- Includes focus states with outline
- Maintains proper contrast ratios (WCAG AA compliant)

## File Structure

```
src/components/
  ├── Button.jsx      # Component implementation
  └── Button.css      # Component styles
```

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- System font stack fallback for broad compatibility
- No dependencies required

## Notes

- The Uber Move Text font is proprietary. The component uses system fonts as fallback.
- Minimum width ensures the button is always usable, even with short labels.
- The component is fully self-contained and does not require external dependencies.

## Future Considerations

- Add size variants (small, medium, large)
- Add disabled state
- Add loading state
- Add icon support
- Create theming system for different color schemes

