# make-component

Write your command content here.

This command will be available in chat with /make-component

## Comando: `/make-component`

### Objetivo

Gerar um novo componente React seguindo **todos os padrões do design system Base Gallery** e as regras de código, documentação, acessibilidade, performance e nomenclatura do projeto.

---

### Passos para criação de um novo componente

1. **Crie a Estrutura de Arquivos:**
   - `src/components/ComponentName.jsx` &rarr; componente React
   - `src/components/ComponentName.css` &rarr; estilos do componente
   - `guidelines/component-name.md` &rarr; documentação completa

2. **Nomeação:**
   - Use **PascalCase** para o nome do componente (ex: `Button`, `TextInput`)
   - Veja as regras completas em [`naming.md`](../rules/naming.md)

3. **Base do Componente:**
   - Sempre utilize componente funcional com arrow function e destructuring das props
   - Defina **defaults para todas as props opcionais** e adote validação simples quando aplicável
   - Exemplo:
     ```jsx
     const Button = ({
       label = 'Label',
       onClick,
       disabled = false,
       className = '',
       ...props
     }) => {
       return (
         <button
           type="button"
           className={`button ${className}`}
           onClick={onClick}
           disabled={disabled}
           aria-label={label}
           data-name="Button"
           data-node-id="..."
           {...props}
         >
           {label}
         </button>
       );
     };

     export default Button;
     ```

4. **Estilização (CSS):**
   - Respeite os tokens e padrões definidos no design system e em [`ui.md`](../rules/ui.md)
   - Ordene as regras CSS conforme recomendado: layout &rarr; box model &rarr; visual &rarr; tipografia &rarr; miscelânea

5. **Acessibilidade:**
   - Sempre use elementos semânticos adequados (`button`, `input`, etc)
   - Adicione ARIA e atributos relevantes somente quando necessário (ex: `aria-label`, `aria-pressed`, `aria-invalid`)
   - Garanta navegação por teclado, foco visual e contraste mínimo de acordo com WCAG 2.1 AA
   - Marque sempre com `data-name` e `data-node-id` do Figma

6. **Documentação** (em `/guidelines/component-name.md`):
   - Visão geral, referência Figma, especificações visuais, props, exemplos de uso
   - Checklist de estados obrigatórios: default, hover, active, focus, disabled, error, loading (quando aplicável)
   - Siga template similar ao dos arquivos já existentes ([exemplo](../guidelines/button.md), [exemplo](../guidelines/text-input.md))

7. **Checklist antes de finalizar:**
   - [ ] Design corresponde ao Figma e tokens definidos
   - [ ] Segue padrões de código e nomenclatura
   - [ ] Props documentadas e tipadas
   - [ ] 100% acessível e navegável via teclado
   - [ ] Todos os estados visuais previstos implementados
   - [ ] Documentação completa e exemplos práticos
   - [ ] Performance otimizada (uso de React.memo, useCallback, etc se necessário)
   - [ ] Sem warnings/lints e código formatado

---

### Recursos:

- [`coding.mdc`](../rules/coding.mdc) — padrões de JS/React/CSS
- [`ui.md`](../rules/ui.md) — tokens e especificações do design system
- [`naming.md`](../rules/naming.md) — convenções de nomes
- [`guidelines.mdc`](../rules/guidelines.mdc) — princípios gerais e checklist completo
- [`seo.md`](../rules/seo.md) — boas práticas de HTML/SEO

---

### Exemplo de comando para iniciar:

```
/make-component Button
```

> O comando irá gerar:
> - O componente React base (`Button.jsx`)
> - O CSS padrão seguindo tokens
> - Um guideline inicial em `/guidelines/button.md`
> - Checklist de acessibilidade e states padrão para revisão

**Lembre-se:** Sempre ajuste para refletir as regras e design mais recentes; revise o checklist antes de commitar!


8. **Exemplo funcional**  
   - Sempre adicione um exemplo funcional do componente criado ao final do arquivo `@index.html`, garantindo que demonstre os principais usos e estados (ex: props principais, interação, estados visuais). Siga os padrões de acessibilidade e estilização descritos nas regras do projeto.

   - O exemplo deve ser claro, autocontido e utilizar valores padrão e variações relevantes.  

   - Consulte outros exemplos em `@index.html` para seguir a estrutura e estilos de demonstração.

