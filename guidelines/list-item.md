# List Item with Switch Component Guidelines

## Overview

A list item component with integrated toggle switch from the Uber Base Gallery design system. This component displays a label, descriptive paragraph, and an iOS-style toggle switch for enabling/disabling settings or features.

## Figma Reference

- **File**: Uber ✖ Base Gallery
- **Node ID (Active)**: `19490:327`
- **Node ID (Disabled)**: `19490:349`
- **Design Date**: Current
- **Figma URL (Active)**: https://www.figma.com/design/Nvkcrc7Tz7xoGp2GQ72MPY/Uber-%E2%9D%96-Base-Gallery?node-id=19490-327
- **Figma URL (Disabled)**: https://www.figma.com/design/Nvkcrc7Tz7xoGp2GQ72MPY/Uber-%E2%9D%96-Base-Gallery?node-id=19490-349

## Visual Specifications

### Colors

#### Active State
- **Background**: `#ffffff` (Background / backgroundPrimary)
- **Label Text**: `#000000` (Content / contentPrimary)
- **Paragraph Text**: `#4B4B4B` (Content / contentSecondary)
- **Switch Track (On)**: `#000000` (Inverse / Background / backgroundInversePrimary)
- **Switch Track (Off)**: `rgba(0, 0, 0, 0.08)` (Background++/DEPRECATED_backgroundOverlayLight)
- **Switch Knob**: `#FFFFFF` (Inverse/Content/contentInversePrimary)

#### Disabled State
- **Text Color**: `#A6A6A6` (Content++ / contentStateDisabled)
- **Switch Track**: `#F3F3F3` (Background++/backgroundStateDisabled)
- **Switch Knob**: `#A6A6A6` (Content++ / contentStateDisabled)

#### Divider
- **Color**: `rgba(0, 0, 0, 0.08)`
- **Height**: 1px
- **Position**: Bottom of list item, indented 16px from left

### Typography

#### Label
- **Font Family**: Uber Move Text (falls back to system fonts)
- **Font Weight**: 500 (Medium)
- **Font Size**: 16px (Label / Medium)
- **Line Height**: 20px
- **Text Overflow**: Ellipsis with nowrap

#### Paragraph
- **Font Family**: Uber Move Text (falls back to system fonts)
- **Font Weight**: 400 (Regular)
- **Font Size**: 14px (Paragraph / Small)
- **Line Height**: 20px
- **Text Overflow**: Ellipsis with nowrap

### Layout

#### List Item Container
- **Background**: White
- **Full Width**: 100%
- **Padding Left**: 16px
- **Padding Right**: 0

#### Text Frame
- **Vertical Padding**: 16px
- **Gap Between Label and Paragraph**: 4px
- **Flex**: 1 (takes available space)

#### Switch Specifications
- **Track Width**: 52px
- **Track Height**: 32px
- **Track Border Radius**: 16px (fully rounded)
- **Knob Size**: 28px × 28px
- **Knob Border Radius**: 50% (circular)
- **Animation Duration**: 0.3s ease

### Switch States

