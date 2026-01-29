# API - Contratos de API e Interfaces

## Visão Geral

Este documento define os contratos de API, interfaces de componentes, props, callbacks e padrões de comunicação entre componentes.

## Props Interface

### Convenções Gerais

#### Nomenclatura de Props

```jsx
// ✅ BOM: Props descritivas
<Button label="Click me" onClick={handleClick} />

// ❌ EVITAR: Props abreviadas ou confusas
<Button lbl="Click" clk={handleClick} />
```

#### Tipos de Props

```jsx
// String
label: string

// Number
maxLength: number

// Boolean
disabled: boolean
required: boolean

// Function (Callbacks)
onClick: (event: Event) => void
onChange: (value: string) => void
onComplete: (value: string) => void

// Object
style: React.CSSProperties
className: string

// Array
items: Array<ItemType>

// ReactNode (para conteúdo)
children: React.ReactNode
```

### Props Padrão

Todos os componentes devem seguir estes padrões:

#### className (Sempre Opcional)

```jsx
// ✅ BOM: className sempre opcional com default vazio
const Component = ({ className = '' }) => {
  return <div className={`component ${className}`}>...</div>;
};
```

#### Callbacks (Sempre Opcionais)

```jsx
// ✅ BOM: Callbacks opcionais
const Component = ({ onClick, onChange }) => {
  // onClick e onChange podem ser undefined
  return <button onClick={onClick}>...</button>;
};
```

## Contratos de Componentes

### Button Component

```typescript
interface ButtonProps {
  label?: string;           // Default: 'Label'
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;       // Default: ''
  disabled?: boolean;      // Default: false
  type?: 'button' | 'submit' | 'reset'; // Default: 'button'
}
```

### Text Input Component

```typescript
interface TextInputProps {
  // Content
  label?: string;           // Default: 'Label'
  hint?: string;            // Default: 'Hint text'
  placeholder?: string;    // Default: ''
  value?: string;           // Default: ''
  errorMessage?: string;    // Default: ''
  
  // Configuration
  type?: 'text' | 'email' | 'password' | 'tel' | 'url';
  state?: 'enabled' | 'active' | 'error' | 'readonly' | 'disabled';
  required?: boolean;       // Default: false
  disabled?: boolean;       // Default: false
  maxLength?: number;
  
  // Visibility
  showLabel?: boolean;       // Default: true
  showHint?: boolean;        // Default: true
  
  // Icons
  leftIcon?: string;
  rightIcon?: string;
  clearable?: boolean;       // Default: false
  
  // Callbacks
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  onClear?: () => void;
  
  // Styling
  className?: string;        // Default: ''
  autoFocus?: boolean;      // Default: false
}
```

### Card Component

```typescript
interface CardProps {
  // Content
  heading: string;
  paragraph: string;
  buttonLabel: string;
  mediaUrl?: string;
  trailingArtworkUrl?: string;
  
  // State
  isLoading?: boolean;       // Default: false
  disabled?: boolean;       // Default: false
  
  // Configuration
  minLoadingTime?: number;  // Default: 2000 (ms)
  
  // Callbacks
  onButtonClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  
  // Styling
  className?: string;       // Default: ''
}
```

## Padrões de Callbacks

### Nomenclatura

```jsx
// ✅ BOM: Padrão "on" + ação
onClick      // Clique em elemento
onChange     // Mudança de valor
onFocus      // Foco no elemento
onBlur       // Perda de foco
onSubmit     // Submissão de formulário
onComplete   // Conclusão de ação
onSelect     // Seleção de item
onToggle     // Alternância de estado
onDismiss    // Dispensar/fechar
onClear      // Limpar valor
```

### Assinaturas de Callbacks

```jsx
// Event handlers padrão do React
onClick: (event: React.MouseEvent<HTMLElement>) => void
onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
onFocus: (event: React.FocusEvent<HTMLElement>) => void
onBlur: (event: React.FocusEvent<HTMLElement>) => void

// Callbacks customizados (valor direto)
onChange: (value: string) => void
onComplete: (value: string) => void
onSelect: (value: string) => void

// Callbacks sem parâmetros
onClear: () => void
onDismiss: () => void
```

### Exemplos de Uso

```jsx
// ✅ BOM: Handler inline simples
<Button onClick={() => handleClick(id)} />

// ✅ BOM: Handler nomeado para lógica complexa
const handleComplexAction = (id, data) => {
  // lógica complexa
  console.log(id, data);
};

<Button onClick={() => handleComplexAction(id, data)} />

// ✅ BOM: Callback com valor
<TextInput 
  onChange={(e) => setValue(e.target.value)}
  onComplete={(value) => validateCode(value)}
/>
```

## Estados de Componentes

### Estados Comuns

```typescript
type ComponentState = 
  | 'enabled'    // Estado padrão, interativo
  | 'active'     // Estado ativo/focado
  | 'disabled'   // Desabilitado, não interativo
  | 'error'      // Estado de erro
  | 'readonly'   // Somente leitura
  | 'loading'    // Carregando
  | 'pressed'    // Pressionado (para alguns componentes)
```

### Uso de Estados

