## Como ocultar campos em JSON

Cole um objeto ou uma matriz JSON, ou abra um ficheiro UTF-8. Escolha **Procurar campos** para ver os nomes dos campos e a frequência com que aparecem. Nomes comuns como `email`, `password` e `access_token` estão pré-selecionados. Pesquise na lista e assinale os outros campos que pretende ocultar. A pesquisa apenas filtra a lista. As seleções continuam a aplicar-se a todo o documento.

Reveja o **JSON com dados ocultos** antes de o copiar ou descarregar. **Editar original** permite voltar à entrada. O processamento é feito localmente no navegador.

## O que acontece a objetos e matrizes aninhados?

Ao selecionar `email`, cada valor com esse nome exato é substituído, incluindo dentro de matrizes. Por exemplo, `{"user":{"email":"ada@example.com","id":42}}` torna-se `{"user":{"email":"[REDACTED]","id":42}}`. O nome `Email` é uma opção distinta. Se um nome aparecer duas vezes no mesmo objeto, ambos os valores são substituídos.

Ao selecionar `user` no mesmo exemplo, obtém `{"user":"[REDACTED]"}`. O objeto inteiro é substituído por uma única cadeia de texto, pelo que os campos selecionados no seu interior não aumentam a contagem de substituições. A mesma regra aplica-se às matrizes. Os valores não selecionados mantêm a representação original, incluindo identificadores numéricos grandes.

## O que devo verificar antes de partilhar JSON?

As sugestões baseiam-se nos nomes dos campos. Um dado privado pode ainda aparecer numa chave, num URL, numa mensagem ou numa cadeia que contenha mais JSON. Leia o resultado e verifique os campos usados pela sua aplicação. O texto de substituição altera o tipo de um número, objeto ou matriz para uma cadeia. Use a cópia com dados ocultos como exemplo e guarde o original para aplicações que exijam os tipos originais.
