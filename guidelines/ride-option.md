# RideOption Component

## Visão Geral

O componente `RideOption` é uma opção de viagem selecionável que exibe informações sobre um tipo de veículo, incluindo imagem, nome, preço, tempo estimado de chegada e badges especiais (como "Faster"). É usado principalmente na tela de seleção de viagens do Uber.

**Origem**: Tela de Booking do Uber UI Design
**Node ID**: `10:939`
**Tipo**: Interactive Selection Card

---

## Características

- ✅ **Estados visuais**: Default, Hover, Selected, Disabled
- ✅ **Acessibilidade completa**: ARIA, navegação por teclado, leitores de tela
- ✅ **Responsivo**: Adapta-se a diferentes tamanhos de tela
- ✅ **Badge condicional**: Mostra "Faster" quando aplicável
- ✅ **Preço riscado**: Suporta exibição de preço original
- ✅ **Ícone destacado**: Diamante dourado para opção selecionada

---

## Quando Usar

### ✅ Use quando:
- Precisar exibir opções de viagem/transporte
- Usuário precisa selecionar entre múltiplas opções
- Mostrar informações de veículo, preço e tempo de espera
- Destacar uma opção como mais rápida ou recomendada

### ❌ Não use quando:
- For apenas exibição de informação (use Card)
- Não houver interação de seleção
- Precisar de formulários complexos (use form components)

---

## Como Usar

### Importação

```javascript
import RideOption from './components/RideOption';
import './components/RideOption.css';
```

### Exemplo Básico

```javascript
<RideOption
  rideName="Uber Go"
  price="₹170.71"
  time="8:46pm"
  waitTime="4 min away"
  vehicleImage="path/to/car.png"
/>
```

### Exemplo com Badge Faster

```javascript
<RideOption
  rideName="Uber Go"
  price="₹170.71"
  originalPrice="₹188.71"
  time="8:46pm"
  waitTime="4 min away"
  vehicleImage="path/to/car.png"
  isFaster={true}
  isSelected={true}
  onClick={() => handleSelect('uber-go')}
/>
```

### Exemplo com Lista de Opções

```javascript
const [selectedRide, setSelectedRide] = useState('uber-go');

const rides = [
  {
    id: 'uber-go',
    rideName: 'Uber Go',
    price: '₹170.71',
    originalPrice: '₹188.71',
    time: '8:46pm',
    waitTime: '4 min away',
    vehicleImage: '/images/uber-go.png',
    isFaster: true
  },
  {
    id: 'uber-premier',
    rideName: 'Uber Premier',
    price: '₹223.63',
    time: '8:46pm',
    waitTime: '5 min away',
    vehicleImage: '/images/uber-premier.png',
    isFaster: false
  }
];

return (
  <div>
    {rides.map(ride => (
      <RideOption
        key={ride.id}
        {...ride}
        isSelected={selectedRide === ride.id}
        onClick={() => setSelectedRide(ride.id)}
      />
    ))}
  </div>
);
```

---

## Props

| Prop | Tipo | Default | Obrigatória | Descrição |
|------|------|---------|-------------|-----------|
| `rideName` | string | `'Uber Go'` | Não | Nome da opção de viagem |
| `price` | string | `'₹170.71'` | Não | Preço atual da viagem |
| `originalPrice` | string | `''` | Não | Preço original (será exibido riscado) |
| `time` | string | `'8:46pm'` | Não | Horário estimado de pickup |
| `waitTime` | string | `'4 min away'` | Não | Tempo de espera até chegada |
| `vehicleImage` | string | `''` | Não | URL da imagem do veículo |
| `isFaster` | boolean | `false` | Não | Se deve mostrar badge "Faster" |
| `isSelected` | boolean | `false` | Não | Se esta opção está selecionada |
| `onClick` | function | `undefined` | Não | Callback executado ao clicar |
| `disabled` | boolean | `false` | Não | Se a opção está desabilitada |
| `className` | string | `''` | Não | Classes CSS adicionais |

---

## Estados

### Default
Estado padrão não selecionado.

### Hover
- Background: `rgba(0, 0, 0, 0.02)`
- Transition: `0.2s ease`

### Selected
- Border: `3px solid #000000`
- Border-radius: `16px`
- Padding ajustado: `16px`
- Imagem do veículo aumentada
- Exibe diamante dourado antes do preço

### Disabled
- Opacity: `0.5`
- Cursor: `not-allowed`
- Não responde a interações

---

## Estrutura do Componente

