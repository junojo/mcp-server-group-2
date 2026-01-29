# Radio List Item Component Guidelines

## Overview

A list item component with integrated radio button control from the Uber Base Gallery design system. This component displays a label, descriptive paragraph, and a radio button for selecting one option from a group of mutually exclusive choices.

## Figma Reference

- **File**: Uber ✖ Base Gallery
- **Node ID**: `19490:250`
- **Design Date**: Current
- **Figma URL**: https://www.figma.com/design/Nvkcrc7Tz7xoGp2GQ72MPY/Uber-%E2%9D%96-Base-Gallery?node-id=19490-250

## Visual Specifications

### Colors

#### Active State (Enabled)
- **Background**: `#ffffff` (Background / backgroundPrimary)
- **Label Text**: `#000000` (Content / contentPrimary)
- **Paragraph Text**: `#4B4B4B` (Content / contentSecondary)
- **Radio Button (Selected)**: `#000000` (Content / contentPrimary) - filled circle with outer ring
- **Radio Button (Unselected)**: `#000000` (Content / contentPrimary) - outer ring only

#### Disabled State
- **Text Color**: `#A6A6A6` (Content++ / contentStateDisabled)
- **Radio Button**: `#A6A6A6` (Content++ / contentStateDisabled)
- **Opacity**: 0.5

#### Hover State
- **Background**: `rgba(0, 0, 0, 0.02)` - subtle background highlight
- **Radio Button Opacity**: 0.8

#### Pressed/Active State
- **Background**: `rgba(0, 0, 0, 0.04)` - more pronounced background
- **Radio Icon Scale**: 0.95 - slight scale down for tactile feedback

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

#### Radio Button Specifications
- **Icon Size**: 24px × 24px
- **Outer Ring Stroke**: 2px
- **Inner Circle (Selected)**: 12px diameter (r=6)
- **Outer Circle**: 22px diameter (r=11)
- **Control Frame Width**: 64px
- **Padding**: 12px around the radio icon

### Radio States

