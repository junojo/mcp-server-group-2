# Banner Payment Component

## Overview

A decorative payment banner component with gradient background, decorative circular elements, and an interactive call-to-action. Designed to highlight payment information and encourage user action in a visually appealing way.

**Figma Reference**: Node ID `9:145`  
**Component Name**: `banner-payment`  
**Design Source**: [Uber UI Design - Community](https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=9-145)

## Visual Design

### Layout
- **Width**: 344px
- **Height**: 133px
- **Border Radius**: 16px
- **Overflow**: Hidden (clips decorative elements)

### Background
- **Color**: `#f5c25b` (Golden yellow)
- **Border**: 1px solid `#e2e2e2`
- **Border Radius**: 16px

### Content Layout
- **Position**: Left side (5.81% from left, 45.93% from right)
- **Vertical Padding**: 18.05% from top and bottom
- **Gap Between Elements**: 12px

### Typography
- **Font Family**: Uber Move Text
- **Payment Label**: 
  - Font Size: 22px
  - Font Weight: 500 (Medium)
  - Color: `#000000`
- **Amount**:
  - Font Size: 22px
  - Font Weight: 500 (Medium)
  - Color: `#000000`
- **Action Text**:
  - Font Size: 18px
  - Font Weight: 400 (Regular)
  - Color: `#000000`

### Decorative Elements
- **Large Circle**: Positioned top-right, extends beyond banner edge
- **Medium Circle**: Overlapping with large circle
- **Small Circle**: Innermost circle
- **Icon Element**: Small decorative element on right side
- **Visual Effect**: Radial gradients with white/transparent overlays

### Interactive States

#### Default
- Standard appearance with decorative elements
- Action text with arrow icon visible

#### Hover
- Action opacity: 0.8
- Arrow translates 2px to the right
- Smooth transition (0.2s ease)

#### Active/Pressed
- Scale transform: 0.98 (subtle press effect)
- Transition: 0.15s ease

#### Focus (Keyboard)
- 2px solid black outline
- 2px outline offset
- 4px border radius on focus ring

## Component Structure

```jsx
<div class="banner-payment">
  <!-- Background -->
  <div class="banner-payment__background"></div>
  
  <!-- Decorative Circles -->
  <div class="banner-payment__decoration">
    <div class="banner-payment__circle banner-payment__circle--large"></div>
    <div class="banner-payment__circle banner-payment__circle--medium"></div>
    <div class="banner-payment__circle banner-payment__circle--small"></div>
    <div class="banner-payment__icon"></div>
  </div>
  
  <!-- Content -->
  <div class="banner-payment__content">
    <!-- Text Content -->
    <div class="banner-payment__text">
      <p class="banner-payment__label">Finalize payment:</p>
      <p class="banner-payment__amount">₹170.71</p>
    </div>
    
    <!-- Action Button -->
    <div class="banner-payment__action" role="button" tabindex="0">
      <span class="banner-payment__action-text">Pay</span>
      <svg class="banner-payment__arrow"><!-- Arrow icon --></svg>
    </div>
  </div>
</div>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `amount` | string | `'₹170.71'` | Payment amount to display |
| `currency` | string | `'₹'` | Currency symbol (for future use) |
| `label` | string | `'Finalize payment:'` | Label text above the amount |
| `actionLabel` | string | `'Pay'` | Text for the action button |
| `onActionClick` | function | `undefined` | Callback when action is clicked, receives amount as parameter |
| `className` | string | `''` | Additional CSS classes |

## Usage Examples

### Basic Usage

```jsx
import BannerPayment from './components/BannerPayment';

function App() {
  return (
    <BannerPayment 
      amount="₹170.71"
      onActionClick={(amount) => console.log('Pay:', amount)}
    />
  );
}
```

### Custom Labels

```jsx
<BannerPayment 
  label="Complete your payment:"
  amount="$49.99"
  actionLabel="Checkout"
  onActionClick={(amount) => handlePayment(amount)}
/>
```

### With Custom Styling

```jsx
<BannerPayment 
  amount="€125.50"
  className="custom-banner"
  onActionClick={(amount) => processPayment(amount)}
