# LocationListItem Component

## Visão Geral

O componente `LocationListItem` é um item de lista para exibir opções de localização com ícone, título e subtítulo. Usado em resultados de busca, locais recentes e lugares salvos.

**Origem**: Tela de Search do Uber UI Design  
**Node ID**: `10:1111`  
**Tipo**: Interactive List Item

---

## Características

- ✅ Ícone circular personalizável (star, pin, home, work)
- ✅ Título e subtítulo com truncamento
- ✅ Seta opcional (para "Saved places")
- ✅ Divider inferior opcional
- ✅ Estados: default, hover, active, disabled
- ✅ Acessibilidade completa (ARIA, keyboard)
- ✅ Responsivo

---

## Como Usar

```javascript
import LocationListItem from './components/LocationListItem';

// Básico
<LocationListItem
  title="Select Citywalk Mall"
  subtitle="Saket disctrict center, district center, sec...."
  iconType="pin"
  onClick={() => handleLocationSelect()}
/>

// Saved Places
<LocationListItem
  title="Saved places"
  subtitle=""
  iconType="star"
  onClick={() => navigateToSaved()}
/>

// Sem divider
<LocationListItem
  title="Home"
  subtitle="123 Main Street, City"
  iconType="home"
  showDivider={false}
  onClick={() => selectHome()}
/>
```

---

## Props

| Prop | Tipo | Default | Descrição |
|------|------|---------|-----------|
| `title` | string | `'Location Name'` | Nome/título da localização |
| `subtitle` | string | `'Location address...'` | Endereço/detalhes |
| `iconType` | string | `'pin'` | Tipo: 'star', 'pin', 'home', 'work' |
| `onClick` | function | `undefined` | Callback ao clicar |
| `showDivider` | boolean | `true` | Mostrar divider inferior |
| `disabled` | boolean | `false` | Desabilitar item |
| `className` | string | `''` | Classes CSS adicionais |

---

## Estrutura

```
┌─────────────────────────────────┐
│ [●] Title             [>]       │ (star icon tem seta)
│     Subtitle details...         │
├─────────────────────────────────┤ (divider)
```

---

## Design Tokens

```css
/* Icon */
--icon-size: 32px;
--icon-bg: #6B6B6B;

/* Title */
--title-font: 'Uber Move Medium';
--title-size: 18px;
--title-color: #000000;

/* Subtitle */
--subtitle-font: 'Uber Move Text';
--subtitle-size: 14px;
--subtitle-color: #545454;

/* Spacing */
--padding: 16px 18px;
--gap: 8px;
```

---

## Acessibilidade

```jsx
<div
  role="button"
  tabIndex={0}
  aria-label={`${title}, ${subtitle}`}
  onClick={onClick}
  onKeyDown={handleKeyDown}
>
```

- **Tab**: Navega entre itens
- **Enter/Space**: Seleciona item
- **Focus visible**: Outline 2px preto

---

## Casos de Uso

### Lista de Resultados de Busca

```javascript
const searchResults = [
  { id: 1, title: 'Mall', subtitle: 'Address 1...' },
  { id: 2, title: 'Office', subtitle: 'Address 2...' }
];

{searchResults.map((item, index) => (
  <LocationListItem
    key={item.id}
    title={item.title}
    subtitle={item.subtitle}
    iconType="pin"
    showDivider={index < searchResults.length - 1}
    onClick={() => selectLocation(item)}
  />
))}
```

### Lugares Salvos

```javascript
<LocationListItem
  title="Home"
  subtitle="123 Main St"
  iconType="home"
  onClick={() => goHome()}
/>

<LocationListItem
  title="Work"
  subtitle="456 Office Blvd"
  iconType="work"
  onClick={() => goWork()}
/>
```

---

## Variações

### Com Distância

```javascript
<LocationListItem
  title="Shopping Center"
  subtitle="2.5 km • 15 min drive"
  iconType="pin"
/>
```

### Loading State

```javascript
<LocationListItem
  title="Loading..."
  subtitle=""
  iconType="pin"
  disabled={true}
/>
```

---

## Changelog

### v1.0.0 (2024-12-03)
- ✨ Criação inicial
- ✨ 4 tipos de ícones (star, pin, home, work)
- ✨ Truncamento de texto
- ✨ Divider opcional
- ✨ Acessibilidade completa
- ✨ Responsivo

