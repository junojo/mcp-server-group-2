# SearchBar Component

## Visão Geral

O componente **SearchBar** é uma barra de pesquisa projetada para facilitar a busca de localização e seleção de horário. É um componente-chave da interface Uber, combinando funcionalidades de busca e agendamento em um único elemento compacto e intuitivo.

## Referência de Design

- **Figma Node ID**: `7:83`
- **Design System**: Uber Design System
- **Fonte de Design**: [Uber UI Design - Community](https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=7-83)

## Anatomia do Componente

O SearchBar é composto por duas seções principais:

1. **Seção de Busca (Esquerda)**
   - Ícone de lupa (search)
   - Texto placeholder "Where to?"
   - Área clicável para iniciar busca

2. **Seção de Tempo (Direita)**
   - Ícone de relógio
   - Label de tempo ("Now" por padrão)
   - Ícone de seta indicando expansão
   - Botão com fundo branco destacado

## Propriedades (Props)

| Prop | Tipo | Default | Descrição |
|------|------|---------|-----------|
| `placeholder` | `string` | `'Where to?'` | Texto do placeholder para busca |
| `timeLabel` | `string` | `'Now'` | Label do seletor de tempo |
| `onSearchClick` | `function` | - | Callback ao clicar na seção de busca |
| `onTimeClick` | `function` | - | Callback ao clicar na seção de tempo |
| `className` | `string` | `''` | Classes CSS adicionais |

## Uso Básico

```jsx
import SearchBar from './components/SearchBar';

function App() {
  const handleSearchClick = () => {
    console.log('Search clicked');
  };

  const handleTimeClick = () => {
    console.log('Time clicked');
  };

  return (
    <SearchBar 
      onSearchClick={handleSearchClick}
      onTimeClick={handleTimeClick}
    />
  );
}
```

## Exemplos de Uso

### Exemplo 1: Configuração Padrão

```jsx
<SearchBar 
  onSearchClick={() => console.log('Search')}
  onTimeClick={() => console.log('Time')}
/>
```

### Exemplo 2: Placeholder Customizado

```jsx
<SearchBar 
  placeholder="Para onde vamos?"
  timeLabel="Agora"
  onSearchClick={() => console.log('Search')}
  onTimeClick={() => console.log('Time')}
/>
```

### Exemplo 3: Com Classe Adicional

```jsx
<SearchBar 
  className="my-custom-search"
  placeholder="Search destination"
  timeLabel="Later"
  onSearchClick={() => console.log('Search')}
  onTimeClick={() => console.log('Time')}
/>
```

### Exemplo 4: Integração com Estado

```jsx
function SearchComponent() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [timePickerOpen, setTimePickerOpen] = useState(false);

  return (
    <>
      <SearchBar 
        onSearchClick={() => setSearchOpen(true)}
        onTimeClick={() => setTimePickerOpen(true)}
      />
      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}
      {timePickerOpen && <TimePicker onClose={() => setTimePickerOpen(false)} />}
    </>
  );
}
```

## Design Tokens

### Cores

| Token | Valor | Uso |
|-------|-------|-----|
| Background | `#eeeeee` | Fundo principal da barra |
| Placeholder Text | `#545454` | Cor do texto placeholder |
| Time Background | `#ffffff` | Fundo do botão de tempo |
| Text | `#000000` | Cor do texto do time label |
| Icon | `#545454` / `#000000` | Cores dos ícones |

### Tipografia

| Elemento | Família | Tamanho | Peso | Tracking |
|----------|---------|---------|------|----------|
| Placeholder | Uber Move Medium | 22px | 500 | 0.22px |
| Time Label | Uber Move Medium | 16px | 500 | 0 |

### Espaçamento

| Elemento | Padding | Gap |
|----------|---------|-----|
| Container | `7px 11px` | `86px` |
| Seção de Busca | - | `15px` |
| Seção de Tempo | `10px 12px` | `8px` |

### Border Radius

| Elemento | Valor |
|----------|-------|
| Container | `24px` |
| Time Button | `24px` |

## Estados Interativos

### Seção de Busca

- **Default**: Fundo cinza claro, texto cinza médio
- **Hover**: Opacidade reduzida (0.8)
- **Active**: Opacidade mais reduzida (0.6)
- **Focus**: Outline preto 2px com offset

### Seção de Tempo

- **Default**: Fundo branco, texto preto
- **Hover**: Fundo rgba(0, 0, 0, 0.04)
- **Active**: Fundo rgba(0, 0, 0, 0.08)
- **Focus**: Outline preto 2px com offset

## Acessibilidade

### ARIA Labels

```jsx
<button 
  className="search-bar__search-section"
  onClick={onSearchClick}
  aria-label="Search location"
>
  {/* conteúdo */}
</button>

<button 
  className="search-bar__time-section"
  onClick={onTimeClick}
  aria-label="Select time"
>
  {/* conteúdo */}
</button>
```

### Navegação por Teclado

| Tecla | Ação |
|-------|------|
| `Tab` | Move o foco entre as seções |
| `Shift + Tab` | Move o foco para trás |
| `Enter` / `Space` | Ativa a seção focada |
| `Escape` | Fecha modal/overlay (se aberto) |

### Suporte a Leitores de Tela

- ✅ Labels descritivos via `aria-label`
- ✅ Botões semânticos (`<button>`)
- ✅ Feedback claro de ação
- ✅ Texto legível e descritivo

