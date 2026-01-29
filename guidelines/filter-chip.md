# FilterChip Component

## Visão Geral

O componente `FilterChip` é um chip tipo pill (formato de pílula) usado para filtros e seleções rápidas em interfaces de busca. Exibe um label com ícone opcional e seta dropdown, ideal para abrir modais de seleção ou indicar estado ativo.

**Origem**: Tela de Search do Uber UI Design
**Node ID**: `10:999`
**Tipo**: Interactive Button/Chip

---

## Características

- ✅ **Formato pill**: Bordas arredondadas (16px)
- ✅ **Estados visuais**: Default, Hover, Active, Disabled
- ✅ **Ícone opcional**: Suporte a ícone antes do label
- ✅ **Seta dropdown**: Indicador visual de expansão
- ✅ **Estado ativo**: Background preto com texto branco
- ✅ **Acessibilidade completa**: ARIA, navegação por teclado
- ✅ **Responsivo**: Adapta-se a diferentes tamanhos

---

## Quando Usar

### ✅ Use quando:
- Precisar de filtros rápidos em telas de busca
- Usuário precisa selecionar opções como horário, tipo de viagem, passageiros
- Abrir modals ou dropdowns para seleção
- Indicar filtros ativos visualmente

### ❌ Não use quando:
- For um botão de ação principal (use Button)
- Precisar de seleção múltipla (use Checkbox)
- For navegação principal (use Tabs/Bottom Navigation)

---

## Como Usar

### Importação

```javascript
import FilterChip from './components/FilterChip';
import './components/FilterChip.css';
```

### Exemplo Básico

```javascript
<FilterChip
  label="Pick up now"
  onClick={() => console.log('Clicked')}
/>
```

### Exemplo com Ícone

```javascript
const TimeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M8 4v4l3 3" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

<FilterChip
  label="Pick up now"
  icon={<TimeIcon />}
  onClick={() => handleTimeSelect()}
/>
```

### Exemplo com Estado Ativo

```javascript
const [activeFilter, setActiveFilter] = useState('time');

<FilterChip
  label="Pick up now"
  icon={<TimeIcon />}
  active={activeFilter === 'time'}
  onClick={() => setActiveFilter('time')}
/>
```

### Exemplo Sem Seta

```javascript
<FilterChip
  label="Selected"
  hasArrow={false}
  active={true}
/>
```

---

## Props

| Prop | Tipo | Default | Obrigatória | Descrição |
|------|------|---------|-------------|-----------|
| `label` | string | `'Label'` | Não | Texto do chip |
| `icon` | React.ReactNode | `null` | Não | Ícone opcional antes do label |
| `hasArrow` | boolean | `true` | Não | Se deve mostrar seta dropdown |
| `onClick` | function | `undefined` | Não | Callback executado ao clicar |
| `active` | boolean | `false` | Não | Se o chip está em estado ativo |
| `disabled` | boolean | `false` | Não | Se o chip está desabilitado |
| `className` | string | `''` | Não | Classes CSS adicionais |

---

## Estados

### Default
Chip cinza com texto preto.

### Hover
- Background: `#D0D0D0`
- Transition: `0.2s ease`

### Active
- Background: `#000000`
- Text Color: `#ffffff`
- Icon Color: `#ffffff`
- Arrow Color: `#ffffff`

### Disabled
- Opacity: `0.5`
- Cursor: `not-allowed`
- Não responde a interações

---

## Estrutura do Componente

### Layout
```
┌──────────────────────┐
│ [Icon] Label [Arrow] │
└──────────────────────┘
```

### Elementos

#### 1. Container
- **Height**: 34px
- **Border-radius**: 16px
- **Background**: #E2E2E2 (default), #000000 (active)
- **Padding**: 7px 13px

#### 2. Ícone (Opcional)
- **Size**: 16x16px
- **Gap**: 6px do label
- **Color**: Herda do estado (preto/branco)

#### 3. Label
- **Font**: Uber Move Medium
- **Size**: 16px
- **Weight**: 500
- **Letter-spacing**: 0.32px
- **Color**: #000000 (default), #ffffff (active)

#### 4. Seta Dropdown
- **Size**: 16x16px
- **Gap**: 6px do label
- **Direção**: Para baixo (chevron down)
- **Color**: Herda do estado

---

## Acessibilidade

### ARIA
```jsx
<button
  role="button"
  aria-label="Pick up now"
  aria-pressed={active}
  disabled={disabled}
/>
```

### Navegação por Teclado
- **Tab**: Navega entre chips
- **Enter/Space**: Ativa o chip
- **Shift+Tab**: Volta para elemento anterior

### Focus State
- Outline: `2px solid #000000`
- Outline-offset: `2px`

### Leitores de Tela
O componente anuncia:
- Label do chip
- Se está pressionado/ativo (aria-pressed)
- Se está desabilitado

---

## Design Tokens

