## Como criar um gráfico de violino a partir de uma planilha?

Coloque cada grupo em uma coluna. Por exemplo, compare os tempos de entrega de três rotas, todos em minutos. As observações na mesma linha não precisam ser pareadas. Para amostras menores, deixe as células restantes em branco e mantenha os separadores. Um zero conta como observação.

Cole as colunas e marque a opção de nomes dos grupos se tiver incluído um cabeçalho. Use o separador decimal do idioma da página, que em português é a vírgula. Para um CSV com campos separados por vírgulas, selecione “Vírgula” manualmente. Se os números tiverem vírgula decimal, separe as colunas com tabulação ou ponto e vírgula.

## Como interpretar a forma do violino?

Os dois lados mostram uma estimativa suavizada da densidade em imagens espelhadas. As regiões mais largas indicam maior concentração de valores próximos. Todos os grupos usam a mesma escala vertical. A largura de cada curva é ajustada separadamente para que todas tenham a mesma largura máxima. Para comparar o tamanho das amostras, veja os números abaixo dos grupos.

O ponto branco indica a mediana. A barra escura vai do primeiro ao terceiro quartil. Assim como no [gerador de boxplot](../box-plot-maker/), os quartis são calculados por interpolação linear entre as observações ordenadas. Para os valores 1, 2, 3 e 4, a mediana é 2,5 e o primeiro e o terceiro quartis são 1,75 e 3,25.

## Como ajustar a suavização?

O gráfico usa um núcleo gaussiano para cada observação. Por padrão, a regra de Scott é aplicada a cada grupo. A largura de banda é o desvio padrão amostral da coluna dividido pela raiz quinta do tamanho da amostra. As curvas terminam nos valores mínimo e máximo observados.

Reduza a largura de banda à metade para ver detalhes ou dobre a largura para suavizar pequenas ondulações. Um pico que desaparece com um pequeno ajuste pode ser efeito da suavização. Para amostras pequenas, exiba as observações individuais. Se todos os valores de um grupo forem iguais, aparece apenas um marcador.
