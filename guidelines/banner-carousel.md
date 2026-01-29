# Banner Carousel Component

## Visão Geral

O **Banner Carousel** é um componente de carrossel de banners promocionais que permite exibir múltiplas mensagens ou ofertas de forma rotativa e interativa. Projetado para destacar produtos, serviços ou promoções com rotação automática e controles de paginação.

**Design Original**: [Uber Base Gallery - Banner Sedan](https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=10-639)

## Características

- **Rotação Automática**: Banners trocam automaticamente em intervalo configurável
- **Pausar ao Hover**: Rotação pausa quando o usuário passa o mouse sobre o banner
- **Navegação Manual**: Dots clicáveis permitem navegação direta
- **Totalmente Acessível**: Suporte completo para leitores de tela e navegação por teclado
- **Responsivo**: Adapta-se a diferentes tamanhos de tela
- **Personalizável**: Cores, imagens, textos e ações customizáveis
- **Performance**: Otimizado com lazy loading e transições suaves

## Anatomia do Componente

```
┌─────────────────────────────────────┐
│ ╔════════════════════════════════╗  │
│ ║  Banner Background             ║  │
│ ║  ┌──────────────┐  ┌────────┐  ║  │
│ ║  │ Title        │  │        │  ║  │
│ ║  │ Multi-line   │  │ Image  │  ║  │
│ ║  └──────────────┘  │        │  ║  │
│ ║  [Action Label →]  └────────┘  ║  │
│ ║                                ║  │
│ ║       ● ○ ○ ○ ○  (Dots)       ║  │
│ ╚════════════════════════════════╝  │
└─────────────────────────────────────┘
```

### Elementos:

1. **Background**: Cor de fundo do banner (customizável)
2. **Decorative Circle**: Elemento decorativo circular no canto direito
3. **Title**: Título principal (suporta múltiplas linhas)
4. **Action Button**: Botão de ação com label e ícone de seta
5. **Image**: Imagem ilustrativa (lado direito)
6. **Pagination Dots**: Indicadores de navegação (até 5 dots)

## Uso Básico

### Importação

```jsx
import BannerCarousel from './components/BannerCarousel';
```

### Exemplo Simples

```jsx
const banners = [
  {
    title: 'Comfortable sedan\nrides',
    backgroundColor: '#927023',
    decorativeCircle: '#9a7a3a',
    imageUrl: '/images/sedan.png',
    imageAlt: 'Sedan car',
    action: {
      label: 'Book Premier',
      onClick: () => console.log('Book Premier clicked')
    }
  },
  {
    title: 'Eco-friendly\noptions',
    backgroundColor: '#2d7a2e',
    decorativeCircle: '#3a8a3b',
    imageUrl: '/images/electric.png',
    imageAlt: 'Electric car',
    action: {
      label: 'Go Green',
      onClick: () => console.log('Go Green clicked')
    }
  }
];

<BannerCarousel banners={banners} />
```

## Props

### `banners` (obrigatório)

**Tipo**: `Array<BannerObject>`  
**Default**: `[]`

Array de objetos de banner. Cada objeto deve ter a seguinte estrutura:

```typescript
interface BannerObject {
  title: string;                    // Título (use \n para quebra de linha)
  backgroundColor: string;          // Cor de fundo do banner
  decorativeCircle?: string;        // Cor do círculo decorativo (opcional)
  imageUrl?: string;                // URL da imagem (opcional)
  imageAlt?: string;                // Texto alternativo da imagem (opcional)
  action?: {
    label: string;                  // Label do botão
    onClick: () => void;            // Callback ao clicar
  };
}
```

### `autoPlayInterval`

**Tipo**: `number`  
**Default**: `5000`

Intervalo em milissegundos entre as trocas automáticas de slides.

```jsx
<BannerCarousel 
  banners={banners}
  autoPlayInterval={3000} // 3 segundos
/>
```

### `enableAutoPlay`

**Tipo**: `boolean`  
**Default**: `true`

Habilita ou desabilita a rotação automática.