/>
```

### Integration with Payment Flow

```jsx
function CheckoutPage() {
  const [totalAmount, setTotalAmount] = useState('$89.99');
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async (amount) => {
    setIsProcessing(true);
    try {
      await processPayment(amount);
      // Redirect to success page
    } catch (error) {
      // Handle error
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div>
      {/* Cart items */}
      <BannerPayment 
        amount={totalAmount}
        label="Total due:"
        actionLabel={isProcessing ? "Processing..." : "Pay Now"}
        onActionClick={handlePayment}
      />
    </div>
  );
}
```

## Accessibility

### WCAG 2.1 Level AA Compliance

#### Keyboard Navigation
- **Tab**: Focus on action button
- **Enter/Space**: Activate action button
- **Focus Visible**: Clear 2px black outline with offset

#### Screen Reader Support
- `role="banner"` on main container
- `aria-label` describes payment information
- `role="button"` on action element
- `tabIndex={0}` enables keyboard interaction
- `aria-label` on action button includes amount context
- `aria-hidden="true"` on decorative arrow icon

#### Semantic HTML
- Uses `<p>` elements for text content
- Proper heading hierarchy if used in context
- Semantic `role` attributes

#### Color Contrast
- Text on golden background: High contrast black (#000000)
- Meets WCAG AA standards (4.5:1 minimum)
- Works in high contrast mode

#### Touch Targets
- Action button area is easily tappable
- Minimum 44x44px touch target met
- Adequate spacing between elements

### Additional Accessibility Features

#### Reduced Motion Support
```css
@media (prefers-reduced-motion: reduce) {
  /* Disables all animations and transitions */
  .banner-payment__action,
  .banner-payment__arrow {
    transition: none;
  }
}
```

#### High Contrast Mode
```css
@media (prefers-contrast: high) {
  .banner-payment__background {
    border: 2px solid #000000;
  }
  .banner-payment__action:focus {
    outline-width: 3px;
  }
}
```

## Responsive Design

### Mobile Optimization
- Width adapts to container on screens < 375px
- Maximum width: 344px
- Maintains aspect ratio and proportions
- Touch-friendly action button

### Breakpoints
```css
@media (max-width: 375px) {
  .banner-payment {
    width: 100%;
    max-width: 344px;
  }
}
```

## Best Practices

### Do's ✅
- Use for prominent payment or checkout CTAs
- Keep amount text clear and legible
- Ensure `onActionClick` handler is provided
- Test with different currency formats
- Use consistent currency symbols
- Provide feedback on action click
- Position prominently in payment flows

### Don'ts ❌
- Don't use for non-payment actions
- Don't override the golden yellow background (brand consistency)
- Don't make the banner too small (loses visual impact)
- Don't hide or obscure decorative elements
- Don't use without proper payment context
- Don't ignore the click callback

## Component Behavior

### Interaction Flow
1. User sees payment amount prominently displayed
2. User hovers over "Pay" action (visual feedback)
3. User clicks or presses Enter/Space
4. `onActionClick` callback fires with amount
5. Parent component handles payment processing

### State Management
The component is stateless and controlled by parent:
- Amount is passed via props
- Click events are handled by parent
- No internal state management needed

## Styling Customization

### CSS Variables (Optional Enhancement)
```css
.banner-payment {
  --banner-bg: #f5c25b;
  --banner-text: #000000;
  --banner-border: #e2e2e2;
}
```

### Custom Classes
```css
.custom-banner {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin: 20px 0;
}
```

## Performance Considerations

- Lightweight component with no dependencies
- CSS-only decorative elements (no images)
- Minimal DOM nodes
- No re-renders unless props change
- Efficient event handlers

## Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)
- iOS Safari (latest 2 versions)
- Chrome Android (latest 2 versions)

## Design Tokens

```css
/* Colors */
--banner-background: #f5c25b;
--banner-border: #e2e2e2;
--banner-text: #000000;

/* Typography */
--font-family: 'Uber Move Text', sans-serif;
--font-size-amount: 22px;
--font-size-action: 18px;
--font-weight-medium: 500;
--font-weight-regular: 400;

/* Spacing */
--border-radius: 16px;
--content-gap: 12px;
--action-gap: 3px;

/* Dimensions */
--banner-width: 344px;
--banner-height: 133px;
--arrow-size: 16px;
```

## Related Components

- **Button**: For standard action buttons
- **Card**: For content containers
- **Message Card**: For promotional banners

## Testing Recommendations

### Visual Testing
- [ ] Verify golden yellow background color
- [ ] Check decorative circles positioning
- [ ] Confirm text alignment and spacing
- [ ] Test hover and active states
- [ ] Validate focus outline

### Functional Testing
- [ ] Click action triggers callback
- [ ] Keyboard navigation works (Tab, Enter, Space)
- [ ] Amount prop updates display
- [ ] Custom labels display correctly
- [ ] Callback receives correct amount

### Accessibility Testing
- [ ] Screen reader announces payment info
- [ ] Keyboard navigation is smooth
- [ ] Focus indicators are visible
- [ ] Color contrast meets WCAG AA
- [ ] Works in high contrast mode
- [ ] Respects reduced motion preference

### Responsive Testing
- [ ] Displays correctly on mobile (< 375px)
- [ ] Maintains proportions on tablet
- [ ] Looks good on desktop
- [ ] Touch targets are adequate

## Changelog

### Version 1.0.0
- Initial release
- Basic payment banner with decorative elements
- Keyboard and screen reader support
- Responsive design
- Reduced motion and high contrast support

## Resources

- [Figma Design](https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=9-145)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [Currency Formatting Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)

## Support

For issues, questions, or contributions, please refer to the main project repository.

