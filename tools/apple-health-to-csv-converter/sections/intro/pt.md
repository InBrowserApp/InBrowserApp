## Como exportar dados do Saúde da Apple para CSV

1. No iPhone, abra Saúde, toque na foto do perfil ou nas iniciais e escolha **Exportar Todos os Dados de Saúde**. Salve o arquivo ZIP.
2. Descompacte o arquivo e abra `export.xml` na pasta extraída do Saúde da Apple. Deixe `export_cda.xml` e os arquivos de rotas de lado.
3. Confira a prévia. Escolha todos os tipos ou um tipo como `StepCount` ou `HeartRate` e baixe o CSV. Para um histórico grande, mantenha a aba aberta enquanto o navegador lê o arquivo.

## O que cada linha contém?

Cada `Record` de nível superior vira uma linha com tipo completo HealthKit, valor, unidade, datas inicial e final, data de criação, nome e versão da fonte quando disponíveis. Os carimbos originais mantêm seus deslocamentos de fuso horário. Por exemplo, um registro `HKQuantityTypeIdentifierStepCount` com valor `240` e unidade `count` representa 240 passos no intervalo registrado. Valores de categoria, como estágios do sono, podem ser texto sem unidade.

O CSV agrupa linhas por tipo e mantém a ordem original dentro de cada tipo. Ele omite metadados aninhados, resumos de exercícios, círculos de atividade, rotas e documentos clínicos. Não inclui o perfil pessoal. Mantenha o arquivo baixado privado.

## Por que o total de passos pode diferir do app Saúde?

Um iPhone e um Apple Watch podem registrar a mesma caminhada. O conversor preserva ambas as amostras sem resolver sobreposições ou priorizar fontes. Filtre por fonte e confira os intervalos antes de somar valores.

O CSV UTF-8 usa vírgulas e protege células semelhantes a fórmulas com um apóstrofo inicial. Importe colunas de data como texto para preservar os deslocamentos originais. Use o [editor CSV](/pt/tools/csv-editor/) para pequenos extratos ou [converta CSV para Excel](/pt/tools/csv-to-xlsx-converter/) para criar uma pasta de trabalho.
