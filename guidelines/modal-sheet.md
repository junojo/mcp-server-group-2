# ModalSheet Component

## Overview
The ModalSheet component is a bottom sheet modal designed to display informational content with an artwork/image at the top. It follows the Uber Base Gallery design system and includes smooth animations, keyboard navigation, and accessibility features.

## Figma Reference
- **Node ID**: 22326:318154
- **Component**: [Modal Sheet / Artwork top](https://www.figma.com/design/Nvkcrc7Tz7xoGp2GQ72MPY/Uber-%E2%9D%96-Base-Gallery?node-id=22326-318154)

## Structure
The modal sheet consists of the following elements (from top to bottom):

1. **Backdrop** - Semi-transparent overlay (rgba(0, 0, 0, 0.4))
2. **Sheet Header**:
   - Title (20px, bold, centered)
   - Divider line
3. **Artwork Section** - Image container (200px height)
4. **Content Section** - Scrollable text content (24px vertical padding)
5. **Button Dock**:
   - Action button (black background, white text)
   - Home indicator (visual affordance for mobile)

## Visual Specifications

### Dimensions
- **Max Width**: 375px
- **Max Height**: 90vh (viewport height)
- **Border Radius**: 16px (top corners only)
- **Artwork Height**: 200px
- **Header Height**: 48px
- **Home Indicator Height**: 34px

### Typography

#### Title
- **Font**: Uber Move (fallback: system fonts)
- **Weight**: 700 (Bold)
- **Size**: 20px
- **Line Height**: 28px
- **Letter Spacing**: 0.25px
- **Color**: #000000 (contentPrimary)
- **Alignment**: Center

#### Content Text
- **Font**: Uber Move Text (fallback: system fonts)
- **Weight**: 400 (Regular)
- **Size**: 16px
- **Line Height**: 24px
- **Color**: #000000 (contentPrimary)
- **Alignment**: Left

#### Button Label
- **Font**: Uber Move Text (fallback: system fonts)
- **Weight**: 500 (Medium)
- **Size**: 18px
- **Line Height**: 24px
- **Color**: #ffffff (contentInversePrimary)
- **Alignment**: Center

### Colors
- **Background**: #ffffff (backgroundPrimary)
- **Backdrop**: rgba(0, 0, 0, 0.4)
- **Divider**: #e8e8e8 (borderOpaque)
- **Button Background**: #000000 (backgroundInversePrimary)
- **Button Text**: #ffffff (contentInversePrimary)
- **Home Indicator**: #000000 with 0.3 opacity

### Spacing
- **Header Padding**: 8px top, 0 horizontal
- **Title Padding**: 0 8px
- **Content Padding**: 24px vertical, 16px horizontal
- **Button Container Padding**: 0 16px
- **Button Padding**: 16px vertical, 20px horizontal
- **Divider Gap**: 8px

### Shadows
- **Sheet Shadow**: 0px -4px 16px 0px rgba(0, 0, 0, 0.12)

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | string | 'Title' | Title text in the sheet header |
| `artworkUrl` | string | '' | URL for the artwork/image (200px height) |
| `content` | string | 'Proin ut dui...' | Main content text (can be multi-line) |
| `buttonLabel` | string | 'Done' | Action button text |
| `onButtonClick` | function | undefined | Callback when button is clicked |
| `onClose` | function | undefined | Callback when sheet should close |
| `isOpen` | boolean | false | Whether the modal sheet is visible |
| `className` | string | '' | Additional CSS classes |

## Usage Examples

### Basic Usage

```jsx
import ModalSheet from './components/ModalSheet';
import { useState } from 'react';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>
        Open Modal
      </button>
      
      <ModalSheet
        isOpen={isOpen}
        title="Welcome"
        artworkUrl="/images/artwork.jpg"
        content="Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl. Maecenas aliquet mauris ut tempus"
        buttonLabel="Done"
        onButtonClick={() => setIsOpen(false)}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}
```

### With Custom Content

```jsx
<ModalSheet
  isOpen={isOpen}
  title="Important Update"
  artworkUrl="/images/update.jpg"
  content="We've made some exciting changes to improve your experience. Check out the new features and let us know what you think!"
  buttonLabel="Got it"
  onButtonClick={handleUpdate}
  onClose={() => setIsOpen(false)}
/>
```

### Confirmation Dialog

```jsx
function ConfirmDialog() {
  const [isOpen, setIsOpen] = useState(false);

  const handleConfirm = () => {
    // Perform action
    console.log('Confirmed');
    setIsOpen(false);
  };

  return (
    <ModalSheet
      isOpen={isOpen}
      title="Confirm Action"
      artworkUrl="/images/confirm.jpg"
      content="Are you sure you want to proceed with this action? This cannot be undone."
      buttonLabel="Confirm"
      onButtonClick={handleConfirm}
      onClose={() => setIsOpen(false)}
    />
  );
}
```

## States

### Closed
- Not rendered in the DOM
- No backdrop visible
- No interaction possible

### Open
- Renders with backdrop
- Smooth slide-up animation (0.3s ease)
- Backdrop fade-in animation (0.3s ease)
- Fully interactive

### Button Hover
- Opacity: 0.9
- Smooth transition (0.2s ease)

### Button Active
- Opacity: 0.8
- Immediate feedback

### Button Focus
- 2px solid outline (#276ef1)
- 2px offset from button edge
- Keyboard navigable

## Animations

### Opening Animation
1. **Backdrop**: Fades in from transparent to rgba(0, 0, 0, 0.4)
2. **Sheet**: Slides up from bottom (translateY(100%) to 0)
3. **Duration**: 0.3s with ease timing
4. **Stagger**: Simultaneous for better perception

### Closing Animation
- Sheet is removed from DOM immediately when `isOpen` changes to false
- Consider adding exit animation in future versions

## Interaction Guidelines

1. **Opening**: Set `isOpen={true}` to display the modal
2. **Closing**: Can be closed via:
   - Button click (calls `onButtonClick`)
   - Backdrop click (calls `onClose`)
   - Escape key press (calls `onClose`)
   - Custom close logic (set `isOpen={false}`)
3. **Body Scroll**: Automatically prevents background scrolling when open
4. **Focus Trap**: Keyboard focus stays within modal (recommended to add)

## Accessibility Features

### Key Features
- Semantic HTML with `role="dialog"`
- `aria-modal="true"` for screen readers
- `aria-labelledby` connects to title
- Keyboard navigation support
- Escape key to close
- Focus indicators on button
- Color contrast compliance (4.5:1 minimum)
- Prevents body scroll when open
- Descriptive button labels

### ARIA Attributes
```jsx
// Backdrop
role="dialog"
aria-modal="true"
aria-labelledby="modal-sheet-title"

// Title
id="modal-sheet-title"

// Decorative elements
aria-hidden="true"
```

### Keyboard Navigation
- **Tab**: Navigate to button
- **Enter/Space**: Activate button
- **Escape**: Close modal
- **Focus Trap**: Should keep focus within modal (recommended enhancement)

### Screen Reader Support
- Announces as modal dialog
- Reads title first
- Content is accessible
- Button is clearly identified
- Decorative elements are hidden

## Responsive Behavior

- **Desktop**: Max width 375px, centered at bottom
- **Mobile**: Full width, slides from bottom
- **Max Height**: 90vh to prevent overflow
- **Content Scrolling**: Content section scrolls if too long
- **Artwork**: Always 200px height, covers container

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Design Tokens

### Colors
- `backgroundPrimary`: #ffffff
- `backgroundInversePrimary`: #000000
- `contentPrimary`: #000000
- `contentInversePrimary`: #ffffff
- `borderOpaque`: #e8e8e8
- `backdropColor`: rgba(0, 0, 0, 0.4)
- `focusColor`: #276ef1

### Typography
- `heading-xsmall`: 20px / 28px / 700 / 0.25px
- `paragraph-medium`: 16px / 24px / 400
- `label-large`: 18px / 24px / 500

### Spacing
- `spacing-8`: 8px
- `spacing-16`: 16px
- `spacing-24`: 24px
- `spacing-20`: 20px

### Border Radius
- `radius-xlarge`: 16px
- `radius-medium`: 8px
- `radius-pill`: 100px

### Shadows
- `shallow-above`: 0px -4px 16px 0px rgba(0, 0, 0, 0.12)

## Best Practices

1. **Always provide onClose** to allow users to dismiss the modal
2. **Use meaningful titles** that describe the modal purpose
3. **Keep content concise** or ensure scrolling works properly
4. **Provide clear button labels** that indicate the action
5. **Test keyboard navigation** to ensure accessibility
6. **Use appropriate artwork** that supports the message
7. **Handle state properly** to prevent multiple modals
8. **Test on mobile devices** for touch interactions

## Common Pitfalls

- ❌ Not providing `onClose` callback (users can't dismiss)
- ❌ Forgetting to control `isOpen` state
- ❌ Using very long content without testing scrolling
- ❌ Not preventing body scroll (background scrolls)
- ❌ Missing keyboard event handlers (poor accessibility)
- ❌ Not providing artwork URL (leaves empty space)
- ❌ Using unclear button labels ("OK", "Yes")

## Advanced Usage

### With Form Content

```jsx
function FormModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });

  const handleSubmit = () => {
    // Process form
    console.log('Form submitted:', formData);
    setIsOpen(false);
  };

  return (
    <ModalSheet
      isOpen={isOpen}
      title="Sign Up"
      artworkUrl="/images/signup.jpg"
      content="Enter your information to create an account"
      buttonLabel="Sign Up"
      onButtonClick={handleSubmit}
      onClose={() => setIsOpen(false)}
    />
  );
}
```

### Chaining Modals

```jsx
function MultiStepModal() {
  const [step, setStep] = useState(0);

  const modals = [
    {
      title: 'Step 1',
      content: 'First step content',
      buttonLabel: 'Next'
    },
    {
      title: 'Step 2',
      content: 'Second step content',
      buttonLabel: 'Finish'
    }
  ];

  return (
    <ModalSheet
      isOpen={step >= 0 && step < modals.length}
      title={modals[step]?.title}
      content={modals[step]?.content}
      buttonLabel={modals[step]?.buttonLabel}
      onButtonClick={() => setStep(step + 1)}
      onClose={() => setStep(-1)}
    />
  );
}
```

## Future Enhancements

- [ ] Add focus trap for improved accessibility
- [ ] Add exit animations when closing
- [ ] Support for multiple buttons (primary/secondary)
- [ ] Customizable button colors
- [ ] Support for custom content (React children)
- [ ] Swipe-down gesture to close (mobile)
- [ ] Header close button option
- [ ] Loading state for button

## Related Components

- [Card](./card.md) - Card component with similar structure
- [Button](./button.md) - Standalone button component
- [Divider](./divider.md) - Divider component used in header

## Technical Notes

### Body Scroll Prevention
The component automatically prevents body scrolling when open using:
```javascript
document.body.style.overflow = 'hidden'; // When open
document.body.style.overflow = ''; // When closed
```

### Event Cleanup
Keyboard event listeners are properly cleaned up when the component unmounts or when `isOpen` changes to false.

### Animation Performance
- Uses CSS animations (GPU-accelerated)
- Transform and opacity properties for better performance
- Respects `prefers-reduced-motion` for accessibility

### Z-Index Management
- Modal backdrop: z-index 1000
- Ensures modal appears above other content
- Consider your app's z-index scale if conflicts occur

## Version History

- **v1.0.0** (2025-12-03): Initial implementation
  - Modal sheet with artwork top layout
  - Backdrop with click-to-close
  - Keyboard navigation (Escape to close)
  - Smooth animations
  - Full accessibility support
  - Responsive design
  - Body scroll prevention

