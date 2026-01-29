# Icon Library Guidelines

## Overview

A complete icon library extracted from the Uber UI Design System (Community). This library provides SVG icons optimized for React applications with full customization support for color, size, and styling.

## Figma Reference

- **File**: Uber UI Design – Community  
- **Figma URL**: https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-
- **Design System**: Uber Base Gallery

## Available Icons

### 1. Home Icon

**Description**: House/home icon representing the main navigation or dashboard.

**Figma Reference**:
- Node ID: `10:250`
- URL: https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=10-250

**Usage**:
```jsx
import { IconHome } from './components/Icons';

<IconHome />
<IconHome color="#000000" size={32} />
<IconHome className="custom-class" />
```

---

### 2. Services Icon

**Description**: Grid icon (3x3) representing services, categories, apps menu, or navigation.

**Figma Reference**:
- Node ID: `10:294`
- URL: https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=10-294

**Usage**:
```jsx
import { IconServices } from './components/Icons';

<IconServices />
<IconServices color="#afafaf" size={32} />
<IconServices className="custom-class" />
```

---

### 3. Activity Icon

**Description**: Document/receipt icon with bookmark shape (notched bottom) containing horizontal lines. Represents activity, history, orders, receipts, or documents.

**Figma Reference**:
- Node ID: `10:319`
- URL: https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=10-319

**Visual Design**: A document shape with a notched/zigzag bottom edge (bookmark style) and two horizontal lines inside representing text content.

**Usage**:
```jsx
import { IconActivity } from './components/Icons';

<IconActivity />
<IconActivity color="#6b6b6b" size={32} />
<IconActivity className="custom-class" />
```

---

### 4. Account Icon

**Description**: User profile icon representing account, profile, user settings, or login.

**Figma Reference**:
- Node ID: `10:325`
- URL: https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=10-325

**Usage**:
```jsx
import { IconAccount } from './components/Icons';

<IconAccount />
<IconAccount color="#000000" size={32} />
<IconAccount className="custom-class" />
```

## Props

All icon components accept the following props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string` | `''` | Additional CSS classes to apply |
| `color` | `string` | `'currentColor'` | Icon fill color (hex, rgb, or CSS color name) |
| `size` | `number` | `32` | Icon size in pixels (width and height) |

## Import Methods

### Named Imports (Recommended)

```jsx
import { IconHome, IconServices, IconActivity, IconAccount } from './components/Icons';

function MyComponent() {
  return (
    <div>
      <IconHome />
      <IconServices />
      <IconActivity />
      <IconAccount />
    </div>
  );
}
```

### Default Import (Icon Map)

```jsx
import Icons from './components/Icons';

function MyComponent() {
  const HomeIcon = Icons.home;
  return <HomeIcon />;
}
```

### Get Icon Helper

```jsx
import { getIcon } from './components/Icons';

function MyComponent({ iconName }) {
  const Icon = getIcon(iconName); // 'home', 'services', 'activity', 'account'
  return <Icon />;
}
```

## Usage Examples

### Basic Usage

```jsx
import { IconHome } from './components/Icons';

function Header() {
  return (
    <header>
      <IconHome />
      <h1>Home</h1>
    </header>
  );
}
```

### Custom Color

```jsx
import { IconServices } from './components/Icons';

function NavigationItem({ active }) {
  const color = active ? '#000000' : '#afafaf';
  
  return (
    <button>
      <IconServices color={color} />
      <span>Services</span>
    </button>
  );
}
```

### Custom Size

```jsx
import { IconActivity } from './components/Icons';

function ActivityCard() {
  return (
    <div className="card">
      <IconActivity size={48} color="#000000" />
      <h2>Recent Activity</h2>
    </div>
  );
}
```

### With Custom Classes

```jsx
import { IconAccount } from './components/Icons';

function UserProfile() {
  return (
    <div className="profile">
      <IconAccount className="profile-icon" color="#6b6b6b" />
      <span>John Doe</span>
    </div>
  );
}
```

### Dynamic Icons

```jsx
import { getIcon } from './components/Icons';

function NavigationItem({ id, label, active }) {
  const Icon = getIcon(id);
  const color = active ? '#000000' : '#afafaf';
  
  return (
    <button>
      <Icon color={color} size={32} />
      <span>{label}</span>
    </button>
  );
}

// Usage
<NavigationItem id="home" label="Home" active={true} />
<NavigationItem id="services" label="Services" active={false} />
```

## Styling

### Using CSS Classes

The library includes utility classes for common use cases:

```jsx
import { IconHome } from './components/Icons';
import './components/Icons.css';

// Size classes
<IconHome className="icon--small" />   // 16px
<IconHome className="icon--medium" />  // 24px
<IconHome className="icon--large" />   // 32px
<IconHome className="icon--xlarge" />  // 48px

// Color classes
<IconHome className="icon--primary" />   // Black (#000000)
<IconHome className="icon--secondary" /> // Gray (#6b6b6b)
<IconHome className="icon--tertiary" />  // Light gray (#afafaf)
<IconHome className="icon--inverse" />   // White (#ffffff)
```

### Custom CSS

```css
.my-custom-icon {
  color: #ff0000;
  width: 40px;
  height: 40px;
}

.my-custom-icon:hover {
  color: #cc0000;
  transform: scale(1.1);
}
```

```jsx
<IconHome className="my-custom-icon" />
```

## Design Specifications

### Colors (Uber Design System)

- **Primary (Active)**: `#000000` (black-100)
- **Secondary**: `#6b6b6b` (black-60)
- **Tertiary (Inactive)**: `#afafaf` (black-30)
- **Inverse**: `#ffffff` (white-100)