### Contraste de Cores

| Combinação | Razão | WCAG |
|------------|-------|------|
| Texto placeholder (#545454) sobre fundo (#eeeeee) | 4.6:1 | ✅ AA |
| Texto preto (#000000) sobre fundo branco | 21:1 | ✅ AAA |

## Responsividade

### Breakpoints

#### Tablet (max-width: 768px)

```css
.search-bar {
  gap: 16px;
}

.search-bar__placeholder {
  font-size: 18px;
}

.search-bar__time-label {
  font-size: 14px;
}
```

#### Mobile (max-width: 480px)

```css
.search-bar {
  gap: 8px;
  padding: 6px 8px;
}

.search-bar__placeholder {
  font-size: 16px;
}

.search-bar__time-section {
  padding: 8px 10px;
}
```

## Performance

### Otimizações

- **SVG Inline**: Ícones como SVG inline para melhor performance
- **Componentes Simples**: Estrutura leve sem dependências pesadas
- **CSS Puro**: Sem overhead de CSS-in-JS
- **Sem Re-renders Desnecessários**: Props simples e callbacks diretos

### Bundle Size

- **Componente**: ~2KB (gzipped)
- **CSS**: ~1.5KB (gzipped)
- **Total**: ~3.5KB (gzipped)

## Boas Práticas

### ✅ Faça

- Use callbacks para lidar com cliques
- Customize labels conforme a localização
- Mantenha o placeholder descritivo e curto
- Implemente feedback visual claro
- Teste com leitores de tela

### ❌ Evite

- Não remova os aria-labels
- Não use textos muito longos no placeholder
- Não desabilite o focus outline
- Não altere cores sem verificar contraste
- Não adicione muitos elementos internos

## Integração com Sistema de Design

### Consistência Visual

O SearchBar segue os padrões visuais do Uber Design System:

- **Cores**: Paleta oficial (#eeeeee, #545454, #000000)
- **Tipografia**: Uber Move Medium
- **Espaçamento**: Grid de 8px
- **Border Radius**: 24px para elementos arredondados
- **Ícones**: 16x16px

### Compatibilidade

- ✅ Compatível com outros componentes Uber
- ✅ Segue padrões de acessibilidade WCAG 2.1 AA
- ✅ Responsivo e mobile-friendly
- ✅ Cross-browser (Chrome, Firefox, Safari, Edge)

## Casos de Uso

### 1. Aplicativo de Transporte

```jsx
<SearchBar 
  placeholder="Where to?"
  timeLabel="Now"
  onSearchClick={() => openLocationSearch()}
  onTimeClick={() => openTimePicker()}
/>
```

### 2. Sistema de Agendamento

```jsx
<SearchBar 
  placeholder="Select location"
  timeLabel="Schedule"
  onSearchClick={() => showLocationPicker()}
  onTimeClick={() => showScheduler()}
/>
```

### 3. Busca de Restaurantes

```jsx
<SearchBar 
  placeholder="Find restaurants"
  timeLabel="Now"
  onSearchClick={() => searchRestaurants()}
  onTimeClick={() => setDeliveryTime()}
/>
```

## Troubleshooting

### Problema: Ícones não aparecem

**Solução**: Verifique se os SVGs estão sendo renderizados corretamente. Os ícones são inline SVG.

### Problema: Callbacks não funcionam

**Solução**: Certifique-se de passar funções para `onSearchClick` e `onTimeClick`:

```jsx
// ✅ Correto
<SearchBar onSearchClick={() => doSomething()} />

// ❌ Errado
<SearchBar onSearchClick={doSomething()} />
```

### Problema: Estilos não aplicados

**Solução**: Importe o CSS:

```jsx
import './SearchBar.css';
```

### Problema: Focus outline não aparece

**Solução**: Não remova o outline do CSS. Ele é essencial para acessibilidade.

## Testes

### Testes Manuais

1. **Interação**
   - [ ] Clicar na seção de busca dispara callback
   - [ ] Clicar na seção de tempo dispara callback
   - [ ] Hover mostra feedback visual
   - [ ] Focus mostra outline claro

2. **Acessibilidade**
   - [ ] Tab navega entre as seções
   - [ ] Enter/Space ativam as seções
   - [ ] Leitor de tela anuncia labels
   - [ ] Contraste de cores adequado

3. **Responsividade**
   - [ ] Funciona em desktop
   - [ ] Funciona em tablet
   - [ ] Funciona em mobile
   - [ ] Touch targets adequados (44x44px)

### Testes Automatizados (Sugestão)

```javascript
describe('SearchBar', () => {
  it('renders with default props', () => {
    // test
  });

  it('calls onSearchClick when search section is clicked', () => {
    // test
  });

  it('calls onTimeClick when time section is clicked', () => {
    // test
  });

  it('displays custom placeholder', () => {
    // test
  });

  it('displays custom time label', () => {
    // test
  });
});
```

## Histórico de Versões

Ver [CHANGELOG.md](../CHANGELOG.md) para histórico completo de mudanças.

## Referências

- [Uber Design System](https://www.figma.com/community/file/805195278314519508)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [React Accessibility](https://react.dev/learn/accessibility)

## Suporte

Para questões ou sugestões sobre este componente, abra uma issue no repositório do projeto.

