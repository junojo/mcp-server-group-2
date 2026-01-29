# Bottom Navigation Component Guidelines

## Overview

A bottom navigation component for mobile applications from the Uber UI Design system. This component displays a fixed navigation bar at the bottom of the screen with icons and labels for primary navigation sections.

## Figma Reference

- **File**: Uber UI Design – Community
- **Node ID**: `10:332`
- **Design Date**: Current
- **Figma URL**: https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=10-332

## Visual Specifications

### Colors

- **Background**: `#FFFFFF` (white-100)
- **Active Text**: `#000000` (black-100)
- **Inactive Text**: `#6B6B6B` (black-60)
- **Shadow**: `0 -1px 0 rgba(0, 0, 0, 0.08)`

### Typography

- **Font Family**: Uber Move Text (falls back to system fonts)
- **Font Weight**: 500 (Medium)
- **Font Size**: 14px
- **Line Height**: normal
- **Text Align**: Center

### Layout

- **Total Height**: 83px
- **Max Width**: 376px (full width on mobile)
- **Icon Size**: 32x32px
- **Gap Between Items**: 33px (responsive)
- **Gap Between Icon and Label**: 2px
- **Padding**: 8px 33px 24px

### States

#### Default (Inactive)
- **Text Color**: `#6B6B6B`
- **Opacity**: 100%

#### Active
- **Text Color**: `#000000`
- **Indicator**: Text color changes to black

#### Hover
- **Opacity**: 80%

#### Active (Pressed)
- **Opacity**: 60%

#### Focus
- **Outline**: 2px solid black
- **Outline Offset**: 4px

## Usage

### Basic Example

```jsx
import BottomNavigation from './components/BottomNavigation';

function App() {
  const handleNavigation = (item) => {
    console.log('Navigate to:', item.id);
  };

  return (
    <BottomNavigation onItemClick={handleNavigation} />
  );
}
```

### Custom Items

The component includes built-in SVG icons for the standard navigation items:
- **home**: House icon
- **services**: Grid icon (4 squares)
- **activity**: List icon (horizontal lines)
- **account**: User profile icon

```jsx
const customItems = [
  { id: 'home', label: 'Home', active: true },
  { id: 'services', label: 'Categories', active: false },
  { id: 'activity', label: 'Orders', active: false },
  { id: 'account', label: 'Profile', active: false }
];

<BottomNavigation 
  items={customItems}
  onItemClick={handleNavigation}
/>
```

### With State Management

```jsx
import { useState } from 'react';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const items = [
    { id: 'home', label: 'Home', icon: '🏠', active: activeTab === 'home' },
    { id: 'services', label: 'Services', icon: '▦', active: activeTab === 'services' },
    { id: 'activity', label: 'Activity', icon: '📋', active: activeTab === 'activity' },
    { id: 'account', label: 'Account', icon: '👤', active: activeTab === 'account' }
  ];

  const handleNavigation = (item) => {
    setActiveTab(item.id);
  };

  return (
    <BottomNavigation 
      items={items}
      onItemClick={handleNavigation}
    />
  );
}
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `Array<NavItem>` | Default items (see below) | Array of navigation items |
| `onItemClick` | `function` | - | Callback when an item is clicked, receives the clicked item |
| `className` | `string` | `""` | Additional CSS classes to apply |

### NavItem Object

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `id` | `string` | Yes | Unique identifier for the item ('home', 'services', 'activity', or 'account') |
| `label` | `string` | Yes | Text label displayed below the icon |
| `active` | `boolean` | No | Whether this item is currently active |

### Default Items

```jsx
[
  { id: 'home', label: 'Home', active: true },
  { id: 'services', label: 'Services', active: false },
  { id: 'activity', label: 'Activity', active: false },
  { id: 'account', label: 'Account', active: false }
]
```

### Built-in Icons

The component includes four built-in SVG icons based on the Figma design:

- **home** (Node ID: 10:249): House icon with solid fill
- **services** (Node ID: 10:293): 2x2 grid icon representing services/categories
- **activity** (Node ID: 10:307): Three horizontal lines representing a list
- **account** (Node ID: 10:316): User profile icon with head and shoulders

## Accessibility

### Keyboard Navigation

- **Tab**: Navigate between items
- **Enter/Space**: Activate selected item
- **Arrow Keys**: Could be implemented for horizontal navigation (not in current version)

### Screen Reader Support

- Uses semantic `<nav>` element with `role="navigation"`
- Includes `aria-label="Bottom navigation"` for context
- Active item marked with `aria-current="page"`
- Icons hidden from screen readers with `aria-hidden="true"`
- Labels are properly exposed to assistive technologies

### Focus Management

- Visible focus indicator with 2px black outline
- Focus offset of 4px for clarity
- Focus-visible support to avoid outline on mouse clicks
- High contrast mode support with enhanced outlines

### WCAG 2.1 Compliance

- **Level AA**: ✅ Compliant
  - Color contrast ratio > 4.5:1 for all text
  - Focus indicators clearly visible
  - Keyboard navigable
  - Screen reader friendly

- **Level AAA**: Partial
  - Color contrast could be enhanced for AAA (currently AA)
  - Touch targets are 32x32px minimum (meets minimum 44x44px when including padding)

### Touch Targets

- Minimum touch target: 32x32px (icon) + padding
- Recommended: 44x44px for better accessibility
- Adequate spacing between items prevents mis-taps

## Best Practices

### Do's ✅

- Use for primary navigation sections (3-5 items recommended)
- Keep labels short (one word if possible)
- Use clear, recognizable icons
- Maintain consistent icon style
- Mark the current section as active
- Position at the bottom of the viewport
- Use semantic navigation structure

### Don'ts ❌

- Don't use more than 5 navigation items (causes crowding)
- Don't use for secondary actions
- Don't hide important actions in this navigation
- Don't use vague icons without labels
- Don't make items too small (maintain touch targets)
- Don't forget to indicate the active state
- Don't use for desktop-primary applications

## Implementation Notes

### Icon Support

The component includes built-in SVG icons for the four standard navigation items (home, services, activity, account). The icons:
- Are based on the original Figma design specifications
- Use semantic SVG paths for crisp rendering at any size
- Automatically change color based on active/inactive state (#000000 for active, #afafaf for inactive)
- Are optimized for accessibility with proper aria-hidden attributes

The icon is determined by the `id` property of each navigation item. Supported IDs:
- `home`: House icon
- `services`: Grid/apps icon (2x2 squares)
- `activity`: List icon (horizontal lines)
- `account`: User profile icon

### Positioning

The component should typically be:
- Fixed to the bottom of the viewport
- Full width on mobile devices
- Hidden or adapted on desktop/tablet

```css
.app-bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1000;
}

