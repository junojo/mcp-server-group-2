# Message Card Component

## Overview
The Message Card component is a promotional or informational card designed to display important messages with artwork, heading, paragraph text, and action button. It features a dark background (cobalt blue) and includes an optional dismiss button. It follows the Uber Base Gallery design system.

## Figma Reference
- **Component**: [Figma - Message Card](https://www.figma.com/design/Nvkcrc7Tz7xoGp2GQ72MPY/Uber-%E2%9D%96-Base-Gallery?node-id=21162-293219)

## Structure
The message card consists of the following elements (from top to bottom):

1. **Artwork Container** - A 132px height illustration/image container
2. **Content Container** (16px padding):
   - **Heading** - Primary title text (20px, bold, white)
   - **Spacer** - 4px vertical spacing
   - **Paragraph** - Description text (14px, regular, white)
   - **Spacer** - 4px vertical spacing
   - **Tertiary Button** - Text-only button with arrow and hover effect
3. **Dismiss Button** - Optional X button in top-right corner

## Visual Specifications

### Dimensions
- **Width**: 375px (fixed)
- **Border Radius**: 12px
- **Artwork Height**: 132px
- **Content Padding**: 16px

### Typography
- **Heading**:
  - Font: Uber Move Bold (fallback: system fonts)
  - Weight: 700 (Bold)
  - Size: 20px
  - Line Height: 28px
  - Letter Spacing: 0.25px
  - Color: #ffffff (White)

- **Paragraph**:
  - Font: Uber Move Text Regular (fallback: system fonts)
  - Weight: 400 (Regular)
  - Size: 14px
  - Line Height: 20px
  - Color: #ffffff (White)

- **Button Label**:
  - Font: Uber Move Text Medium (fallback: system fonts)
  - Weight: 500 (Medium)
  - Size: 14px
  - Line Height: 16px
  - Color: #ffffff (White)

### Colors
- **Background**: #050c4d (DEPRECATED_Primitives/cobalt700 - dark blue)
- **Text**: #ffffff (Primitives/White)
- **Dismiss Button Background**: rgba(0, 0, 0, 0.2)

### Spacing
- **Content Padding**: 16px
- **Spacer**: 4px (between heading, paragraph, and button)
- **Dismiss Button Position**: 6px from top and right edges
- **Dismiss Icon Padding**: 10px
- **Button Content Gap**: 8px

### Button Specifications
- **Tertiary Button**:
  - Background: Transparent
  - Padding: 10px 8px 10px 0
  - No border or background
  - Text with arrow (→) indicator
  - Hover opacity: 0.9
  - Active opacity: 0.8

- **Dismiss Button**:
  - Size: 36x36px
  - Border Radius: 36px (circular)
  - Background: rgba(0, 0, 0, 0.2)
  - Icon: X symbol (16x16px)
  - Position: Absolute top-right

## Props

### MessageCard Component Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `heading` | string | 'Heading' | Main heading text (white color) |
| `paragraph` | string | 'Consilio difficultates...' | Description text (white color) |
| `buttonLabel` | string | 'Label' | Button text (arrow → is appended automatically) |
| `artworkUrl` | string | '' | URL for the top artwork/illustration |
| `onButtonClick` | function | undefined | Callback when action button is clicked |
| `onDismiss` | function | undefined | Callback when dismiss button is clicked (enables dismiss button when provided) |
| `disabled` | boolean | false | Whether the card is disabled |
| `className` | string | '' | Additional CSS classes |
| `ariaLabel` | string | `Message: ${heading}` | Custom aria-label for the card |

## Usage Examples

> **⚠️ Important Note about Image URLs:**
> 
> **Figma Asset URLs Issues:**
> - Figma asset URLs (from `get_design_context`) expire after 7 days
> - Figma images may have CORS restrictions when accessed from local files or certain domains
> - The browser may block loading due to Cross-Origin Resource Sharing (CORS) policy
>
> **Recommended Solutions:**
> 1. **Download and host locally**: Save the Figma artwork to your `/public/images/` folder
> 2. **Use a CDN**: Upload to your own CDN or image hosting service
> 3. **Use public image services**: Unsplash, Pexels, or similar services work without CORS issues
> 4. **For development**: Use public CDN URLs like Unsplash (as shown in examples)
>
> The examples below use placeholder paths - replace with your actual image URLs

### Basic Usage
```jsx
import MessageCard from './components/MessageCard';

function App() {
  return (
    <MessageCard
      heading="Welcome to Uber"
      paragraph="Discover new features and updates in our latest release"
      buttonLabel="Learn More"
      artworkUrl="/images/airport-illustration.png"
      onButtonClick={() => console.log('Learn more clicked')}
    />
  );
}
```

### With Dismiss Button
```jsx
import MessageCard from './components/MessageCard';
import { useState } from 'react';

function App() {
  const [showMessage, setShowMessage] = useState(true);

  if (!showMessage) return null;

  return (
    <MessageCard
      heading="Special Offer"
      paragraph="Get 20% off your next ride with promo code SAVE20"
      buttonLabel="Get Code"
      artworkUrl="/images/promo-artwork.png"
      onButtonClick={() => console.log('Get code clicked')}
      onDismiss={() => setShowMessage(false)}
    />
  );
}
```

### Disabled State
```jsx
<MessageCard
  heading="Coming Soon"
  paragraph="This feature will be available in the next update"
  buttonLabel="Notify Me"
  disabled={true}
/>
```

### Custom Aria Label
```jsx
<MessageCard
  heading="Airport Rides"
  paragraph="Book reliable rides to and from the airport"
  buttonLabel="Book Now"
  artworkUrl="/images/airport.png"
  ariaLabel="Promotional card: Airport rides with 15% discount"
  onButtonClick={() => console.log('Book now')}
/>
```

## States

### Default (Active)
- Fully interactive
- All content visible with white text on dark blue background
- Button responds to hover/active states
- Optional dismiss button (if `onDismiss` is provided)

### Disabled
- Reduced opacity (0.6)
- Pointer events disabled
- All buttons are non-interactive

### Hover (Action Button)
- Opacity: 0.9
- Smooth transition (0.2s ease)

### Active (Action Button)
- Opacity: 0.8
- Immediate feedback

### Focus (Buttons)
- 2px solid white outline
- 2px offset from button edge
- Keyboard navigable

### Hover (Dismiss Button)
- Opacity: 0.9
- Smooth transition

### Active (Dismiss Button)
- Opacity: 0.8
- Immediate feedback

## Interaction Guidelines

1. **Action Button Click**: Triggers `onButtonClick` callback with arrow indicator (→)
2. **Dismiss Button**: Only visible when `onDismiss` callback is provided
3. **Keyboard Navigation**: Both buttons are focusable via Tab key
4. **Disabled State**: Prevents all interactions when `disabled={true}`

## Accessibility Features

See [accessibility.md](./accessibility.md) for detailed accessibility implementation.

### Key Features
- ✅ Semantic HTML with `role="article"`
- ✅ Descriptive `aria-label` attributes (default or custom)
- ✅ Keyboard navigation support for all interactive elements
- ✅ Focus indicators with 2px white outline
- ✅ `alt` attributes for images (empty for decorative artwork)
- ✅ Color contrast compliance (WCAG AAA on dark background)
- ✅ Screen reader optimized with proper button labels
- ✅ Reduced motion support via CSS media queries
- ✅ Proper button roles and states
- ✅ `aria-hidden` on decorative elements
- ✅ `disabled` state properly communicated

### Accessibility Notes
- The dismiss button has `aria-label="Dismiss message"` for screen readers
- Artwork images use empty `alt=""` as they are decorative
- All text has high contrast ratio (white on dark blue: 12.63:1)
- Arrow symbol (→) is part of button text, not a separate icon
- X icon in dismiss button is properly described via aria-label

## Responsive Behavior

- Fixed width of 375px (mobile-first)
- Scales down for viewports < 400px (width: 100%)
- All internal spacing maintains proportions
- Images use `object-fit: cover` to maintain aspect ratio
- Text wraps naturally with `white-space: pre-wrap`

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Design Tokens

### Colors
- `cobalt700`: #050c4d (background)
- `white`: #ffffff (text and icons)
- `dismissButtonBg`: rgba(0, 0, 0, 0.2)

### Typography
- `heading-x-small`: 20px / 28px / 700 / 0.25px
- `paragraph-small`: 14px / 20px / 400
- `label-small`: 14px / 16px / 500

### Spacing
- `spacing-4`: 4px
- `spacing-6`: 6px
- `spacing-8`: 8px
- `spacing-10`: 10px
- `spacing-16`: 16px

### Border Radius
- `radius-large`: 12px
- `radius-round`: 36px (dismiss button)

## Best Practices

1. ✅ **Use meaningful headings** that clearly describe the message
2. ✅ **Keep paragraphs concise** - aim for 1-2 lines of text
3. ✅ **Use clear button labels** - action-oriented text (e.g., "Learn More", "Get Started")
4. ✅ **Provide artwork** - enhances visual appeal and context
5. ✅ **Test with keyboard navigation** - ensure all buttons are accessible
6. ✅ **Use dismiss button sparingly** - only for non-critical messages
7. ✅ **Consider placement** - prominent but not intrusive
8. ✅ **Test contrast** - ensure text is readable in all contexts

## Common Pitfalls

- ❌ Using very long headings or paragraphs
- ❌ Not providing `onDismiss` when user should be able to close the card
- ❌ Forgetting to handle button click callbacks
- ❌ Using low-contrast artwork that conflicts with white text
- ❌ Not providing meaningful button labels
- ❌ Skipping accessibility attributes
- ❌ Not testing keyboard navigation

## Design Differences vs. Other Components

### Message Card vs. Card Component

| Feature | Message Card | Card |
|---------|--------------|------|
| **Background** | Dark blue (#050c4d) | White (#ffffff) |
| **Text Color** | White | Black |
| **Use Case** | Promotions, announcements | Content display |
| **Button Style** | Tertiary (text-only with arrow) | Primary (filled background) |
| **Dismiss Button** | Optional (top-right X) | None |
| **Artwork Height** | 132px | 216px |
| **Border** | None | 2px solid border |

### When to Use Which Card

- **Use Message Card** for:
  - Promotional content
  - Important announcements
  - Feature highlights
  - Limited-time offers
  - System messages

- **Use Card Component** for:
  - Content browsing
  - Product listings
  - Article previews
  - Menu items
  - Standard content cards

## Component Architecture

### Button Implementation

The Message Card uses a **tertiary button** style that is different from both:
1. The standalone `Button.jsx` component
2. The button inside the `Card.jsx` component

**Tertiary Button Characteristics:**
- Transparent background
- No border or filled background
- Text with arrow indicator (→)
- White text color (on dark background)
- Lighter touch, less prominent
- Used for secondary actions in dark contexts

**When to use tertiary buttons:**
- Inside dark-themed cards (like Message Card)
- For less prominent calls-to-action
- When you want minimal visual weight
- On colored backgrounds

## Image Setup Guide

### Problem: Images Not Loading from Figma

If you see a blank space where the artwork should be, it's likely due to:
1. **Expired Figma URLs** (valid for only 7 days)
2. **CORS restrictions** (browser blocks cross-origin requests)

### Solution Steps:

#### Option 1: Download from Figma (Recommended)
```bash
# 1. Open the Figma file and select the artwork
# 2. Right-click → "Copy/Paste as" → "Copy as PNG"
# 3. Save to your project: /public/images/airport-artwork.png
# 4. Update the component:
```

```jsx
<MessageCard
  artworkUrl="/images/airport-artwork.png"
  // ... other props
/>
```

#### Option 2: Use Public CDN (Quick Development)
```jsx
// Unsplash images (no CORS issues)
<MessageCard
  artworkUrl="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=132&fit=crop"
  // Airport/travel themed image
/>
```

#### Option 3: Use Base64 (Small Images Only)
```jsx
// Convert image to base64 and embed directly
<MessageCard
  artworkUrl="data:image/png;base64,iVBORw0KGgo..."
/>
```

### Testing the Component

1. **Open** `index.html` in a modern browser
2. **Look for** the artwork at the top of each card
3. **Check browser console** for any CORS or loading errors
4. **If blank**: Replace with local images or Unsplash URLs

## Example Use Cases

1. **Airport Promotion**: Welcome message with airport illustration
2. **Feature Announcement**: New feature highlight with explanatory artwork
3. **Limited Offer**: Time-sensitive promotion with dismiss option
4. **Onboarding**: Welcome message for new users
5. **System Notification**: Important update or maintenance notice

## Related Components

- [Card](./card.md) - Standard content card with white background
- [Button](./button.md) - Standalone button component
- [List Item](./list-item.md) - List item with switch component

## Version History

- **v1.0.0** (2024-11-13): Initial implementation
  - Dark themed message card with artwork
  - Heading, paragraph, and tertiary button
  - Optional dismiss button
  - Full accessibility support
  - Responsive design

