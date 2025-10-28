# Uber Base Gallery - Button Component

This project contains a button component built from the Uber Base Gallery Figma design.

## Component Files

- `src/components/Button.jsx` - React component (CSS modules ready)
- `src/components/Button.css` - Component styles

## Design Specifications

Based on Figma node `21149:269422`:

- **Background**: `#000000` (Inverse / Background / backgroundInversePrimary)
- **Text**: `#FFFFFF` (Inverse/Content/contentInversePrimary)
- **Font**: Uber Move Text Medium, 12px, line-height 16px
- **Border Radius**: 8px
- **Min Width**: 52px
- **Padding**: 8px horizontal, 6px vertical

## Usage

### React Component

```jsx
import Button from './components/Button';

function App() {
  return (
    <Button 
      label="Click Me" 
      onClick={() => console.log('Clicked!')} 
    />
  );
}
```

### Props

- `label` (string): Button text, defaults to "Label"
- `onClick` (function): Click handler
- `className` (string): Additional CSS classes

## Quick Demo

Open `index.html` in a browser to see the button in action.

## Development

For a full React setup, use:

```bash
# With Vite
npm create vite@latest . -- --template react

# With Create React App
npx create-react-app .

# Then copy the component files and styles
```

## Notes

- The Uber Move Text font is proprietary. The component falls back to system fonts.
- The component matches the Figma design specifications exactly.
- Hover and active states are included for better UX.