@media (min-width: 768px) {
  .app-bottom-nav {
    display: none; /* or adapt layout */
  }
}
```

### State Management

Consider these patterns:
1. **URL-based** (recommended for web): Use React Router or similar
2. **Local state**: useState for simple cases
3. **Global state**: Redux, Zustand, Context for complex apps

### Safe Area (iOS)

For iOS devices with notches/home indicators:

```css
.bottom-navigation {
  padding-bottom: max(24px, env(safe-area-inset-bottom));
}
```

## Responsive Behavior

### Mobile (< 376px)

- Full width
- Reduced gap between items (16px)
- Reduced padding (8px 16px 24px)

### Tablet/Desktop (≥ 768px)

Consider alternative navigation patterns:
- Side navigation bar
- Top navigation bar
- Hidden bottom navigation
- Tab bar for sections

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- iOS Safari 12+
- Android Chrome 80+
- System font stack fallback for broad compatibility

## File Structure

```
src/components/
  ├── BottomNavigation.jsx      # Component implementation
  └── BottomNavigation.css       # Component styles
guidelines/
  └── bottom-navigation.md       # This file
```

## Testing Considerations

### Visual Testing

- [ ] All states render correctly (default, hover, active, focus)
- [ ] Icons and labels aligned properly
- [ ] Active state clearly visible
- [ ] Responsive behavior works as expected
- [ ] Safe area insets handled (iOS)

### Functional Testing

- [ ] Click handlers fire correctly
- [ ] Keyboard navigation works
- [ ] Active state updates properly
- [ ] Multiple items can be navigated
- [ ] Touch targets are adequate

### Accessibility Testing

- [ ] Screen reader announces navigation and items correctly
- [ ] Focus indicators visible
- [ ] Keyboard navigation functional
- [ ] Color contrast meets WCAG AA
- [ ] Touch targets meet minimum size
- [ ] `aria-current` updates correctly

### Cross-Browser Testing

- [ ] Chrome/Edge
- [ ] Firefox
- [ ] Safari (iOS and macOS)
- [ ] Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Considerations

- Lightweight component (< 2KB gzipped)
- No external dependencies required
- Minimal re-renders with proper state management
- CSS transitions are GPU-accelerated
- Respects `prefers-reduced-motion`

## Integration with Routing

### React Router Example

```jsx
import { useNavigate, useLocation } from 'react-router-dom';

function AppNavigation() {
  const navigate = useNavigate();
  const location = useLocation();

  const items = [
    { id: 'home', label: 'Home', icon: '🏠', path: '/' },
    { id: 'services', label: 'Services', icon: '▦', path: '/services' },
    { id: 'activity', label: 'Activity', icon: '📋', path: '/activity' },
    { id: 'account', label: 'Account', icon: '👤', path: '/account' }
  ].map(item => ({
    ...item,
    active: location.pathname === item.path
  }));

  const handleNavigation = (item) => {
    navigate(item.path);
  };

  return (
    <BottomNavigation 
      items={items}
      onItemClick={handleNavigation}
    />
  );
}
```

## Future Enhancements

- [ ] Badge support (notification counts)
- [ ] Animation on state change
- [ ] Custom icon component support
- [ ] Haptic feedback (mobile)
- [ ] Long-press actions
- [ ] Swipe gestures
- [ ] Theme variants (dark mode)
- [ ] Accessibility: arrow key navigation
- [ ] Optional item tooltips
- [ ] Accessibility: announcement on route change

## Related Components

- Button (for action buttons)
- ListItem (for menu items)
- Card (for content sections)

## References

- [Bottom Navigation - Material Design](https://m2.material.io/components/bottom-navigation)
- [Tab Bar - iOS Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/tab-bars)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Accessible Icon Buttons](https://www.sarasoueidan.com/blog/accessible-icon-buttons/)

## Changelog

### Version 1.0.0 (Current)

- Initial implementation
- Default 4-item navigation
- Keyboard and screen reader support
- Responsive behavior
- Focus and hover states