```jsx
// ✅ BOM: Prop state para controlar estado visual
<TextInput 
  state={hasError ? 'error' : 'enabled'}
  errorMessage={hasError ? 'Invalid input' : ''}
/>

// ✅ BOM: Estado derivado de outras props
const Component = ({ disabled, error }) => {
  const state = disabled ? 'disabled' : (error ? 'error' : 'enabled');
  return <div className={`component component--${state}`}>...</div>;
};
```

## Controlled vs Uncontrolled

### Controlled Components

```jsx
// ✅ BOM: Componente controlado
const [value, setValue] = useState('');

<TextInput 
  value={value}
  onChange={(e) => setValue(e.target.value)}
/>
```

### Uncontrolled Components

```jsx
// ✅ BOM: Componente não controlado
<TextInput 
  defaultValue="initial"
  onChange={(e) => console.log(e.target.value)}
/>
```

### Suporte a Ambos

```jsx
// ✅ BOM: Suportar ambos os modos
const Component = ({ value, defaultValue, onChange }) => {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue || '');
  
  const currentValue = isControlled ? value : internalValue;
  
  const handleChange = (newValue) => {
    if (!isControlled) {
      setInternalValue(newValue);
    }
    if (onChange) {
      onChange(newValue);
    }
  };
  
  // ...
};
```

## Validação de Props

### Validação Básica

```jsx
// ✅ BOM: Validação simples com warnings
const Component = ({ maxLength = 100, value = '' }) => {
  if (value.length > maxLength) {
    console.warn(`Value length (${value.length}) exceeds maxLength (${maxLength})`);
  }
  // ...
};
```

### Validação de Tipos (TypeScript)

```typescript
// ✅ BOM: Interfaces TypeScript
interface ComponentProps {
  label: string;
  onClick?: () => void;
  disabled?: boolean;
}

const Component: React.FC<ComponentProps> = ({ label, onClick, disabled = false }) => {
  // ...
};
```

### Validação com PropTypes

```jsx
// ✅ BOM: PropTypes para validação em runtime
import PropTypes from 'prop-types';

const Component = ({ label, onClick, disabled }) => {
  // ...
};

Component.propTypes = {
  label: PropTypes.string.isRequired,
  onClick: PropTypes.func,
  disabled: PropTypes.bool,
};

Component.defaultProps = {
  disabled: false,
};
```

## Comunicação entre Componentes

### Props Drilling

```jsx
// ✅ BOM: Passar props necessárias
<Parent>
  <Child value={value} onChange={handleChange} />
</Parent>

// ❌ EVITAR: Props drilling excessivo (considere Context)
<Level1>
  <Level2>
    <Level3>
      <Level4 value={value} /> {/* muitas camadas */}
    </Level3>
  </Level2>
</Level1>
```

### Context API (Quando Necessário)

```jsx
// ✅ BOM: Context para dados compartilhados
const ThemeContext = React.createContext();

<ThemeContext.Provider value={theme}>
  <Component /> {/* acessa theme via useContext */}
</ThemeContext.Provider>
```

## Event Handling

### Event Propagation

```jsx
// ✅ BOM: Prevenir propagação quando necessário
const handleClick = (e) => {
  e.stopPropagation();
  // lógica
};

// ✅ BOM: Prevenir default quando necessário
const handleSubmit = (e) => {
  e.preventDefault();
  // lógica
};
```

### Synthetic Events

```jsx
// ✅ BOM: Usar eventos sintéticos do React
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const value = e.target.value;
  // ...
};
```

## Performance de Props

### Memoização de Callbacks

```jsx
// ✅ BOM: useCallback para callbacks passados como props
const handleClick = useCallback(() => {
  // lógica
}, [dependency]);

<ChildComponent onClick={handleClick} />
```

### Memoização de Valores

```jsx
// ✅ BOM: useMemo para valores computados passados como props
const computedValue = useMemo(() => {
  return expensiveComputation(data);
}, [data]);

<ChildComponent value={computedValue} />
```

## Documentação de API

### JSDoc Comments

```jsx
/**
 * Button component from Uber Base Gallery
 * 
 * @param {string} label - Button text (default: 'Label')
 * @param {Function} onClick - Click handler
 * @param {string} className - Additional CSS classes
 * @param {boolean} disabled - Whether button is disabled
 * @returns {JSX.Element} Button component
 */
const Button = ({ label = 'Label', onClick, className = '', disabled = false }) => {
  // ...
};
```

## Checklist de API

Antes de finalizar um componente:

- [ ] Todas as props documentadas
- [ ] Props opcionais têm defaults apropriados
- [ ] Callbacks seguem nomenclatura padrão
- [ ] Estados bem definidos e documentados
- [ ] Suporte a controlled e uncontrolled (quando aplicável)
- [ ] Validação de props implementada
- [ ] Exemplos de uso fornecidos
- [ ] TypeScript types ou PropTypes definidos

## Referências

- [React Component API](https://react.dev/reference/react)
- [TypeScript React](https://www.typescriptlang.org/docs/handbook/react.html)
- [PropTypes](https://react.dev/reference/react/Component#static-proptypes)

