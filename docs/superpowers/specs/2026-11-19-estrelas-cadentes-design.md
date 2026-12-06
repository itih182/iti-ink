# Estrelas Cadentes — Design

## Intenção

Substituir as estrelas cadentes atuais por trajetórias curvadas, sempre do topo para baixo, com entrada e saída suaves.

## Objetivos

- Criar uma cadente por vez.
- Iniciar fora do topo em posição horizontal aleatória.
- Terminar fora da lateral inferior em uma curva Bézier suave.
- Aplicar fade-in, brilho curto e fade-out.
- Repetir em intervalo aleatório de 3 a 5 segundos.
- Não criar trajetórias de baixo para cima.
- Respeitar `prefers-reduced-motion`.

## Não objetivos

- Não alterar estrelas estáticas ou fumaça.
- Não carregar bibliotecas.
- Não comprometer FCP, LCP ou TBT.

## Abordagens

1. Canvas no mesmo `#starfield-canvas`: recomendado. Mantém efeito unido, evita elementos DOM recorrentes e permite curva Bézier precisa.
2. Web Animations API em elementos DOM: descartado. A versão atual mostrou custo e trajetória pouco controlada.

## Decisão

Usar Canvas, uma cadente ativa por vez. A trajetória usa quadrática Bézier com ponto de controle deslocado lateralmente. A atualização só ocorre enquanto a cadente está ativa. O primeiro spawn aguarda o carregamento da página.
