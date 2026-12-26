## Gere structs Rust a partir de JSON

Cole uma resposta de API ou abra um arquivo JSON UTF-8. Escolha o nome do tipo raiz e copie o código Rust ou baixe um arquivo `.rs`. O gerador funciona localmente. Os valores de exemplo não entram no código, mas as chaves originais são incluídas.

Para `{"userId":42,"active":true}`, a struct tem os campos `user_id: i64` e `active: bool`. O atributo `#[serde(rename = "userId")]` preserva a chave JSON. Objetos aninhados recebem suas próprias structs.

## Desserialize uma resposta com Serde

No projeto Cargo, execute `cargo add serde --features derive` e `cargo add serde_json`. Com o nome raiz padrão, use `serde_json::from_str::<Response>(text)` para analisar uma string JSON. Trate o `Result` retornado no aplicativo.

Para um array no nível superior, `Response` é um alias de tipo para `Vec`. Em `[{"id":1,"name":"Ada"},{"id":2}]`, o segundo item omite o nome. O campo torna-se `Option<String>`. Valores ausentes e null são ambos desserializados como `None`, que é serializado como `null` por padrão.

## Confira os tipos inferidos

Inteiros usam `i64` ou `u64` quando possível. Valores de ponto flutuante usam `f64`, que pode arredondar decimais. Tipos mistos, arrays vazios e campos vistos apenas como null podem precisar de `serde_json::Value`. Números muito grandes podem perder precisão ou exceder o intervalo do analisador. Confira outras amostras antes de confiar nos tipos gerados. Se o JSON não for analisado, examine-o com o [formatador JSON](../json-formatter/).
