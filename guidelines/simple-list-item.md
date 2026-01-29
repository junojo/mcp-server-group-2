# Simple List Item Component Guidelines

## Overview

A basic list item component from the Uber Base Gallery design system. This component displays a simple text label with a bottom divider, suitable for displaying lists of items, menu options, or navigation elements.

## Figma Reference

- **File**: Uber ✖ Base Gallery
- **Node ID**: `19490:1375`
- **Design Date**: Current
- **Figma URL**: https://www.figma.com/design/Nvkcrc7Tz7xoGp2GQ72MPY/Uber-%E2%9D%96-Base-Gallery?node-id=19490-1375

## Visual Specifications

### Colors

#### Default State
- **Background**: `#FFFFFF` (Background / backgroundPrimary)
- **Label Text**: `#000000` (Content / contentPrimary)
- **Divider**: `#E8E8E8` (Border / borderOpaque)

#### Interactive States (when onClick provided)
- **Hover Background**: `rgba(0, 0, 0, 0.02)`
- **Active Background**: `rgba(0, 0, 0, 0.04)`
- **Focus Outline**: `#6200ea` (2px solid)

#### Disabled State
- **Opacity**: 0.5
- **Text Color**: `#A6A6A6` (Content++ / contentStateDisabled)
- **Cursor**: `not-allowed`

### Typography

#### Label
- **Font Family**: Uber Move Text (falls back to system fonts)
- **Font Weight**: 500 (Medium)
- **Font Size**: 16px (Label / Medium)
- **Line Height**: 20px
- **Color**: #000000 (Content / contentPrimary)
- **Text Wrap**: Pre-wrap with word-break

### Layout

#### Container
- **Display**: Flex column
- **Background**: White
- **Full Width**: 100%
- **Box Sizing**: Border-box

#### Content Frame
- **Display**: Flex row
- **Alignment**: Items center
- **Padding Right**: 16px (mobile: 12px)
- **Padding Left**: 0

#### Spacer
- **Width**: 16px (mobile: 12px)
- **Height**: 100%
- **Flex Shrink**: 0

#### Text Frame
- **Flex**: 1
- **Vertical Padding**: 12px
- **Justify Content**: Center
- **Min Width**: 0 (for text overflow)

#### Divider
- **Height**: 1px
- **Color**: `#E8E8E8` (Border / borderOpaque)
- **Padding Left**: 16px (mobile: 12px)
- **Full Width**: 100%

## Usage

### React Component

```jsx
import SimpleListItem from './components/SimpleListItem';

function App() {
  return (
    <div>
      {/* Basic non-interactive list item */}
      <SimpleListItem label="Settings" />
      
      {/* Interactive list item */}
      <SimpleListItem 
        label="Profile" 
        onClick={() => console.log('Profile clicked')}
      />
      
      {/* Disabled state */}
      <SimpleListItem 
        label="Premium Feature" 
        onClick={() => console.log('Clicked')}
        disabled={true}
      />
      
      {/* Custom label */}
      <SimpleListItem label="My Account Details" />
    </div>
  );
}
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | `"Label"` | The text content to display |
| `onClick` | `function` | - | Optional callback when item is clicked. Makes the item interactive |
| `disabled` | `boolean` | `false` | Whether the item is disabled (only applies when onClick is provided) |
| `className` | `string` | `""` | Additional CSS classes to apply to the root element |

## Component Behavior

### Interactive States

1. **Default (Non-interactive)**
   - No hover effects
   - Not focusable
   - Acts as a static list item

2. **Interactive (onClick provided)**
   - Hover shows light gray background
   - Active shows slightly darker background
   - Focusable via keyboard (Tab)
   - Activatable via Enter or Space key
   - Focus ring appears on keyboard navigation

3. **Disabled (with onClick)**
   - Reduced opacity (0.5)
   - `not-allowed` cursor
   - Click events prevented
   - Keyboard navigation disabled
   - Text color becomes muted gray

### Keyboard Navigation

When interactive (`onClick` provided):
- **Tab**: Focus the item
- **Enter/Space**: Activate the item
- **Disabled items**: Not focusable

### Animation

- Background color transitions: `0.2s ease`
- Respects `prefers-reduced-motion` for accessibility

## Accessibility

- **Semantic HTML**: Uses `<div>` with appropriate ARIA roles when interactive
- **Role**: Automatically set to `"button"` when `onClick` is provided
- **ARIA**: `aria-disabled` attribute set when disabled
- **Keyboard Support**: Full keyboard navigation when interactive
- **Focus Indicator**: Clear 2px purple outline for keyboard focus
- **Screen Reader**: Properly announces label and state
- **Color Contrast**: WCAG AA compliant (4.5:1 minimum)
- **Touch Target**: Minimum 44px height (12px padding × 2 + 20px line-height)

## File Structure

```
src/components/
  ├── SimpleListItem.jsx      # Component implementation
  └── SimpleListItem.css      # Component styles

