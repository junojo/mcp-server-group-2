# Naming - Regras de Nomenclatura

## Visão Geral

Este documento estabelece as convenções de nomenclatura para arquivos, componentes, variáveis, funções, classes CSS e outros elementos do projeto.

## Componentes React

### Nomes de Componentes

```jsx
// ✅ BOM: PascalCase, descritivo
const Button = () => {};
const TextInput = () => {};
const MessageCard = () => {};
const RadioListItem = () => {};

// ❌ EVITAR: camelCase, abreviações, genéricos
const button = () => {};
const txtInput = () => {};
const msgCard = () => {};
const Component = () => {};
```

### Arquivos de Componentes

```
// ✅ BOM: PascalCase, mesmo nome do componente
Button.jsx
TextInput.jsx
MessageCard.jsx
RadioListItem.jsx

// ❌ EVITAR: camelCase, kebab-case
button.jsx
text-input.jsx
messageCard.jsx
```

## Variáveis e Funções

### Variáveis

```jsx
// ✅ BOM: camelCase, descritivo
const userName = 'John';
const isActive = true;
const hasError = false;
const itemCount = 10;
const maxLength = 100;

// ❌ EVITAR: snake_case, abreviações, genéricos
const user_name = 'John';
const active = true;
const err = false;
const cnt = 10;
const data = {};
```

### Funções

```jsx
// ✅ BOM: camelCase, verbo + substantivo
const handleClick = () => {};
const calculateTotal = () => {};
const validateEmail = () => {};
const formatDate = () => {};
const getUserData = () => {};

// ❌ EVITAR: Genéricos, não descritivos
const doSomething = () => {};
const process = () => {};
const func = () => {};
```

### Handlers de Eventos

```jsx
// ✅ BOM: handle + ação
const handleClick = () => {};
const handleChange = () => {};
const handleSubmit = () => {};
const handleFocus = () => {};
const handleBlur = () => {};
const handleToggle = () => {};
const handleDismiss = () => {};

// ✅ BOM: on + ação para props
onClick
onChange
onSubmit
onFocus
onBlur
onComplete
```

## Constantes

### Constantes Simples

```jsx
// ✅ BOM: UPPER_SNAKE_CASE
const MAX_LENGTH = 100;
const DEFAULT_VALUE = 'default';
const API_BASE_URL = 'https://api.example.com';
const TIMEOUT_DURATION = 5000;
```

### Constantes de Configuração

```jsx
// ✅ BOM: UPPER_SNAKE_CASE, agrupadas
const CONFIG = {
  MAX_LENGTH: 100,
  DEFAULT_VALUE: 'default',
  TIMEOUT: 5000,
};
```

## Classes CSS

### BEM-like Naming

```css
/* ✅ BOM: Bloco */
.button { }
.card { }
.text-input { }

/* ✅ BOM: Elemento */
.button__label { }
.card__heading { }
.text-input__container { }

/* ✅ BOM: Modificador */
.button--primary { }
.button--disabled { }
.card--loading { }
.text-input--error { }

/* ✅ BOM: Estado */
.button:hover { }
.button:active { }
.button:focus { }
.button:disabled { }
```

### Convenções CSS

```css
/* ✅ BOM: kebab-case para classes */
.component-name { }
.component-name__element { }
.component-name--modifier { }

/* ❌ EVITAR: camelCase, PascalCase em CSS */
.componentName { }
.ComponentName { }
```

## Arquivos e Pastas

### Pastas

```
// ✅ BOM: kebab-case
src/
  components/
  guidelines/
  context/
  utils/

// ❌ EVITAR: camelCase, PascalCase, snake_case
src/
  Components/
  Guidelines/
  component_files/
```

### Arquivos

```
// ✅ BOM: Componentes - PascalCase
Button.jsx
TextInput.jsx

// ✅ BOM: Utilitários - camelCase
formatDate.js
validateEmail.js

// ✅ BOM: Configuração - kebab-case ou lowercase
.eslintrc.json
package.json
README.md

// ✅ BOM: Documentação - kebab-case
button.md
text-input.md
accessibility.md
```

## Props

### Nomenclatura de Props

```jsx
// ✅ BOM: camelCase, descritivo
<Button 
  label="Click me"
  onClick={handleClick}
  disabled={false}
  className="custom-class"
/>

// ✅ BOM: Boolean props - is/has/can/should prefix quando apropriado
<Component 
  isActive={true}
  hasError={false}
  canEdit={true}
  shouldShow={true}
/>

// ❌ EVITAR: Abreviações, não descritivos
<Button 
  lbl="Click"
  clk={handleClick}
  dis={false}
/>
```

### Props Booleanas

```jsx
// ✅ BOM: Nomes claros para booleanos
disabled
required
readonly
isLoading
hasError
canEdit
shouldShow

// ❌ EVITAR: Ambíguos
active        // use isActive
error         // use hasError
loading       // use isLoading
```

## Estados e Hooks

### useState

```jsx
// ✅ BOM: Nome descritivo + set prefix
const [value, setValue] = useState('');
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState(null);
const [items, setItems] = useState([]);

// ❌ EVITAR: Genéricos, abreviações
const [val, setVal] = useState('');
const [loading, setLoading] = useState(false);
const [err, setErr] = useState(null);
```

### useRef

