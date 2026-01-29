# Icon Library

A lightweight, customizable SVG icon library extracted from the Uber UI Design System.

## Quick Start

```jsx
import { IconHome, IconServices, IconActivity, IconAccount } from './Icons';

function MyComponent() {
  return (
    <div>
      <IconHome color="#000000" size={32} />
      <IconServices color="#afafaf" size={24} />
    </div>
  );
}
```

## Available Icons

| Icon | Component | Description | Figma Node |
|------|-----------|-------------|------------|
| 🏠 | `IconHome` | House/home navigation | [10:250](https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=10-250) |
| ▦ | `IconServices` | 3x3 grid for services | [10:294](https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=10-294) |
| 📄 | `IconActivity` | Document/receipt with bookmark | [10:319](https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=10-319) |
| 👤 | `IconAccount` | User profile | [10:325](https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=10-325) |

## Props

All icons accept the following props:

```typescript
{
  className?: string;  // Additional CSS classes
  color?: string;      // Icon color (default: 'currentColor')
  size?: number;       // Icon size in px (default: 32)
}
```

## Usage Examples

### Basic

```jsx
<IconHome />
```

### Custom Color

```jsx
<IconHome color="#ff0000" />
```

### Custom Size

```jsx
<IconHome size={48} />
```

### With Custom Classes

```jsx
import './Icons.css';

<IconHome className="icon--large icon--primary" />
```

### Dynamic Icons

```jsx
import { getIcon } from './Icons';

function NavigationItem({ iconName }) {
  const Icon = getIcon(iconName);
  return <Icon color="#000000" size={32} />;
}
```

## CSS Utility Classes

```css
/* Sizes */
.icon--small    /* 16px */
.icon--medium   /* 24px */
.icon--large    /* 32px */
.icon--xlarge   /* 48px */

/* Colors */
.icon--primary    /* #000000 */
.icon--secondary  /* #6b6b6b */
.icon--tertiary   /* #afafaf */
.icon--inverse    /* #ffffff */
```

## Complete Documentation

See [guidelines/icons.md](../../guidelines/icons.md) for complete documentation including:
- Accessibility guidelines
- Best practices
- Integration examples
- Performance optimization
- Browser support

## Bundle Size

- Individual icon: ~0.5KB (minified)
- Full library: ~2KB (minified)
- Tree-shakeable ✅

## License

Based on Uber UI Design System (Community)

