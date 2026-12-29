# Sabor e Mar: landing page

Next.js (App Router), TypeScript, Tailwind v4, GSAP + ScrollTrigger, Lenis.

## Regra de animação

**Toda animação usa Lenis no scroll e GSAP no movimento.**

- Sem `transition-*` ou `animate-*` do Tailwind, `@keyframes`, Framer Motion ou `scroll-behavior: smooth`.
- Há uma única instância do Lenis, em `components/SmoothScroll.tsx`, movida pelo ticker do GSAP. Não crie outra nem outro `requestAnimationFrame`.
- Importe GSAP, ScrollTrigger e useGSAP somente de `@/lib/gsap`.
- Animações ficam dentro de `useGSAP` com `scope`, para a limpeza ser automática.

## Tempo e curva

- Entrada de elementos: `ease: "power3.out"`, `stagger: 0.2`, em tempo real. Nunca com `scrub`, que transformaria os 0,2 s em distância.
- Câmera (foto, enquadramento, profundidade): sempre com `scrub`.
- Câmera e entrada nunca animam a mesma propriedade no mesmo elemento. Use um elemento pai para a câmera.
- Anime só `transform` e opacidade (`autoAlpha`).

## Acessibilidade

- `prefers-reduced-motion`: sem Lenis, sem pin, vídeo pausado, todo o conteúdo visível.
- `data-anima` esconde o elemento até o GSAP assumir. Todo elemento com esse atributo precisa ser revelado com `autoAlpha: 1`.
- A variante `parado:` do Tailwind cobre movimento reduzido e JavaScript desligado.

## Conteúdo

- Textos em português do Brasil. Não invente pratos, preços, prêmios ou depoimentos.

## Comandos

`npm run dev`, `npm run build`, `npm run typecheck`