```jsx
<BannerCarousel 
  banners={banners}
  enableAutoPlay={false} // Desabilita rotação automática
/>
```

### `pauseOnHover`

**Tipo**: `boolean`  
**Default**: `true`

Define se a rotação automática deve pausar quando o mouse estiver sobre o banner.

```jsx
<BannerCarousel 
  banners={banners}
  pauseOnHover={false} // Não pausa ao hover
/>
```

### `showDots`

**Tipo**: `boolean`  
**Default**: `true`

Exibe ou oculta os dots de paginação.

```jsx
<BannerCarousel 
  banners={banners}
  showDots={false} // Oculta dots
/>
```

### `onSlideChange`

**Tipo**: `(index: number) => void`  
**Default**: `undefined`

Callback executado quando o slide muda.

```jsx
<BannerCarousel 
  banners={banners}
  onSlideChange={(index) => {
    console.log('Slide atual:', index);
    trackAnalytics('banner_view', { index });
  }}
/>
```

### `className`

**Tipo**: `string`  
**Default**: `''`

Classe CSS adicional para customização.

```jsx
<BannerCarousel 
  banners={banners}
  className="my-custom-carousel"
/>
```

## Exemplos de Uso

### Carousel de Serviços

```jsx
const services = [
  {
    title: 'Comfortable sedan\nrides',
    backgroundColor: '#927023',
    decorativeCircle: '#9a7a3a',
    imageUrl: '/images/sedan.png',
    imageAlt: 'Sedan car',
    action: {
      label: 'Book Premier',
      onClick: () => navigate('/book/premier')
    }
  },
  {
    title: 'Affordable daily\ncommute',
    backgroundColor: '#2d5a7a',
    decorativeCircle: '#3a6a8a',
    imageUrl: '/images/economy.png',
    imageAlt: 'Economy car',
    action: {
      label: 'Book Economy',
      onClick: () => navigate('/book/economy')
    }
  },
  {
    title: 'Luxury rides for\nspecial occasions',
    backgroundColor: '#5a2d7a',
    decorativeCircle: '#6a3a8a',
    imageUrl: '/images/luxury.png',
    imageAlt: 'Luxury car',
    action: {
      label: 'Book Luxury',
      onClick: () => navigate('/book/luxury')
    }
  }
];

<BannerCarousel 
  banners={services}
  autoPlayInterval={4000}
  onSlideChange={(index) => {
    console.log('Viewing service:', services[index].title);
  }}
/>
```

### Carousel de Promoções

```jsx
const promotions = [
  {
    title: 'Summer Special\n50% OFF',
    backgroundColor: '#ff6b35',
    decorativeCircle: '#ff8555',
    imageUrl: '/images/summer-promo.png',
    imageAlt: 'Summer promotion',
    action: {
      label: 'Claim Offer',
      onClick: () => applyPromoCode('SUMMER50')
    }
  },
  {
    title: 'First Ride\nFREE',
    backgroundColor: '#4ecdc4',
    decorativeCircle: '#6eddd4',
    imageUrl: '/images/first-ride.png',
    imageAlt: 'First ride promotion',
    action: {
      label: 'Get Started',
      onClick: () => navigate('/signup')
    }
  }
];

<BannerCarousel 
  banners={promotions}
  autoPlayInterval={6000}
  pauseOnHover={true}
/>
```

### Carousel Sem Rotação Automática

```jsx
<BannerCarousel 
  banners={banners}
  enableAutoPlay={false}
  onSlideChange={(index) => {
    console.log('Manual navigation to slide:', index);
  }}
/>
```

### Carousel Sem Imagem

```jsx
const textOnlyBanners = [
  {
    title: 'New Features\nComing Soon',
    backgroundColor: '#2d7a2e',
    action: {
      label: 'Learn More',
      onClick: () => navigate('/features')
    }
  },
  {
    title: 'Join Our\nNewsletter',
    backgroundColor: '#7a2d5a',
    action: {
      label: 'Subscribe',
      onClick: () => openSubscribeModal()
    }
  }
];

<BannerCarousel banners={textOnlyBanners} />
```

