## Visualize um patch Git

Cole a saída de `git diff --no-color` ou `git show --format=`, ou selecione **Abrir arquivo** para ler um arquivo local `.patch` ou `.diff`. Escolha **Visualizar patch** e selecione um arquivo para ver as alterações. A opção **Usar exemplo** mostra como um patch pode conter alterações de texto e mudanças no arquivo sem alterar nenhuma linha. O visualizador lê o patch no navegador.

## Leia um diff unificado

Um diff unificado agrupa alterações próximas em blocos. Um cabeçalho como `@@ -4,3 +4,4 @@` indica a linha inicial e a quantidade de linhas antes e depois da alteração. As linhas que começam com `-` foram removidas, as que começam com `+` foram adicionadas e um espaço no início indica uma linha de contexto presente nas duas versões. As colunas Antes e Depois mostram a posição de cada linha em cada versão. O aviso de quebra de linha ausente se refere à linha imediatamente acima.

## Identifique renomeações, permissões e alterações binárias

Um patch Git pode registrar uma renomeação, uma cópia ou uma mudança no modo do arquivo sem alterar o texto. Por exemplo, mudar o modo de `100644` para `100755` torna um arquivo comum executável. O visualizador identifica alterações binárias na lista de arquivos. Ele também lê anexos de texto comuns gerados por `git format-patch`.

## Veja as alterações de um commit de merge

Diffs de merge combinados usam várias colunas de números de linha antigos no mesmo bloco. Para ver um patch unificado para cada commit pai, execute `git show -m --format= HEAD` no commit de merge atual. O visualizador exibe as alterações de um patch. Para comparar dois textos completos, use o Comparador de textos do site. [Formato de patch do Git](https://git-scm.com/docs/diff-generate-patch.html)
