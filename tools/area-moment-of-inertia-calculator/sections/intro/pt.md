## Como posicionar uma viga retangular?

Um retângulo maciço de 50 mm de largura e 100 mm de altura tem área de 5.000 mm². Seu momento de inércia de área em relação ao eixo horizontal é de aproximadamente 4.166.667 mm⁴. Ao colocá-lo de lado, a área permanece igual, mas o valor em relação ao eixo horizontal cai para cerca de 1.041.667 mm⁴. Com o mesmo material, a viga em pé tem quatro vezes a rigidez à flexão em torno desse eixo.

Escolha uma seção transversal e informe suas **dimensões externas** na mesma unidade. Para um tubo, informe a espessura de uma parede. Para um perfil I, use a largura total da mesa e a altura total, incluindo as duas mesas. O desenho mostra o eixo x horizontal e o eixo y vertical passando pelo centroide.

## Como calcular Ix e Iy

O momento de inércia de área pondera cada pequena parcela da área pelo quadrado de sua distância ao eixo. O material afastado do eixo contribui mais. Isso explica por que perfis I têm mesas largas. O resultado tem unidades de comprimento elevadas à quarta potência. O momento de inércia de massa descreve a resistência à aceleração angular e exige informações de massa.

- Para largura b e altura h, um retângulo tem `Ix = b h³ / 12` e `Iy = h b³ / 12`.
- Para diâmetro D, um círculo maciço tem `Ix = Iy = π D⁴ / 64`.
- Para um tubo, subtraia a abertura centralizada da forma externa. Subtraia duas vezes a espessura da parede de cada dimensão externa para encontrar a abertura.
- Para uma seção I simétrica, subtraia as duas aberturas laterais do retângulo envolvente, considerando suas distâncias ao eixo y.

## O que indica o módulo de resistência?

Divida o momento de inércia de área pela distância até a fibra mais afastada. Para essas seções simétricas, `Sx = 2 Ix / h` e `Sy = 2 Iy / b`. Para um círculo, use o diâmetro nas duas dimensões. Na flexão elástica simples em torno de um eixo principal, o valor absoluto da tensão máxima de flexão é `|M| / S`. Um momento em N·mm dividido por um módulo em mm³ resulta em N/mm², equivalente a MPa.

Use a [calculadora de reações em vigas](../beam-reaction-calculator/) para encontrar as forças nos apoios antes de calcular os momentos fletores. Para perfis laminados reais, consulte as tabelas do fabricante quanto aos raios e arredondamentos. A geometria sozinha não permite determinar uma carga segura.
