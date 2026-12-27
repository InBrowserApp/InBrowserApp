## Como ler um relatório JUnit XML

Baixe o artefato XML do trabalho de CI ou escolha um relatório local. Por exemplo, o Maven Surefire costuma gravar `TEST-*.xml` em `target/surefire-reports`. Com pytest, execute `pytest --junitxml=report.xml` e abra o arquivo resultante. Escolha um relatório UTF-8 por vez.

Selecione uma contagem de estado para filtrar. Pesquise por nome do teste, classe ou suíte. Expanda um caso com detalhes para examinar mensagem, rastreamento de pilha ou saída capturada. Copie apenas o necessário e verifique se os logs contêm segredos antes de compartilhar.

## O que significam os estados?

O visualizador lê elementos `testcase` em um único `testsuite` ou em uma coleção `testsuites`, incluindo suítes aninhadas. Por exemplo, um caso `test_total` com `<failure message="Expected 42"/>` conta como um teste com falha. Um valor `time` de `0.25` significa um quarto de segundo.

- `failure` geralmente indica uma asserção não atendida.
- `error` frequentemente indica uma exceção inesperada ou problema de configuração.
- `skipped` marca um teste que não foi executado.
- Um caso sem nenhum desses três elementos filhos conta como aprovado. Se houver vários, erro tem prioridade sobre falha e depois ignorado.

## Por que os totais podem diferir do painel de CI?

As contagens vêm dos casos no arquivo, não dos totais nos atributos da suíte. Nomes duplicados contam separadamente. Um painel de CI pode combinar arquivos ou agrupar novas tentativas. Atributos de estado específicos do executor e extensões de repetição não são interpretados. Apenas a saída anexada diretamente a um caso é mostrada. Um relatório com apenas totais de suíte não tem resultados individuais para exibir.

Para pesquisar um log de console separado, use o [visualizador de logs de texto](/pt/tools/text-log-viewer/). Para a estrutura XML subjacente, use [XML para JSON](/pt/tools/xml-to-json-converter/).
