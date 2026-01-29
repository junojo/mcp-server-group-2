# Uber Base Gallery - Component Library


> **Atlassian mCp Integration:**  
> This project is connected to Atlassian mCp for enhanced documentation and workflow support.
>
> - [Atlassian mCp Portal](https://junojo.atlassian.net)
> - Ensure you have access and a valid connection.  
> - If you have trouble accessing, verify your credentials for [https://junojo.atlassian.net](https://junojo.atlassian.net).

This project contains UI components built from the Uber Base Gallery Figma design system.

## Components

### 1. Button Component
A minimal pill-shaped button with hover and active states.

### 2. List Item with Switch Component
An iOS-style list item with label, paragraph, and toggle switch. Includes active and disabled states.

### 3. Simple List Item Component
A basic list item component with a single label and bottom divider. Supports both display-only and interactive modes (with onClick). Features include hover and focus states, keyboard navigation, and responsive design. Perfect for simple menus, navigation lists, and option selections.

### 4. Card Component
A versatile card component with media, heading, paragraph, trailing artwork, and action button. Features a loading state with skeleton placeholders and shimmer animation.

### 4. Message Card Component
A promotional or informational card with dark background, artwork, heading, paragraph, tertiary button with arrow, and optional dismiss button. Perfect for announcements and special offers.

### 5. Code Input Component
A specialized input field for PIN codes, verification codes, and OTP (One-Time Password) entry. Features individual slots for each digit with secure mode, multiple states (enabled, active, error, readonly, pressed), keyboard navigation, and paste support.

### 6. Radio List Item Component
A list item with integrated radio button control for selecting one option from a group of mutually exclusive choices. Features enabled, selected, disabled, hover, and pressed states with full accessibility support.

### 7. Text Input Component
A versatile text input field with support for multiple types (text, email, password, tel, url), validation, icons, and various states. Features password visibility toggle, clearable input option, and comprehensive accessibility support.

### 8. Media Card Component
A specialized card component for displaying media content (videos, audio, images) with a centered play button overlay. Features heading, paragraph, trailing artwork (badge/icon), media area with play button, and action button. Perfect for tutorials, podcasts, webinars, and promotional video content.

### 9. Banner Payment Component
A decorative payment banner with golden yellow background, decorative circular elements, and interactive call-to-action. Displays payment amount prominently and encourages user action. Perfect for checkout pages and payment flows.

### 10. Divider Component
A minimal horizontal separator line component in two variants: full-width (spanning entire width) and half-width (starting from an offset). Perfect for separating sections, list items, or content blocks. Follows Uber's design system with subtle gray color.

### 11. Bottom Navigation Component
A bottom navigation component for mobile applications with icons and labels for primary navigation sections. Features active state indication, keyboard navigation, and screen reader support. Perfect for mobile-first applications with 3-5 primary navigation sections.

### 12. Search Bar Component
A dual-function search bar combining location search and time selection in a single compact component. Features a prominent search section with placeholder text and a secondary time selector button. Perfect for ride-hailing, delivery, and booking applications.

### 13. Banner Carousel Component
A promotional banner carousel with automatic rotation and interactive pagination dots. Displays multiple banners with images, titles, call-to-action buttons, and decorative backgrounds. Perfect for showcasing services, promotions, or featured content with automatic slideshow functionality.

### 14. Ride Option Component
A ride selection option component that displays vehicle information, pricing, wait times, and special badges. Features selected state with border highlight, "Faster" badge for quick options, and support for original/discounted pricing. Perfect for ride-hailing booking screens and vehicle selection interfaces.

### 15. Filter Chip Component
A pill-shaped interactive chip for quick filters and selections in search interfaces. Displays label with optional icon and dropdown arrow. Supports active state (black background) and is perfect for time selection, trip type, passenger count, and other quick filters.

### 16. Location List Item Component
A list item component for displaying location options with circular icon, title, and subtitle. Supports multiple icon types (star, pin, home, work), optional divider, and arrow indicator. Perfect for search results, recent locations, and saved places lists.

### 17. ModalSheet Component
A bottom sheet modal component with artwork at the top, designed for informational dialogs, confirmations, and detailed content presentation. Features smooth animations, backdrop with click-to-close, Escape key support, and body scroll prevention. Perfect for mobile-first applications requiring elegant modal presentations.

### 18. Progress Steps Component
A horizontal stepper component that displays progress through a multi-step process. Shows completed steps with checkmarks, current step with number, and upcoming steps in gray. Features include configurable number of steps, customizable labels, responsive design, and full accessibility support. Perfect for checkout flows, onboarding, wizards, and multi-step forms.

### 19. Banner Component
An informational banner component for displaying important messages, alerts, warnings, success notifications, or general announcements. Features customizable styles (warning, info, success, error), icon/artwork support, heading and paragraph text. Perfect for system notifications, user feedback, promotional messages, and contextual information.

## Icon Library

A complete SVG icon library extracted from the Uber UI Design System with 4 icons:
- **Home**: House icon for navigation
- **Services**: 3x3 grid icon for categories/services
- **Activity**: Document/receipt icon with bookmark for activity/orders
- **Account**: User profile icon for account section

All icons support color and size customization.

```jsx
import { IconHome, IconServices, IconActivity, IconAccount } from './components/Icons';

<IconHome color="#000000" size={32} />
<IconServices color="#afafaf" size={24} />
```

See [Icon Library Guidelines](guidelines/icons.md) for complete documentation.

## Component Files

### Icons Library
- `src/components/Icons.jsx` - All icon components
- `src/components/Icons.css` - Icon utility styles
- `guidelines/icons.md` - Complete icon documentation

### Button
- `src/components/Button.jsx` - React component
- `src/components/Button.css` - Component styles
- `guidelines/button.md` - Complete documentation

### List Item with Switch
- `src/components/ListItem.jsx` - React component
- `src/components/ListItem.css` - Component styles
- `guidelines/list-item.md` - Complete documentation

### Simple List Item
- `src/components/SimpleListItem.jsx` - React component
- `src/components/SimpleListItem.css` - Component styles
- `guidelines/simple-list-item.md` - Complete documentation

### Card
- `src/components/Card.jsx` - React component
- `src/components/Card.css` - Component styles
- `guidelines/card.md` - Complete documentation

### Message Card
- `src/components/MessageCard.jsx` - React component
- `src/components/MessageCard.css` - Component styles
- `guidelines/message-card.md` - Complete documentation

### Code Input
- `src/components/CodeInput.jsx` - React component
- `src/components/CodeInput.css` - Component styles
- `guidelines/code-input.md` - Complete documentation

### Radio List Item
- `src/components/RadioListItem.jsx` - React component
- `src/components/RadioListItem.css` - Component styles
- `guidelines/radio-list-item.md` - Complete documentation

### Text Input
- `src/components/TextInput.jsx` - React component
- `src/components/TextInput.css` - Component styles
- `guidelines/text-input.md` - Complete documentation

### Media Card
- `src/components/MediaCard.jsx` - React component
- `src/components/MediaCard.css` - Component styles
- `guidelines/media-card.md` - Complete documentation

### Banner Payment
- `src/components/BannerPayment.jsx` - React component
- `src/components/BannerPayment.css` - Component styles
- `guidelines/banner-payment.md` - Complete documentation

### Divider
- `src/components/Divider.jsx` - React component
- `src/components/Divider.css` - Component styles
- `guidelines/divider.md` - Complete documentation

### Bottom Navigation
- `src/components/BottomNavigation.jsx` - React component
- `src/components/BottomNavigation.css` - Component styles
- `guidelines/bottom-navigation.md` - Complete documentation

### Search Bar
- `src/components/SearchBar.jsx` - React component
- `src/components/SearchBar.css` - Component styles
- `guidelines/search-bar.md` - Complete documentation

### Banner Carousel
- `src/components/BannerCarousel.jsx` - React component
- `src/components/BannerCarousel.css` - Component styles
- `guidelines/banner-carousel.md` - Complete documentation

### Ride Option
- `src/components/RideOption.jsx` - React component
- `src/components/RideOption.css` - Component styles
- `guidelines/ride-option.md` - Complete documentation

### Filter Chip
- `src/components/FilterChip.jsx` - React component
- `src/components/FilterChip.css` - Component styles
- `guidelines/filter-chip.md` - Complete documentation

### Location List Item
- `src/components/LocationListItem.jsx` - React component
- `src/components/LocationListItem.css` - Component styles
- `guidelines/location-list-item.md` - Complete documentation

### ModalSheet
- `src/components/ModalSheet.jsx` - React component
- `src/components/ModalSheet.css` - Component styles
- `guidelines/modal-sheet.md` - Complete documentation

### Progress Steps
- `src/components/ProgressSteps.jsx` - React component
- `src/components/ProgressSteps.css` - Component styles
- `guidelines/progress-steps.md` - Complete documentation

### Banner
- `src/components/Banner.jsx` - React component
- `src/components/Banner.css` - Component styles
- `guidelines/banner.md` - Complete documentation

## Design Specifications

Based on Figma node `21149:269422`:

- **Background**: `#000000` (Inverse / Background / backgroundInversePrimary)
- **Text**: `#FFFFFF` (Inverse/Content/contentInversePrimary)
- **Font**: Uber Move Text Medium, 12px, line-height 16px
- **Border Radius**: 8px
- **Min Width**: 52px
- **Padding**: 8px horizontal, 6px vertical

## Usage

### Button Component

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

**Props:**
- `label` (string): Button text, defaults to "Label"
- `onClick` (function): Click handler
- `className` (string): Additional CSS classes

### List Item Component

```jsx
import ListItem from './components/ListItem';

function App() {
  return (
    <ListItem 
      label="Notifications"
      paragraph="Receive push notifications"
      defaultChecked={true}
      onChange={(checked) => console.log('Toggle:', checked)}
    />
  );
}
```

**Props:**
- `label` (string): Primary label text
- `paragraph` (string): Secondary descriptive text
- `defaultChecked` (boolean): Initial switch state
- `disabled` (boolean): Disable the switch
- `onChange` (function): Callback when switch toggles
- `className` (string): Additional CSS classes

### Simple List Item Component

```jsx
import SimpleListItem from './components/SimpleListItem';

function App() {
  return (
    <div>
      {/* Non-interactive list item */}
      <SimpleListItem label="Settings" />
      
      {/* Interactive list item */}
      <SimpleListItem 
        label="Profile" 
        onClick={() => console.log('Profile clicked')}
      />
      
      {/* Disabled interactive item */}
      <SimpleListItem 
        label="Premium Feature" 
        onClick={() => console.log('Clicked')}
        disabled={true}
      />
    </div>
  );
}
```

**Props:**
- `label` (string): The text content to display (default: "Label")
- `onClick` (function): Optional callback when item is clicked. Makes the item interactive
- `disabled` (boolean): Whether the item is disabled (default: false, only applies when onClick is provided)
- `className` (string): Additional CSS classes

**Features:**
- Non-interactive (display only) and interactive modes
- Full keyboard navigation when interactive (Tab, Enter, Space)
- Visual feedback (hover, active, focus states)
- Automatic bottom divider with indentation
- WCAG 2.1 Level AA compliant
- Screen reader accessible
- Responsive design

### Card Component

```jsx
import Card from './components/Card';

function App() {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <Card 
      heading="Delicious Meals"
      paragraph="Explore our selection of fresh dishes"
      buttonLabel="Order Now"
      mediaUrl="/images/food.jpg"
      trailingArtworkUrl="/images/badge.svg"
      isLoading={isLoading}
      minLoadingTime={2000}
      onButtonClick={() => console.log('Button clicked!')}
    />
  );
}
```

**Props:**
- `heading` (string): Main heading text
- `paragraph` (string): Description text
- `buttonLabel` (string): Button text
- `mediaUrl` (string): URL for the top media image
- `trailingArtworkUrl` (string): URL for the trailing icon/badge
- `onButtonClick` (function): Callback when button is clicked
- `isLoading` (boolean): Whether to show loading state
- `minLoadingTime` (number): Minimum loading duration in milliseconds (default: 2000)
- `disabled` (boolean): Whether the card is disabled
- `className` (string): Additional CSS classes

> **Note**: The Card component uses its own button design from Figma, which is different from the standalone `Button.jsx` component. They have different sizes and styles for different purposes.

### Message Card Component

```jsx
import MessageCard from './components/MessageCard';

function App() {
  const [showCard, setShowCard] = useState(true);

  if (!showCard) return null;

  return (
    <MessageCard
      heading="Airport Rides"
      paragraph="Book reliable rides to and from the airport with real-time flight tracking"
      buttonLabel="Learn More"
      artworkUrl="/images/airport-illustration.png"
      onButtonClick={() => console.log('Learn more clicked')}
      onDismiss={() => setShowCard(false)}
    />
  );
}
```

**Props:**
- `heading` (string): Main heading text (white color on dark background)
- `paragraph` (string): Description text (white color)
- `buttonLabel` (string): Button text (arrow → is appended automatically)
- `artworkUrl` (string): URL for the top artwork/illustration
- `onButtonClick` (function): Callback when action button is clicked
- `onDismiss` (function): Callback when dismiss button is clicked (enables dismiss button when provided)
- `disabled` (boolean): Whether the card is disabled
- `className` (string): Additional CSS classes
- `ariaLabel` (string): Custom aria-label for the card

> **Note**: The Message Card features a tertiary button style (text-only with arrow) on a dark blue background, different from other button components in the library.

### Code Input Component

```jsx
import CodeInput from './components/CodeInput';

function App() {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  const handleComplete = (value) => {
    if (!validateCode(value)) {
      setError(true);
    } else {
      console.log('Code validated:', value);
    }
  };

  return (
    <CodeInput
      length={4}
      label="Enter PIN"
      hint="Enter your 4-digit security PIN"
      state={error ? 'error' : 'enabled'}
      errorMessage="Invalid PIN. Please try again."
      secure={true}
      value={code}
      onChange={setCode}
      onComplete={handleComplete}
      autoFocus
    />
  );
}
```

**Props:**
- `length` (number): Number of digit slots (default: 4)
- `label` (string): Label text above input
- `hint` (string): Helper text below input
- `showLabel` (boolean): Show/hide label (default: true)
- `showHint` (boolean): Show/hide hint (default: true)
- `secure` (boolean): Secure mode shows dots instead of characters (default: true)
- `state` (string): Visual state - 'enabled', 'active', 'error', 'readonly', 'pressed' (default: 'enabled')
- `value` (string): Controlled value
- `onChange` (function): Callback when value changes: `(value: string) => void`
- `onComplete` (function): Callback when all slots are filled: `(value: string) => void`
- `errorMessage` (string): Custom error message
- `disabled` (boolean): Disable input (default: false)
- `autoFocus` (boolean): Auto-focus first slot (default: false)
- `className` (string): Additional CSS classes

**Features:**
- Auto-advance to next slot on input
- Backspace moves to previous slot
- Arrow key navigation (← →)
- Paste support for complete codes
- WCAG 2.1 Level AA compliant
- Keyboard accessible
- Screen reader friendly
- Dark mode support
- High contrast mode support
- Reduced motion support

### Radio List Item Component

```jsx
import RadioListItem from './components/RadioListItem';

function App() {
  const [selectedOption, setSelectedOption] = useState('standard');

  return (
    <div>
      {/* Radio Group */}
      <RadioListItem 
        label="Standard Delivery" 
        paragraph="Free - Arrives in 3-5 business days"
        name="delivery-options"
        value="standard"
        selected={selectedOption === 'standard'}
        onChange={(value) => setSelectedOption(value)}
      />
      
      <RadioListItem 
        label="Express Delivery" 
        paragraph="$15 - Arrives in 1-2 business days"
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
    </div>
  );
}
```

**Props:**
- `label` (string): Primary label text
- `paragraph` (string): Secondary descriptive text
- `name` (string): Group name for related radio buttons (default: 'radio-group')
- `value` (string): Unique value for this radio option
- `defaultSelected` (boolean): Initial selected state for uncontrolled mode (default: false)
- `selected` (boolean): Controlled selected state (default: null)
- `disabled` (boolean): Whether the radio is disabled (default: false)
- `onChange` (function): Callback when selected, receives value: `(value: string) => void`
- `className` (string): Additional CSS classes

**Features:**
- Controlled and uncontrolled modes
- Mutually exclusive selection within groups
- Full keyboard navigation (Tab, Space, Enter)
- Clear visual feedback (hover, pressed, focus states)
- WCAG 2.1 Level AAA compliant
- Screen reader support with ARIA attributes
- High contrast mode support
- Reduced motion support
- Touch-friendly (64px wide control area)

### Text Input Component

```jsx
import TextInput from './components/TextInput';

function App() {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleEmailBlur = () => {
    if (email && !validateEmail(email)) {
      setEmailError('Please enter a valid email address');
    } else {
      setEmailError('');
    }
  };

  return (
    <TextInput 
      type="email"
      label="Email Address"
      placeholder="you@example.com"
      hint="We'll never share your email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      onBlur={handleEmailBlur}
      state={emailError ? 'error' : 'enabled'}
      errorMessage={emailError}
      required
    />
  );
}
```

**Props:**
- `label` (string): Label text for the input (default: 'Label')
- `hint` (string): Helper text below the input (default: 'Hint text')
- `errorMessage` (string): Error message to display (default: '')
- `placeholder` (string): Placeholder text (default: '')
- `value` (string): Controlled value (default: '')
- `type` (string): Input type - 'text', 'email', 'password', 'tel', 'url' (default: 'text')
- `state` (string): Visual state - 'enabled', 'active', 'error', 'readonly', 'disabled' (default: 'enabled')
- `showLabel` (boolean): Show/hide label (default: true)
- `showHint` (boolean): Show/hide hint text (default: true)
- `required` (boolean): Mark field as required (default: false)
- `disabled` (boolean): Disable the input (default: false)
- `autoFocus` (boolean): Auto focus on mount (default: false)
- `maxLength` (number): Maximum character length
- `leftIcon` (string): Icon/emoji for left side
- `rightIcon` (string): Icon/emoji for right side
- `clearable` (boolean): Show clear button when has value (default: false)
- `onChange` (function): Change event handler: `(event) => void`
- `onFocus` (function): Focus event handler: `(event) => void`
- `onBlur` (function): Blur event handler: `(event) => void`
- `onClear` (function): Clear button click handler: `() => void`
- `className` (string): Additional CSS classes

**Features:**
- Multiple input types with type-specific behaviors
- Password visibility toggle (show/hide)
- Clearable input with X button
- Icon support (left and right)
- Inline validation with error messages
- Required field indicator (*)
- WCAG 2.1 Level AA compliant
- Full keyboard navigation
- Screen reader support with ARIA
- Touch-friendly (48px minimum height)
- High contrast mode support
- Reduced motion support
- Responsive design

### Media Card Component

```jsx
import MediaCard from './components/MediaCard';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    setTimeout(() => setIsLoading(false), 2000);
  }, []);

  return (
    <MediaCard
      heading="Ride Tutorial"
      paragraph="Learn how to book your first ride in just 2 minutes"
      buttonLabel="View Tutorial"
      mediaUrl="https://example.com/video-thumbnail.jpg"
      trailingArtworkUrl="https://example.com/badge.svg"
      isLoading={isLoading}
      minLoadingTime={2000}
      onPlayClick={() => console.log('Play video')}
      onButtonClick={() => console.log('View tutorial')}
    />
  );
}
```

**Props:**
- `heading` (string): Main heading text (default: 'Heading')
- `paragraph` (string): Description text (default: 'Paragraph')
- `buttonLabel` (string): Action button text (default: 'Button')
- `mediaUrl` (string): URL for the media/video thumbnail (default: '')
- `trailingArtworkUrl` (string): URL for the badge/icon in top-right corner (default: '')
- `onPlayClick` (function): Callback when play button is clicked
- `onButtonClick` (function): Callback when action button is clicked
- `isLoading` (boolean): Whether to show loading state with skeleton (default: false)
- `minLoadingTime` (number): Minimum loading duration in milliseconds (default: 2000)
- `disabled` (boolean): Whether the card is disabled (default: false)
- `className` (string): Additional CSS classes

**Features:**
- Play button overlay on media for video/audio content
- Trailing artwork (badge/icon) in top-right corner
- Loading state with animated skeleton placeholders
- Full keyboard navigation support
- WCAG 2.1 Level AA compliant
- Screen reader accessible
- Touch-friendly controls
- High contrast mode support
- Reduced motion support
- Responsive design

> **Note**: The Media Card is designed specifically for media content (videos, podcasts, tutorials) with a prominent play button. For general content cards without media, use the standard `Card` component.

### Banner Payment Component

```jsx
import BannerPayment from './components/BannerPayment';

function CheckoutPage() {
  const [totalAmount, setTotalAmount] = useState('$89.99');

  const handlePayment = async (amount) => {
    console.log('Processing payment:', amount);
    // Payment processing logic
  };

  return (
    <BannerPayment 
      label="Finalize payment:"
      amount={totalAmount}
      actionLabel="Pay"
      onActionClick={handlePayment}
    />
  );
}
```

**Props:**
- `amount` (string): Payment amount to display (default: '₹170.71')
- `currency` (string): Currency symbol (default: '₹')
- `label` (string): Label text above amount (default: 'Finalize payment:')
- `actionLabel` (string): Action button text (default: 'Pay')
- `onActionClick` (function): Callback when action is clicked, receives amount as parameter
- `className` (string): Additional CSS classes

**Features:**
- Golden yellow decorative background with circular elements
- Prominent payment amount display
- Interactive call-to-action with arrow
- Full keyboard navigation (Tab, Enter, Space)
- WCAG 2.1 Level AA compliant
- Screen reader accessible
- Touch-friendly action button
- High contrast mode support
- Reduced motion support
- Responsive design

> **Note**: The Banner Payment is designed for checkout and payment flows to prominently display payment amounts and encourage user action.

### Divider Component

```jsx
import Divider from './components/Divider';

function App() {
  return (
    <div>
      {/* Full-width divider */}
      <section>Content section 1</section>
      <Divider type="full" />
      <section>Content section 2</section>
      
      {/* Half divider in list */}
      <ul>
        <li>
          <img src="avatar.jpg" alt="User" />
          <span>User Name</span>
        </li>
        <Divider type="half" />
        <li>
          <img src="avatar2.jpg" alt="User 2" />
          <span>User Name 2</span>
        </li>
      </ul>
    </div>
  );
}
```

**Props:**
- `type` (string): Type of divider - 'full' or 'half' (default: 'full')
- `className` (string): Additional CSS classes

**Features:**
- Two variants: full-width and half-width (with offset)
- Semantic separator role for accessibility
- Responsive: adapts to mobile screens
- Minimal design: 1px height with subtle gray color (#E2E2E2)
- WCAG 2.1 Level AA compliant
- Works with screen readers
- Perfect for lists, sections, and content blocks
- No JavaScript required

### Banner Carousel Component

```jsx
import BannerCarousel from './components/BannerCarousel';

function App() {
  const banners = [
    {
      title: 'Comfortable sedan\nrides',
      backgroundColor: '#927023',
      decorativeCircle: '#9a7a3a',
      imageUrl: '/images/sedan.png',
      imageAlt: 'Sedan car',
      action: {
        label: 'Book Premier',
        onClick: () => console.log('Book Premier clicked')
      }
    },
    {
      title: 'Eco-friendly\noptions',
      backgroundColor: '#2d7a2e',
      decorativeCircle: '#3a8a3b',
      imageUrl: '/images/electric.png',
      imageAlt: 'Electric car',
      action: {
        label: 'Go Green',
        onClick: () => console.log('Go Green clicked')
      }
    }
  ];

  return (
    <BannerCarousel 
      banners={banners}
      autoPlayInterval={5000}
      enableAutoPlay={true}
      pauseOnHover={true}
      onSlideChange={(index) => console.log('Slide:', index)}
    />
  );
}
```

**Props:**
- `banners` (array): Array of banner objects with title, backgroundColor, decorativeCircle, imageUrl, imageAlt, and action
- `autoPlayInterval` (number): Interval between slides in milliseconds (default: 5000)
- `enableAutoPlay` (boolean): Enable automatic rotation (default: true)
- `pauseOnHover` (boolean): Pause rotation on hover (default: true)
- `showDots` (boolean): Show pagination dots (default: true)
- `onSlideChange` (function): Callback when slide changes, receives index
- `className` (string): Additional CSS classes

**Features:**
- Automatic rotation with configurable interval
- Pause on hover for better UX
- Interactive pagination dots (click to navigate)
- Full keyboard navigation (Tab, Enter, Space)
- WCAG 2.1 Level AA compliant
- Screen reader accessible
- Touch-friendly controls
- High contrast mode support
- Reduced motion support
- Responsive design

> **Note**: The Banner Carousel is designed for promotional content with automatic rotation. Each banner can have a custom background, image, and call-to-action button.

### ModalSheet Component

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

**Props:**
- `title` (string): Title text in the sheet header (default: 'Title')
- `artworkUrl` (string): URL for the artwork/image (200px height)
- `content` (string): Main content text (can be multi-line)
- `buttonLabel` (string): Action button text (default: 'Done')
- `onButtonClick` (function): Callback when button is clicked
- `onClose` (function): Callback when sheet should close (backdrop click or Escape key)
- `isOpen` (boolean): Whether the modal sheet is visible (default: false)
- `className` (string): Additional CSS classes

**Features:**
- Smooth slide-up animation on open (0.3s ease)
- Backdrop fade-in animation
- Close via backdrop click, Escape key, or button
- Body scroll prevention when open
- Full keyboard navigation support
- WCAG 2.1 Level AA compliant
- Screen reader accessible
- Touch-friendly controls
- High contrast mode support
- Reduced motion support
- Responsive design (max-width 375px, max-height 90vh)

> **Note**: The ModalSheet is designed for mobile-first applications and works best on small to medium screens. It automatically prevents body scrolling and provides smooth animations.

### Progress Steps Component

```jsx
import ProgressSteps from './components/ProgressSteps';
import { useState } from 'react';

function CheckoutFlow() {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { label: 'Cart' },
    { label: 'Delivery' },
    { label: 'Payment' },
    { label: 'Confirmation' }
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
    <div>
      <ProgressSteps 
        steps={steps}
        currentStep={currentStep}
      />
      
      <div className="step-content">
        {/* Step content here */}
      </div>
      
      <div className="navigation">
        {currentStep > 0 && (
          <button onClick={handleBack}>Back</button>
        )}
        {currentStep < steps.length - 1 && (
          <button onClick={handleNext}>Next</button>
        )}
      </div>
    </div>
  );
}
```

**Props:**
- `steps` (array): Array of step objects with `label` property (required)
- `currentStep` (number): Index of the current active step, 0-based (default: 0)
- `className` (string): Additional CSS classes

**Features:**
- Horizontal stepper with numbered steps
- Completed steps shown with checkmark icon
- Current step highlighted with number
- Upcoming steps displayed in gray
- Connecting lines between steps
- Responsive design (adapts to mobile)
- Full keyboard navigation support
- WCAG 2.1 Level AA compliant
- Screen reader accessible with progressbar role
- Touch-friendly controls
- High contrast mode support
- Reduced motion support
- Supports 3-8 steps for optimal UX

> **Note**: The Progress Steps component is a display-only component. Navigation between steps should be handled by parent component with separate controls (buttons, forms, etc.).

### Banner Component

```jsx
import Banner from './components/Banner';

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '375px' }}>
      {/* Warning Banner (default) */}
      <Banner
        headingText="Heads up!"
        paragraphText="Something important requires your attention."
        style="warning"
      />

      {/* Info Banner with custom artwork */}
      <Banner
        headingText="New Feature Available"
        paragraphText="Check out the latest updates to enhance your experience."
        style="info"
        artworkUrl="https://example.com/info-icon.png"
      />

      {/* Success Banner */}
      <Banner
        headingText="Payment Successful"
        paragraphText="Your transaction has been completed."
        style="success"
      />

      {/* Error Banner without paragraph */}
      <Banner
        headingText="Failed to Load Data"
        paragraph={false}
        style="error"
      />
    </div>
  );
}
```

**Props:**
- `heading` (boolean): Show/hide heading (default: true)
- `paragraph` (boolean): Show/hide paragraph (default: true)
- `headingText` (string): Heading text (default: "Headline text")
- `paragraphText` (string): Paragraph text (default: "Paragraph text")
- `style` (string): Banner style - 'warning', 'info', 'success', 'error' (default: 'warning')
- `artworkUrl` (string): Custom artwork/icon URL (default: style-based icon)
- `className` (string): Additional CSS classes

**Features:**
- Four style variants: warning (yellow), info (blue), success (green), error (red)
- Custom or default icons based on style
- Flexible content (show/hide heading or paragraph)
- Responsive design (adapts to container width)
- WCAG 2.1 Level AA compliant
- Screen reader accessible
- High contrast mode support
- Touch-friendly on mobile
- Rounded corners (12px) for modern look

> **Note**: The Banner component automatically displays appropriate icons based on the selected style. Custom artwork can override default icons via the `artworkUrl` prop.

### Bottom Navigation Component

```jsx
import BottomNavigation from './components/BottomNavigation';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const items = [
    { id: 'home', label: 'Home', active: activeTab === 'home' },
    { id: 'services', label: 'Services', active: activeTab === 'services' },
    { id: 'activity', label: 'Activity', active: activeTab === 'activity' },
    { id: 'account', label: 'Account', active: activeTab === 'account' }
  ];

  const handleNavigation = (item) => {
    setActiveTab(item.id);
    console.log('Navigate to:', item.id);
  };

  return (
    <BottomNavigation 
      items={items}
      onItemClick={handleNavigation}
    />
  );
}
```

**Props:**
- `items` (array): Array of navigation items with `id`, `label`, and `active` properties
- `onItemClick` (function): Callback when an item is clicked, receives the clicked item
- `className` (string): Additional CSS classes

**Built-in Icons:**
- **home**: House icon (Figma Node: 10:249)
- **services**: 3x3 grid icon (Figma Node: 10:293)
- **activity**: Document/receipt icon with bookmark (Figma Node: 10:319)
- **account**: User profile icon (Figma Node: 10:316)

**Features:**
- Fixed bottom navigation for mobile applications
- Built-in SVG icons based on Figma design system
- Active state indication (black for active, gray #afafaf for inactive)
- Full keyboard navigation support
- WCAG 2.1 Level AA compliant
- Screen reader accessible with semantic navigation
- Touch-friendly with adequate touch targets (32x32px icons)
- Responsive: adapts to mobile screens
- High contrast mode support
- Reduced motion support

## Quick Demo

Open `index.html` in a browser to see all components in action with interactive examples:

1. **Button Component** - Basic button with click counter
2. **List Item with Switch** - Toggle switches with different states
3. **Simple List Item Component** - Simple list items in interactive and non-interactive modes
4. **Card Component** - Card with loading state and reload functionality
5. **Message Card Component** - Promotional cards with dismiss button
6. **Code Input Component** - PIN/OTP input with various configurations
7. **Radio List Item Component** - Radio selections in multiple groups
8. **Text Input Component** - Various input types and validation states
9. **Media Card Component** - Card with play button and loading state
10. **Search Bar Component** - Location search with time selector
11. **Banner Payment Component** - Payment banners with multiple currencies
12. **Divider Component** - Full and half-width separators
13. **Icon Library** - All available icons with size and color variations
14. **Bottom Navigation** - Mobile navigation with active states
15. **Banner Carousel** - Automatic rotating banners with pagination
16. **Ride Option Component** - Vehicle selection with pricing and wait times
17. **Filter Chip Component** - Quick filters for search interfaces
18. **Location List Item Component** - Location options with icons and details
19. **ModalSheet Component** - Bottom sheet modal with artwork and animations
20. **Progress Steps Component** - Horizontal stepper for multi-step processes
21. **Banner Component** - Informational banners with multiple style variants
22. **Simple List Item Component** - Simple navigation and menu list items

## Demo Pages

Complete example pages showcasing component usage:

1. **index.html** - Main component gallery with interactive demos:
   - Button Component (interactive)
   - List Item with Switch (toggle functionality)
   - Card Component (with loading skeleton)
   - Message Card Component (dismissible notifications)
   - Code Input Component (PIN/OTP entry)
   - Radio List Item Component (selection groups)
   - Text Input Component (validation and states)
   - Media Card Component (video/audio cards)
   - Search Bar Component (location + time picker)
   - Banner Payment Component (payment prompts)
   - Banner Carousel Component (auto-rotating slides)
   - Divider Component (full and half widths)
   - Icon Library (all design system icons)
   - Bottom Navigation (mobile nav bar)
   - ModalSheet Component (bottom sheet modals)
   - Progress Steps Component (multi-step wizards)
   - Banner Component (informational alerts)
2. **booking.html** - Ride booking screen with map, bottom sheet, and ride selection
3. **search.html** - Search/Plan ride screen with filters, address inputs, and location list
4. **uber-home.html** - Uber home page recreation
5. **uber-page.html** - Additional Uber UI examples
6. **divider-demo.html** - Divider component demonstrations
7. **modal-sheet-demo.html** - ModalSheet component demonstrations with various use cases
8. **progress-steps-demo.html** - Progress Steps component demonstrations with interactive examples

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

- The Uber Move Text font is proprietary. Components fall back to system fonts for broader compatibility.
- All components match the Figma design specifications exactly.
- Interactive states (hover, active, focus) are included for better UX and accessibility.
- Components follow WAI-ARIA guidelines for accessibility.

## Documentation

For detailed component specifications, design tokens, accessibility guidelines, and best practices, refer to the markdown files in the `guidelines/` folder:

- [Icon Library Guidelines](guidelines/icons.md) - **NEW**
- [Button Component Guidelines](guidelines/button.md)
- [List Item with Switch Guidelines](guidelines/list-item.md)
- [Simple List Item Component Guidelines](guidelines/simple-list-item.md) - **NEW**
- [Card Component Guidelines](guidelines/card.md)
- [Message Card Component Guidelines](guidelines/message-card.md)
- [Bottom Navigation Component Guidelines](guidelines/bottom-navigation.md)
- [Code Input Component Guidelines](guidelines/code-input.md)
- [Radio List Item Component Guidelines](guidelines/radio-list-item.md)
- [Text Input Component Guidelines](guidelines/text-input.md)
- [Media Card Component Guidelines](guidelines/media-card.md)
- [Banner Payment Component Guidelines](guidelines/banner-payment.md)
- [Divider Component Guidelines](guidelines/divider.md)
- [Banner Carousel Component Guidelines](guidelines/banner-carousel.md)
- [Ride Option Component Guidelines](guidelines/ride-option.md)
- [Filter Chip Component Guidelines](guidelines/filter-chip.md) - **NEW**
- [Location List Item Component Guidelines](guidelines/location-list-item.md)
- [ModalSheet Component Guidelines](guidelines/modal-sheet.md)
- [Progress Steps Component Guidelines](guidelines/progress-steps.md) - **NEW**
- [Banner Component Guidelines](guidelines/banner.md) - **NEW**
- [Accessibility Guidelines](guidelines/accessibility.md)

- [SEO Guidelines](.cursor/rules/seo.md)
