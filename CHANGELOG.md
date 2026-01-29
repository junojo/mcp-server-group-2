# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Semantic Versioning](https://semver.org/lang/pt-BR/).

## [Unreleased]

### Added
- **Simple List Item Component** - Componente básico de item de lista do Uber Base Gallery
  - Item de lista simples com label e divisor inferior
  - Modo não-interativo (display only) e modo interativo (com onClick)
  - Estados visuais: default, hover, active, focus, disabled
  - Navegação completa por teclado (Tab, Enter, Space)
  - Espaçador lateral de 16px (12px no mobile)
  - Divisor inferior alinhado ao texto (indentado 16px da esquerda)
  - Suporte a textos longos com word-wrap e word-break
  - Props: label, onClick (opcional), disabled, className
  - Acessibilidade completa: role="button" quando interativo, aria-disabled
  - Focus ring de 2px roxo para navegação por teclado
  - Transições suaves (0.2s ease) com suporte a prefers-reduced-motion
  - Design responsivo: ajuste de espaçamentos em breakpoint 768px
  - Arquivos: `src/components/SimpleListItem.jsx` e `SimpleListItem.css`
  - Documentação completa: `guidelines/simple-list-item.md` (400+ linhas)
  - Exemplos interativos adicionados ao `index.html`
  - Figma Node ID: 19490:1375
  - Design Source: [Uber Base Gallery - List Item](https://www.figma.com/design/Nvkcrc7Tz7xoGp2GQ72MPY/Uber-%E2%9D%96-Base-Gallery?node-id=19490-1375)
  - Casos de uso: menus de navegação, listas de opções, action sheets, display lists

- **Progress Steps Component** - Componente de indicador de progresso horizontal (stepper)
  - Indicador horizontal numerado com múltiplos passos (3-8 recomendado)
  - Estados visuais distintos: completed (checkmark), current (número), upcoming (cinza)
  - Linhas de conexão entre passos (pretas para completadas, cinzas para pendentes)
  - Checkmark SVG inline para passos completados
  - Labels personalizáveis para cada passo
  - Props: steps (array), currentStep (number), className
  - Navegação controlada pelo componente pai (display-only)
  - role="progressbar" com atributos ARIA (aria-valuenow, aria-valuemin, aria-valuemax)
  - Screen reader support com labels descritivos
  - Responsive com 3 breakpoints (desktop, tablet, mobile)
  - Ajustes automáticos de tamanho e spacing para mobile
  - High contrast mode support com bordas adicionais
  - Reduced motion support
  - Arquivos: `src/components/ProgressSteps.jsx` e `ProgressSteps.css`
  - Documentação completa: `guidelines/progress-steps.md` (600+ linhas)
  - Demo interativa: `progress-steps-demo.html`
  - Figma Node ID: 21149:278910
  - Design Source: [Uber Base Gallery - Progress Steps](https://www.figma.com/design/Nvkcrc7Tz7xoGp2GQ72MPY/Uber-%E2%9D%96-Base-Gallery?node-id=21149-278910)
  - Casos de uso: checkout flows, onboarding, wizards, multi-step forms

- **Filter Chip Component** - Chip de filtro interativo para interfaces de busca
  - Formato pill com bordas arredondadas (16px)
  - Ícone opcional antes do label
  - Seta dropdown indicando expansão
  - Estado ativo com background preto e texto branco
  - Estados: default, hover, active, disabled
  - Suporte completo à navegação por teclado (Enter, Space)
  - Atributos ARIA de acessibilidade (role="button", aria-pressed)
  - Design responsivo para mobile (height 32px em telas < 375px)
  - High contrast mode support
  - Reduced motion support
  - Props: label, icon, hasArrow, onClick, active, disabled, className
  - Arquivos: `src/components/FilterChip.jsx` e `FilterChip.css`
  - Documentação completa: `guidelines/filter-chip.md`
  - Figma Node ID: 10:999
  - Design Source: [Uber UI Design - Search Screen](https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=6-43)

- **Location List Item Component** - Item de lista para exibição de localizações
  - Ícone circular personalizável (star, pin, home, work)
  - Título em Uber Move Medium 18px
  - Subtítulo em Uber Move Text 14px com truncamento
  - Seta opcional para "Saved places"
  - Divider inferior opcional
  - Estados: default, hover, active, disabled
  - Suporte completo à navegação por teclado
  - Atributos ARIA (role="button", aria-label)
  - Truncamento de texto com ellipsis
  - Responsive com ajustes para mobile
  - High contrast mode support
  - Props: title, subtitle, iconType, onClick, showDivider, disabled, className
  - Arquivos: `src/components/LocationListItem.jsx` e `LocationListItem.css`
  - Documentação completa: `guidelines/location-list-item.md`
  - Figma Node ID: 10:1111
  - Design Source: [Uber UI Design - Search Screen](https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=6-43)

- **Search Page** - Página completa de planejamento de viagem (`search.html`)
  - Header com status bar e título "Plan your ride"
  - Botão de voltar funcional
  - Filtros rápidos (Pick up now, One way, For) usando FilterChip
  - Linha de conexão entre origem e destino com indicadores
  - Inputs de endereço (origem e destino)
  - Divider separador (#EEEEEE)
  - Seção "Saved places" com ícone de estrela
  - Lista de localizações usando LocationListItem
  - Teclado iOS completo e funcional
  - Emoji e dictation buttons
  - Home indicator para dispositivos com notch
  - Design mobile-first totalmente responsivo
  - React 18 com Babel Standalone
  - Estados gerenciados com useState
  - Componentes reutilizáveis: FilterChip, LocationListItem, Divider
  - WCAG 2.1 Level AA compliant
  - Keyboard scrollable (overflow-x: auto)

- **Ride Option Component** - Componente de seleção de viagem para telas de booking
  - Exibição de imagem do veículo com dimensionamento dinâmico
  - Nome da viagem e informações de preço
  - Tempo de espera e horário de pickup
  - Badge "Faster" para opções mais rápidas
  - Exibição de preço original/com desconto (riscado)
  - Estado selecionado com borda destacada e ícone diamante
  - Estados hover e disabled
  - Suporte completo à navegação por teclado (Enter, Space)
  - Atributos ARIA de acessibilidade (role="button", aria-pressed)
  - Design responsivo para mobile/tablet
  - Ajustes automáticos para telas < 375px
  - High contrast mode support
  - Reduced motion support
  - Props: rideName, price, originalPrice, time, waitTime, vehicleImage, isFaster, isSelected, onClick, disabled
  - Arquivos: `src/components/RideOption.jsx` e `RideOption.css`
  - Documentação completa: `guidelines/ride-option.md` (700+ linhas)
  - Figma Node ID: 10:939
  - Design Source: [Uber UI Design - Booking Screen](https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=6-45)

- **Booking Page** - Página completa de reserva de viagem (`booking.html`)
  - Seção de mapa interativo com imagem do percurso
  - Botão de voltar com navegação breadcrumb (Home >)
  - Bottom sheet com drag handle
  - Seção "Choose a trip" com múltiplas opções de viagem
  - Destaque da viagem selecionada com borda preta
  - Exibição de método de pagamento (Google Pay)
  - Botão de confirmação CTA "Choose [Ride]"
  - Indicador de safe area para dispositivos móveis
  - Design mobile-first totalmente responsivo
  - React 18 com Babel Standalone para transformação JSX
  - Estados gerenciados com React hooks (useState)
  - Componentes reutilizados: Button, Divider, RideOption
  - WCAG 2.1 Level AA compliant

### Changed
- **README.md** atualizado com:
  - Progress Steps Component adicionado à lista de componentes (#18)
  - Filter Chip Component adicionado à lista de componentes (#15)
  - Location List Item Component adicionado à lista de componentes (#16)
  - Ride Option Component adicionado à lista de componentes (#14)
  - Seção "Demo Pages" atualizada com search.html, booking.html e progress-steps-demo.html
  - search.html adicionado à lista de demos
  - booking.html adicionado à lista de demos
  - progress-steps-demo.html adicionado à lista de demos
  - Links para documentação do ProgressSteps, FilterChip e LocationListItem nos guidelines
  - Contagem total atualizada para 18+ componentes

## [Previous Changes]

### Added
- **Banner Carousel Component** - Carrossel de banners promocionais com rotação automática
  - Rotação automática configurável com intervalo customizável (default: 5 segundos)
  - Pausa ao hover para melhor experiência do usuário
  - Navegação manual através de dots de paginação (até 5 dots)
  - Suporta múltiplos banners com título, imagem, background e call-to-action
  - Títulos multi-linha com suporte a quebras de linha
  - Imagens customizáveis com lazy loading
  - Elementos decorativos (círculos) personalizáveis por banner
  - Props: banners, autoPlayInterval, enableAutoPlay, pauseOnHover, showDots, onSlideChange
  - Estados interativos: hover, active, focus nos dots e botões
  - Navegação completa por teclado (Tab, Enter, Space)
  - WCAG 2.1 Level AA compliant
  - Atributos ARIA completos (role="region", role="tablist", aria-selected)
  - Live region para anúncios de mudança de slide
  - Suporte a leitores de tela (NVDA, JAWS, VoiceOver, TalkBack)
  - Touch-friendly com dots facilmente clicáveis
  - High contrast mode support
  - Reduced motion support (animações desabilitadas)
  - Responsivo com aspect-ratio preservado
  - Performance otimizada com React.memo e useCallback
  - Arquivos: `src/components/BannerCarousel.jsx` e `BannerCarousel.css`
  - Documentação completa: `guidelines/banner-carousel.md` (600+ linhas)
  - Figma Node IDs: 10:639 (Banner), 10:622-10:637 (elementos internos)
  - Design Source: [Uber UI Design - Community](https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=10-639)

- **Icon Library** - Biblioteca completa de ícones SVG do Uber Design System
  - 4 ícones extraídos do Figma: Home, Services, Activity, Account
  - Componentes React com props customizáveis (color, size, className)
  - Suporte a `currentColor` para fácil tematização
  - Classes CSS utilitárias para tamanhos (small, medium, large, xlarge)
  - Classes CSS utilitárias para cores (primary, secondary, tertiary, inverse)
  - Helper function `getIcon()` para acesso dinâmico
  - Totalmente documentado com exemplos de uso
  - Tree-shakeable (apenas ícones importados são incluídos no bundle)
  - Acessibilidade com aria-hidden por padrão
  - High contrast mode support
  - Performance otimizada (~0.5KB por ícone)
  - Arquivos: `src/components/Icons.jsx` e `Icons.css`
  - Documentação: `guidelines/icons.md` (500+ linhas)
  - Figma Node IDs: 10:250 (Home), 10:294 (Services), 10:319 (Activity), 10:325 (Account)
  - Design Source: [Uber UI Design - Community](https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/)

### Changed
- **Bottom Navigation Component** - Atualizado para usar a nova biblioteca de ícones
  - Importa ícones de `Icons.jsx` ao invés de SVGs inline
  - Redução de código e melhor manutenibilidade
  - Mantém mesma funcionalidade e aparência

- **Icon Activity** - Corrigido para corresponder ao design exato do Figma
  - Alterado de linhas simples para ícone de documento/recibo com bookmark
  - Formato de bookmark com borda inferior em zigzag
  - Duas linhas horizontais internas representando conteúdo
  - SVG path otimizado com fillRule e clipRule
  - Baseado no asset exato do Figma (Node: 10:319)

### Added
- **Search Bar Component** - Barra de pesquisa combinada com seleção de horário
  - Dual-function design: seção de busca + seletor de tempo
  - Background cinza claro (#eeeeee) com bordas arredondadas (24px)
  - Seção de busca com ícone de lupa e placeholder "Where to?"
  - Seção de tempo com botão branco, ícone de relógio e label "Now"
  - Ícones inline SVG (16x16px) para melhor performance
  - Estados interativos: hover, active, focus com feedback visual
  - Props customizáveis: placeholder, timeLabel, onSearchClick, onTimeClick
  - Navegação completa por teclado (Tab, Enter, Space)
  - WCAG 2.1 Level AA compliant
  - Screen reader support com aria-label descritivos
  - Touch-friendly buttons (mínimo 44x44px)
  - Responsivo para tablet e mobile
  - High contrast mode support
  - Reduced motion support
  - Arquivos: `src/components/SearchBar.jsx` e `SearchBar.css`
  - Documentação: `guidelines/search-bar.md` (500+ linhas)
  - Figma Node ID: 7:83
  - Design Source: [Uber UI Design - Community](https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/)

- **Banner Payment Component** - Banner decorativo para pagamentos e checkout
  - Background amarelo dourado (#f5c25b) com elementos circulares decorativos
  - Display proeminente de valor de pagamento
  - Call-to-action interativo com seta animada
  - Navegação completa por teclado (Tab, Enter, Space)
  - WCAG 2.1 Level AA compliant
  - Screen reader support com aria-label e role="banner"
  - Touch-friendly action button
  - High contrast mode support
  - Reduced motion support
  - Dimensões: 344px × 133px
  - Arquivos: `src/components/BannerPayment.jsx` e `BannerPayment.css`
  - Documentação: `guidelines/banner-payment.md` (400+ linhas)
  - Figma Node ID: 9:145
  - Design Source: Uber UI Design - Community

- **Bottom Navigation Component** - Componente de navegação inferior para aplicações mobile
  - 4 itens de navegação configuráveis (Home, Services, Activity, Account)
  - Ícones SVG built-in baseados no design do Figma:
    - Home: ícone de casa (Node ID: 10:249)
    - Services: grid 2x2 (Node ID: 10:293)
    - Activity: lista com linhas horizontais (Node ID: 10:307)
    - Account: perfil de usuário (Node ID: 10:316)
  - Estado ativo com indicação visual (preto #000000 vs. cinza #afafaf)
  - Ícones mudam de cor automaticamente conforme estado ativo/inativo
  - Navegação completa por teclado
  - WCAG 2.1 Level AA compliant
  - Screen reader support com aria-current
  - Touch targets adequados (32x32px + padding)
  - Responsivo para mobile
  - High contrast mode support
  - Reduced motion support
  - Arquivos: `src/components/BottomNavigation.jsx` e `BottomNavigation.css`
  - Documentação: `guidelines/bottom-navigation.md` (400+ linhas)
  - Figma Node ID: 10:332

- **Divider Component** - Componente de divisor horizontal
  - Duas variantes: full (largura completa) e half (com offset)
  - 1px de altura com cor sutil #E2E2E2
  - Suporte responsivo para mobile
  - role="separator" para acessibilidade
  - WCAG 2.1 Level AA compliant
  - Perfeito para listas e separação de seções
  - Arquivos: `src/components/Divider.jsx` e `Divider.css`
  - Documentação: `guidelines/divider.md`
  - Figma Node IDs: 10:232 (full), 7:105 (half)
  
- **TextInput Component** - Campo de entrada de texto versátil e acessível
  - Suporte a múltiplos tipos: text, email, password, tel, url
  - 6 estados visuais: enabled, active, filled, error, readonly, disabled
  - Password toggle (show/hide)
  - Clearable input option
  - Ícones à esquerda e direita
  - Validação integrada com mensagens de erro
  - WCAG 2.1 Level AA compliant
  - Screen reader support completo
  - Navegação por teclado
  - Touch-friendly (48px mínimo)
  - High contrast mode support
  - Reduced motion support
  
- **Documentação**
  - `guidelines/text-input.md` - Documentação técnica completa (400+ linhas)
  - Exemplos de uso para forms e validação
  - Best practices e anti-patterns
  
- **Demo Interativa**
  - 8 exemplos funcionais no index.html:
    - Text input básico
    - Email com validação
    - Password com toggle
    - Search com clear button
    - Phone number com ícone
    - Read-only display
    - Disabled state
    - Error state
  - Resumo em tempo real dos valores

- **Arquivos do Componente**
  - `src/components/TextInput.jsx` - Implementação React
  - `src/components/TextInput.css` - Estilos completos

- Componente RadioListItem com todos os estados interativos
- Documentação completa do RadioListItem
- Demo interativa do RadioListItem no index.html
- Suporte a acessibilidade WCAG AAA no RadioListItem
- Arquivos de contexto para Confluence e Jira

## [1.5.0] - 2025-11-18

### Added
- **RadioListItem Component** - Novo componente de lista com radio button
  - Suporte a seleção única em grupos (mutually exclusive)
  - Modo controlado e não-controlado
  - 7 estados visuais: enabled (selected/unselected), disabled (selected/unselected), hover, pressed, focus
  - Navegação completa por teclado (Tab, Space, Enter)
  - WCAG 2.1 Level AAA compliant
  - Screen reader support com ARIA attributes
  - Touch-friendly (área de toque 64px × 48px+)
  - High contrast mode support
  - Reduced motion support
  - SVG icons inline (selected/unselected)
  
- **Documentação**
  - `guidelines/radio-list-item.md` - Documentação técnica completa (600+ linhas)
  - `context/confluence-radio-list-item.md` - Documentação formatada para Confluence
  - `context/jira-tasks-radio-list-item.md` - Especificação de tarefas e Epic para Jira
  - `context/INSTRUÇÕES-CONFLUENCE-JIRA.md` - Guia de criação manual no Atlassian

- **Demo Interativa**
  - 4 grupos de exemplos no index.html:
    - Opções de entrega (com estado disabled)
    - Métodos de pagamento (4 opções)
    - Configurações de tema/aparência
    - Demo de todos os estados
  - Feedback visual em tempo real
  - Instruções de uso com teclado

- **Arquivos do Componente**
  - `src/components/RadioListItem.jsx` - Implementação React
  - `src/components/RadioListItem.css` - Estilos completos com BEM

### Changed
- README.md atualizado com informações do RadioListItem
- Seção de componentes reorganizada no README
- Lista de guidelines atualizada

### Technical Details
- **Props**: label, paragraph, name, value, defaultSelected, selected, disabled, onChange, className
- **Design Tokens**: Cores Uber Base Gallery (#000000, #4B4B4B, #A6A6A6, #FFFFFF)
- **Tipografia**: Uber Move Text (16px Medium para label, 14px Regular para paragraph)
- **Animações**: Transições suaves 0.2s ease
- **Accessibility Features**:
  - role="radio" e aria-checked
  - Label associado com htmlFor/id
  - Focus indicator (outline purple 2px)
  - Contrastes: 21:1 (label), 9.45:1 (paragraph), 3.14:1 (disabled)

### Figma Reference
- Node ID: 19490:250
- URL: https://www.figma.com/design/Nvkcrc7Tz7xoGp2GQ72MPY/Uber-%E2%9D%96-Base-Gallery?node-id=19490-250

## [1.4.0] - 2025-11-17

### Added
- **Code Input Component** - Componente especializado para PIN, OTP e códigos de verificação
  - Suporte a 4, 6, ou 8 dígitos
  - Modo seguro (mostra bullets • ao invés de números)
  - Estados: enabled, active, error, readonly, pressed
  - Navegação por teclado (Tab, Backspace, Arrow keys)
  - Auto-focus e auto-advance
  - Suporte a paste
  - WCAG 2.1 Level AA compliant
  
- Documentação completa em `guidelines/code-input.md`
- Demo interativa com 7 variações no index.html

## [1.3.0] - 2025-11-16

### Added
- **Message Card Component** - Card promocional/informacional
  - Background escuro (#050c4d)
  - Artwork opcional no topo
  - Botão tertiary com seta
  - Botão dismiss opcional
  - Acessibilidade completa
  
- Documentação em `guidelines/message-card.md`
- Demo interativa com 2 exemplos no index.html

## [1.2.0] - 2025-11-15

### Added
- **Card Component** - Card versátil e rico
  - Suporte a media image
  - Trailing artwork/badge
  - Loading state com skeleton e shimmer animation
  - minLoadingTime configurável
  - Estado disabled
  
- Documentação em `guidelines/card.md`
- Demo com loading state e reload no index.html

## [1.1.0] - 2025-11-14

### Added
- **List Item with Switch Component** - Item de lista com toggle iOS-style
  - Estados active e disabled
  - Animação suave no switch
  - Acessibilidade com role="switch"
  
- Documentação em `guidelines/list-item.md`
- Demo com 3 exemplos no index.html

## [1.0.0] - 2025-11-13

### Added
- **Button Component** - Botão base do Uber Base Gallery
  - Pill-shaped design
  - Estados hover e active
  - Transições suaves
  
- Documentação inicial em `guidelines/button.md`
- Demo básica no index.html
- Estrutura inicial do projeto
- README com instruções de uso

### Project Structure
```
├── src/
│   └── components/
│       ├── Button.jsx/css
│       ├── ListItem.jsx/css
│       ├── Card.jsx/css
│       ├── MessageCard.jsx/css
│       ├── CodeInput.jsx/css
│       └── RadioListItem.jsx/css
├── guidelines/
│   ├── accessibility.md
│   ├── button.md
│   ├── list-item.md
│   ├── card.md
│   ├── message-card.md
│   ├── code-input.md
│   ├── radio-list-item.md
│   └── style-guide-plan.md
├── context/
│   ├── confluence-radio-list-item.md
│   ├── jira-tasks-radio-list-item.md
│   └── INSTRUÇÕES-CONFLUENCE-JIRA.md
├── index.html
├── README.md
└── CHANGELOG.md
```

---

## Categorias de Mudanças

- **Added** - para novos recursos
- **Changed** - para mudanças em recursos existentes
- **Deprecated** - para recursos que serão removidos em breve
- **Removed** - para recursos removidos
- **Fixed** - para correções de bugs
- **Security** - para correções de vulnerabilidades

---

## Links

- [Figma - Uber Base Gallery](https://www.figma.com/design/Nvkcrc7Tz7xoGp2GQ72MPY/Uber-%E2%9D%96-Base-Gallery)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Repositório](https://github.com/seu-usuario/uber-base-gallery-components)

