# SEO - Meta Tags, Microdata e Sitemap

## Visão Geral

Este documento estabelece as diretrizes para SEO, meta tags, microdata, sitemap e otimizações de busca para o projeto.

## Meta Tags Essenciais

### HTML Base

```html
<!DOCTYPE html>
<html lang="pt-BR"> <!-- ou "en" para inglês -->
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  
  <!-- Título -->
  <title>Uber Base Gallery - Component Library</title>
  
  <!-- Descrição -->
  <meta name="description" content="Biblioteca de componentes React baseada no Uber Base Gallery design system. Componentes acessíveis, responsivos e seguindo as melhores práticas.">
  
  <!-- Keywords (opcional, menos importante hoje) -->
  <meta name="keywords" content="react, components, design system, uber, ui library, accessibility">
  
  <!-- Autor -->
  <meta name="author" content="Your Name">
  
  <!-- Robots -->
  <meta name="robots" content="index, follow">
  <!-- ou para páginas específicas: -->
  <!-- <meta name="robots" content="noindex, nofollow"> -->
</head>
```

### Open Graph (Facebook, LinkedIn, etc.)

```html
<!-- Open Graph / Facebook -->
<meta property="og:type" content="website">
<meta property="og:url" content="https://your-domain.com/">
<meta property="og:title" content="Uber Base Gallery - Component Library">
<meta property="og:description" content="Biblioteca de componentes React baseada no Uber Base Gallery design system.">
<meta property="og:image" content="https://your-domain.com/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="pt_BR">
```

### Twitter Card

```html
<!-- Twitter -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:url" content="https://your-domain.com/">
<meta name="twitter:title" content="Uber Base Gallery - Component Library">
<meta name="twitter:description" content="Biblioteca de componentes React baseada no Uber Base Gallery design system.">
<meta name="twitter:image" content="https://your-domain.com/twitter-image.jpg">
<!-- Se tiver conta Twitter: -->
<!-- <meta name="twitter:site" content="@yourusername"> -->
<!-- <meta name="twitter:creator" content="@yourusername"> -->
```

### Meta Tags Adicionais

```html
<!-- Theme Color (mobile browsers) -->
<meta name="theme-color" content="#000000">

<!-- Apple Touch Icon -->
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">

<!-- Favicon -->
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">

<!-- Canonical URL -->
<link rel="canonical" href="https://your-domain.com/current-page">

<!-- Alternate Languages (se houver) -->
<link rel="alternate" hreflang="en" href="https://your-domain.com/en/">
<link rel="alternate" hreflang="pt" href="https://your-domain.com/pt/">
<link rel="alternate" hreflang="x-default" href="https://your-domain.com/">
```

## Estrutura Semântica HTML

### Headings Hierarchy

```html
<!-- ✅ BOM: Hierarquia correta -->
<h1>Uber Base Gallery - Component Library</h1>
  <h2>Components</h2>
    <h3>Button Component</h3>
    <h3>Text Input Component</h3>
  <h2>Documentation</h2>
    <h3>Getting Started</h3>
    <h3>API Reference</h3>

<!-- ❌ EVITAR: Pular níveis -->
<h1>Title</h1>
  <h3>Subtitle</h3> <!-- ❌ Pulou h2 -->
```

### Elementos Semânticos

```html
<!-- ✅ BOM: HTML semântico -->
<header>
  <nav>
    <ul>
      <li><a href="/">Home</a></li>
      <li><a href="/components">Components</a></li>
    </ul>
  </nav>
</header>

<main>
  <article>
    <h1>Component Name</h1>
    <section>
      <h2>Usage</h2>
      <p>Content...</p>
    </section>
  </article>
</main>

<footer>
  <p>Copyright © 2024</p>
</footer>
```

## Microdata / Schema.org

### Organization Schema

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Uber Base Gallery Component Library",
  "url": "https://your-domain.com",
  "logo": "https://your-domain.com/logo.png",
  "description": "Biblioteca de componentes React baseada no Uber Base Gallery design system"
}
</script>
```

### SoftwareApplication Schema

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Uber Base Gallery Component Library",
  "applicationCategory": "WebApplication",
  "operatingSystem": "Web",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  },
  "description": "Biblioteca de componentes React acessíveis e responsivos"
}
</script>
```

### BreadcrumbList Schema

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://your-domain.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Components",
      "item": "https://your-domain.com/components"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Button",
      "item": "https://your-domain.com/components/button"
    }
  ]
}
</script>
```

### Article Schema (para documentação)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Button Component Documentation",
  "author": {
    "@type": "Person",
    "name": "Your Name"
  },
  "datePublished": "2024-01-15",
  "dateModified": "2024-01-20",
  "description": "Complete documentation for the Button component"
}
</script>
```

