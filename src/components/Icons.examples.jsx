/**
 * Icon Library - Usage Examples
 * 
 * This file contains practical examples of how to use the icon library
 * in different contexts and scenarios.
 */

import React, { useState } from 'react';
import { IconHome, IconServices, IconActivity, IconAccount, getIcon } from './Icons';
import './Icons.css';

// ============================================================================
// Example 1: Basic Usage
// ============================================================================

export function BasicIconExample() {
  return (
    <div>
      <IconHome />
      <IconServices />
      <IconActivity />
      <IconAccount />
    </div>
  );
}

// ============================================================================
// Example 2: Navigation with Active State
// ============================================================================

export function NavigationExample() {
  const [activeTab, setActiveTab] = useState('home');

  const navItems = [
    { id: 'home', label: 'Home', icon: IconHome },
    { id: 'services', label: 'Services', icon: IconServices },
    { id: 'activity', label: 'Activity', icon: IconActivity },
    { id: 'account', label: 'Account', icon: IconAccount }
  ];

  return (
    <nav style={{ display: 'flex', gap: '16px' }}>
      {navItems.map(item => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        const color = isActive ? '#000000' : '#afafaf';

        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: color
            }}
          >
            <Icon color={color} size={32} />
            <span style={{ fontSize: '14px' }}>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

// ============================================================================
// Example 3: Icon Button
// ============================================================================

export function IconButton({ icon, label, onClick, variant = 'primary' }) {
  const Icon = getIcon(icon);
  const colors = {
    primary: '#000000',
    secondary: '#6b6b6b',
    tertiary: '#afafaf'
  };

  return (
    <button
      onClick={onClick}
      aria-label={label}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 16px',
        background: 'none',
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        cursor: 'pointer'
      }}
    >
      <Icon color={colors[variant]} size={24} />
      <span>{label}</span>
    </button>
  );
}

// Usage
export function IconButtonExample() {
  return (
    <div style={{ display: 'flex', gap: '16px' }}>
      <IconButton icon="home" label="Home" onClick={() => alert('Home')} />
      <IconButton icon="services" label="Services" onClick={() => alert('Services')} variant="secondary" />
    </div>
  );
}

// ============================================================================
// Example 4: Card with Icon
// ============================================================================

export function CardWithIcon({ icon, title, description }) {
  const Icon = getIcon(icon);

  return (
    <div style={{
      padding: '24px',
      border: '1px solid #e0e0e0',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'flex-start',
      gap: '16px'
    }}>
      <Icon color="#000000" size={48} />
      <div>
        <h3 style={{ margin: '0 0 8px 0', fontSize: '18px' }}>{title}</h3>
        <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>{description}</p>
      </div>
    </div>
  );
}

// Usage
export function CardWithIconExample() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <CardWithIcon
        icon="home"
        title="Home Dashboard"
        description="View your personalized dashboard"
      />
      <CardWithIcon
        icon="services"
        title="Available Services"
        description="Browse all available services"
      />
    </div>
  );
}

// ============================================================================
// Example 5: List with Icons
// ============================================================================

export function ListWithIcons() {
  const items = [
    { id: 'home', icon: IconHome, label: 'Home Screen', desc: 'Main dashboard' },
    { id: 'services', icon: IconServices, label: 'Services', desc: 'Browse services' },
    { id: 'activity', icon: IconActivity, label: 'Activity', desc: 'Recent orders' },
    { id: 'account', icon: IconAccount, label: 'Account', desc: 'Profile settings' }
  ];

  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      {items.map(item => {
        const Icon = item.icon;
        return (
          <li
            key={item.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              padding: '12px',
              borderBottom: '1px solid #e0e0e0'
            }}
          >
            <Icon color="#6b6b6b" size={24} />
            <div>
              <div style={{ fontWeight: 500 }}>{item.label}</div>
              <div style={{ fontSize: '12px', color: '#666' }}>{item.desc}</div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

// ============================================================================
// Example 6: Icon with Badge
// ============================================================================

export function IconWithBadge({ icon, count }) {
  const Icon = getIcon(icon);

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <Icon color="#000000" size={32} />
      {count > 0 && (
        <span style={{
          position: 'absolute',
          top: '-4px',
          right: '-4px',
          background: '#ff0000',
          color: '#ffffff',
          borderRadius: '10px',
          padding: '2px 6px',
          fontSize: '10px',
          fontWeight: 'bold'
        }}>
          {count}
        </span>
      )}
    </div>
  );
}

// Usage
export function IconWithBadgeExample() {
  return (
    <div style={{ display: 'flex', gap: '24px' }}>
      <IconWithBadge icon="activity" count={3} />
      <IconWithBadge icon="account" count={5} />
    </div>
  );
}

// ============================================================================
// Example 7: Animated Icon Button
// ============================================================================

export function AnimatedIconButton({ icon, label }) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = getIcon(icon);

  return (
    <button
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        transition: 'transform 0.2s',
        transform: isHovered ? 'scale(1.1)' : 'scale(1)'
      }}
    >
      <Icon
        color={isHovered ? '#0066ff' : '#000000'}
        size={32}
      />
      <span style={{ fontSize: '12px' }}>{label}</span>
    </button>
  );
}

// ============================================================================
// Example 8: Icon Grid
// ============================================================================

export function IconGrid() {
  const icons = [
    { id: 'home', icon: IconHome, label: 'Home' },
    { id: 'services', icon: IconServices, label: 'Services' },
    { id: 'activity', icon: IconActivity, label: 'Activity' },
    { id: 'account', icon: IconAccount, label: 'Account' }
  ];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
      gap: '16px'
    }}>
      {icons.map(item => {
        const Icon = item.icon;
        return (
          <div
            key={item.id}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
              padding: '16px',
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            <Icon color="#000000" size={32} />
            <span style={{ fontSize: '12px' }}>{item.label}</span>
          </div>
        );
      })}
    </div>
  );
}

// ============================================================================
// Example 9: Icon with Tooltip
// ============================================================================

export function IconWithTooltip({ icon, tooltip }) {
  const [showTooltip, setShowTooltip] = useState(false);
  const Icon = getIcon(icon);

  return (
    <div
      style={{ position: 'relative', display: 'inline-block' }}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <Icon color="#000000" size={32} />
      {showTooltip && (
        <div style={{
          position: 'absolute',
          bottom: '100%',
          left: '50%',
          transform: 'translateX(-50%)',
          marginBottom: '8px',
          padding: '4px 8px',
          background: '#000000',
          color: '#ffffff',
          fontSize: '12px',
          borderRadius: '4px',
          whiteSpace: 'nowrap'
        }}>
          {tooltip}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// Example 10: Responsive Icon Sizes
// ============================================================================

export function ResponsiveIcon({ icon }) {
  const Icon = getIcon(icon);
  
  return (
    <div>
      {/* Small screens: 24px */}
      <div className="mobile-only">
        <Icon size={24} />
      </div>
      
      {/* Medium screens: 32px */}
      <div className="tablet-only">
        <Icon size={32} />
      </div>
      
      {/* Large screens: 48px */}
      <div className="desktop-only">
        <Icon size={48} />
      </div>
    </div>
  );
}

