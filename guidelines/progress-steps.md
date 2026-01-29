# Progress Steps Component

## Overview

The Progress Steps component (also known as Stepper) is a horizontal indicator that shows the user's progress through a multi-step process. It displays completed steps, the current step, and upcoming steps with visual feedback.

**Figma Reference:**
- Node ID: `21149:278910`
- [View in Figma](https://www.figma.com/design/Nvkcrc7Tz7xoGp2GQ72MPY/Uber-%E2%9D%96-Base-Gallery?node-id=21149-278910)

## Design Tokens

### Colors

#### Completed/Current Step
- Background: `#000000` (contentPrimary)
- Icon/Number: `#FFFFFF` (contentOnColor)
- Line: `#000000` (borderSelected)

#### Upcoming Step
- Background: `#F3F3F3` (backgroundSecondary)
- Number: `#A6A6A6` (contentSecondary)
- Line: `#E8E8E8` (borderOpaque/backgroundTertiary)

#### Labels
- Active: `#000000` (contentPrimary)
- Inactive: `#5E5E5E` (contentTertiary)

### Typography

#### Step Number
- Font: Uber Move Text Medium
- Size: `16px`
- Line Height: `20px`
- Weight: `500`

#### Step Label
- Font: Uber Move Text Medium
- Size: `14px`
- Line Height: `16px`
- Weight: `500`

### Spacing & Sizing

- Indicator Size: `36px` diameter
- Checkmark Icon: `16px`
- Line Height: `2px`
- Gap between indicator and label: `8px`
- Label Max Width: `120px`
- Horizontal Padding: `42px`

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `steps` | `Array<{label: string}>` | `[]` | Array of step objects with labels |
| `currentStep` | `number` | `0` | Index of the current active step (0-based) |
| `className` | `string` | `''` | Additional CSS class for custom styling |

## States

### Completed Step
- **Visual**: Black circle with white checkmark icon
- **Purpose**: Shows steps that have been completed
- **Behavior**: All steps before `currentStep`

### Current Step
- **Visual**: Black circle with white number
- **Purpose**: Indicates the active/current step
- **Behavior**: Step at index `currentStep`

### Upcoming Step
- **Visual**: Light gray circle with gray number
- **Purpose**: Shows steps yet to be completed
- **Behavior**: All steps after `currentStep`

## Usage

### Basic Example

```jsx
import ProgressSteps from './components/ProgressSteps';

function CheckoutFlow() {
  const [currentStep, setCurrentStep] = React.useState(0);

  const steps = [
    { label: 'Cart' },
    { label: 'Delivery' },
    { label: 'Payment' },
    { label: 'Confirmation' }
  ];

  return (
    <div>
      <ProgressSteps 
        steps={steps}
        currentStep={currentStep}
      />
    </div>
  );
}
```

### Three Steps

```jsx
const steps = [
  { label: 'Personal Info' },
  { label: 'Address' },
  { label: 'Review' }
];

<ProgressSteps 
  steps={steps}
  currentStep={1}
/>
```

### Five Steps

```jsx
const steps = [
  { label: 'Start' },
  { label: 'Details' },
  { label: 'Preferences' },
  { label: 'Review' },
  { label: 'Complete' }
];

<ProgressSteps 
  steps={steps}
  currentStep={2}
/>
```

### With Custom Styling

```jsx
<ProgressSteps 
  steps={steps}
  currentStep={1}
  className="my-custom-stepper"
/>
```

## Behavior

### Step Progression
- Steps automatically show as completed when their index is less than `currentStep`
- The step at index `currentStep` is highlighted as current
- Steps after `currentStep` are shown as upcoming/inactive

### Visual Feedback
- **Completed steps**: Checkmark icon confirms completion
- **Current step**: Number shows the active step
- **Upcoming steps**: Grayed out to indicate they're not yet reached
- **Connecting lines**: Solid black for completed sections, light gray for incomplete

### Label Display
- Labels are centered under each step indicator
- Text truncates with ellipsis if too long
- Max width of 120px per label (responsive on mobile)

## Accessibility

### ARIA Attributes

The component uses proper ARIA attributes:

```jsx
<div 
  role="progressbar"
  aria-valuenow={currentStep + 1}
  aria-valuemin="1"
  aria-valuemax={steps.length}
  aria-label="Progress indicator"
>
```

### Keyboard Navigation

- Component is non-interactive by design (display only)
- Used in conjunction with navigation buttons/controls
- Step numbers have `aria-label` for screen readers

### Screen Reader Support

- Progress is announced via `role="progressbar"`
- Current step value is communicated through `aria-valuenow`
- Each step number has descriptive `aria-label`
- Checkmark icons use `aria-hidden="true"` (visual only)

### Visual Considerations

- **Color Contrast**: 
  - Active text: 21:1 (WCAG AAA)
  - Inactive text: 4.5:1 (WCAG AA)
- **Touch Targets**: Not applicable (display component)
- **Focus States**: Not applicable (non-interactive)

## Responsive Behavior

### Desktop (> 768px)
- Full size indicators (36px)
- Full label width (120px)
- Standard font sizes

### Tablet (≤ 768px)
- Slightly smaller indicators (32px)
- Reduced label width (80px)
- Smaller font sizes (12px labels)
- Reduced padding (16px)

### Mobile (≤ 480px)
- Compact layout
- Minimal label width (60px)
- Smallest font sizes (11px)
- Minimal padding (8px)

## Best Practices

### Do's ✅

- Use for linear, sequential processes
- Keep step labels short and descriptive
- Show 3-8 steps for optimal UX
- Provide navigation buttons separately
- Update `currentStep` as user progresses
- Use consistent label naming convention
- Keep all labels similar length when possible

### Don'ts ❌

- Don't use for non-sequential flows
- Don't make the component interactive (it's display only)
- Don't use with too many steps (>8 becomes cluttered)
- Don't hide or skip steps in the middle
- Don't use long, verbose labels
- Don't allow users to jump to any step directly via this component
- Don't change the number of steps dynamically

