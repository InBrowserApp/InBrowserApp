## JSONからKotlinデータクラスを生成する

JSONオブジェクトまたは配列を貼り付けるか、UTF-8ファイルを開きます。ルート型名を選び、Kotlinコードをコピーするか `.kt` ファイルをダウンロードします。生成処理はブラウザ内で実行されます。コードにはプロパティ名が含まれるため、共有前に確認してください。

`{"user_id":42,"active":true}` からは、`val userId: Long` と `val active: Boolean` を持つ `@Serializable` データクラスが生成されます。`@SerialName("user_id")` アノテーションによりJSONキーが維持されます。ネストされたオブジェクトには別のクラスが生成されます。

## APIレスポンスをデコードする

Kotlinシリアライズのコンパイラプラグインを有効にし、`kotlinx-serialization-json` ライブラリを追加します。デフォルトの型名を使い、JSON文字列を `text` に入れた場合、アプリケーションで次の式を使用できます。

```kotlin
kotlinx.serialization.json.Json.decodeFromString<Response>(text)
```

トップレベルの配列では、`Response` はリストの型エイリアスです。`[{"id":1,"name":"Ada"},{"id":2}]` では2件目にnameキーがないため、要素クラスは `val name: String? = null` を使います。全レコードにキーがあり一部の値がnullの場合、プロパティはnull許容になりますが、デフォルト値は付きません。

## 推定された型を確認する

サンプルだけでは必須フィールドを確定できません。日付を含め、文字列は文字列のままです。符号付き64ビットに収まる整数には `Long` を使います。小数には `Double` が使われる場合があり、丸めが生じることがあります。金額に使う前に精度を確認してください。空の配列、混在する型、対応範囲外の数値には `JsonElement` が必要になる場合があります。

データを別途記述するには [JSON Schema生成ツール](../json-schema-generator/)を、Jackson用には [Javaクラス生成ツール](../json-to-java/)を使えます。