### Layout
```
┌─────────────────────────────────────────┐
│ [Veículo]  Nome              ◆ Preço   │
│            8:46pm • 4 min away  ̶₹̶1̶8̶8̶.̶7̶1̶ │
│            ⚡ Faster                     │
└─────────────────────────────────────────┘
```

### Elementos

#### 1. Veículo
- **Dimensões default**: 68x57px
- **Dimensões selected**: 106x60px
- **Shadow quando selected**: `drop-shadow(0px 4px 4px rgba(0, 0, 0, 0.74))`

#### 2. Nome da Viagem
- **Font**: Uber Move Medium
- **Size**: 20px
- **Weight**: 500
- **Letter-spacing**: 0.2px
- **Color**: #000000

#### 3. Preço
- **Font**: Uber Move Medium
- **Size**: 20px
- **Weight**: 500
- **Color**: #000000

#### 4. Diamante (Selected)
- **Dimensões**: 14.899x16.785px
- **Rotation**: 45deg
- **Background**: Linear gradient (gold/orange)

#### 5. Informações de Tempo
- **Font**: Uber Move Text Regular
- **Size**: 16px
- **Letter-spacing**: 0.16px
- **Color**: #000000
- **Separator**: Dot 4x4px

#### 6. Preço Original (Riscado)
- **Font**: Uber Move Text Regular
- **Size**: 16px
- **Color**: #6B6B6B (black-60)
- **Decoration**: Line-through

#### 7. Badge Faster
- **Background**: #3B6CE9 (blue)
- **Border-radius**: 4px
- **Padding**: 4px 6px
- **Icon**: Lightning bolt (white)
- **Text**: "Faster" em branco

---

## Acessibilidade

### ARIA
```jsx
role="button"
aria-pressed={isSelected}
aria-disabled={disabled}
aria-label={`${rideName}, ${price}, ${waitTime}`}
```

### Navegação por Teclado
- **Tab**: Navega entre opções
- **Enter/Space**: Seleciona a opção
- **Shift+Tab**: Volta para elemento anterior

### Focus State
- Outline: `2px solid #000000`
- Outline-offset: `2px`

### Leitores de Tela
O componente anuncia:
- Nome da viagem
- Preço
- Tempo de espera
- Se está selecionado

---

## Design Tokens

### Cores
```css
/* Background */
--background-default: transparent;
--background-hover: rgba(0, 0, 0, 0.02);
--background-selected: #ffffff;

/* Text */
--text-primary: #000000;        /* black-100 */
--text-secondary: #6B6B6B;      /* black-60 */

/* Border */
--border-selected: #000000;     /* black-100, 3px */

/* Badge */
--badge-background: #3B6CE9;    /* blue */
--badge-text: #ffffff;          /* white-100 */

/* Diamond */
--diamond-gradient: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
```

### Espaçamento
```css
--spacing-gap-vehicle: 19px;
--spacing-gap-content: 4px;
--spacing-padding-selected: 16px;
--spacing-border-radius: 16px;
--spacing-badge-padding: 4px 6px;
--spacing-badge-radius: 4px;
```

### Tipografia
```css
/* Ride Name & Price */
--font-heading: 'Uber Move Medium', sans-serif;
--font-size-heading: 20px;
--font-weight-heading: 500;
--letter-spacing-heading: 0.2px;

/* Time Info */
--font-body: 'Uber Move Text', sans-serif;
--font-size-body: 16px;
--font-weight-body: 400;
--letter-spacing-body: 0.16px;
```

---

## Comportamento

### Interação
1. **Clique/Tap**: Seleciona a opção
2. **Enter/Space**: Seleciona via teclado
3. **Hover**: Mostra feedback visual (não em selected)

### Estado Selected
Quando `isSelected={true}`:
- Adiciona borda preta de 3px
- Aumenta tamanho da imagem do veículo
- Exibe diamante dourado antes do preço
- Remove efeito hover

