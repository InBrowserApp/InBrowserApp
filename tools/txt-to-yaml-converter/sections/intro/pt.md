## Converter uma coluna de texto numa lista YAML

Cole uma coluna de nomes, códigos de produtos ou dados de teste, ou abra um ficheiro TXT UTF-8. O modo predefinido cria uma sequência YAML com uma cadeia por linha não vazia. Preserva a ordem, os duplicados e os espaços de cada linha, incluindo os das extremidades.

Por exemplo, cole estas três linhas.

```text
001
true
North: blue
```

Um leitor YAML verá três cadeias, equivalentes a `["001", "true", "North: blue"]`. O conversor acrescenta aspas quando necessário para preservar os zeros iniciais, manter `true` como texto e impedir que os dois pontos criem uma chave. Pode copiar o resultado para um ficheiro de configuração ou descarregá-lo como `.yaml`.

## Manter uma mensagem ou um modelo completo

Escolha a opção de cadeia única para um modelo de email, notas de lançamento ou um parágrafo. Toda a entrada passa a ser um valor YAML. As linhas vazias e a quebra de linha final são significativas. Em ambos os modos, os finais de linha do Windows e dos Mac antigos são normalizados para LF.

## E se o meu texto já tiver chaves?

Esta ferramenta trata cada linha como dados. Não deduz uma estrutura de configuração a partir da pontuação. Para preservar as chaves e os valores existentes, use o [conversor de JSON para YAML](/pt/tools/json-to-yaml-converter/), o [conversor de TOML para YAML](/pt/tools/toml-to-yaml-converter/) ou o [conversor de .env](/pt/tools/env-converter/).
