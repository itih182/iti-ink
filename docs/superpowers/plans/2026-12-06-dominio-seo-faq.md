# Domínio próprio, SEO e FAQ Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrar referências públicas do site para `https://itinktattoo.com.br/` e alinhar FAQ visual e estruturada.

**Architecture:** Manter página estática na raiz, assets internos relativos e CSS inline existente. Concentrar alterações em `index.html`, `sitemap.xml`, `robots.txt`, `CNAME` e testes de validação.

**Tech Stack:** HTML, CSS, JSON-LD, XML, robots.txt, Node.js, GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-06-dominio-proprio-seo-faq-design.md`

## Global Constraints

- Domínio canônico: `https://itinktattoo.com.br/`.
- `CNAME` contém somente `itinktattoo.com.br`.
- Assets internos permanecem relativos.
- Site continua sem dependências e sem JavaScript novo.
- Dados locais e áreas atendidas permanecem intactos.

## Review Focus

- URL antiga escondida em canonical, social tags, JSON-LD, sitemap ou robots.
- URL relativa que quebra quando hospedada na raiz do domínio.
- JSON-LD inválido ou FAQPage divergente da FAQ visível.
- FAQ duplicada ou com mais de quatro perguntas estratégicas.
- CNAME com protocolo, barra ou domínio incorreto.

---

### Task 1: Atualizar publicação e metadados públicos

**Files:**
- Create: `CNAME`
- Modify: `index.html`
- Modify: `sitemap.xml`
- Modify: `robots.txt`

**Interfaces:**
- Produces canonical URL, social URLs, JSON-LD URLs, sitemap e robots coerentes para as tarefas de validação.

- [ ] **Step 1: Adicionar `CNAME`**

Escrever exatamente `itinktattoo.com.br`, sem protocolo, caminho ou barra final.

- [ ] **Step 2: Atualizar URLs públicas em `index.html`**

Trocar URLs GitHub Pages e `https://iti.ink/` usadas em canonical, Open Graph,
Twitter e JSON-LD por `https://itinktattoo.com.br/`, preservando dados locais.
Manter fontes, favicon, preload e imagens internas relativas.

- [ ] **Step 3: Atualizar `sitemap.xml` e `robots.txt`**

Usar `https://itinktattoo.com.br/` no `<loc>` e
`https://itinktattoo.com.br/sitemap.xml` na diretiva `Sitemap`.

- [ ] **Step 4: Verificar URLs e assets**

Executar busca por `itih182.github.io`, `iti.ink` e caminhos absolutos internos.
Confirmar que cada referência local aponta para arquivo existente.

### Task 2: Alinhar FAQ visual e FAQPage

**Files:**
- Modify: `index.html`
- Modify: `tests/verify-seo-perf.mjs`

**Interfaces:**
- Produces four `<details>` items under `#faq` immediately before `<footer>`.
- Produces matching `FAQPage.mainEntity` entries with identical question names and answers.

- [ ] **Step 1: Atualizar teste de contrato**

Adicionar assertions para `itinktattoo.com.br`, canonical, sitemap, CNAME,
`id="faq"`, quatro `<details>`, quatro perguntas obrigatórias e quatro
perguntas equivalentes no JSON-LD.

- [ ] **Step 2: Atualizar FAQPage**

Usar exatamente as quatro perguntas solicitadas, com respostas correspondentes
sobre orçamento/agendamento, especialidade, hora marcada e cover-up/restauração.

- [ ] **Step 3: Atualizar FAQ visual**

Manter `<details>`/`<summary>`, classes e paleta existentes. Colocar a seção
`#faq` logo antes do footer, sem JavaScript adicional.

- [ ] **Step 4: Rodar teste**

Run: `node tests/verify-seo-perf.mjs`

Expected: PASS com mensagem `SEO and gallery accessibility checks passed.`

### Task 3: Validação final, commit e publicação

**Files:**
- Verify: `index.html`, `CNAME`, `sitemap.xml`, `robots.txt`, `tests/verify-seo-perf.mjs`

- [ ] **Step 1: Validar HTML e JSON-LD**

Executar teste existente e parser Node para extrair todos os blocos JSON-LD.
Confirmar que JSON-LD, sitemap XML e CNAME parseiam sem erro.

- [ ] **Step 2: Verificar status e diff**

Run: `git status --short`

Inspecionar diff completo e confirmar ausência de alterações fora do escopo.

- [ ] **Step 3: Commit**

```powershell
git add CNAME index.html sitemap.xml robots.txt tests/verify-seo-perf.mjs docs/superpowers/specs/2026-12-06-dominio-proprio-seo-faq-design.md docs/superpowers/plans/2026-12-06-dominio-seo-faq.md
git commit -m "feat: prepare custom domain and local FAQ SEO"
```

- [ ] **Step 4: Push**

```powershell
git push
```

Se remoto ou credenciais impedirem o push, reportar comando e erro exatos sem
inventar publicação concluída.

- [ ] **Step 5: Entregar checklist operacional**

Informar DNS A `185.199.108.153`, `185.199.109.153`, `185.199.110.153`,
`185.199.111.153`; CNAME `www` para `itih182.github.io`; caminho de
**Settings → Pages → Custom domain** e **Enforce HTTPS**; e fluxo do Search
Console para propriedade de domínio e reenvio do sitemap.