## Sitemap.xml

### Estrutura Básica

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://your-domain.com/</loc>
    <lastmod>2024-01-20</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://your-domain.com/components</loc>
    <lastmod>2024-01-20</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://your-domain.com/components/button</loc>
    <lastmod>2024-01-20</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
</urlset>
```

### robots.txt

```
# robots.txt
User-agent: *
Allow: /

# Sitemap
Sitemap: https://your-domain.com/sitemap.xml

# Bloquear diretórios específicos (se necessário)
Disallow: /admin/
Disallow: /private/
```

## Otimizações de Performance

### Lazy Loading de Imagens

```html
<!-- ✅ BOM: Lazy loading nativo -->
<img 
  src="image.jpg" 
  alt="Description" 
  loading="lazy"
  decoding="async"
>

<!-- ✅ BOM: Picture element para responsividade -->
<picture>
  <source media="(max-width: 768px)" srcset="image-mobile.jpg">
  <source media="(min-width: 769px)" srcset="image-desktop.jpg">
  <img src="image.jpg" alt="Description" loading="lazy">
</picture>
```

### Preload de Recursos Críticos

```html
<!-- ✅ BOM: Preload de recursos críticos -->
<link rel="preload" href="/fonts/uber-move-text.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/critical.css" as="style">
<link rel="preload" href="/critical.js" as="script">
```

### Preconnect para Domínios Externos

```html
<!-- ✅ BOM: Preconnect para recursos externos -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://api.example.com">
```

## Acessibilidade e SEO

### Alt Text para Imagens

```html
<!-- ✅ BOM: Alt text descritivo -->
<img src="button-component.jpg" alt="Button component example showing different states">

<!-- ❌ EVITAR: Alt text genérico ou vazio (a menos que seja decorativo) -->
<img src="button.jpg" alt="image">
<img src="decorative.jpg" alt=""> <!-- OK se for puramente decorativo -->
```

### Links Descritivos

```html
<!-- ✅ BOM: Texto de link descritivo -->
<a href="/components/button">Button Component Documentation</a>

<!-- ❌ EVITAR: Texto genérico -->
<a href="/components/button">Click here</a>
<a href="/components/button">Read more</a>
```

### Títulos de Página

```html
<!-- ✅ BOM: Títulos únicos e descritivos -->
<title>Button Component - Uber Base Gallery</title>
<title>Text Input Component - Uber Base Gallery</title>

<!-- ❌ EVITAR: Títulos genéricos ou duplicados -->
<title>Component</title>
<title>Page</title>
```

## Estrutura de URLs

### URLs Amigáveis

```
✅ BOM:
https://your-domain.com/components/button
https://your-domain.com/components/text-input
https://your-domain.com/documentation/getting-started

❌ EVITAR:
https://your-domain.com/page?id=123
https://your-domain.com/component.php?name=button
```

## Checklist SEO

Antes de publicar:

- [ ] Meta tags essenciais presentes (title, description, viewport)
- [ ] Open Graph tags configuradas
- [ ] Twitter Card configurado
- [ ] Favicon e apple-touch-icon configurados
- [ ] Canonical URL definida
- [ ] HTML semântico (header, nav, main, article, section, footer)
- [ ] Hierarquia de headings correta (h1 → h2 → h3)
- [ ] Alt text em todas as imagens
- [ ] Links descritivos (não "click here")
- [ ] URLs amigáveis
- [ ] Sitemap.xml criado e atualizado
- [ ] robots.txt configurado
- [ ] Schema.org markup (quando aplicável)
- [ ] Performance otimizada (lazy loading, preload)
- [ ] Mobile-friendly (viewport, responsive design)

## Ferramentas de Validação

### Ferramentas Recomendadas

- [Google Search Console](https://search.google.com/search-console)
- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [Schema.org Validator](https://validator.schema.org/)
- [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
- [Twitter Card Validator](https://cards-dev.twitter.com/validator)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [PageSpeed Insights](https://pagespeed.web.dev/)

## Referências

- [Google SEO Starter Guide](https://developers.google.com/search/docs/beginner/seo-starter-guide)
- [Schema.org Documentation](https://schema.org/)
- [Open Graph Protocol](https://ogp.me/)
- [Twitter Cards Documentation](https://developer.twitter.com/en/docs/twitter-for-websites/cards/overview/abouts-cards)
- [Web.dev SEO](https://web.dev/learn/seo/)