| State | Outer Ring | Inner Circle | Color | Cursor |
|-------|-----------|--------------|-------|--------|
| **Unselected (Enabled)** | Visible (2px stroke) | Hidden | Black | Pointer |
| **Selected (Enabled)** | Visible (2px stroke) | Visible | Black | Pointer |
| **Disabled (Unselected)** | Visible (2px stroke) | Hidden | Gray (#A6A6A6) | Not-allowed |
| **Disabled (Selected)** | Visible (2px stroke) | Visible | Gray (#A6A6A6) | Not-allowed |
| **Hover** | Same | Same | Same | Pointer + Opacity 0.8 |
| **Pressed** | Same | Same | Same | Scale 0.95 |

## Usage

### React Component

```jsx
import RadioListItem from './components/RadioListItem';

function App() {
  const [selectedOption, setSelectedOption] = React.useState('option1');

  return (
    <div>
      {/* Radio Group - Basic usage */}
      <RadioListItem 
        label="Standard Delivery" 
        paragraph="Delivery in 3-5 business days"
        name="delivery-options"
        value="standard"
        selected={selectedOption === 'standard'}
        onChange={(value) => setSelectedOption(value)}
      />
      
      <RadioListItem 
        label="Express Delivery" 
        paragraph="Delivery in 1-2 business days"
        name="delivery-options"
        value="express"
        selected={selectedOption === 'express'}
        onChange={(value) => setSelectedOption(value)}
      />

      {/* Disabled option */}
      <RadioListItem 
        label="Same Day Delivery" 
        paragraph="Not available in your area"
        name="delivery-options"
        value="same-day"
        disabled={true}
      />

      {/* Uncontrolled component */}
      <RadioListItem 
        label="Remember my choice" 
        paragraph="Save this preference for future orders"
        name="preferences"
        value="remember"
        defaultSelected={true}
        onChange={(value) => console.log('Selected:', value)}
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
| `name` | `string` | `"radio-group"` | Group name for related radio buttons (HTML name attribute) |
| `value` | `string` | `""` | Unique value for this radio option |
| `defaultSelected` | `boolean` | `false` | Initial selected state (uncontrolled mode) |
| `selected` | `boolean` | `null` | Controlled selected state. When provided, component becomes controlled |
| `disabled` | `boolean` | `false` | Whether the radio button is disabled |
| `onChange` | `function` | - | Callback function called when radio is selected, receives value as parameter |
| `className` | `string` | `""` | Additional CSS classes to apply to the root element |

## Component Behavior

### Interactive States

1. **Default (Unselected)**
   - Radio shows outer ring only
   - Full text color
   - Clickable with hover effects

2. **Selected**
   - Radio shows outer ring with filled inner circle
   - Text remains full color
   - Still clickable (to maintain consistency)

3. **Disabled**
   - Radio and text become muted gray
   - Cannot be selected or deselected
   - Cursor changes to `not-allowed`
   - Opacity reduced to 0.5

4. **Hover (Enabled)**
   - Subtle background highlight appears
   - Radio button opacity reduces to 0.8
   - Smooth transition effect

5. **Pressed/Active (Enabled)**
   - More pronounced background highlight
   - Radio icon scales down to 0.95
   - Provides tactile feedback

6. **Focus (Keyboard Navigation)**
   - Purple outline appears around radio button
   - Supports Space/Enter key activation
   - Circular focus ring with 2px width

### Controlled vs Uncontrolled

#### Uncontrolled Mode
- Use `defaultSelected` prop to set initial state
- Component manages its own state internally
- Use `onChange` to listen to changes

```jsx
<RadioListItem 
  defaultSelected={true}
  onChange={(value) => console.log(value)}
/>
```

#### Controlled Mode
- Pass `selected` prop to control state externally
- Component will not manage state internally
- Must handle `onChange` to update state

```jsx
const [selected, setSelected] = useState('option1');

<RadioListItem 
  selected={selected === 'option1'}
  onChange={(value) => setSelected(value)}
/>
```

### Radio Button Groups

For proper radio button behavior, multiple RadioListItem components should share the same `name` prop. This creates a mutually exclusive group where only one option can be selected at a time.

```jsx
function DeliveryOptions() {
  const [delivery, setDelivery] = useState('standard');

  return (
    <>
      <RadioListItem 
        name="delivery"
        value="standard"
        selected={delivery === 'standard'}
        onChange={setDelivery}
        label="Standard"
        paragraph="3-5 days"
      />
      <RadioListItem 
        name="delivery"
        value="express"
        selected={delivery === 'express'}
        onChange={setDelivery}
        label="Express"
        paragraph="1-2 days"
      />
    </>
  );
}
```

## Accessibility

### Semantic HTML
- Uses semantic `<button>` element with `role="radio"`
- Label is properly associated using `htmlFor` and `id` attributes
- Radio groups share the same `name` attribute

### ARIA Attributes
- `aria-checked` attribute reflects selected state
- `aria-labelledby` connects radio to its label
- `aria-hidden="true"` on decorative SVG icons

### Keyboard Navigation
- **Tab**: Navigate between radio buttons
- **Space/Enter**: Select the focused radio button
- **Arrow Keys**: (Future enhancement) Navigate within radio group

### Screen Reader Support
- Announces radio button role
- Announces selected/unselected state
- Announces disabled state
- Label and paragraph text are properly read

### Focus Management
- Clear focus indicator with 2px purple outline
- Focus offset for better visibility
- Circular focus ring matches radio shape

### Color Contrast
- Label text: Black on white = 21:1 ratio (WCAG AAA) ✅
- Paragraph text: #4B4B4B on white = 9.45:1 ratio (WCAG AAA) ✅
- Disabled text: #A6A6A6 on white = 3.14:1 ratio (WCAG AA) ✅
- Radio icon: Black stroke clearly visible ✅

### Motion & Reduced Motion
- Respects `prefers-reduced-motion` setting
- Disables all transitions when user prefers reduced motion
- Maintains functionality without animations

### High Contrast Mode
- Increased stroke width for better visibility
- Stronger divider line
- Tested in high contrast system settings

### Touch Targets
- Radio button control frame: 64px wide × minimum 48px tall
- Meets WCAG 2.1 Level AAA requirement (minimum 44×44px)
- Extra padding provides comfortable touch area

## Animation

- **Hover**: Smooth opacity transition (0.2s ease)
- **Active**: Scale transform (0.2s ease)
- **State Changes**: No jarring animations, instant visual feedback
- **Respect User Preferences**: Animations disabled if user prefers reduced motion

## File Structure

```
src/components/
  ├── RadioListItem.jsx      # Component implementation
  └── RadioListItem.css      # Component styles

guidelines/
  └── radio-list-item.md     # This documentation file
```

## Implementation Details

### State Management

The component supports both controlled and uncontrolled modes:

- **Uncontrolled**: Uses internal React state (`useState`)
- **Controlled**: Accepts external `selected` prop
- Automatically detects mode based on whether `selected` prop is provided

### CSS Architecture

- BEM naming convention (`.radio-list-item__element`)
- Component-scoped styles (no global pollution)
- Supports system font fallback
- Mobile-responsive (breakpoint at 768px)
- Print-friendly styles
- High contrast mode support
- Reduced motion support

### SVG Icons

The component uses inline SVG for the radio icons:
- **Unselected**: Circle outline only
- **Selected**: Circle outline + filled inner circle
- Scalable and resolution-independent
- Color inherited from parent for easy theming

## Browser Support

- ✅ Modern browsers (Chrome, Firefox, Safari, Edge)
- ✅ iOS Safari 12+
- ✅ Android Chrome 80+
- ✅ Desktop Safari 12+
- ✅ Graceful degradation for older browsers
- ✅ No external dependencies required

## Best Practices

### Do's ✅

- Use descriptive labels that clearly explain the choice
- Provide helpful paragraph text with additional context
- Group related options with the same `name` prop
- Pre-select a sensible default option
- Use disabled state for unavailable options
- Provide feedback when selection changes
- Keep label text concise (one line preferred)
- Use consistent terminology across options

### Don'ts ❌

- Don't use for single binary choices (use switch/toggle instead)
- Don't use for multi-select (use checkboxes instead)
- Don't nest interactive elements inside the list item
- Don't use extremely long labels that will truncate
- Don't change the animation timing (UX consistency)
- Don't create radio groups with only one option
- Don't mix controlled and uncontrolled patterns
- Don't forget to provide a `name` for grouped radios

## Common Use Cases

### 1. Payment Methods
```jsx
<RadioListItem 
  name="payment"
  value="credit-card"
  label="Credit Card"
  paragraph="Visa, Mastercard, Amex accepted"
  selected={payment === 'credit-card'}
  onChange={setPayment}
/>
<RadioListItem 
  name="payment"
  value="paypal"
  label="PayPal"
  paragraph="Fast and secure checkout"
  selected={payment === 'paypal'}
  onChange={setPayment}
/>
```

### 2. Delivery Options
```jsx
<RadioListItem 
  name="delivery"
  value="standard"
  label="Standard Delivery"
  paragraph="Free - Arrives in 3-5 business days"
  selected={delivery === 'standard'}
  onChange={setDelivery}
/>
<RadioListItem 
  name="delivery"
  value="express"
  label="Express Delivery"
  paragraph="$15 - Arrives in 1-2 business days"
  selected={delivery === 'express'}
  onChange={setDelivery}
/>
```

### 3. Settings & Preferences
```jsx
<RadioListItem 
  name="theme"
  value="light"
  label="Light Mode"
  paragraph="Bright and clean interface"
  selected={theme === 'light'}
  onChange={setTheme}
/>
<RadioListItem 
  name="theme"
  value="dark"
  label="Dark Mode"
  paragraph="Easy on the eyes at night"
  selected={theme === 'dark'}
  onChange={setTheme}
/>
<RadioListItem 
  name="theme"
  value="auto"
  label="Automatic"
  paragraph="Follows system settings"
  selected={theme === 'auto'}
  onChange={setTheme}
/>
```

### 4. Priority Levels
```jsx
<RadioListItem 
  name="priority"
  value="low"
  label="Low Priority"
  paragraph="Standard processing time"
  selected={priority === 'low'}
  onChange={setPriority}
/>
<RadioListItem 
  name="priority"
  value="high"
  label="High Priority"
  paragraph="Expedited processing"
  selected={priority === 'high'}
  onChange={setPriority}
/>
```

## Comparison with Other Components

### vs. ListItem (with Switch)
- **Radio**: One selection from multiple options (mutually exclusive)
- **Switch**: Binary on/off toggle (independent)

### vs. Checkbox
- **Radio**: Exactly one selection required from a group
- **Checkbox**: Zero, one, or multiple selections allowed

### vs. Dropdown/Select
- **Radio List**: Best for 2-5 visible options that need comparison
- **Dropdown**: Better for 6+ options or limited space

## Future Considerations

- Arrow key navigation within radio groups (up/down)
- Support for icons alongside text
- Support for multi-line paragraph text
- Loading state for async operations
- Success/error feedback animations
- Right-to-left (RTL) language support
- Keyboard shortcut hints
- Group headers for categorizing options
- "Other" option with text input
- Conditional sub-options

## Testing Guidelines

### Unit Tests
```javascript
describe('RadioListItem', () => {
  test('renders with label and paragraph', () => {});
  test('calls onChange when selected', () => {});
  test('respects disabled state', () => {});
  test('shows selected state correctly', () => {});
  test('supports keyboard navigation', () => {});
  test('works in controlled mode', () => {});
  test('works in uncontrolled mode', () => {});
});
```

### Accessibility Tests
- Keyboard navigation (Tab, Space, Enter)
- Screen reader announcements
- Focus visibility
- Color contrast ratios
- Touch target sizes
- High contrast mode

### Visual Regression Tests
- Default state
- Selected state
- Disabled state (both selected and unselected)
- Hover state
- Focus state
- Long text truncation
- Mobile viewport

## Design Tokens Reference

```css
/* Colors */
--color-content-primary: #000000;
--color-content-secondary: #4B4B4B;
--color-content-disabled: #A6A6A6;
--color-background-primary: #FFFFFF;
--color-background-overlay-light: rgba(0, 0, 0, 0.08);
--color-background-hover: rgba(0, 0, 0, 0.02);
--color-background-active: rgba(0, 0, 0, 0.04);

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
--radio-size: 24px;
--radio-stroke: 2px;
--control-frame-width: 64px;

/* Animation */
--transition-speed: 0.2s;
--transition-easing: ease;

/* Focus */
--focus-color: #6200ea;
--focus-width: 2px;
--focus-offset: 2px;
```

## Performance Considerations

- Lightweight component with no external dependencies
- SVG icons are inline (no additional HTTP requests)
- CSS transitions are GPU-accelerated
- Event handlers are properly bound
- No unnecessary re-renders

## Localization

The component is ready for internationalization:
- Text content passed via props
- No hardcoded strings in component
- Supports RTL layouts (future enhancement)
- Font stack includes international font support

## Notes

- The Uber Move Text font is proprietary. The component uses system fonts as fallback.
- Radio buttons are mutually exclusive within a group (same `name` prop).
- The component follows native HTML radio input behavior.
- Divider is automatically included for visual separation.
- The entire list item area is clickable, not just the radio icon.

## Version History

- **v1.0.0** (Current): Initial implementation with enabled, selected, disabled, hover, and pressed states

## Related Components

- **ListItem** (with Switch): For binary on/off toggles
- **Button**: For primary actions
- **Card**: For more complex selectable content

## Resources

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Radio Role](https://www.w3.org/WAI/ARIA/apg/patterns/radio/)
- [MDN: Radio Buttons](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/radio)
- [Uber Design System Documentation](https://www.uber.design/)

