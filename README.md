# Produto Gestão, protótipo

Uma plataforma para o dono e o gerente de posto de gasolina cuidarem de documentos, prazos, equipe, pendências, metas e gastos. Abre em https://prezids.github.io/produto-gestao-prototipo/

Ela junta três dos nove layouts estudados: Registro é a base no computador, Um por vez é a abertura no celular do gerente e Relatório é o fechamento do dono.

| Abrir como | Quem é | O que vê |
|---|---|---|
| [`?como=dona`](https://prezids.github.io/produto-gestao-prototipo/?como=dona) | Regina, dona | Os dois postos, com Gastos e Relatório |
| [`?como=c`](https://prezids.github.io/produto-gestao-prototipo/?como=c) | Marlene, gerente do Centro | Só o Centro |
| [`?como=r`](https://prezids.github.io/produto-gestao-prototipo/?como=r) | Cleiton, gerente da Rodovia | Só a Rodovia |

Sem escolher, o computador abre como Regina e o celular como Marlene. A troca fica no nome, no alto da tela.

## Registro misturado com os outros

Em [`mesclas/`](https://prezids.github.io/produto-gestao-prototipo/mesclas/) o Registro é a base fixa e cada layout junta a ele uma ideia de outro: Linha do tempo, Quadro, Conversa, Folhinha, Carteira, Maquete, Relatório e Um por vez. A faixa no alto troca de layout, e `?l=1` até `?l=8` abre direto em cada um.

## Estudos anteriores

Os nove layouts estão em [`layouts/`](layouts/), e a primeira versão em [`anterior/`](anterior/).

Todos os postos, pessoas, números e datas são inventados. Nenhuma mensagem é enviada de verdade, e recarregar a página volta ao começo.

Fontes Mona Sans, Onest, Archivo e Source Serif (SIL OFL 1.1). Ícones Lucide (ISC).
