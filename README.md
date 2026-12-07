# iti.ink tattoo estúdio — site

Site estático do estúdio de tatuagem **iti.ink**, em Criciúma — SC.
Sem build, sem banco, sem custo: HTML + CSS puro, hospedado no GitHub Pages.

**No ar:** <https://itinktattoo.com.br/>

```
index.html      página única (hero, portfólio, sobre, estilos, localização, FAQ, CTA)
style.css       todo o estilo (paleta preto / branco / cinza / turquesa)
assets/         logo, favicon, og-cover e placeholders do portfólio
assets/generate-assets.mjs  regenera os placeholders SVG
robots.txt      libera indexação e aponta o sitemap
sitemap.xml     mapa do site para o Google
.nojekyll       desliga o Jekyll do GitHub Pages
deploy.ps1      troca a URL em todos os arquivos e publica
```

## Estado atual

- Lighthouse: **Acessibilidade 100 · Boas práticas 100 · SEO 100**
- CSS puro com JS mínimo inline (menus, galeria e GA4 adiado)
- Galeria em WebP responsivo (`srcset` 480/720/1000) com fallback JPG
- Domínio próprio `https://itinktattoo.com.br/` (301 de `http` e `www`)

## Trocar conteúdo provisório

| O quê | Onde |
|---|---|
| Fotos reais das tattoos | `assets/img/tattoo-1..6` (`.jpg` ou `.webp`, até ~200 KB cada, e atualize o `src` no `index.html`) |
| Logo definitiva | `assets/logo-128.png` (header/footer) e `assets/logo-512.png` (schema) |
| Endereço com CEP | `index.html` (bloco `address` e JSON-LD) |
| Instagram / redes | adicione um link no `<footer>` e o campo `sameAs` no JSON-LD |
| Horário de funcionamento | adicione `openingHoursSpecification` no JSON-LD |

## Publicar

O repositório já está conectado e publicado em `main`.

```powershell
git add -A
git commit -m "sua mensagem"
git push
```

O GitHub Pages publica sozinho em 1 a 2 minutos.

### Domínio próprio

O site é publicado em `https://itinktattoo.com.br/` via arquivo `CNAME`.
O DNS fica no Registro.br: `A` do apex para os IPs do GitHub Pages e `CNAME`
de `www` para `itih182.github.io`. O GitHub Pages responde 301 de `http` e de
`www` para `https://itinktattoo.com.br/`.

## Aparecer no Google

Hospedar não basta. Os passos que realmente colocam o estúdio na busca estão em
[`docs/SEO-CHECKLIST.md`](docs/SEO-CHECKLIST.md). Os dois obrigatórios:

1. **Google Business Profile** (ficha do estúdio no Maps) — é o que faz aparecer
   em "tatuador em Criciúma" e no mapa.
2. **Google Search Console** — envie o `sitemap.xml` e peça indexação.
