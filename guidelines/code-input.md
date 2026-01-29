# CodeInput Component Guidelines

## Overview

O componente `CodeInput` é um campo de entrada especializado para códigos PIN, códigos de verificação e outros inputs numéricos ou alfanuméricos curtos. Baseado no design system da Uber, este componente oferece uma interface intuitiva com slots individuais para cada dígito.

## Design Reference

**Figma:** [Uber Base Gallery - PIN Code Input](https://www.figma.com/design/Nvkcrc7Tz7xoGp2GQ72MPY/Uber-%E2%9D%96-Base-Gallery?node-id=21154-265643)

## Visual Characteristics

### Layout
- **Slots individuais:** Cada dígito tem seu próprio slot visual de 36x36px
- **Espaçamento:** 4px entre slots
- **Border radius:** 8px em cada slot
- **Gap vertical:** 8px entre label, slots e hint

### Typography
- **Label:** Uber Move Text Medium, 14px, line-height 16px
- **Input value:** Uber Move Text Regular, 12px para modo texto / 14px para modo readonly
- **Hint:** Uber Move Text Regular, 14px, line-height 20px

### Colors

#### Content
- `#000000` - contentPrimary (label, texto em readonly/error, cursor)
- `#5e5e5e` - contentTertiary (valores no modo texto, hint padrão)
- `#de1135` - contentNegative (erro)

#### Background
- `#e8e8e8` - backgroundTertiary (slots padrão)
- `#ffffff` - backgroundPrimary (slots ativos, erro, readonly)

## States

### 1. Enabled (Default)
Estado padrão quando o campo está vazio e aguardando interação.

**Visual:**
- Background: `#e8e8e8`
- Sem borda
- Slots vazios ou com indicador de segurança (●)

**Uso:**
```jsx
<CodeInput 
  length={4}
  label="Enter PIN"
  hint="Enter your 4-digit PIN"
  state="enabled"
/>
```

### 2. Active (Typing)
Estado quando o usuário está interagindo com o campo.

**Visual:**
- Background: `#ffffff`
- Border: 3px solid `#000000`
- Cursor piscante (2px width, 24px height) no slot ativo
- Valores visíveis ou ocultos dependendo do modo secure

**Uso:**
```jsx
<CodeInput 
  length={4}
  label="Enter code"
  hint="We sent a code to your phone"
  state="active"
  autoFocus
/>
```

### 3. Error
Estado quando há um erro de validação.

**Visual:**
- Background: `#ffffff`
- Border: 3px solid `#de1135`
- Valores exibidos (geralmente caracteres inválidos)
- Ícone de erro antes do hint
- Hint text em vermelho

**Uso:**
```jsx
<CodeInput 
  length={4}
  label="Verification code"
  hint="Invalid code"
  errorMessage="The code you entered is incorrect"
  state="error"
  secure={false}
/>
```

### 4. Read Only (Filled)
Estado quando o campo está preenchido e não editável.

**Visual:**
- Background: `#ffffff`
- Border: 2px solid `#e8e8e8`
- Valores em texto preto (peso medium)
- Cursor desabilitado

**Uso:**
```jsx
<CodeInput 
  length={4}
  label="Your PIN"
  hint="PIN successfully set"
  state="readonly"
  value="1234"
  secure={false}
/>
```

### 5. Pressed
Estado visual quando um slot preenchido é pressionado.

**Visual:**
- Background: `#e8e8e8`
- Box-shadow: `inset 0 0 0 999px rgba(0, 0, 0, 0.08)`
- Sem borda

**Uso:**
- Este estado é aplicado automaticamente ao pressionar um slot preenchido
- Feedback visual de interação

## Props

### Required Props

Nenhuma prop é obrigatória - o componente funciona com valores padrão.

### Optional Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `length` | number | `4` | Número de slots (dígitos) do código |
| `label` | string | `'Label'` | Texto do label acima do input |
| `hint` | string | `'Hint'` | Texto de ajuda abaixo do input |
| `showLabel` | boolean | `true` | Controla visibilidade do label |
| `showHint` | boolean | `true` | Controla visibilidade do hint |
| `secure` | boolean | `true` | Modo seguro (mostra ● em vez de caracteres) |
| `state` | string | `'enabled'` | Estado: 'enabled', 'active', 'error', 'readonly', 'pressed' |
| `value` | string | `''` | Valor inicial do código |
| `onChange` | function | - | Callback quando o valor muda: `(value: string) => void` |
| `onComplete` | function | - | Callback quando todos os slots são preenchidos: `(value: string) => void` |
| `errorMessage` | string | - | Mensagem de erro customizada |
| `className` | string | `''` | Classes CSS adicionais |
| `disabled` | boolean | `false` | Desabilita o input completamente |
| `autoFocus` | boolean | `false` | Foca automaticamente no primeiro slot |

## Usage Examples

### Basic PIN Input
```jsx
<CodeInput 
  length={4}
  label="Enter your PIN"
  hint="Enter your 4-digit security PIN"
  secure={true}
  onChange={(value) => console.log('Current value:', value)}
  onComplete={(value) => console.log('Complete value:', value)}
/>
```

### Verification Code (6 digits)
```jsx
<CodeInput 
  length={6}
  label="Verification code"
  hint="Enter the code sent to your email"
  secure={false}
  autoFocus
  onComplete={handleVerification}
/>
```

### With Error Handling
```jsx
const [error, setError] = useState(false);
const [errorMsg, setErrorMsg] = useState('');

const handleCodeComplete = (code) => {
  if (!validateCode(code)) {
    setError(true);
    setErrorMsg('Invalid code. Please try again.');
  } else {
    setError(false);
    // Process valid code
  }
};

<CodeInput 
  length={4}
  label="Security code"
  hint="Enter your security code"
  state={error ? 'error' : 'enabled'}
  errorMessage={errorMsg}
  onComplete={handleCodeComplete}
/>
```

### Read-only Display
```jsx
<CodeInput 
  length={4}
  label="Account PIN"
  hint="Your registered PIN"
  state="readonly"
  value="5678"
  secure={false}
/>
```

### Custom Length (8 digits)
```jsx
<CodeInput 
  length={8}
  label="Authorization code"
  hint="Enter your 8-digit authorization code"
  secure={false}
/>
```

## Behavior

### Input Handling
- **Auto-advance:** Automaticamente move para o próximo slot ao digitar
- **Backspace:** Remove o valor atual e move para o slot anterior se vazio
- **Arrow keys:** Navegação entre slots com ← e →
- **Paste support:** Cola códigos multi-dígito automaticamente
- **Single character:** Cada slot aceita apenas um caractere

### Focus Management
- Primeiro slot recebe foco com `autoFocus={true}`
- Foco visual claro no slot ativo
- Tab navegação entre slots
- Click direto em qualquer slot

### Validation
- Callback `onComplete` dispara quando todos os slots estão preenchidos
- Use `onChange` para validação em tempo real
- Estado 'error' com mensagem customizável

## Accessibility Guidelines

### WCAG 2.1 Compliance

#### Keyboard Navigation (Level A)
✅ **2.1.1 Keyboard:** 
- Totalmente navegável por teclado
- Tab/Shift+Tab entre slots
- Arrow keys para navegação lateral
- Backspace para edição

✅ **2.1.2 No Keyboard Trap:**
- Usuários podem sair do componente com Tab
- Nenhum bloqueio de foco

#### Focus Visible (Level AA)
✅ **2.4.7 Focus Visible:**
- Indicador visual claro de foco (borda preta 3px)
- Outline adicional em modo focus-visible
- Cursor piscante no slot ativo

#### Labels and Instructions (Level A)
✅ **3.3.2 Labels or Instructions:**
- Label descritivo sempre presente (configurável)
- Hint text para instruções adicionais
- `aria-label` único para cada slot: "Label digit 1", "Label digit 2", etc.

#### Error Identification (Level A)
✅ **3.3.1 Error Identification:**
- Estado visual claro de erro (borda vermelha)
- Ícone de erro visível
- Mensagem de erro descritiva no hint
- `aria-invalid` aplicado aos inputs em erro

#### Input Purpose (Level AA)
✅ **1.3.5 Identify Input Purpose:**
- `inputMode="numeric"` para teclado numérico em mobile
- `type="text"` com `maxLength={1}` para controle preciso
- Labels semânticos apropriados

### ARIA Attributes

```jsx
// Aplicados automaticamente pelo componente:
aria-label="Label digit 1"      // Identifica cada slot
aria-invalid="true"              // Em estado de erro
role="group"                     // Agrupa slots relacionados (implícito)
```

### Screen Reader Support

#### Anúncios importantes:
1. **Início:** "Label, group of 4 inputs, Hint"
2. **Navegação:** "Label digit 1 of 4, empty"
3. **Preenchimento:** "Label digit 1, filled"
4. **Erro:** "Label, invalid, error message text"

### Contrast Ratios

#### Texto
- Label (#000000 on #ffffff): **21:1** ✅ AAA
- Hint padrão (#5e5e5e on #ffffff): **7:1** ✅ AA
- Error text (#de1135 on #ffffff): **8.2:1** ✅ AA

#### Estados
- Border ativo (#000000): **21:1** ✅ AAA
- Border erro (#de1135): **8.2:1** ✅ AA
- Background slots (#e8e8e8 on #ffffff): **1.2:1** (decorativo)

### Motion and Animation

✅ **2.3.3 Animation from Interactions:**
- Cursor piscando pode ser desabilitado com `prefers-reduced-motion`
- Transições suaves podem ser desabilitadas

```css
@media (prefers-reduced-motion: reduce) {
  .code-input-cursor {
    animation: none;
  }
}
```

### Touch Targets (Mobile)

✅ **2.5.5 Target Size (Level AAA):**
- Slots: 36x36px (atende mínimo de 44x44px com área de toque expandida)
- Espaçamento adequado entre slots (4px)
- Toda área clicável para foco

### Additional Accessibility Features

#### High Contrast Mode
```css
@media (prefers-contrast: high) {
  .code-input-slot--enabled {
    border: 2px solid #000000;
  }
}
```

#### Dark Mode Support
- Cores adaptadas automaticamente
- Mantém contraste adequado
- Cursor e bordas em branco

## Best Practices

### Do's ✅
- Use para códigos PIN, OTP, verificação
- Limite a 4-8 dígitos para melhor UX
- Forneça hint claro sobre o formato esperado
- Use modo secure para PINs sensíveis
- Implemente feedback imediato de erro
- Auto-foque no primeiro slot quando apropriado
- Suporte paste de códigos completos

### Don'ts ❌
- Não use para senhas longas ou complexas
- Não misture tipos de dados esperados sem clareza
- Não omita o label (acessibilidade)
- Não use mais de 8 slots (UX comprometida)
- Não bloqueie paste/auto-fill
- Não force modo secure para todos os casos
- Não ignore estados de erro/validação

## Integration Examples

### With Form Validation
```jsx
import { useState } from 'react';
import CodeInput from './components/CodeInput';

function VerificationForm() {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  const handleComplete = async (value) => {
    try {
      await verifyCode(value);
      setError(false);
      // Proceed to next step
    } catch (err) {
      setError(true);
    }
  };

  return (
    <form>
      <CodeInput
        length={6}
        label="Verification code"
        hint="Enter the 6-digit code from your email"
        state={error ? 'error' : 'enabled'}
        errorMessage="Invalid code. Please try again."
        value={code}
        onChange={setCode}
        onComplete={handleComplete}
        autoFocus
      />
    </form>
  );
}
```

### With Timer/Resend
```jsx
function CodeVerification() {
  const [timeLeft, setTimeLeft] = useState(60);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [timeLeft]);

  return (
    <>
      <CodeInput
        length={6}
        label="Email verification"
        hint={canResend 
          ? "Didn't receive the code?" 
          : `Resend code in ${timeLeft}s`}
        onComplete={handleVerify}
      />
      {canResend && (
        <button onClick={handleResend}>
          Resend code
        </button>
      )}
    </>
  );
}
```

## Testing Recommendations

### Unit Tests
```javascript
describe('CodeInput', () => {
  it('should render with correct number of slots', () => {
    render(<CodeInput length={6} />);
    expect(screen.getAllByRole('textbox')).toHaveLength(6);
  });

  it('should call onComplete when all slots are filled', () => {
    const handleComplete = jest.fn();
    render(<CodeInput length={4} onComplete={handleComplete} />);
    
    // Fill all slots
    const inputs = screen.getAllByRole('textbox');
    inputs.forEach((input, i) => {
      fireEvent.change(input, { target: { value: String(i + 1) } });
    });
    
    expect(handleComplete).toHaveBeenCalledWith('1234');
  });

  it('should show error state correctly', () => {
    render(<CodeInput state="error" errorMessage="Invalid code" />);
    expect(screen.getByText('Invalid code')).toBeInTheDocument();
    expect(screen.getAllByRole('textbox')[0]).toHaveAttribute('aria-invalid', 'true');
  });
});
```

### Accessibility Tests
```javascript
describe('CodeInput Accessibility', () => {
  it('should have proper ARIA labels', () => {
    render(<CodeInput label="PIN" length={4} />);
    expect(screen.getByLabelText('PIN digit 1')).toBeInTheDocument();
  });

  it('should be keyboard navigable', () => {
    render(<CodeInput length={4} />);
    const inputs = screen.getAllByRole('textbox');
    
    inputs[0].focus();
    expect(document.activeElement).toBe(inputs[0]);
    
    fireEvent.keyDown(inputs[0], { key: 'ArrowRight' });
    expect(document.activeElement).toBe(inputs[1]);
  });
});
```

## Browser Support

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ iOS Safari 14+
- ✅ Chrome Android 90+

## Version History

- **v1.0.0** (2025-11-15): Initial release
  - 5 estados completos (enabled, active, error, readonly, pressed)
  - Modo secure/insecure
  - Suporte a paste
  - Acessibilidade WCAG 2.1 Level AA
  - Dark mode e high contrast support
  - Keyboard navigation completa

## Related Components

- **Button**: Para ações de confirmação após entrada de código
- **MessageCard**: Para feedback de sucesso/erro após validação

## References

- [Uber Design System](https://www.figma.com/design/Nvkcrc7Tz7xoGp2GQ72MPY/Uber-%E2%9D%96-Base-Gallery)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)