```jsx
// ✅ BOM: Nome + Ref suffix
const inputRef = useRef(null);
const containerRef = useRef(null);
const buttonRef = useRef(null);

// ❌ EVITAR: Genéricos
const ref = useRef(null);
const r = useRef(null);
```

## IDs e Data Attributes

### IDs

```jsx
// ✅ BOM: kebab-case, descritivo
<input id="email-input" />
<label htmlFor="email-input">Email</label>

// ✅ BOM: IDs únicos com prefixo
const inputId = `text-input-${Math.random().toString(36).substr(2, 9)}`;

// ❌ EVITAR: Genéricos, não únicos
<input id="input" />
<input id="field" />
```

### Data Attributes

```jsx
// ✅ BOM: kebab-case, consistente com design system
<button 
  data-name="Button"
  data-node-id="21149:269420"
/>

// ✅ BOM: Data attributes customizados
<div data-testid="component-name" />
<div data-state="loading" />
```

## Funções Utilitárias

### Helpers

```jsx
// ✅ BOM: Verbo + substantivo, camelCase
const formatDate = (date) => {};
const validateEmail = (email) => {};
const calculateTotal = (items) => {};
const debounce = (fn, delay) => {};
const throttle = (fn, delay) => {};

// ❌ EVITAR: Genéricos, não descritivos
const format = () => {};
const validate = () => {};
const calc = () => {};
```

### Predicados (Funções Booleanas)

```jsx
// ✅ BOM: is/has/can/should prefix
const isValid = (value) => {};
const hasError = (field) => {};
const canEdit = (user) => {};
const shouldShow = (condition) => {};

// ❌ EVITAR: Sem prefixo claro
const valid = (value) => {};
const error = (field) => {};
```

## Tipos e Interfaces (TypeScript)

### Interfaces

```typescript
// ✅ BOM: PascalCase, descritivo, Props suffix
interface ButtonProps {
  label: string;
  onClick: () => void;
}

interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
}

// ❌ EVITAR: Genéricos, sem suffix
interface Button { }
interface Input { }
```

### Types

```typescript
// ✅ BOM: PascalCase, descritivo
type ComponentState = 'enabled' | 'disabled' | 'error';
type ButtonVariant = 'primary' | 'secondary' | 'tertiary';
type InputType = 'text' | 'email' | 'password';

// ❌ EVITAR: Genéricos
type State = string;
type Variant = string;
```

## Comentários

### Comentários de Código

```jsx
// ✅ BOM: Explicar "por quê", não "o quê"
// Usa setTimeout para garantir atualização após render
setTimeout(() => {
  setValue(newValue);
}, 0);

// ✅ BOM: Documentar lógica complexa
// Calcula posição do tooltip baseado no viewport e elemento alvo
const calculatePosition = (element, viewport) => {
  // ...
};

// ❌ EVITAR: Comentários óbvios
// Incrementa o contador
setCount(count + 1);
```

### JSDoc

```jsx
/**
 * Button component from Uber Base Gallery
 * 
 * @param {string} label - Button text
 * @param {Function} onClick - Click handler
 * @returns {JSX.Element} Button component
 */
const Button = ({ label, onClick }) => {
  // ...
};
```

## Convenções Especiais

### Prefixos Comuns

```jsx
// is/has/can/should - para booleanos
isActive, isLoading, isDisabled
hasError, hasValue, hasChildren
canEdit, canDelete, canSubmit
shouldShow, shouldRender, shouldUpdate

// handle/on - para event handlers
handleClick, handleChange, handleSubmit
onClick, onChange, onSubmit

// get/set - para getters/setters
getValue, getItems, getUser
setValue, setItems, setUser

// format/parse - para transformação
formatDate, formatCurrency, formatPhone
parseDate, parseJSON, parseNumber

// validate/check - para validação
validateEmail, validateForm, validateInput
checkRequired, checkLength, checkFormat
```

## Exceções e Casos Especiais

### Acrônimos

```jsx
// ✅ BOM: Tratar como palavra única
const API_URL = 'https://api.example.com';
const HTMLContent = () => {};
const URLParser = () => {};

// ✅ BOM: Acrônimos conhecidos
const ID = 'user-id';
const UUID = generateUUID();
```

### Números em Nomes

```jsx
// ✅ BOM: Evitar números, usar nomes descritivos
const item1 = {}; // ❌
const firstItem = {}; // ✅

const user2 = {}; // ❌
const secondUser = {}; // ✅
```

## Checklist de Nomenclatura

Antes de fazer commit:

- [ ] Componentes em PascalCase
- [ ] Variáveis e funções em camelCase
- [ ] Constantes em UPPER_SNAKE_CASE
- [ ] Classes CSS em kebab-case (BEM-like)
- [ ] Arquivos seguem convenções (PascalCase para componentes)
- [ ] Props descritivas e em camelCase
- [ ] Handlers com prefixo handle/on
- [ ] Booleanos com prefixo is/has/can/should
- [ ] IDs únicos e descritivos
- [ ] Nomes não ambíguos ou genéricos

## Referências

- [Airbnb JavaScript Style Guide - Naming](https://github.com/airbnb/javascript#naming-conventions)
- [Google JavaScript Style Guide - Naming](https://google.github.io/styleguide/jsguide.html#naming)
- [BEM Methodology](https://en.bem.info/methodology/naming-convention/)

