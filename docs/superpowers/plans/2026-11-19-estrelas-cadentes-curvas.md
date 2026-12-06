# Estrelas Cadentes Curvas Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Exibir uma estrela cadente curvada, suave e descendente a cada 3–5 segundos.

**Architecture:** Remover a camada atual baseada em elementos DOM e concentrar estrelas estáticas e cadente no `#starfield-canvas`. A cadente terá estado único, percurso quadrático Bézier e será redesenhada apenas durante sua vida.

**Tech Stack:** HTML, CSS, JavaScript Canvas 2D.

**Spec:** `docs/superpowers/specs/2026-11-19-estrelas-cadentes-design.md`

## Global Constraints

- Carregamento do fundo permanece após `window.load`.
- Sem dependências externas.
- Trajetória sempre inicia no topo e sai por baixo.
- Uma cadente ativa por vez.
- Intervalo aleatório de 3–5 segundos.
- Respeitar `prefers-reduced-motion`.

## Review Focus

- Viewport redimensionado durante trajetória deve manter canvas válido.
- `prefers-reduced-motion: reduce` não deve criar cadentes.
- A cadente nunca deve iniciar abaixo da viewport.
- A cadente deve remover seu estado ao fim da animação.
- O HTML deve manter validação estrutural do verificador local.

---

### Task 1: Substituir motor de cadente

**Files:**
- Modify: `index.html:3587-3890`
- Test: `D:\Temp\opencode\verify-iti.mjs`

**Interfaces:**
- Consumes: `initStarfield()`, `canvas`, `ctx`.
- Produces: `spawnShootingStar()`, `updateShootingStar(now)`, `drawShootingStar()`.

- [ ] **Step 1: Estender verificação estrutural**

Adicionar verificações para `spawnShootingStar`, `quadraticCurveTo` e ausência de `createShootingStarsCSS`.

- [ ] **Step 2: Rodar verificação para confirmar falha**

Run: `node D:\Temp\opencode\verify-iti.mjs`

Expected: FAIL porque motor DOM ainda existe.

- [ ] **Step 3: Implementar cadente Canvas**

Remover `createShootingStarsCSS` e `createShootingStar`. Criar estado único com origem `y < 0`, destino `y > canvas.height`, ponto de controle lateral aleatório, duração de 900–1400 ms e intervalo de 3000–5000 ms. Usar `quadraticCurveTo` para cauda e alpha com fade-in/fade-out.

- [ ] **Step 4: Rodar verificação**

Run: `node D:\Temp\opencode\verify-iti.mjs`

Expected: PASS.

- [ ] **Step 5: Verificar publicação e métricas**

Run: `npx -y lighthouse "https://itih182.github.io/iti-ink/" --output=json --output-path=D:\Temp\opencode\lh-curved-shooting.json --chrome-flags="--headless=new --no-sandbox" --only-categories=performance,accessibility,best-practices,seo --quiet`

Expected: sem regressão de acessibilidade, boas práticas ou SEO.

- [ ] **Step 6: Commit**

```powershell
git add index.html docs/superpowers
git commit -m "feat: estrelas cadentes curvas descendentes"
```