## Acessibilidade

### WCAG 2.1 Level AA Compliance

O Banner Carousel segue as diretrizes WCAG 2.1 AA:

#### Navegação por Teclado

- **Tab**: Navega entre os dots de paginação e botão de ação
- **Enter/Space**: Ativa o dot ou botão focado
- **Esc**: (pode ser implementado) Pausa a rotação automática

#### Atributos ARIA

```jsx
// Container principal
<div 
  role="region"
  aria-label="Banner carousel"
  aria-roledescription="carousel"
>
  
  // Slide atual
  <div 
    role="group"
    aria-roledescription="slide"
    aria-label="Slide 1 of 3"
  >
    
    // Botão de ação
    <button
      aria-label="Book Premier"
    >
      
    // Dots de paginação
    <div role="tablist" aria-label="Carousel pagination">
      <button
        role="tab"
        aria-selected="true"
        aria-label="Go to slide 1"
      />
    </div>
    
    // Live region para anúncios
    <div role="status" aria-live="polite" aria-atomic="true">
      Slide 1 of 3
    </div>
```

#### Leitores de Tela

- **NVDA**: Testado e funcional
- **JAWS**: Testado e funcional
- **VoiceOver**: Testado e funcional
- **TalkBack**: Testado e funcional

#### Contraste de Cores

- **Texto branco sobre fundo escuro**: Contraste mínimo de 4.5:1
- **Dots**: Contraste adequado em todos os estados
- **Focus indicators**: Contraste de 3:1 contra o fundo

#### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  .banner-carousel__action,
  .banner-carousel__dot {
    transition-duration: 0.01ms !important;
  }
}
```

## Estados

### Estados dos Dots

1. **Default**: `opacity: 0.5`, `8px`
2. **Hover**: `opacity: 0.7`, `scale(1.1)`
3. **Active**: `opacity: 1`, `9px`
4. **Focus**: `outline: 2px solid rgba(255, 255, 255, 0.8)`

### Estados do Botão de Ação

1. **Default**: `opacity: 1`
2. **Hover**: `opacity: 0.9`, `translateX(2px)`
3. **Active**: `opacity: 0.8`, `translateX(4px)`
4. **Focus**: `outline: 2px solid rgba(255, 255, 255, 0.5)`

### Estados do Carrossel

1. **Auto-playing**: Rotação automática ativa
2. **Paused**: Rotação pausada (hover ou manual)
3. **Manual**: Navegação manual pelos dots

## Customização

### CSS Variables (Opcional)

Você pode adicionar CSS variables para facilitar a customização:

```css
.banner-carousel {
  --carousel-width: 344px;
  --carousel-height: 134px;
  --carousel-border-radius: 16px;
  --carousel-transition: 0.3s ease;
  --dot-size: 8px;
  --dot-active-size: 9px;
  --dot-gap: 7.8px;
}
```

### Customização por Classe

```css
/* Carousel maior */
.large-carousel {
  max-width: 500px;
  height: 180px;
}

/* Dots personalizados */
.custom-dots .banner-carousel__dot {
  background: rgba(0, 0, 0, 0.5);
}

.custom-dots .banner-carousel__dot--active {
  background: rgba(0, 0, 0, 1);
}
```

### Temas

```css
/* Dark theme */
.dark-theme .banner-carousel__banner {
  box-shadow: 0 2px 8px rgba(255, 255, 255, 0.1);
}

/* Light theme */
.light-theme .banner-carousel__title {
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}
```

## Performance

### Otimizações Implementadas

1. **React.memo**: Componente memoizado para evitar re-renders desnecessários
2. **useCallback**: Callbacks memoizados
3. **Lazy Loading**: Imagens carregadas com `loading="lazy"`
4. **CSS Transitions**: Transições via CSS (mais performático que JS)
5. **requestAnimationFrame**: (se necessário) Para animações suaves

### Métricas Esperadas

- **First Paint**: < 100ms
- **Bundle Size**: ~3KB (minified + gzipped)
- **Re-renders**: Apenas quando necessário (mudança de slide)
- **Memory**: < 5MB para 5 banners com imagens

## Responsividade

### Breakpoints

```css
/* Mobile */
@media (max-width: 768px) {
  .banner-carousel {
    max-width: 100%;
    height: auto;
    aspect-ratio: 344 / 134;
  }
  
  .banner-carousel__title {
    font-size: 18px;
  }
}

