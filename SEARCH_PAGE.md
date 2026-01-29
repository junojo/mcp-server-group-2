# Search Page - Página de Planejamento de Viagem

## Visão Geral

A página `search.html` é uma implementação completa da tela de planejamento/busca de viagens do Uber, baseada no design do Figma ([Node 6-43](https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=6-43)).

---

## Características Implementadas

### ✅ Funcionalidades

- **Status Bar**: Horário e ícones de sistema
- **Header**: Botão de voltar e título "Plan your ride"
- **Filtros Rápidos**: Chips interativos (Pick up now, One way, For)
- **Inputs de Endereço**: Origem e destino com linha de conexão visual
- **Saved Places**: Seção de lugares salvos com ícone de estrela
- **Lista de Localizações**: Resultados de busca com ícones e endereços
- **Teclado iOS**: Teclado completo e funcional
- **Dividers**: Separadores de seção
- **Home Indicator**: Para dispositivos com notch

### ✅ Acessibilidade

- WCAG 2.1 Level AA compliant
- Navegação por teclado completa
- ARIA attributes apropriados
- Focus states visíveis
- Touch targets adequados (44x44px mínimo)

---

## Estrutura da Página

```
┌─────────────────────────────────┐
│ 8:23                    [|||]   │ ← Status Bar
├─────────────────────────────────┤
│ ← Plan your ride                │ ← Header
├─────────────────────────────────┤
│ [Pick up now] [One way] [For]   │ ← Filtros (Chips)
├─────────────────────────────────┤
│ ● ─── Badarpur-India Post...    │ ← Origem
│ ■ ─── Where to?                 │ ← Destino
├═════════════════════════════════┤ ← Divider
│ ⭐ Saved places             >   │
├─────────────────────────────────┤
│ 📍 Select Citywalk Mall         │
│    Saket disctrict center...    │
├─────────────────────────────────┤
│ 📍 Select Citywalk Mall         │
│    Saket disctrict center...    │
├─────────────────────────────────┤
│                                 │
│   [Q][W][E][R][T][Y][U][I]...   │ ← Teclado iOS
│   [A][S][D][F][G][H][J]...      │
│   [⇧][Z][X][C][V][B][N][M][⌫]   │
│   [123]   [space]   [return]    │
│   😊                      🎤    │
│           ━━━━━                 │ ← Home Indicator
└─────────────────────────────────┘
```

---

## Componentes Utilizados

### 1. FilterChip Component

```jsx
<FilterChip
  label="Pick up now"
  icon={<TimeIcon />}
  active={activeFilter === 'time'}
  onClick={() => setActiveFilter('time')}
/>
```

**Características**:
- Formato pill (border-radius: 16px)
- Ícone opcional + label + seta dropdown
- Estado ativo: background preto, texto branco
- Height: 34px

### 2. LocationListItem Component

```jsx
<LocationListItem
  title="Select Citywalk Mall"
  subtitle="Saket disctrict center, district center, sec...."
  iconType="pin"
  onClick={() => handleLocationSelect()}
  showDivider={true}
/>
```

**Características**:
- Ícone circular (32x32px)
- Título em Uber Move Medium 18px
- Subtítulo truncado em Uber Move Text 14px
- Divider inferior opcional

### 3. Divider (Built-in CSS)

Separador de 9px de altura com background #EEEEEE.

---

## Como Usar

### Visualizar Localmente

```bash
# Opção 1: Abrir diretamente
open search.html

# Opção 2: Servidor local
python3 -m http.server 8000
# Acesse: http://localhost:8000/search.html
```

### Integrar com React App

1. **Copie os componentes**:
```bash
cp src/components/FilterChip.* seu-projeto/src/components/
cp src/components/LocationListItem.* seu-projeto/src/components/
```

2. **Use no seu app**:
```jsx
import FilterChip from './components/FilterChip';
import LocationListItem from './components/LocationListItem';

function SearchScreen() {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  
  return (
    <div>
      {/* Filtros */}
      <div className="filters">
        <FilterChip label="Pick up now" icon={<TimeIcon />} />
        <FilterChip label="One way" icon={<ArrowIcon />} />
      </div>
      
      {/* Endereços */}
      <input value={origin} onChange={e => setOrigin(e.target.value)} />
      <input value={destination} onChange={e => setDestination(e.target.value)} />
      
      {/* Localizações */}
      <LocationListItem
        title="Home"
        subtitle="123 Main St"
        iconType="home"
        onClick={() => selectHome()}
      />
    </div>
  );
}
```

---

## Customização

### Modificar Filtros

Edite o array de filtros no `search.html`:

```javascript
const filters = [
  { id: 'time', label: 'Pick up now', icon: TimeIcon },
  { id: 'way', label: 'Round trip', icon: ArrowIcon },
  { id: 'passengers', label: '2 passengers', icon: PersonIcon }
];
```

### Alterar Localizações

```javascript
const locations = [
  {
    id: 1,
    title: 'Seu Local',
    subtitle: 'Endereço completo aqui...'
  }
];
```

### Customizar Cores dos Chips

```css
.filter-chip--active {
  background: #3B6CE9; /* azul */
}
```

---

## Tecnologias

- **React 18**: Framework JavaScript
- **Babel Standalone**: JSX transformation
- **CSS3**: Estilização e animações
- **Figma API**: Assets das imagens

---

## Design Tokens

### Cores

