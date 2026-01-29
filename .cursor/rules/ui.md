# UI - Design System e Tokens

## Visão Geral

Este documento define os tokens de design, sistema de cores, tipografia, espaçamento e outros elementos visuais baseados no Uber Base Gallery.

## Design System Source

- **Figma File**: Uber ✖ Base Gallery
- **Figma URL**: https://www.figma.com/design/Nvkcrc7Tz7xoGp2GQ72MPY/Uber-%E2%9D%96-Base-Gallery
- **Referência Principal**: Sempre consulte o Figma para valores atualizados
- **Figma URL Telas de Mobile**: https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=6-43&t=0TsaLgF7cxoD8mVD-1 

## Cores

### Cores Primárias

```css
/* Background */
--color-background-primary: #ffffff;
--color-background-secondary: #f5f5f5;
--color-background-inverse: #000000;
--color-background-overlay-light: rgba(0, 0, 0, 0.08);
--color-background-overlay-dark: rgba(255, 255, 255, 0.1);

/* Content/Text */
--color-content-primary: #000000;
--color-content-secondary: #4b4b4b;
--color-content-tertiary: #5e5e5e;
--color-content-inverse-primary: #ffffff;
--color-content-inverse-secondary: rgba(255, 255, 255, 0.8);

/* Borders */
--color-border-primary: rgba(0, 0, 0, 0.08);
--color-border-secondary: #e2e2e2;
--color-border-tertiary: #e8e8e8;

/* States */
--color-error: #de1135;
--color-success: #00a86b;
--color-warning: #ffa500;
--color-info: #276ef1;

/* Disabled */
--color-disabled-background: #f3f3f3;
--color-disabled-content: #a6a6a6;
```

### Uso de Cores

```jsx
// ✅ BOM: Usar valores do design system
.button {
  background: rgba(0, 0, 0, 0.08); /* backgroundOverlayLight */
  color: #000000; /* contentPrimary */
}

// ❌ EVITAR: Cores hardcoded arbitrárias
.button {
  background: #f5f5f5; /* não vem do design system */
}
```

### Contraste de Cores

- **Texto normal**: Mínimo 4.5:1 (WCAG AA)
- **Texto grande (18px+)**: Mínimo 3:1 (WCAG AA)
- **Componentes interativos**: Mínimo 3:1 (WCAG AA)

## Tipografia

### Font Family

```css
/* Primary Font */
--font-family-primary: 'Uber Move Text', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;

/* Fallback */
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
```

**Nota**: Uber Move Text é uma fonte proprietária. Use fallbacks para compatibilidade.

### Font Sizes

```css
/* Headings */
--font-size-h1: 32px;
--font-size-h2: 24px;
--font-size-h3: 20px;
--font-size-h4: 18px;

/* Body */
--font-size-body-large: 16px;
--font-size-body: 14px;
--font-size-body-small: 12px;

/* Labels */
--font-size-label: 14px;
--font-size-label-small: 12px; /* Label/X Small */
```

### Font Weights

```css
--font-weight-regular: 400;
--font-weight-medium: 500;
--font-weight-bold: 700;
```

### Line Heights

```css
--line-height-tight: 16px;   /* Para font-size 12px */
--line-height-normal: 20px;  /* Para font-size 14px-16px */
--line-height-relaxed: 24px; /* Para font-size 16px */
--line-height-loose: 28px;   /* Para font-size 20px */
--line-height-xloose: 32px;  /* Para font-size 24px */
```

### Exemplos de Uso

```css
/* Heading */
.heading {
  font-family: var(--font-family-primary);
  font-size: 24px;
  font-weight: 700;
  line-height: 32px;
  color: var(--color-content-primary);
}

/* Body Text */
.body {
  font-family: var(--font-family-primary);
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
  color: var(--color-content-primary);
}

/* Label */
.label {
  font-family: var(--font-family-primary);
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  color: var(--color-content-primary);
}
```

## Espaçamento

### Spacing Scale

```css
/* Base unit: 4px */
--spacing-1: 4px;
--spacing-2: 8px;
--spacing-3: 12px;
--spacing-4: 16px;
--spacing-5: 20px;
--spacing-6: 24px;
--spacing-8: 32px;
--spacing-10: 40px;
--spacing-12: 48px;
```

### Uso de Espaçamento

```css
/* ✅ BOM: Usar escala consistente */
.component {
  padding: var(--spacing-4); /* 16px */
  margin-bottom: var(--spacing-2); /* 8px */
  gap: var(--spacing-2); /* 8px */
}

/* ❌ EVITAR: Valores arbitrários */
.component {
  padding: 13px; /* não está na escala */
}
```