### Badge Faster
Aparece quando `isFaster={true}`:
- Ícone de raio branco
- Texto "Faster" em branco
- Background azul (#3B6CE9)
- Posicionado abaixo das informações de tempo

---

## Casos de Uso

### Tela de Seleção de Viagem
```javascript
function RideSelection() {
  const [selected, setSelected] = useState('uber-go');
  
  return (
    <div className="ride-selection">
      <h2>Choose a trip</h2>
      
      <RideOption
        rideName="Uber Go"
        price="₹170.71"
        originalPrice="₹188.71"
        time="8:46pm"
        waitTime="4 min away"
        vehicleImage="/images/uber-go.png"
        isFaster={true}
        isSelected={selected === 'uber-go'}
        onClick={() => setSelected('uber-go')}
      />
      
      <RideOption
        rideName="Uber Premier"
        price="₹223.63"
        time="8:46pm"
        waitTime="5 min away"
        vehicleImage="/images/uber-premier.png"
        isSelected={selected === 'uber-premier'}
        onClick={() => setSelected('uber-premier')}
      />
    </div>
  );
}
```

### Com Loading State
```javascript
function RideSelection() {
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetchRides().then(data => {
      setRides(data);
      setLoading(false);
    });
  }, []);
  
  if (loading) {
    return <div>Loading rides...</div>;
  }
  
  return (
    <div>
      {rides.map(ride => (
        <RideOption key={ride.id} {...ride} />
      ))}
    </div>
  );
}
```

---

## Responsividade

### Mobile (< 375px)
```css
/* Ajustes automáticos */
.ride-option__container {
  gap: 12px;
}

.ride-option__vehicle {
  width: 60px;
  height: 50px;
}

.ride-option__name,
.ride-option__price {
  font-size: 18px;
}
```

### Tablet/Desktop (> 375px)
- Mantém dimensões originais
- Considera box-shadow no hover

---

## Performance

### Otimizações
- Imagens lazy-loaded quando possível
- Transições CSS em vez de JavaScript
- Usa `transform` para animações (GPU-accelerated)

### Best Practices
```javascript
// ✅ BOM: Memoizar lista de rides
const rides = useMemo(() => fetchRides(), []);

// ✅ BOM: useCallback para handlers
const handleSelect = useCallback((id) => {
  setSelected(id);
}, []);

// ✅ BOM: Keys únicas
{rides.map(ride => (
  <RideOption key={ride.id} {...ride} />
))}
```

---

## Variações e Customizações

### Com Promoção
```javascript
<RideOption
  rideName="Uber Go"
  price="₹170.71"
  originalPrice="₹188.71"
  time="8:46pm"
  waitTime="4 min away"
  vehicleImage="/images/uber-go.png"
  isFaster={true}
  // Destaca economia
/>
```

### Sem Imagem
```javascript
<RideOption
  rideName="Uber Go"
  price="₹170.71"
  time="8:46pm"
  waitTime="4 min away"
  // Sem vehicleImage
/>
```

### Com className Customizado
```javascript
<RideOption
  rideName="Uber Go"
  price="₹170.71"
  time="8:46pm"
  waitTime="4 min away"
  vehicleImage="/images/uber-go.png"
  className="my-custom-ride"
/>
```

---

## Testes

### Checklist de Testes

- [ ] Renderiza corretamente com props padrão
- [ ] Alterna entre selected e não selected
- [ ] Badge "Faster" aparece quando `isFaster={true}`
- [ ] Preço original é riscado quando fornecido
- [ ] Callback `onClick` é executado
- [ ] Estado disabled previne interação
- [ ] Navegação por teclado funciona (Enter/Space)
- [ ] ARIA attributes estão corretos
- [ ] Focus visible está implementado
- [ ] Responsive design funciona em mobile
- [ ] Imagens carregam corretamente
- [ ] Transições são suaves

---

## Limitações Conhecidas

1. **Fonte customizada**: Requer Uber Move font family instalada
2. **Imagens**: URLs das imagens do Figma expiram em 7 dias
3. **Moeda**: Formatação de preço é manual (não automática)
4. **Badge**: Apenas "Faster" é suportado (não extensível)

---

## Migração de Versões Anteriores

### De Card para RideOption
Se estava usando Card para exibir opções de viagem:

```javascript
// ❌ Antes (usando Card genérico)
<Card
  heading="Uber Go"
  paragraph="8:46pm • 4 min away"
  buttonLabel="₹170.71"
  mediaUrl="/images/uber-go.png"
/>

// ✅ Agora (usando RideOption)
<RideOption
  rideName="Uber Go"
  price="₹170.71"
  time="8:46pm"
  waitTime="4 min away"
  vehicleImage="/images/uber-go.png"
  onClick={() => handleSelect('uber-go')}
/>
```

---

## Referências

- [Figma - Uber UI Design](https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=6-45)
- [WCAG 2.1 - Button Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/)
- [MDN - role="button"](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/button_role)

---

## Changelog

### v1.0.0 (2024-12-03)
- ✨ Criação inicial do componente
- ✨ Suporte a estados selected, hover, disabled
- ✨ Badge "Faster" condicional
- ✨ Preço original riscado
- ✨ Diamante dourado para selecionado
- ✨ Acessibilidade completa (ARIA, teclado)
- ✨ Responsividade mobile
- ✨ Documentação completa

