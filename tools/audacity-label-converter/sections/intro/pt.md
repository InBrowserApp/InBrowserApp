## Converter rótulos do Audacity em marcações de capítulos

No Audacity, exporte uma faixa de rótulos como arquivo TXT padrão. Abra-o aqui ou cole as linhas. O conversor detecta o formato pela primeira linha não vazia e mantém a ordem original. Tudo funciona no navegador.

Em um [arquivo padrão de rótulos do Audacity](https://manual.audacityteam.org/man/importing_and_exporting_labels.html), tabulações separam os segundos de início, de fim e o texto opcional. Um rótulo de ponto tem tempos iguais. Um intervalo termina depois. O intervalo a seguir começa em 65.25 segundos.

```text
65.250000	80.500000	Dicas de gravação
```

O resultado é `01:05.25–01:20.5 Dicas de gravação`. Para obter `01:05 Dicas de gravação` em uma descrição, escolha inícios em segundos inteiros. O fim é descartado e o início arredondado para baixo. Guarde o arquivo original se precisar de precisão.

## Importar marcações de tempo para o Audacity

Cole uma entrada por linha, como `00:00 Boas-vindas` ou `1:02:03 Perguntas`. Para um intervalo, una os dois tempos com hífen ou travessão curto, sem espaços. Use até seis casas decimais. Baixe o arquivo TXT e importe-o como rótulos no Audacity. Inícios de capítulos viram rótulos de ponto.

Use tabulações reais entre as colunas. Use exportações padrão sem linhas de frequência. Arquivos de áudio, projetos e blocos de legendas SRT não fazem parte desse formato.

## Antes de publicar capítulos

Para [capítulos do YouTube](https://support.google.com/youtube/answer/9884579), comece em `00:00`, forneça pelo menos três marcações em ordem crescente e reserve pelo menos dez segundos por capítulo, inclusive o último. Confira a duração final com o vídeo. Para notas de podcast e JSON, envie os inícios ao [gerador de capítulos de podcast](/pt/tools/podcast-chapter-generator/).
