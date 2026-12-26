## APIレスポンスからJavaクラスを生成

JSONオブジェクトや配列を貼り付けるか、UTF-8ファイルを開きます。publicクラス名を設定し、コードをコピーするか対応する `.java` ファイルをダウンロードします。処理はブラウザー内で行われます。コードにはプロパティ名と推論された型が含まれるため、共有前に名前を確認してください。

例えば `{"user_id":42,"active":true}` はpublicフィールド `Long userId` と `Boolean active` を生成します。Jacksonの `@JsonProperty("user_id")` が元のキーをJavaフィールドに対応付けます。ネストしたオブジェクトは同じファイル内のstaticクラスになります。

## JacksonでJSONを読む

プロジェクトにJackson Databind 2.xを追加します。既定のクラス名と `json` という文字列を使う場合、`IOException` を処理するメソッド内で次を使います。

```java
var mapper = new com.fasterxml.jackson.databind.ObjectMapper();
Response data = mapper.readValue(json, Response.class);
```

最上位の配列は `ArrayList` のサブクラスを生成します。`[{"id":1,"name":"Ada"},{"id":2}]` では両レコードが要素クラスに反映され、2件目の `name` はnullです。欠けたフィールドと明示的なnullはJavaで同じ値になる場合があります。

## 推論された型を確認

日付や先頭にゼロのあるIDも含め、文字列は文字列のままです。整数には `Long` または `BigInteger`、小数には `BigDecimal` を使います。空の配列、nullのみのフィールド、混在した型には `JsonNode` が必要な場合があります。API文書と照らして確認してください。空のプロパティ名はサポートされません。

サンプルだけでは必須フィールドを証明できません。構造の別途記述には [JSON Schema生成](../json-schema-generator/)、ウェブクライアントには [TypeScript型の生成](../json-to-typescript-zod/)を使えます。
