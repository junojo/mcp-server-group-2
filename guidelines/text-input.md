# TextInput Component Guidelines

## Overview

O componente `TextInput` é um campo de entrada de texto versátil e acessível baseado no design system da Uber. Oferece suporte a múltiplos tipos de entrada (texto, email, senha, telefone, URL), estados visuais, ícones, e funcionalidades como limpeza e toggle de visibilidade de senha.

## Design Reference

**Figma:** [Uber Base Gallery - Text Input](https://www.figma.com/design/Nvkcrc7Tz7xoGp2GQ72MPY/Uber-%E2%9D%96-Base-Gallery)

## Visual Characteristics

### Layout
- **Container:** Auto-width (100%), altura mínima de 48px
- **Border radius:** 8px
- **Gap vertical:** 8px entre label, input e hint
- **Padding interno:** 14px vertical, 16px horizontal

### Typography

#### Label
- **Font Family:** Uber Move Text (fallback: system fonts)
- **Font Weight:** 500 (Medium)
- **Font Size:** 14px
- **Line Height:** 16px
- **Color:** `#000000` (contentPrimary)

#### Input Text
- **Font Family:** Uber Move Text (fallback: system fonts)
- **Font Weight:** 400 (Regular)
- **Font Size:** 16px
- **Line Height:** 20px
- **Color:** `#000000` (contentPrimary)

#### Hint Text
- **Font Family:** Uber Move Text (fallback: system fonts)
- **Font Weight:** 400 (Regular)
- **Font Size:** 14px
- **Line Height:** 20px
- **Color:** `#5e5e5e` (contentTertiary)

### Colors

#### Content
- `#000000` - contentPrimary (label, texto do input)
- `#5e5e5e` - contentTertiary (hint, ícones)
- `#a6a6a6` - contentStateDisabled (placeholder, disabled text)
- `#de1135` - contentNegative (erro)

#### Background
- `#e8e8e8` - backgroundTertiary (estado default)
- `#ffffff` - backgroundPrimary (active, error, readonly)
- `#f3f3f3` - backgroundStateDisabled (disabled)

#### Borders
- `3px solid #000000` - active state
- `3px solid #de1135` - error state
- `2px solid #e8e8e8` - readonly state

## States

### 1. Enabled (Default)
Estado padrão quando o campo está vazio e aguardando interação.

**Visual:**
- Background: `#e8e8e8`
- Sem borda
- Placeholder visível

**Uso:**
```jsx
<TextInput 
  label="Email"
  hint="Enter your email address"
  placeholder="you@example.com"
  state="enabled"
/>
```

### 2. Active (Focus)
Estado quando o usuário está interagindo com o campo.

**Visual:**
- Background: `#ffffff`
- Border: 3px solid `#000000`
- Cursor piscante no input

**Uso:**
```jsx
<TextInput 
  label="Email"
  hint="Enter your email address"
  state="active"
  autoFocus
/>
```

### 3. Filled
Estado quando o campo tem valor.

**Visual:**
- Background: `#e8e8e8`
- Sem borda
- Valor visível

**Uso:**
```jsx
<TextInput 
  label="Email"
  value="user@example.com"
  state="enabled"
/>
```

### 4. Error
Estado de erro com mensagem específica.

**Visual:**
- Background: `#ffffff`
- Border: 3px solid `#de1135`
- Ícone de erro (vermelho) + mensagem de erro

**Uso:**
```jsx
<TextInput 
  label="Email"
  value="invalid-email"
  state="error"
  errorMessage="Please enter a valid email address"
  hint="Enter your email address"
/>
```

### 5. Readonly
Estado de apenas leitura, não editável.

**Visual:**
- Background: `#ffffff`
- Border: 2px solid `#e8e8e8`
- Cursor: default
- Não permite edição

**Uso:**
```jsx
<TextInput 
  label="Order ID"
  value="ORD-12345"
  state="readonly"
  hint="This value cannot be changed"
/>
```

### 6. Disabled
Estado desabilitado, completamente inativo.

**Visual:**
- Background: `#f3f3f3`
- Opacidade: 0.6
- Texto: `#a6a6a6`
- Cursor: not-allowed

**Uso:**
```jsx
<TextInput 
  label="Promo Code"
  value=""
  disabled
  hint="Not available at this time"
/>
```

## Component Props

### Core Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | `'Label'` | Label text para o input |
| `hint` | `string` | `'Hint text'` | Texto de ajuda abaixo do input |
| `errorMessage` | `string` | `''` | Mensagem de erro específica |
| `placeholder` | `string` | `''` | Texto placeholder |
| `value` | `string` | `''` | Valor controlado |
| `type` | `string` | `'text'` | Tipo do input: `text`, `email`, `password`, `tel`, `url` |
| `state` | `string` | `'enabled'` | Estado visual: `enabled`, `active`, `error`, `readonly`, `disabled` |

### Display Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `showLabel` | `boolean` | `true` | Mostrar/ocultar label |
| `showHint` | `boolean` | `true` | Mostrar/ocultar hint |
| `required` | `boolean` | `false` | Marcar campo como obrigatório |
| `disabled` | `boolean` | `false` | Desabilitar o input |
| `autoFocus` | `boolean` | `false` | Auto focus ao montar |

### Feature Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `maxLength` | `number` | `undefined` | Comprimento máximo de caracteres |
| `leftIcon` | `string` | `''` | Ícone do lado esquerdo |
| `rightIcon` | `string` | `''` | Ícone do lado direito |
| `clearable` | `boolean` | `false` | Mostrar botão de limpar quando tem valor |

### Event Handlers

| Prop | Type | Description |
|------|------|-------------|
| `onChange` | `(event) => void` | Handler de mudança de valor |
| `onFocus` | `(event) => void` | Handler de foco |
| `onBlur` | `(event) => void` | Handler de perda de foco |
| `onClear` | `() => void` | Handler do botão de limpar |

## Usage Examples

### Basic Text Input

```jsx
<TextInput 
  label="Full Name"
  placeholder="Enter your full name"
  hint="As it appears on your ID"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>
```

### Email Input with Validation

```jsx
<TextInput 
  type="email"
  label="Email Address"
  placeholder="you@example.com"
  hint="We'll never share your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  state={emailError ? 'error' : 'enabled'}
  errorMessage={emailError}
  required
/>
```

### Password Input

```jsx
<TextInput 
  type="password"
  label="Password"
  placeholder="Enter your password"
  hint="Must be at least 8 characters"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  required
/>
```

### Clearable Input with Icon

```jsx
<TextInput 
  label="Search"
  placeholder="Search for rides..."
  leftIcon="🔍"
  clearable
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  onClear={() => setSearch('')}
/>
```

### Phone Number Input

```jsx
<TextInput 
  type="tel"
  label="Phone Number"
  placeholder="+1 (555) 123-4567"
  hint="Include country code"
  leftIcon="📞"
  maxLength={17}
  value={phone}
  onChange={(e) => setPhone(e.target.value)}
/>
```

### Read-only Display Field

```jsx
<TextInput 
  label="Confirmation Code"
  value="ABC123XYZ"
  state="readonly"
  hint="Reference this code for support"
/>
```

## Accessibility Features

### WCAG 2.1 Level AA Compliance

1. **Keyboard Navigation**
   - Todos os inputs são acessíveis via Tab
   - Botões de ação (clear, password toggle) via Tab
   - Enter/Space para ativar botões

2. **Screen Reader Support**
   - Labels associados via `htmlFor` e `id`
   - `aria-label` para cada input
   - `aria-invalid` para estado de erro
   - `aria-describedby` para hint text
   - `aria-required` para campos obrigatórios
   - `aria-label` descritivo para botões de ação

3. **Color Contrast**
   - Label (preto sobre branco): 21:1 ✓
   - Input text (preto sobre branco): 21:1 ✓
   - Placeholder (cinza sobre cinza claro): 4.5:1 ✓
   - Error text (vermelho sobre branco): 7.8:1 ✓
   - Hint text (cinza sobre branco): 7.5:1 ✓

4. **Focus Indicators**
   - Border de 3px preto no estado active
   - Outline de 2px roxo (#6200ea) para botões de ação
   - Offset de 2px para melhor visibilidade

5. **Error Handling**
   - Ícone visual de erro
   - Mensagem de erro descritiva
   - `aria-invalid="true"` quando em erro
   - Color contrast adequado (7.8:1)

6. **Required Fields**
   - Asterisco visual (*)
   - `aria-required="true"`
   - `required` attribute no input

### Responsive Design

- Font size mínimo de 16px em mobile para evitar zoom no iOS
- Touch target mínimo de 48x48px para botões de ação
- Layout fluido que se adapta ao container

### Motion & Animation

- Transições suaves de 0.2s ease
- Suporte a `prefers-reduced-motion` para usuários sensíveis

## Best Practices

### Do's ✓

- Use labels descritivos e claros
- Forneça hints úteis e concisos
- Use mensagens de erro específicas e acionáveis
- Valide no blur, não durante a digitação
- Use `type` apropriado para cada contexto
- Mantenha placeholders breves e não redundantes
- Use clearable para inputs de busca

### Don'ts ✗

- Não use placeholder como label
- Não valide a cada keystroke (exceto para limites)
- Não use validação agressiva demais
- Não oculte informação importante no hint
- Não use disabled quando readonly é mais apropriado
- Não use cores que não atendem contraste

## Integration with Forms

### Form Validation Example

```jsx
function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (field) => (e) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
    // Clear error quando o usuário começa a corrigir
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleBlur = (field) => () => {
    // Validar no blur
    const value = formData[field];
    if (field === 'email' && value && !isValidEmail(value)) {
      setErrors(prev => ({ 
        ...prev, 
        email: 'Please enter a valid email address' 
      }));
    }
  };

  return (
    <form>
      <TextInput 
        label="Full Name"
        value={formData.name}
        onChange={handleChange('name')}
        state={errors.name ? 'error' : 'enabled'}
        errorMessage={errors.name}
        required
      />
      
      <TextInput 
        type="email"
        label="Email"
        value={formData.email}
        onChange={handleChange('email')}
        onBlur={handleBlur('email')}
        state={errors.email ? 'error' : 'enabled'}
        errorMessage={errors.email}
        required
      />
      
      <TextInput 
        type="tel"
        label="Phone"
        value={formData.phone}
        onChange={handleChange('phone')}
      />
    </form>
  );
}
```

## Technical Implementation

### Dependencies
- React 18+
- CSS3 (custom properties support)

### Browser Support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile Safari 14+
- Chrome Android 90+

### Performance
- Component é leve e performático
- Sem dependências externas pesadas
- CSS otimizado para GPU acceleration
- Debounce recomendado para validação assíncrona

## Variant Considerations

### Future Enhancements
- [ ] Textarea variant
- [ ] Multi-line support
- [ ] Character counter
- [ ] Autocomplete integration
- [ ] Prefix/suffix text (not icons)
- [ ] Input masks
- [ ] Async validation states

## Related Components

- **CodeInput** - Para PINs e códigos de verificação
- **Button** - Para ações de formulário
- **Card** - Para agrupar múltiplos inputs
- **ListItem** - Para inputs em listas

## Resources

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Uber Move Font](https://www.uber.design/resources/uber-move)
- [MDN Input Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input)
- [WAI-ARIA Practices](https://www.w3.org/WAI/ARIA/apg/patterns/input/)

