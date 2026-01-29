# Media Card Component

## Visão Geral

O **Media Card** é um componente de card especializado para exibir conteúdo de mídia (vídeos, áudios ou imagens interativas) com um botão de play centralizado sobre a mídia. É ideal para apresentar conteúdo audiovisual de forma destacada e convidativa.

## Referência do Figma

- **Component**: Card / Isolated / Media middle / Enabled
- **Node ID**: 22326:207978
- **Figma URL**: [Uber Base Gallery](https://www.figma.com/design/Nvkcrc7Tz7xoGp2GQ72MPY/Uber-%E2%9D%96-Base-Gallery?node-id=20615-358441)

## Anatomia do Componente

O Media Card é composto por:

1. **Container**: Card principal com borda e cantos arredondados
2. **Header**: 
   - **Heading**: Título principal (à esquerda)
   - **Trailing Artwork**: Ícone/badge decorativo (canto superior direito)
3. **Content Leading**: Área com heading e paragraph
4. **Media Area**: 
   - **Background Image**: Imagem/vídeo de fundo
   - **Play Button**: Botão circular com ícone de play sobreposto
5. **Action Button**: Botão de ação na parte inferior
6. **Spacers**: Espaçamentos internos consistentes

```
┌─────────────────────────────────┐
│  Heading              [artwork] │
│  Paragraph                      │
│                                 │
│  ┌──────────────────────────┐  │
│  │                          │  │
│  │         [  ▶  ]          │  │ ← Media + Play Button
│  │                          │  │
│  └──────────────────────────┘  │
│                                 │
│        [   Button   ]           │
└─────────────────────────────────┘
```

## Uso

### Importação

```javascript
import MediaCard from './components/MediaCard';
import './components/MediaCard.css';
```

### Exemplo Básico

```jsx
<MediaCard
  heading="Watch Tutorial"
  paragraph="Learn how to use our app in 5 minutes"
  buttonLabel="Start Learning"
  mediaUrl="https://example.com/thumbnail.jpg"
  trailingArtworkUrl="https://example.com/badge.png"
  onPlayClick={() => console.log('Play clicked')}
  onButtonClick={() => console.log('Button clicked')}
/>
```

### Exemplo com Loading

```jsx
<MediaCard
  heading="Loading Content"
  paragraph="Please wait..."
  buttonLabel="Watch Now"
  isLoading={true}
  minLoadingTime={2000}
/>
```

### Exemplo Desabilitado

```jsx
<MediaCard
  heading="Premium Content"
  paragraph="Upgrade to access this video"
  buttonLabel="Upgrade Now"
  mediaUrl="https://example.com/premium-content.jpg"
  disabled={true}
/>
```

## Props

| Prop | Tipo | Default | Descrição |
|------|------|---------|-----------|
| `heading` | `string` | `'Heading'` | Título principal do card |
| `paragraph` | `string` | `'Paragraph'` | Texto descritivo abaixo do título |
| `buttonLabel` | `string` | `'Button'` | Texto do botão de ação |
| `mediaUrl` | `string` | `''` | URL da imagem/vídeo de fundo |
| `trailingArtworkUrl` | `string` | `''` | URL do ícone/badge no canto superior direito |
| `onPlayClick` | `function` | `undefined` | Callback quando o botão de play é clicado |
| `onButtonClick` | `function` | `undefined` | Callback quando o botão de ação é clicado |
| `isLoading` | `boolean` | `false` | Mostra estado de carregamento com skeleton |
| `minLoadingTime` | `number` | `2000` | Tempo mínimo (ms) de exibição do loading |
| `disabled` | `boolean` | `false` | Desabilita interações e reduz opacidade |
| `className` | `string` | `''` | Classes CSS adicionais |

## Estados

### 1. Default (Enabled)

Estado padrão quando o card está habilitado e pronto para interação.

```jsx
<MediaCard
  heading="Featured Video"
  paragraph="Watch our latest tutorial"
  buttonLabel="Watch Now"
  mediaUrl="https://example.com/video-thumbnail.jpg"
/>
```

### 2. Hover

- **Play Button**: Aumenta ligeiramente de tamanho (scale 1.05) e reduz opacidade (0.9)
- **Action Button**: Reduz opacidade para 0.9

### 3. Active (Pressed)

- **Play Button**: Reduz tamanho (scale 0.95) e opacidade (0.8)
- **Action Button**: Reduz opacidade para 0.8

### 4. Focus

- **Play Button**: Mostra outline roxo (#6200ea) de 2px ao redor
- **Action Button**: Mostra outline roxo (#6200ea) de 2px ao redor

### 5. Loading

Mostra skeleton animado com shimmer effect enquanto o conteúdo está carregando.

```jsx
<MediaCard
  heading="Loading..."
  paragraph="Please wait"
  buttonLabel="Wait"
  isLoading={true}
/>
```

### 6. Disabled

Card desabilitado com opacidade reduzida (0.6) e sem interações.

```jsx
<MediaCard
  heading="Premium Feature"
  paragraph="Available for premium users only"
  buttonLabel="Upgrade"
  disabled={true}
/>
```

## Casos de Uso

### 1. Tutorial/Onboarding

```jsx
<MediaCard
  heading="How to Book a Ride"
  paragraph="Watch this quick tutorial to get started"
  buttonLabel="Watch Tutorial"
  mediaUrl="tutorial-thumbnail.jpg"
  trailingArtworkUrl="tutorial-badge.svg"
  onPlayClick={() => openVideoPlayer('tutorial-1')}
  onButtonClick={() => startTutorial()}
/>
```

### 2. Promoção de Conteúdo

```jsx
<MediaCard
  heading="New Features Announced"
  paragraph="See what's new in our latest update"
  buttonLabel="Learn More"
  mediaUrl="announcement-thumbnail.jpg"
  trailingArtworkUrl="new-badge.svg"
  onPlayClick={() => playVideo('announcement')}
  onButtonClick={() => navigate('/whats-new')}
/>
```

### 3. Podcast/Audio

```jsx
<MediaCard
  heading="Tech Talk Episode 5"
  paragraph="Discussing the future of transportation"
  buttonLabel="View Episode"
  mediaUrl="podcast-cover.jpg"
  trailingArtworkUrl="podcast-badge.svg"
  onPlayClick={() => playAudio('episode-5')}
  onButtonClick={() => navigate('/podcast/5')}
/>
```

### 4. Webinar/Live Event

```jsx
<MediaCard
  heading="Live Webinar Tomorrow"
  paragraph="Join us for an exclusive Q&A session"
  buttonLabel="Register Now"
  mediaUrl="webinar-thumbnail.jpg"
  trailingArtworkUrl="live-badge.svg"
  onPlayClick={() => previewWebinar()}
  onButtonClick={() => registerForWebinar()}
/>
```

## Design Tokens

### Cores

```css
/* Background */
--background-primary: #ffffff;
--background-tertiary: #e8e8e8;

/* Border */
--border-opaque: #e2e2e2;

/* Content */
--content-primary: #000000;

/* Focus (custom) */
--focus-color: #6200ea;
```

### Tipografia

```css
/* Heading */
--heading-small-family: 'Uber Move', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
--heading-small-weight: 700;
--heading-small-size: 24px;
--heading-small-line-height: 32px;

/* Paragraph */
--paragraph-medium-family: 'Uber Move Text', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
--paragraph-medium-weight: 400;
--paragraph-medium-size: 16px;
--paragraph-medium-line-height: 24px;

/* Button Label */
--label-medium-family: 'Uber Move Text', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
--label-medium-weight: 500;
--label-medium-size: 16px;
--label-medium-line-height: 20px;
```

### Espaçamentos

```css
--spacing-small: 12px;
--spacing-medium: 16px;
--spacing-content-padding: 16px;
```

### Dimensões

```css
--card-width: 375px;
--card-border-radius: 12px;
--media-height: 216px;
--play-button-size: 56px;
--trailing-artwork-size: 56px;
--button-min-width: 72px;
```

## Acessibilidade

### ARIA Attributes

```jsx
<div 
  role="article"
  aria-label="Media card: Watch Tutorial"
  aria-busy="true" // quando isLoading={true}
>
  {/* ... */}
</div>

<button
  aria-label="Play media"
  disabled={disabled}
>
  {/* Play icon */}
</button>

<button
  aria-label="Watch Now"
>
  {/* Button label */}
</button>
```

### Navegação por Teclado

- **Tab**: Navega entre os botões (Play e Action)
- **Enter/Space**: Ativa o botão focado
- **Shift + Tab**: Navega para trás

### Leitores de Tela

- Card identificado como "article" com label descritivo
- Botões têm labels claros e descritivos
- Estado de loading é anunciado (aria-busy)
- Imagens decorativas têm `alt=""` e `aria-hidden="true"`

### Contraste

- Texto sobre fundo branco: #000000 sobre #ffffff (21:1) ✅
- Ícones: #000000 sobre #e8e8e8 (12.63:1) ✅
- Todos os contrastes atendem WCAG 2.1 Level AA

### Motion Reduce

```css
@media (prefers-reduced-motion: reduce) {
  .media-card *,
  .media-card *::before,
  .media-card *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Performance

### Otimizações

1. **Lazy Loading**: Imagens usam `loading="lazy"`
2. **Loading State**: Skeleton evita layout shift
3. **Min Loading Time**: Previne flicker em carregamentos rápidos
4. **Transições CSS**: Hardware accelerated para animações suaves

### Exemplo de Otimização

```jsx
<MediaCard
  heading="HD Video Content"
  paragraph="High quality streaming"
  buttonLabel="Play Video"
  mediaUrl="https://cdn.example.com/video-thumb.jpg"
  isLoading={true}
  minLoadingTime={1500} // Tempo mínimo para evitar flicker
  onPlayClick={() => loadAndPlayVideo()}
/>
```

## Responsividade

```css
/* Mobile */
@media (max-width: 400px) {
  .media-card {
    width: 100%;
    max-width: 375px;
  }
}
```

O componente mantém largura fixa de 375px em telas maiores e se adapta à largura disponível em telas menores.

## Variações e Customização

### Card com Trailing Artwork Customizado

```jsx
<MediaCard
  heading="Premium Content"
  paragraph="Exclusive for members"
  buttonLabel="Unlock Now"
  mediaUrl="premium-video.jpg"
  trailingArtworkUrl="https://example.com/premium-badge.svg"
/>
```

### Card sem Trailing Artwork

```jsx
<MediaCard
  heading="Standard Video"
  paragraph="Available for all users"
  buttonLabel="Watch"
  mediaUrl="standard-video.jpg"
  // trailingArtworkUrl não fornecido
/>
```

### Card com Ações Customizadas

```jsx
<MediaCard
  heading="Interactive Demo"
  paragraph="Try our new features"
  buttonLabel="Start Demo"
  mediaUrl="demo-thumbnail.jpg"
  onPlayClick={() => {
    analytics.track('demo_preview_played');
    openDemoPlayer();
  }}
  onButtonClick={() => {
    analytics.track('demo_started');
    startInteractiveDemo();
  }}
/>
```

## Boas Práticas

### ✅ Fazer

- Use textos descritivos e concisos no heading e paragraph
- Forneça URLs de imagens otimizadas e responsivas
- Implemente callbacks para play e button clicks
- Use o estado de loading durante carregamento de dados
- Forneça trailing artwork relevante ao conteúdo
- Use labels claros e acionáveis nos botões

### ❌ Evitar

- Não use textos muito longos que quebrem o layout
- Não omita os callbacks se espera interações
- Não use imagens muito pesadas (otimize para web)
- Não desabilite o card sem fornecer feedback visual adequado
- Não use trailing artwork irrelevante ao conteúdo
- Não use labels genéricas como "Click here"

## Exemplos Completos

### Exemplo 1: Vídeo Tutorial

```jsx
function TutorialCard() {
  const [isLoading, setIsLoading] = React.useState(true);
  
  React.useEffect(() => {
    // Simula carregamento de dados
    setTimeout(() => setIsLoading(false), 2000);
  }, []);
  
  const handlePlay = () => {
    console.log('Opening video player...');
    // Abrir player de vídeo
  };
  
  const handleCTA = () => {
    console.log('Navigating to tutorial page...');
    // Navegar para página de tutorial
  };
  
  return (
    <MediaCard
      heading="Get Started in 5 Minutes"
      paragraph="Watch our quick start guide to learn the basics"
      buttonLabel="View Full Tutorial"
      mediaUrl="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
      trailingArtworkUrl="https://www.figma.com/api/mcp/asset/283077bf-91d6-4e45-a0bf-981c77e31ef9"
      onPlayClick={handlePlay}
      onButtonClick={handleCTA}
      isLoading={isLoading}
      minLoadingTime={2000}
    />
  );
}
```

### Exemplo 2: Podcast Episode

```jsx
function PodcastCard({ episode }) {
  return (
    <MediaCard
      heading={episode.title}
      paragraph={`Episode ${episode.number} - ${episode.duration}`}
      buttonLabel="View Details"
      mediaUrl={episode.coverImage}
      trailingArtworkUrl={episode.categoryBadge}
      onPlayClick={() => playPodcast(episode.id)}
      onButtonClick={() => navigateToEpisode(episode.id)}
    />
  );
}
```

### Exemplo 3: Live Event

```jsx
function LiveEventCard({ event, isRegistered }) {
  return (
    <MediaCard
      heading={event.title}
      paragraph={`${event.date} at ${event.time}`}
      buttonLabel={isRegistered ? "Join Live" : "Register Now"}
      mediaUrl={event.thumbnail}
      trailingArtworkUrl="live-badge.svg"
      onPlayClick={() => previewEvent(event.id)}
      onButtonClick={() => 
        isRegistered ? joinEvent(event.id) : registerForEvent(event.id)
      }
      disabled={!event.isAvailable}
    />
  );
}
```

## Troubleshooting

### Problema: Imagem não aparece

**Solução**: Verifique se a URL da imagem está correta e acessível.

```jsx
// ❌ URL inválida
<MediaCard mediaUrl="" />

// ✅ URL válida
<MediaCard mediaUrl="https://example.com/image.jpg" />
```

### Problema: Botão de play não funciona

**Solução**: Certifique-se de que o callback `onPlayClick` está definido.

```jsx
// ❌ Sem callback
<MediaCard />

// ✅ Com callback
<MediaCard onPlayClick={() => console.log('Play clicked')} />
```

### Problema: Loading não desaparece

**Solução**: Certifique-se de controlar o estado `isLoading` adequadamente.

```jsx
// ✅ Controlando loading state
const [isLoading, setIsLoading] = React.useState(true);

React.useEffect(() => {
  fetchData().then(() => setIsLoading(false));
}, []);

<MediaCard isLoading={isLoading} />
```

## Changelog

### v1.0.0 - 2024-11-27

- ✨ Versão inicial do componente
- ✅ Suporte a estados: enabled, hover, active, focus, loading, disabled
- ✅ Acessibilidade completa (WCAG 2.1 Level AA)
- ✅ Suporte a trailing artwork
- ✅ Loading state com skeleton
- ✅ Callbacks para play e button clicks
- ✅ Navegação por teclado
- ✅ Suporte a motion reduce
- ✅ Documentação completa

## Recursos Relacionados

- [Button Component](./button.md)
- [Card Component](./card.md)
- [Message Card Component](./message-card.md)
- [Accessibility Guidelines](./accessibility.md)
- [Uber Base Gallery - Figma](https://www.figma.com/design/Nvkcrc7Tz7xoGp2GQ72MPY/Uber-%E2%9D%96-Base-Gallery)

