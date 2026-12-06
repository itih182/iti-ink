# Design: domínio próprio, SEO técnico e FAQ

## Intenção

Preparar `iti-ink` para publicação em `https://itinktattoo.com.br/`, mantendo
site estático, rápido e visualmente consistente.

## Escopo

- Criar `CNAME` na raiz com `itinktattoo.com.br`.
- Trocar URLs públicas antigas por URLs absolutas do domínio próprio.
- Corrigir `canonical`, Open Graph, Twitter Cards, JSON-LD, sitemap e robots.
- Alinhar `@id`, imagens e URL principal do `TattooParlor`/`LocalBusiness`.
- Substituir FAQPage atual pelas quatro perguntas estratégicas solicitadas.
- Criar seção visual `#faq` com `<details>` e `<summary>`, sem JavaScript novo.
- Validar HTML, JSON-LD, referências de assets e testes existentes.
- Executar `git status`, commit e push somente se o repositório remoto estiver
  configurado e a branch de produção estiver disponível.

## Não escopo

- Alterar dados locais fornecidos pelo estúdio.
- Adicionar dependências ou framework.
- Redesenhar o site.
- Configurar DNS, GitHub ou Google Search Console por acesso externo.

## Abordagens consideradas

1. **Domínio fixo no HTML e arquivos de publicação — escolhida.** É simples,
   auditável e adequada ao site estático.
2. **Constante compartilhada em JavaScript.** Não se aplica bem porque URLs
   aparecem em HTML, XML, robots e JSON-LD, além de o site priorizar zero JS.
3. **Manter GitHub Pages como URL canônica.** Rejeitada porque contradiz a
   migração SEO para o domínio próprio.

## Decisões

- Domínio canônico: `https://itinktattoo.com.br/`.
- Imagens sociais usarão URLs absolutas no domínio próprio.
- Assets internos permanecerão relativos, pois funcionam na raiz do domínio.
- FAQ usará a paleta e os tokens CSS existentes.
- O deploy será tentado apenas após validação local e inspeção do Git.

## Resultado esperado

O site publicado na raiz do domínio próprio terá canonical, dados estruturados,
links sociais, sitemap e robots coerentes, além de FAQ acessível sem JavaScript.