guidelines/
  └── simple-list-item.md     # This documentation file
```

## Implementation Details

### State Management

This is a stateless component. State management should be handled by the parent component if needed.

### CSS Architecture

- **Naming Convention**: BEM-like naming for clarity
- **Component Scoping**: All styles scoped to `.simple-list-item` prefix
- **System Font Fallback**: Graceful degradation for font availability
- **Mobile Responsive**: Adjusts spacing at 768px breakpoint

### Flexibility

- Can be used standalone or in a list container
- Works with or without onClick (interactive vs display-only)
- Supports custom className for extending styles
- Accepts all standard div props via spread operator

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- iOS Safari
- Android Chrome
- Graceful degradation for older browsers
- No external dependencies required

## Best Practices

### Do's ✅

- Use for simple list items without complex interactions
- Provide clear, concise labels
- Group related items in a container
- Use `onClick` for navigation or simple actions
- Respect disabled state for unavailable options
- Keep labels short and descriptive

### Don'ts ❌

- Don't use for complex list items with multiple actions (use ListItem with controls instead)
- Don't use extremely long labels (consider ellipsis or multiline alternatives)
- Don't nest interactive elements inside the label
- Don't override the divider styling (maintain consistency)
- Don't use for primary actions (use Button instead)

## Common Use Cases

1. **Navigation Lists**
   - Settings menu items
   - Profile sections
   - Category navigation

2. **Simple Menus**
   - Action sheets
   - Context menus
   - Option lists

3. **Display Lists**
   - Feature lists
   - Information items
   - Read-only data display

4. **Selection Lists**
   - Single-select options
   - Radio group alternatives
   - Choice lists

## Differences from ListItem

| Feature | SimpleListItem | ListItem (with Switch) |
|---------|---------------|------------------------|
| **Complexity** | Simple, single label | Label + paragraph + switch |
| **Interaction** | Optional click | Toggle switch |
| **Use Case** | Navigation, selection | Settings, toggles |
| **Components** | Text + divider | Text + switch + divider |
| **State** | Stateless | Stateful (checked/unchecked) |

## Future Considerations

- Add support for icons (left or right)
- Add support for secondary text
- Add support for badges or counts
- Add support for custom divider styles
- Add chevron/arrow for navigation indication
- Add multiline label support
- Right-to-left (RTL) language support
- Add loading state indicator

## Design Tokens Reference

```css
/* Colors */
--color-content-primary: #000000;
--color-content-disabled: #A6A6A6;
--color-background-primary: #FFFFFF;
--color-border-opaque: #E8E8E8;
--color-focus: #6200ea;

/* Typography */
--font-family-base: 'Uber Move Text', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-size-label-medium: 16px;
--font-weight-medium: 500;
--line-height-text: 20px;

/* Layout */
--spacing-xs: 4px;
--spacing-sm: 8px;
--spacing-md: 12px;
--spacing-lg: 16px;
--divider-height: 1px;

/* Interaction */
--transition-duration: 0.2s;
--transition-timing: ease;
--focus-outline-width: 2px;
--focus-outline-offset: -2px;
```

## Notes

- The Uber Move Text font is proprietary. The component uses system fonts as fallback.
- Divider is automatically included and indented 16px from the left edge.
- Component is fully self-contained with no external dependencies.
- The spacer element maintains consistent left padding across the design system.
- Focus outline is inset to avoid layout shifts on focus state.

## Checklist for Implementation

- [x] Design matches Figma exactly
- [x] All states implemented (default, hover, active, focus, disabled)
- [x] Accessibility complete (WCAG 2.1 AA)
- [x] Keyboard navigation functional
- [x] Screen reader support
- [x] Documentation complete
- [x] Props documented with types and defaults
- [x] Responsive and mobile-friendly
- [x] Performance optimized
- [x] Code follows project standards

## Version History

- **v1.0.0** (Current): Initial implementation with interactive and non-interactive modes

## Related Components

- `ListItem` - Complex list item with label, paragraph, and toggle switch
- `RadioListItem` - List item with radio button selection
- `LocationListItem` - List item for location/address display