| State | Track Color | Knob Position | Knob Color |
|-------|-------------|---------------|------------|
| **Off (Enabled)** | `rgba(0, 0, 0, 0.08)` | Left (calc(50% - 10px)) | White |
| **On (Enabled)** | Black | Right (calc(50% + 10px)) | White |
| **Disabled** | `#F3F3F3` | Maintains position | Gray (#A6A6A6) |

## Usage

### React Component

```jsx
import ListItem from './components/ListItem';

function App() {
  const handleChange = (isChecked) => {
    console.log('Switch toggled:', isChecked);
  };

  return (
    <div>
      {/* Basic usage */}
      <ListItem 
        label="Notifications" 
        paragraph="Receive push notifications"
        defaultChecked={true}
        onChange={handleChange}
      />

      {/* Disabled state */}
      <ListItem 
        label="Premium Feature" 
        paragraph="Upgrade to enable this feature"
        disabled={true}
      />
    </div>
  );
}
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | `"Label"` | The primary label text |
| `paragraph` | `string` | `"Paragraph"` | The secondary descriptive text |
| `defaultChecked` | `boolean` | `false` | Initial checked state of the switch |
| `disabled` | `boolean` | `false` | Whether the switch is disabled |
| `onChange` | `function` | - | Callback function called when switch is toggled, receives new boolean state |
| `className` | `string` | `""` | Additional CSS classes to apply to the root element |

## Component Behavior

### Interactive States

1. **Default (Unchecked)**
   - Switch track is light gray
   - Knob is positioned on the left side
   - Full text color

2. **Checked**
   - Switch track becomes black
   - Knob smoothly animates to the right side
   - Text remains full color

3. **Disabled**
   - Switch cannot be toggled
   - All colors become muted gray
   - Cursor changes to `not-allowed`

4. **Focus (Keyboard Navigation)**
   - Purple outline appears around switch
   - Supports Space/Enter key activation

### Animation

- Knob position transitions smoothly with `0.3s ease` timing
- Track background color transitions with `0.3s ease` timing
- No layout shift during state changes

## Accessibility

- Uses semantic `<button>` element with `role="switch"`
- Includes `aria-checked` attribute for screen readers
- Supports keyboard navigation (Tab, Space, Enter)
- Focus indicator with 2px purple outline
- Disabled state properly communicated to assistive technologies
- Maintains proper color contrast ratios (WCAG AA compliant)
- Label and paragraph are properly associated with the switch

## File Structure

```
src/components/
  ├── ListItem.jsx      # Component implementation
  └── ListItem.css      # Component styles

guidelines/
  └── list-item.md      # This documentation file
```

## Implementation Details

### State Management

The component uses React's `useState` hook to manage the checked state internally. This allows it to work as a controlled or uncontrolled component:

- **Uncontrolled**: Set `defaultChecked` and handle changes via `onChange`
- **Controlled**: (Future enhancement) Accept `checked` prop for external state control

### CSS Architecture

- BEM naming convention for class names
- Component-scoped styles (no global pollution)
- Supports system font fallback for compatibility
- Mobile-responsive with breakpoint at 768px

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- iOS Safari (native iOS switch appearance)
- Graceful degradation for older browsers
- No external dependencies required

## Best Practices

### Do's ✅

- Use descriptive labels that clearly indicate what the switch controls
- Provide helpful paragraph text that explains the feature
- Group related list items together
- Respect disabled state for features requiring prerequisites
- Use `onChange` callback to respond to state changes

### Don'ts ❌

- Don't use extremely long labels (they will truncate)
- Don't nest interactive elements inside the list item
- Don't override the switch animation timing (UX consistency)
- Don't use for binary choices that need immediate action (use buttons instead)

## Common Use Cases

1. **Settings Pages**
   - Enable/disable notifications
   - Toggle privacy settings
   - Manage feature preferences

2. **Permissions**
   - Location access
   - Camera access
   - Microphone access

3. **Feature Flags**
   - Beta feature opt-in
   - Experimental features
   - Advanced settings

## Future Considerations

- Add controlled component mode (accept `checked` prop)
- Add loading state for async operations
- Add success/error feedback animations
- Support for icons in the text frame
- Multiline paragraph support
- Right-to-left (RTL) language support
- Add haptic feedback option for mobile devices

## Notes

- The Uber Move Text font is proprietary. The component uses system fonts as fallback.
- The switch follows iOS design patterns for familiarity and consistency.
- The component is fully self-contained with no external dependencies.
- Divider is automatically included and indented to align with text content.

## Design Tokens Reference

```css
/* Colors */
--color-content-primary: #000000;
--color-content-secondary: #4B4B4B;
--color-content-disabled: #A6A6A6;
--color-background-primary: #FFFFFF;
--color-background-inverse-primary: #000000;
--color-background-overlay-light: rgba(0, 0, 0, 0.08);
--color-background-disabled: #F3F3F3;
--color-content-inverse-primary: #FFFFFF;

/* Typography */
--font-family-base: 'Uber Move Text', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-size-label-medium: 16px;
--font-size-paragraph-small: 14px;
--font-weight-medium: 500;
--font-weight-regular: 400;
--line-height-text: 20px;

/* Layout */
--spacing-xs: 4px;
--spacing-sm: 8px;
--spacing-md: 16px;
--switch-track-width: 52px;
--switch-track-height: 32px;
--switch-knob-size: 28px;
```

## Version History

- **v1.0.0** (Current): Initial implementation with active and disabled states