## Common Use Cases

### Multi-Step Forms
- User registration
- Checkout process
- Account setup
- Survey or questionnaire

### Workflows
- Document approval process
- Onboarding flow
- Application submission
- Booking confirmation

### Wizards
- Installation process
- Configuration wizard
- Tutorial/walkthrough
- Data import process

## Integration Example

### Complete Checkout Flow

```jsx
import React, { useState } from 'react';
import ProgressSteps from './components/ProgressSteps';
import Button from './components/Button';

function CheckoutFlow() {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { label: 'Cart' },
    { label: 'Shipping' },
    { label: 'Payment' },
    { label: 'Review' },
    { label: 'Complete' }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="checkout-container">
      <ProgressSteps 
        steps={steps}
        currentStep={currentStep}
      />
      
      <div className="checkout-content">
        {/* Step content here */}
      </div>
      
      <div className="checkout-navigation">
        {currentStep > 0 && (
          <Button 
            label="Back"
            variant="secondary"
            onClick={handleBack}
          />
        )}
        {currentStep < steps.length - 1 && (
          <Button 
            label="Continue"
            variant="primary"
            onClick={handleNext}
          />
        )}
      </div>
    </div>
  );
}

export default CheckoutFlow;
```

## Technical Notes

### Component Structure

```
ProgressSteps
├── steps (array) - Step configuration
├── currentStep (number) - Active step index
└── className (string) - Custom styling

Each step renders:
├── Connecting line (if not first step)
├── Indicator circle
│   ├── Checkmark (if completed)
│   └── Number (if current or upcoming)
└── Label text
```

### State Management

The component is **controlled** - parent component manages `currentStep` state:

```jsx
// Parent manages state
const [currentStep, setCurrentStep] = useState(0);

// Parent controls progression
const goToNextStep = () => setCurrentStep(prev => prev + 1);
```

### Performance Considerations

- Lightweight component with minimal re-renders
- Uses CSS for all styling (no JavaScript animations)
- SVG checkmark is inline (no external requests)
- Responsive via CSS media queries

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Related Components

- **Button**: For navigation between steps
- **Card**: For containing step content
- **Modal Sheet**: For mobile step content
- **Icons**: For custom step icons (if needed)

## Version History

- **v1.0.0**: Initial implementation
  - Horizontal numbered stepper
  - Completed/current/upcoming states
  - Checkmark for completed steps
  - Responsive design
  - Full accessibility support

