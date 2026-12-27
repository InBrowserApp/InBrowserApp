## Como converter tabulações em espaços

Cole o código e use a largura de tabulação do editor. A opção **Apenas recuo** altera os espaços e tabulações antes do primeiro caractere diferente em cada linha. Preserva tabulações dentro de comentários, texto e dados. Desative-a para converter as tabulações entre colunas de um relatório em texto simples.

Com fonte monoespaçada, os textos podem parecer iguais. Veja a contagem abaixo do resultado. Copie o texto ou baixe um arquivo UTF-8. O navegador normaliza as quebras de linha para LF.

## Por que uma tabulação pode virar menos de quatro espaços

Com largura 4, as paradas de tabulação ficam nas colunas 4, 8, 12 e assim por diante, contando do zero. Cada tabulação avança até a próxima parada. `→` representa uma tabulação e `·` um espaço.

- `→item` vira `····item`.
- `··→item` também vira `····item` porque duas colunas já estão ocupadas.
- Sem limitar a conversão ao recuo, `name→42` vira `name····42`. A tabulação avança da coluna 4 à 8.

## Converter espaços de volta em tabulações

Escolha **Espaços em tabulações** para encurtar sequências de espaços comuns. Com largura 4, seis espaços iniciais viram uma tabulação e dois espaços. Espaços isolados entre palavras são mantidos. Ao expandir de novo, as posições são restauradas, embora a combinação de caracteres possa mudar.

Cada ponto de código Unicode conta como uma coluna. Um terminal pode exibir caracteres largos, emojis e marcas combinantes de forma diferente. A entrada é tratada como texto simples. Antes de salvar, confira literais de string, arquivos separados por tabulação e receitas de Makefile, onde as tabulações podem ter significado.

[Localize caracteres invisíveis](../unicode-invisible-character-checker/) ou [remova espaços extras](../remove-extra-spaces/) em textos corridos.
