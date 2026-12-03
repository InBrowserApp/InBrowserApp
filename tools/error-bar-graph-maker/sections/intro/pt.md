## Crie um gráfico com barras de erro a partir de medições

Cole uma tabela de uma planilha ou abra um arquivo CSV ou TSV para representar medições com barras de erro. Use medições repetidas para calcular as médias dos grupos e sua variabilidade ou forneça valores centrais e distâncias de erro já calculados. Cada ponto mostra o valor central medido ou calculado. A linha com traços nas extremidades mostra o intervalo de erro.

## Prepare os dados

### Medições repetidas

Selecione **Medições repetidas** e inclua duas colunas. A primeira contém o nome do grupo ou o valor numérico de X, e a segunda contém uma medição. Para mostrar três medições do grupo A, insira um cabeçalho como `Group,Measurement` e depois insira `A,8`, `A,10` e `A,12` em linhas separadas. Essas medições têm média 10 e desvio padrão amostral 2.

### Valores com erros calculados

Selecione **Valores com erros** quando você já souber o valor central e o tamanho das barras de erro. Uma linha como `A,10,2` mostra um ponto em 10 com extremidades em 8 e 12. Com quatro colunas, `A,10,1,3` produz extremidades em 9 e 13. Insira as distâncias de erro a partir do centro, nas mesmas unidades da medição. Use **A primeira linha contém nomes de colunas** para indicar se a primeira linha deve ser lida como dados ou ignorada.

## Escolha o que as barras de erro representam

Para medições repetidas, o **Desvio padrão amostral (SD)** descreve quanto as medições individuais variam em torno da média. O **Erro padrão da média (SEM)** estima a precisão da média para medições independentes. A ferramenta calcula o SEM dividindo o desvio padrão amostral pela raiz quadrada do número de medições. Se um grupo tiver apenas uma medição, o gráfico mostrará o ponto sem barra de erro.

Ao informar erros diretamente, use **Rótulo das barras de erro** para identificar o significado das distâncias na análise, como SD ou intervalo de confiança de 95%. Informe a definição do erro e o tamanho da amostra no relatório para que os leitores possam interpretar os intervalos.

## Identifique os eixos, ajuste a escala e exporte o gráfico

Use **Categorias** para grupos como controles ou tratamentos. Selecione **Valores numéricos** para posicionar tempos, doses ou outros números no eixo X conforme suas distâncias reais. Defina os rótulos e as unidades dos eixos antes de exportar. Por exemplo, insira Time e min para o eixo X para mostrar Time (min).

Selecione **Baixar PNG** para inserir o gráfico em um relatório ou apresentação, ou **Baixar SVG** para manter marcadores, eixos e texto editáveis. A importação, os cálculos e a exportação são feitos no navegador.