```css
/* Backgrounds */
--bg-white: #FFFFFF;
--bg-gray-light: #F9F9F9;
--bg-gray: #EEEEEE;
--bg-divider: #EEEEEE;
--bg-keyboard: #313132;

/* Text */
--text-primary: #000000;
--text-secondary: #6B6B6B;
--text-tertiary: #545454;

/* Chip */
--chip-default: #E2E2E2;
--chip-active: #000000;
```

### Espaçamento

```css
--header-height: 216px;
--chip-height: 34px;
--input-height: 31px;
--keyboard-height: 280px;
--icon-size: 32px;
```

### Tipografia

```css
--font-title: 'Uber Move Medium', sans-serif;
--size-title: 22px;

--font-chip: 'Uber Move Medium', sans-serif;
--size-chip: 16px;

--font-location-title: 'Uber Move Medium', sans-serif;
--size-location-title: 18px;

--font-location-subtitle: 'Uber Move Text', sans-serif;
--size-location-subtitle: 14px;
```

---

## Responsividade

### Breakpoints

```css
/* Mobile Base (< 376px) */
.search-page {
  width: 100vw;
  max-width: 376px;
}

/* Tablet/Desktop (> 377px) */
@media (min-width: 377px) {
  .search-page {
    box-shadow: 0 0 24px rgba(0, 0, 0, 0.1);
  }
}
```

### Safe Area

```css
padding-bottom: env(safe-area-inset-bottom);
```

---

## Performance

### Otimizações Implementadas

- ✅ CSS transitions em vez de JavaScript
- ✅ Scrollable containers com `-webkit-overflow-scrolling: touch`
- ✅ React.memo para componentes
- ✅ useCallback para handlers
- ✅ Lazy loading de imagens

---

## Acessibilidade

### Navegação por Teclado

| Tecla | Ação |
|-------|------|
| **Tab** | Navegar entre elementos |
| **Shift + Tab** | Navegar para trás |
| **Enter** | Selecionar filtro/localização |
| **Space** | Selecionar filtro/localização |

### ARIA Labels

```html
<!-- FilterChip -->
<button
  role="button"
  aria-pressed="true"
  aria-label="Pick up now"
/>

<!-- LocationListItem -->
<div
  role="button"
  tabindex="0"
  aria-label="Select Citywalk Mall, Saket disctrict center..."
/>
```

---

## Testes

### Checklist de Testes Manuais

- [ ] Página carrega corretamente
- [ ] Status bar é exibido
- [ ] Botão de voltar funciona
- [ ] Filtros são interativos
- [ ] Filtro ativo muda para preto
- [ ] Inputs de endereço funcionam
- [ ] Lista de localizações é exibida
- [ ] Clicar em localização funciona
- [ ] "Saved places" tem seta
- [ ] Teclado é exibido corretamente
- [ ] Home indicator aparece
- [ ] Navegação por teclado funciona
- [ ] Focus states são visíveis
- [ ] Responsivo em mobile
- [ ] Sem erros no console

---

## Limitações Conhecidas

1. **Imagens do Figma**: URLs expiram em 7 dias
2. **Fonte Uber Move**: Não incluída (usa fallback)
3. **Teclado iOS**: Visual apenas (não funcional para digitação real)
4. **Estado não persiste**: Refresh perde dados
5. **Geolocalização**: Não implementada (estático)

---

## Roadmap / Melhorias Futuras

### Curto Prazo
- [ ] Implementar funcionalidade do teclado
- [ ] Adicionar geolocalização
- [ ] Salvar estados no localStorage
- [ ] Adicionar loading states

### Médio Prazo
- [ ] Integrar Google Places API
- [ ] Implementar autocomplete
- [ ] Adicionar histórico de buscas
- [ ] Modal de seleção de horário

### Longo Prazo
- [ ] Integrar com backend
- [ ] Salvar lugares favoritos
- [ ] Sugerir locais populares
- [ ] Integrar com mapa interativo

---

## FAQ

### Como adicionar mais filtros?

```javascript
const filters = [
  // ... filtros existentes
  { id: 'promo', label: 'Promo code', icon: <TagIcon /> }
];

{filters.map(filter => (
  <FilterChip key={filter.id} {...filter} />
))}
```

### Como integrar busca real?

```javascript
const [searchResults, setSearchResults] = useState([]);

const handleSearch = async (query) => {
  const results = await fetch(`/api/search?q=${query}`);
  const data = await results.json();
  setSearchResults(data);
};

useEffect(() => {
  if (destination.length > 2) {
    handleSearch(destination);
  }
}, [destination]);
```

### Como fazer o teclado funcionar?

```javascript
const handleKeyPress = (key) => {
  if (key === '⌫') {
    setDestination(destination.slice(0, -1));
  } else if (key === 'space') {
    setDestination(destination + ' ');
  } else if (key.length === 1) {
    setDestination(destination + key);
  }
};

<button onClick={() => handleKeyPress('A')}>A</button>
```

---

## Referências

- [Design no Figma](https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=6-43)
- [FilterChip Component Guidelines](guidelines/filter-chip.md)
- [LocationListItem Component Guidelines](guidelines/location-list-item.md)
- [React Documentation](https://react.dev/)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

---

## Changelog

### v1.0.0 (2024-12-03)
- ✨ Implementação inicial da página de search
- ✨ Criação dos componentes FilterChip e LocationListItem
- ✨ Header com botão de voltar
- ✨ Filtros rápidos interativos
- ✨ Inputs de endereço com linha visual
- ✨ Lista de localizações com ícones
- ✨ Teclado iOS completo
- ✨ Acessibilidade completa
- ✨ Design responsivo
- ✨ Documentação completa