### Sizes

- **Small**: 16x16px (navigation, inline text)
- **Medium**: 24x24px (buttons, cards)
- **Large**: 32x32px (bottom navigation, primary actions)
- **X-Large**: 48x48px (hero sections, empty states)

### Visual Properties

- **Stroke**: None (filled icons)
- **Fill**: Solid color
- **Corner Radius**: 1.33px on grid items (Services icon)
- **Line Height**: Normal
- **Rendering**: Crisp edges, anti-aliased

## Accessibility

### ARIA Attributes

All icons include `aria-hidden="true"` by default since they are decorative. When icons convey meaning, add appropriate labels:

```jsx
// Decorative (default)
<button>
  <IconHome />
  <span>Home</span>
</button>

// Icon-only button (add aria-label)
<button aria-label="Go to home">
  <IconHome />
</button>

// With screen reader text
<button>
  <IconHome />
  <span className="sr-only">Home</span>
</button>
```

### Keyboard Navigation

Icons inherit interactive states from their parent elements:

```jsx
<button className="nav-button">
  <IconHome color={isActive ? '#000000' : '#afafaf'} />
  <span>Home</span>
</button>
```

### High Contrast Mode

Icons automatically adapt to high contrast mode through CSS:

```css
@media (prefers-contrast: high) {
  .icon {
    stroke-width: 2px;
  }
}
```

## Best Practices

### Do's ✅

- Use semantic naming (`IconHome`, `IconServices`)
- Provide descriptive labels for icon-only buttons
- Use consistent sizing within a component
- Use `currentColor` for theme-aware icons
- Include fallback text for screen readers
- Test in high contrast mode
- Maintain icon aspect ratio

### Don'ts ❌

- Don't use inline styles for color (use props)
- Don't resize icons with transforms (use `size` prop)
- Don't forget aria-labels on icon-only buttons
- Don't mix icon sizes in the same context
- Don't use icons without labels for critical actions
- Don't override icon viewBox
- Don't use icons as decorative elements without hiding from screen readers

## Performance

### Bundle Size

- **Individual Icon**: ~0.5KB (minified)
- **Full Library**: ~2KB (minified)
- **With Tree-shaking**: Only imported icons are bundled

### Optimization

```jsx
// ✅ Good: Named imports (tree-shakeable)
import { IconHome } from './components/Icons';

// ❌ Avoid: Default import imports entire library
import Icons from './components/Icons';
const IconHome = Icons.home;
```

### Lazy Loading

```jsx
// Lazy load icons if needed
const IconHome = React.lazy(() => 
  import('./components/Icons').then(module => ({ 
    default: module.IconHome 
  }))
);
```

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- IE11+ (with SVG polyfill if needed)
- iOS Safari 12+
- Android Chrome 80+

## File Structure

```
src/components/
  ├── Icons.jsx           # Icon components
  ├── Icons.css           # Icon styles
  └── BottomNavigation.jsx # Example usage
guidelines/
  └── icons.md            # This file
```

## Integration Examples

### With Bottom Navigation

```jsx
import { IconHome, IconServices, IconActivity, IconAccount } from './components/Icons';

const items = [
  { id: 'home', label: 'Home', icon: IconHome },
  { id: 'services', label: 'Services', icon: IconServices },
  { id: 'activity', label: 'Activity', icon: IconActivity },
  { id: 'account', label: 'Account', icon: IconAccount }
];

function BottomNav({ activeTab }) {
  return (
    <nav>
      {items.map(item => {
        const Icon = item.icon;
        const color = activeTab === item.id ? '#000000' : '#afafaf';
        
        return (
          <button key={item.id}>
            <Icon color={color} size={32} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
```

### With Tab Navigation

```jsx
import { IconHome, IconServices } from './components/Icons';

function TabBar() {
  const [activeTab, setActiveTab] = useState('home');
  
  return (
    <div className="tabs">
      <button 
        className={activeTab === 'home' ? 'active' : ''}
        onClick={() => setActiveTab('home')}
      >
        <IconHome color={activeTab === 'home' ? '#000000' : '#6b6b6b'} />
        Home
      </button>
      <button 
        className={activeTab === 'services' ? 'active' : ''}
        onClick={() => setActiveTab('services')}
      >
        <IconServices color={activeTab === 'services' ? '#000000' : '#6b6b6b'} />
        Services
      </button>
    </div>
  );
}
```

## Extending the Library

To add new icons:

1. Export SVG from Figma
2. Convert to React component
3. Add to `Icons.jsx`:

```jsx
export const IconNewIcon = ({ className = '', color = 'currentColor', size = 32 }) => (
  <svg 
    className={`icon icon-new ${className}`}
    width={size} 
    height={size} 
    viewBox="0 0 32 32" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    data-name="icon-new"
    data-node-id="XX:XXX"
    aria-hidden="true"
  >
    {/* SVG paths */}
  </svg>
);
```

4. Add to Icons map:

```jsx
export const Icons = {
  home: IconHome,
  services: IconServices,
  activity: IconActivity,
  account: IconAccount,
  new: IconNewIcon // Add here
};
```

5. Document in this file

## Changelog

### Version 1.0.0 (Current)

- Initial release
- 4 icons: Home, Services, Activity, Account
- Full React component library
- Color and size customization
- Accessibility support
- Utility CSS classes
- TypeScript-ready (JSDoc comments)

## References

- [Uber UI Design - Community (Figma)](https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/)
- [SVG Accessibility](https://www.w3.org/WAI/WCAG21/Techniques/general/G196)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [React Icon Best Practices](https://react-icons.github.io/react-icons/)

