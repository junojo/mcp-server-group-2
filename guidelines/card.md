# Card Component

## Overview
The Card component is a versatile container designed to display media content with accompanying text and an action button. It follows the Uber Base Gallery design system and includes a loading state with skeleton placeholders.

## Figma Reference
- **Active State**: [Figma - Card Active](https://www.figma.com/design/Nvkcrc7Tz7xoGp2GQ72MPY/Uber-%E2%9D%96-Base-Gallery?node-id=20615-358444)
- **Loading State**: [Figma - Card Loading](https://www.figma.com/design/Nvkcrc7Tz7xoGp2GQ72MPY/Uber-%E2%9D%96-Base-Gallery?node-id=20615-358443)

## Structure
The card consists of the following elements (from top to bottom):

1. **Media Section** - A 216px height image container with rounded top corners
2. **Spacer** - 16px vertical spacing
3. **Content Frame**:
   - **Heading** - Primary title text (24px, bold)
   - **Spacer** - 12px vertical spacing
   - **Paragraph** - Description text (16px, regular)
   - **Trailing Artwork** - Optional icon/badge (56x56px) positioned on the right
4. **Button** - Action button with pill shape
5. **Spacer** - 16px vertical spacing

## Visual Specifications

### Dimensions
- **Width**: 375px (fixed)
- **Border**: 2px solid #e2e2e2
- **Border Radius**: 12px
- **Media Height**: 216px
- **Trailing Artwork**: 56x56px

### Typography
- **Heading**:
  - Font: Uber Move (fallback: system fonts)
  - Weight: 700 (Bold)
  - Size: 24px
  - Line Height: 32px
  - Color: #000000

- **Paragraph**:
  - Font: Uber Move Text (fallback: system fonts)
  - Weight: 400 (Regular)
  - Size: 16px
  - Line Height: 24px
  - Color: #000000

- **Button Label**:
  - Font: Uber Move Text (fallback: system fonts)
  - Weight: 500 (Medium)
  - Size: 16px
  - Line Height: 20px
  - Color: #000000

> **⚠️ Important Note on Button Component**
> 
> The Card component uses a **custom button** that follows the Figma design specifications for cards (node-id: 22326:207903). This button is **different** from the standalone Button component (`Button.jsx`) which is based on a different Figma node (node-id: 21149:269420).
>
> **Card Button vs. Button.jsx:**
> - **Card Button**: 16px font, 14px vertical padding, #e8e8e8 background, 999px border-radius
> - **Button.jsx**: 12px font, 6px vertical padding, rgba(0, 0, 0, 0.08) background, 28px border-radius
>
> **Do NOT replace the Card's button with Button.jsx** - they are separate design specifications from Figma and serve different purposes. The Card button is specifically designed for card actions, while Button.jsx is a general-purpose smaller button.

### Colors
- **Background**: #ffffff (backgroundPrimary)
- **Border**: #e2e2e2
- **Button Background**: #e8e8e8 (backgroundTertiary)
- **Text**: #000000 (contentPrimary)

### Spacing
- **Content Padding**: 16px horizontal
- **Primary Spacer**: 16px
- **Secondary Spacer**: 12px
- **Button Padding**: 14px vertical, 16px horizontal
- **Content Gap**: 8px

## Loading State

The loading state displays skeleton placeholders with a shimmer animation that runs continuously until content is loaded. The animation must complete at least once before displaying the actual content.

### Skeleton Placeholders
- **Media**: Full width, 216px height
- **Heading**: 148px width, 32px height
- **Paragraph**: 264px width, 24px height
- **Trailing Artwork**: 56x56px circle
- **Button**: 96px width, 48px height

### Animation
- **Type**: Shimmer effect (gradient sweep)
- **Duration**: 1.5s per cycle
- **Timing**: ease-in-out
- **Loop**: Infinite (until content loads)
- **Colors**: #f0f0f0 to #e0e0e0
- **Minimum Duration**: 2000ms (2 seconds) before content appears

> **Note**: The loading animation runs continuously, but the component ensures a minimum display time of 2 seconds. This guarantees users perceive the loading state even if data loads faster, providing better UX feedback.

## Props

### Card Component Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `heading` | string | 'Heading' | Main heading text |
| `paragraph` | string | 'Paragraph' | Description text |
| `buttonLabel` | string | 'Button' | Button text |
| `mediaUrl` | string | '' | URL for the top media image |
| `trailingArtworkUrl` | string | '' | URL for the trailing icon/badge |
| `onButtonClick` | function | undefined | Callback when button is clicked |
| `isLoading` | boolean | false | Whether to show loading state |
| `minLoadingTime` | number | 2000 | Minimum loading duration in ms (2 seconds) |
| `disabled` | boolean | false | Whether the card is disabled |
| `className` | string | '' | Additional CSS classes |

## Usage Examples

### Basic Usage
```jsx
import Card from './components/Card';

function App() {
  return (
    <Card
      heading="Delicious Food"
      paragraph="Try our new menu items today"
      buttonLabel="Order Now"
      mediaUrl="/images/food.jpg"
      trailingArtworkUrl="/images/badge.svg"
      onButtonClick={() => console.log('Button clicked')}
    />
  );
}
```

### With Loading State
```jsx
import Card from './components/Card';
import { useState, useEffect } from 'react';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchData().then(result => {
      setData(result);
      setIsLoading(false);
    });
  }, []);

  return (
    <Card
      heading={data?.heading}
      paragraph={data?.paragraph}
      buttonLabel="Learn More"
      mediaUrl={data?.imageUrl}
      trailingArtworkUrl={data?.badgeUrl}
      isLoading={isLoading}
      minLoadingTime={2000}
      onButtonClick={() => console.log('Button clicked')}
    />
  );
}
```

### Disabled State
```jsx
<Card
  heading="Coming Soon"
  paragraph="This feature will be available soon"
  buttonLabel="Notify Me"
  disabled={true}
/>
```

## States

### Default (Active)
- Fully interactive
- All content visible
- Button responds to hover/active states

### Loading
- Shows skeleton placeholders
- Shimmer animation active (1.5s cycle, loops infinitely)
- Not interactive
- `aria-busy="true"` for accessibility
- Minimum display time of 2 seconds (2000ms)

### Disabled
- Reduced opacity (0.6)
- Pointer events disabled
- Button is non-interactive

### Hover (Button)
- Opacity: 0.9
- Smooth transition (0.2s ease)

### Active (Button)
- Opacity: 0.8
- Immediate feedback

### Focus (Button)
- 2px solid outline (#276ef1)
- 2px offset from button edge
- Keyboard navigable

## Interaction Guidelines

1. **Button Click**: Triggers `onButtonClick` callback
2. **Keyboard Navigation**: Button is focusable via Tab key
3. **Loading**: Prevents interaction until content is loaded
4. **Disabled**: Prevents all interactions

## Accessibility Features

See [accessibility.md](./accessibility.md) for detailed accessibility implementation.

### Key Features
- Semantic HTML with `role="article"`
- Descriptive `aria-label` attributes
- `aria-busy` state during loading
- Keyboard navigation support
- Focus indicators
- `alt` attributes for images
- Color contrast compliance (4.5:1 minimum)
- Screen reader optimized
- Reduced motion support

## Responsive Behavior

- Fixed width of 375px (mobile-first)
- Scales down for viewports < 400px
- All internal spacing maintains proportions
- Images use `object-fit: cover` to maintain aspect ratio

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Design Tokens

### Colors
- `backgroundPrimary`: #ffffff
- `backgroundTertiary`: #e8e8e8
- `contentPrimary`: #000000
- `borderColor`: #e2e2e2
- `focusColor`: #276ef1

### Typography
- `heading-small`: 24px / 32px / 700
- `paragraph-medium`: 16px / 24px / 400
- `label-medium`: 16px / 20px / 500

### Spacing
- `spacing-12`: 12px
- `spacing-16`: 16px
- `spacing-8`: 8px

### Border Radius
- `radius-large`: 12px
- `radius-pill`: 999px
- `radius-small`: 4px
- `radius-medium`: 8px

## Best Practices

1. **Always provide alt text** for media images (use empty string for decorative images)
2. **Use meaningful headings** that describe the card content
3. **Keep button labels concise** (1-2 words ideal)
4. **Test loading states** to ensure smooth transitions
5. **Ensure minimum loading time** is respected for better UX
6. **Use trailing artwork sparingly** (badges, awards, status icons)
7. **Test with keyboard navigation** to ensure accessibility
8. **Verify color contrast** in different contexts

## Common Pitfalls

- ❌ Forgetting to handle loading state properly
- ❌ Not providing image URLs for media/trailing artwork
- ❌ Using very long button labels
- ❌ Skipping accessibility attributes
- ❌ Not testing keyboard navigation
- ❌ Hardcoding values instead of using props

## Related Components

- [Button](./button.md) - Standalone button component (⚠️ **Note**: Card uses its own button design from Figma, not this Button component)
- [List Item](./list-item.md) - List item with switch component

## Component Architecture

### Button Implementation

The Card component includes its **own button implementation** that is NOT the same as the `Button.jsx` component. This is intentional and follows the Figma design specifications:

**Why the Card has its own button:**
1. **Different Figma Specifications**: The card button comes from a different Figma node with different design specs
2. **Size Difference**: Card buttons are larger (16px font) vs. Button.jsx (12px font)
3. **Style Difference**: Different backgrounds, padding, and use cases
4. **Purpose**: Card buttons are for primary card actions, while Button.jsx is for general UI interactions

**When to use which button:**
- **Use Card's built-in button**: When the button is part of a card component (already integrated)
- **Use Button.jsx**: For standalone buttons in forms, toolbars, or general UI interactions

**Do NOT attempt to:**
- Replace the Card's button with Button.jsx (breaks design consistency)
- Use Card's button outside of cards (not designed for that purpose)
- Modify one to match the other (they serve different purposes)

## Version History

- **v1.0.0** (2025-11-12): Initial implementation
  - Active state with media, heading, paragraph, trailing artwork, and button
  - Loading state with skeleton placeholders and shimmer animation
  - Full accessibility support
  - Responsive design