### Cores
```css
/* Background */
--bg-default: #E2E2E2;
--bg-hover: #D0D0D0;
--bg-active-hover: #C0C0C0;
--bg-active: #000000;
--bg-active-hover: #1a1a1a;

/* Text */
--text-default: #000000;
--text-active: #ffffff;

/* Icon & Arrow */
--icon-default: #000000;
--icon-active: #ffffff;
```

### Espaçamento
```css
--chip-height: 34px;
--chip-padding: 7px 13px;
--chip-gap: 6px;
--chip-border-radius: 16px;
```

### Tipografia
```css
--font-family: 'Uber Move Medium', sans-serif;
--font-size: 16px;
--font-weight: 500;
--letter-spacing: 0.32px;
```

---

## Comportamento

### Interação
1. **Clique/Tap**: Executa callback onClick
2. **Enter/Space**: Ativa via teclado
3. **Hover**: Mostra feedback visual

### Estado Active
Quando `active={true}`:
- Background muda para preto
- Texto e ícones ficam brancos
- Mantém feedback de hover

### Sem Seta
Quando `hasArrow={false}`:
- Remove seta dropdown
- Mantém gap interno consistente

---

## Casos de Uso

### Filtros de Busca

```javascript
function SearchFilters() {
  const [filters, setFilters] = useState({
    time: false,
    way: false,
    passengers: false
  });
  
  return (
    <div className="filters">
      <FilterChip
        label="Pick up now"
        icon={<TimeIcon />}
        active={filters.time}
        onClick={() => setFilters({...filters, time: !filters.time})}
      />
      
      <FilterChip
        label="One way"
        icon={<ArrowIcon />}
        active={filters.way}
        onClick={() => setFilters({...filters, way: !filters.way})}
      />
      
      <FilterChip
        label="1 passenger"
        icon={<PersonIcon />}
        active={filters.passengers}
        onClick={() => setFilters({...filters, passengers: !filters.passengers})}
      />
    </div>
  );
}
```

### Com Modal/Dropdown

```javascript
function TimeSelector() {
  const [showModal, setShowModal] = useState(false);
  const [selectedTime, setSelectedTime] = useState('now');
  
  return (
    <>
      <FilterChip
        label={selectedTime === 'now' ? 'Pick up now' : selectedTime}
        icon={<TimeIcon />}
        active={showModal}
        onClick={() => setShowModal(true)}
      />
      
      {showModal && (
        <TimePickerModal
          onSelect={(time) => {
            setSelectedTime(time);
            setShowModal(false);
          }}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
}
```

---

## Variações

### Chip Simples (sem ícone, sem seta)

```javascript
<FilterChip
  label="Active"
  icon={null}
  hasArrow={false}
  active={true}
/>
```

### Chip com Contador

```javascript
<FilterChip
  label="Filters (3)"
  icon={<FilterIcon />}
  active={true}
/>
```

### Chip Loading

```javascript
<FilterChip
  label="Loading..."
  icon={<SpinnerIcon />}
  hasArrow={false}
  disabled={true}
/>
```

---

## Responsividade

### Mobile (< 375px)
```css
.filter-chip {
  height: 32px;
}

.filter-chip__container {
  padding: 6px 12px;
  gap: 5px;
}

.filter-chip__label {
  font-size: 15px;
}
```

### Scrollable Container
Quando houver muitos chips:

```css
.filters-container {
  display: flex;
  gap: 6px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}
```

---

## Performance

### Otimizações
- Componente leve (~1KB)
- Sem dependências externas
- CSS transitions em vez de JavaScript

### Best Practices

```javascript
// ✅ BOM: Memoizar lista de filtros
const filters = useMemo(() => [
  { id: 'time', label: 'Pick up now', icon: TimeIcon },
  { id: 'way', label: 'One way', icon: ArrowIcon }
], []);

// ✅ BOM: useCallback para handlers
const handleFilterClick = useCallback((filterId) => {
  setActiveFilter(filterId);
}, []);

// ✅ BOM: Keys únicas em listas
{filters.map(filter => (
  <FilterChip key={filter.id} {...filter} />
))}
```

---

## Customização

### Cores Personalizadas

```css
.filter-chip--custom {
  background: #3B6CE9;
  color: #ffffff;
}

.filter-chip--custom:hover {
  background: #2C5BD1;
}
```

### Tamanho Customizado

```css
.filter-chip--large {
  height: 42px;
  font-size: 18px;
}

.filter-chip--small {
  height: 28px;
  font-size: 14px;
}
```

---

## Limitações Conhecidas

1. **Ícone fixo**: Tamanho do ícone é fixo em 16x16px
2. **Sem suporte a múltiplas linhas**: Label deve ser curto
3. **Dropdown externo**: Chip apenas indica, modal/dropdown deve ser implementado separadamente

---

## Changelog

### v1.0.0 (2024-12-03)
- ✨ Criação inicial do componente
- ✨ Suporte a ícone opcional
- ✨ Seta dropdown condicional
- ✨ Estados: default, hover, active, disabled
- ✨ Acessibilidade completa (ARIA, teclado)
- ✨ Responsividade mobile
- ✨ Documentação completa