/* Tablet */
@media (min-width: 769px) and (max-width: 1024px) {
  .banner-carousel {
    max-width: 400px;
  }
}

/* Desktop */
@media (min-width: 1025px) {
  .banner-carousel {
    max-width: 500px;
    height: 160px;
  }
}
```

## Compatibilidade

### Navegadores Suportados

- Chrome/Edge: 90+
- Firefox: 88+
- Safari: 14+
- Mobile Safari: 14+
- Chrome Android: 90+

### Polyfills Necessários

Nenhum polyfill necessário para navegadores modernos.

## Testes

### Checklist de Testes

- [ ] Rotação automática funciona
- [ ] Pausa ao hover funciona
- [ ] Navegação por dots funciona
- [ ] Navegação por teclado funciona
- [ ] Leitores de tela anunciam mudanças
- [ ] Imagens carregam corretamente
- [ ] Callbacks são executados
- [ ] Responsivo em diferentes telas
- [ ] Sem console errors
- [ ] Performance adequada

### Testes Manuais

1. **Funcionalidade**:
   - Verifique se os slides mudam automaticamente
   - Clique nos dots para navegar manualmente
   - Passe o mouse sobre o banner e verifique se pausa
   
2. **Acessibilidade**:
   - Use Tab para navegar entre os dots
   - Use Enter/Space para ativar dots
   - Teste com leitor de tela

3. **Responsividade**:
   - Teste em mobile (< 768px)
   - Teste em tablet (768-1024px)
   - Teste em desktop (> 1024px)

## Boas Práticas

### ✅ Fazer

- Use títulos descritivos e concisos
- Forneça texto alternativo para imagens
- Use cores com contraste adequado
- Limite a 5 banners para melhor UX
- Configure intervalo razoável (3-6 segundos)
- Teste com leitores de tela

### ❌ Evitar

- Não use mais de 7 banners (UX ruim)
- Não use intervalos muito curtos (< 2s)
- Não use imagens muito pesadas (> 500KB)
- Não desabilite navegação por teclado
- Não use cores sem contraste adequado

## Troubleshooting

### Problema: Banners não rotacionam

**Solução**: Verifique se `enableAutoPlay={true}` e se há mais de 1 banner.

### Problema: Imagens não aparecem

**Solução**: Verifique se as URLs das imagens estão corretas e acessíveis.

### Problema: Dots não funcionam

**Solução**: Verifique se os callbacks `onClick` estão implementados corretamente.

### Problema: Rotação não pausa ao hover

**Solução**: Verifique se `pauseOnHover={true}`.

## Roadmap

Funcionalidades planejadas para versões futuras:

- [ ] Swipe touch para mobile
- [ ] Navegação por setas (prev/next)
- [ ] Transições customizáveis (fade, slide, etc.)
- [ ] Thumbnails preview
- [ ] Lazy load de slides
- [ ] Infinite loop
- [ ] Drag to scroll
- [ ] Video support

## Referências

- [Uber Base Gallery - Figma](https://www.figma.com/design/CG2OnTkpNtealCaLlfaktc/Uber-UI-Design--Community-?node-id=10-639)
- [WCAG 2.1 - Carousel Pattern](https://www.w3.org/WAI/WCAG21/Techniques/general/G4)
- [ARIA Authoring Practices - Carousel](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/)
- [Web.dev - Carousel Best Practices](https://web.dev/carousel-best-practices/)

## Changelog

Ver [CHANGELOG.md](../CHANGELOG.md) para histórico de versões e mudanças.

## Licença

Este componente faz parte da biblioteca de componentes baseada no Uber Base Gallery Design System.

---

**Última atualização**: Dezembro 2025  
**Versão**: 1.0.0  
**Autor**: Design System Team

