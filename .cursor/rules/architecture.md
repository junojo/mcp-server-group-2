# Architecture - Organização de Pastas e Módulos

## Visão Geral

Este documento define a estrutura de pastas, organização de módulos e padrões arquiteturais do projeto.

## Estrutura de Diretórios

```
mcp-server-group-2/
├── src/
│   └── components/          # Componentes React
│       ├── ComponentName.jsx
│       └── ComponentName.css
├── guidelines/              # Documentação de componentes
│   ├── component-name.md
│   └── accessibility.md
├── context/                 # Contextos React (se necessário)
├── index.html              # Demo/Preview HTML
├── uber-page.html          # Página específica (se aplicável)
├── README.md               # Documentação principal
├── CHANGELOG.md            # Histórico de mudanças
├── guidelines.md           # Princípios gerais
├── architecture.md         # Este arquivo
├── coding.md               # Padrões de código
├── ui.md                   # Design system e tokens
├── api.md                  # Contratos de API
├── naming.md               # Regras de nomenclatura
└── seo.md                  # SEO e meta tags
```

## Organização de Componentes

### Estrutura de um Componente

Cada componente deve seguir esta estrutura:

```
src/components/
  ComponentName.jsx         # Componente React principal
  ComponentName.css         # Estilos específicos do componente
```

### Convenções de Arquivos

- **Componentes**: PascalCase (ex: `Button.jsx`, `TextInput.jsx`)
- **Estilos**: Mesmo nome do componente, extensão `.css` (ex: `Button.css`)
- **Documentação**: kebab-case em `guidelines/` (ex: `button.md`, `text-input.md`)

## Padrões de Módulos

### Importações

```jsx
// 1. React e bibliotecas externas
import React from 'react';

// 2. Estilos do componente
import './ComponentName.css';

// 3. Componentes internos (se houver)
import OtherComponent from './OtherComponent';

// 4. Utilitários e helpers (se houver)
import { helperFunction } from '../utils/helpers';
```

### Exportações

```jsx
// Exportação padrão (preferido para componentes)
export default ComponentName;

// Exportações nomeadas (para utilitários, tipos, etc.)
export { helperFunction, CONSTANT };
```

## Organização de Código no Componente

### Estrutura Interna do Componente

```jsx
// 1. Imports
import React from 'react';
import './ComponentName.css';

// 2. Constantes e tipos (se necessário)
const DEFAULT_VALUE = 'default';

// 3. Componente principal
const ComponentName = ({ 
  prop1 = DEFAULT_VALUE,
  prop2,
  onClick,
  className = ''
}) => {
  // 4. Hooks (useState, useEffect, etc.)
  const [state, setState] = React.useState(initialValue);
  
  // 5. Handlers e funções auxiliares
  const handleClick = () => {
    // lógica
  };
  
  // 6. Render
  return (
    <div className={`component-name ${className}`}>
      {/* JSX */}
    </div>
  );
};

// 7. Export
export default ComponentName;
```

## Separação de Responsabilidades

### Componentes

- **Componentes de UI**: Componentes puros de apresentação
- **Componentes de Container**: Componentes que gerenciam estado e lógica
- **Componentes de Layout**: Componentes estruturais (se necessário)

### Estilos

- **CSS por componente**: Cada componente tem seu próprio arquivo CSS
- **Estilos globais**: Evite quando possível; use variáveis CSS quando necessário
- **CSS Modules**: Considere usar se o projeto crescer e houver conflitos de nomes

## Estrutura de Documentação

### Arquivo de Guidelines do Componente

Cada componente deve ter um arquivo em `guidelines/` com:

1. **Overview**: Descrição geral do componente
2. **Figma Reference**: Link e Node ID do design
3. **Visual Specifications**: Cores, tipografia, layout
4. **Usage**: Exemplos de uso
5. **Props**: Documentação completa das props
6. **States**: Todos os estados possíveis
7. **Accessibility**: Considerações de acessibilidade
8. **Examples**: Exemplos práticos

## Padrões de Organização

### Agrupamento Lógico

- **Componentes relacionados**: Mantenha componentes relacionados próximos
- **Ordem alfabética**: Dentro de uma categoria, ordene alfabeticamente
- **Separação por funcionalidade**: Agrupe por propósito (inputs, buttons, cards, etc.)

### Nomenclatura de Pastas

- **kebab-case**: Para pastas (ex: `guidelines/`, `src/components/`)
- **PascalCase**: Para arquivos de componentes React
- **camelCase**: Para arquivos utilitários e helpers

## Escalabilidade

### Quando Adicionar Novas Pastas

Considere criar novas pastas quando:

- **Mais de 10 componentes**: Considere subpastas por categoria
- **Utilitários compartilhados**: Crie `src/utils/`
- **Hooks customizados**: Crie `src/hooks/` quando houver mais de 3 hooks
- **Contextos**: Crie `src/context/` quando necessário
- **Tipos TypeScript**: Crie `src/types/` se usar TypeScript

### Estrutura Futura (se o projeto crescer)

```
src/
├── components/
│   ├── buttons/
│   ├── inputs/
│   ├── cards/
│   └── lists/
├── hooks/
├── utils/
├── context/
└── types/
```

## Convenções de Arquivos de Configuração

### Arquivos na Raiz

- `README.md`: Documentação principal do projeto
- `CHANGELOG.md`: Histórico de mudanças
- `package.json`: Dependências e scripts (se aplicável)
- `.gitignore`: Arquivos ignorados pelo Git
- Arquivos de configuração de ferramentas (se necessário)

## Imports e Dependências

### Ordem de Imports

1. Bibliotecas externas (React, etc.)
2. Estilos do componente
3. Componentes internos
4. Utilitários e helpers
5. Tipos e constantes

### Dependências Externas

- **Minimize dependências**: Use apenas o necessário
- **Bibliotecas leves**: Prefira soluções leves quando possível
- **React**: Versão atual ou última estável
- **Sem dependências de UI**: Este projeto é uma biblioteca de componentes, não deve depender de outras bibliotecas de UI

## Versionamento de Componentes

### Estrutura de Versão

- **Componentes individuais**: Não versionados separadamente
- **Biblioteca como um todo**: Versionada via CHANGELOG.md
- **Breaking changes**: Documentados claramente

## Padrões de CSS

### Organização de Estilos

```css
/* 1. Variáveis CSS (se necessário) */
:root {
  --component-color: #000000;
}

/* 2. Classe principal do componente */
.component-name {
  /* Estilos base */
}

/* 3. Estados */
.component-name:hover { }
.component-name:active { }
.component-name:focus { }
.component-name:disabled { }

/* 4. Modificadores */
.component-name--variant { }

/* 5. Elementos internos */
.component-name__element { }

/* 6. Media queries */
@media (max-width: 768px) { }
```

## Manutenção

### Revisão Periódica

- **Revisar estrutura**: A cada 10-15 componentes, revisar organização
- **Refatorar quando necessário**: Não tenha medo de reorganizar
- **Documentar mudanças**: Atualize este arquivo quando a estrutura mudar

## Referências

- [React File Structure](https://react.dev/learn/thinking-in-react)
- [CSS Architecture](https://css-tricks.com/css-architecture/)
- [Component Organization](https://kentcdodds.com/blog/colocation)