## Border Radius

```css
--radius-small: 4px;
--radius-medium: 8px;
--radius-large: 12px;
--radius-pill: 28px; /* Para botões pill-shaped */
--radius-round: 50%; /* Para círculos */
```

## Shadows

```css
/* Elevation levels */
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
--shadow-md: 0 2px 8px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 4px 16px rgba(0, 0, 0, 0.15);
--shadow-xl: 0 8px 24px rgba(0, 0, 0, 0.2);
```

## Transitions e Animações

### Duração

```css
--transition-fast: 0.15s;
--transition-normal: 0.2s;
--transition-slow: 0.3s;
```

### Easing

```css
--ease-in: ease-in;
--ease-out: ease-out;
--ease-in-out: ease-in-out;
--ease: ease;
```

### Uso

```css
/* ✅ BOM: Transições consistentes */
.button {
  transition: opacity var(--transition-normal) var(--ease);
}

.button:hover {
  opacity: 0.9;
}
```

## Estados Visuais

### Opacity Levels

```css
--opacity-hover: 0.9;
--opacity-active: 0.8;
--opacity-disabled: 0.6;
--opacity-pressed: 0.7;
```

### Focus States

```css
/* Focus outline */
--focus-outline-width: 2px;
--focus-outline-color: #6200ea; /* ou #276ef1 */
--focus-outline-offset: 2px;
```

### Estados de Componentes

```css
/* Enabled (Default) */
.component {
  background: var(--color-background-overlay-light);
  color: var(--color-content-primary);
}

/* Active/Focused */
.component:focus {
  background: var(--color-background-primary);
  border: 3px solid var(--color-content-primary);
}

/* Error */
.component--error {
  background: var(--color-background-primary);
  border: 3px solid var(--color-error);
}

/* Disabled */
.component:disabled {
  background: var(--color-disabled-background);
  color: var(--color-disabled-content);
  opacity: var(--opacity-disabled);
}
```

## Breakpoints

```css
/* Mobile-first approach */
--breakpoint-sm: 640px;
--breakpoint-md: 768px;
--breakpoint-lg: 1024px;
--breakpoint-xl: 1280px;
--breakpoint-2xl: 1536px;
```

### Uso

```css
.component {
  padding: var(--spacing-2);
}

@media (min-width: 768px) {
  .component {
    padding: var(--spacing-4);
  }
}
```

## Z-Index Scale

```css
--z-index-base: 0;
--z-index-dropdown: 1000;
--z-index-sticky: 1020;
--z-index-fixed: 1030;
--z-index-modal-backdrop: 1040;
--z-index-modal: 1050;
--z-index-popover: 1060;
--z-index-tooltip: 1070;
```

## Touch Targets

```css
/* Minimum touch target size (WCAG 2.5.5) */
--touch-target-min: 44px;

/* Recommended sizes */
--touch-target-small: 44px;
--touch-target-medium: 48px;
--touch-target-large: 56px;
```

## Implementação

### CSS Variables (Recomendado)

Crie um arquivo `src/styles/tokens.css`:

```css
:root {
  /* Colors */
  --color-background-primary: #ffffff;
  --color-content-primary: #000000;
  /* ... outros tokens */
}
```

### Uso nos Componentes

```css
/* Importar tokens */
@import '../styles/tokens.css';

.button {
  background: var(--color-background-overlay-light);
  color: var(--color-content-primary);
  padding: var(--spacing-2) var(--spacing-4);
  border-radius: var(--radius-pill);
}
```

## Acessibilidade Visual

### High Contrast Mode

```css
@media (prefers-contrast: high) {
  .component {
    border-width: 3px;
    border-color: var(--color-content-primary);
  }
}
```

### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Dark Mode (Futuro)

Se implementar dark mode no futuro:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --color-background-primary: #1a1a1a;
    --color-content-primary: #ffffff;
    /* ... outros tokens para dark mode */
  }
}
```

## Validação

### Checklist

Antes de usar um valor visual:

- [ ] Valor vem do Figma (Uber Base Gallery)
- [ ] Token documentado neste arquivo
- [ ] Contraste de cores verificado
- [ ] Responsivo e mobile-friendly
- [ ] Suporta reduced motion
- [ ] Suporta high contrast (quando aplicável)

## Referências

- [Uber Base Gallery Figma](https://www.figma.com/design/Nvkcrc7Tz7xoGp2GQ72MPY/Uber-%E2%9D%96-Base-Gallery)
- [Material Design Tokens](https://m3.material.io/foundations/design-tokens/overview)
- [WCAG Color Contrast](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)

