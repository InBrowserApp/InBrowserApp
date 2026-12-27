## Encontre a sua quadrícula Maidenhead

Introduza primeiro a latitude e depois a longitude em graus decimais. Por exemplo, `41.7148, -72.727` produz `FN31pr` com seis caracteres. Com vírgulas decimais, separe as coordenadas com ponto e vírgula: `41,7148; -72,727`. Converta graus, minutos e segundos com o [conversor de coordenadas](../dms-coordinate-converter/).

Os radioamadores usam localizadores Maidenhead, também chamados localizadores QTH, para trocar localizações aproximadas em contactos e registos de concursos. Um localizador descreve uma área. Ao introduzir `fn31PR`, obtém o centro dessa área, aproximadamente `41.7291667, -72.7083333`. Não é possível recuperar as coordenadas originais da estação a partir do código.

## Qual é a precisão de um localizador?

Cada par codifica primeiro a longitude e depois a latitude. Mais pares reduzem a área e tornam a localização mais precisa. Escolha a precisão pedida pelo correspondente ou pelas regras do concurso.

- `FN` é um campo de 20° de longitude por 10° de latitude.
- `FN31` é uma quadrícula de 2° por 1°.
- `FN31pr` é uma subquadrícula de 5 por 2,5 minutos de arco.
- `FN31pr21` é uma quadrícula estendida de 30 por 15 segundos de arco.

A largura em quilómetros diminui em direção aos polos. Um ponto num limite interno pertence à célula a norte ou a leste. Os limites exteriores +90° e +180° usam a última linha e coluna.

## Distância e rumo entre quadrículas

Introduza um segundo localizador para estimar a menor distância à superfície do elipsoide WGS 84. O rumo inicial é medido no sentido horário a partir do norte verdadeiro, começando no centro da primeira quadrícula. Ambos os extremos são centros de quadrículas, mesmo que tenha introduzido coordenadas. Alterar o comprimento do localizador pode, por isso, alterar a estimativa.

Esta distância não modela a propagação rádio. Para posições conhecidas de estações, use antes a [distância entre coordenadas GPS](../latitude-longitude-distance-calculator/). Todos os cálculos são locais e não solicitam a sua localização.
