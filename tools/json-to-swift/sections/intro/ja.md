## JSONからSwift構造体を生成

JSONオブジェクトまたは配列を貼り付けるか、UTF-8ファイルを開きます。ルート型名を設定し、コードをXcodeにコピーするか `.swift` ファイルをダウンロードします。生成処理はブラウザ内で実行されます。コードにはJSONのキーが含まれるため、共有前に確認してください。

`{"user_id":42,"active":true}` からは `let userId: Int64` と `let active: Bool` を持つ構造体が生成されます。`CodingKeys` 列挙型が `userId` を `"user_id"` に対応付けます。元のキーにこの対応を適用するには、デフォルトのキー復号戦略を使ってください。

## APIレスポンスをデコード

デフォルトの名前を使い、JSONが入った `data` というFoundationの `Data` 値を、エラーをスローする関数内でデコードします。

```swift
import Foundation

let response = try JSONDecoder().decode(Response.self, from: data)
```

`[{"id":1,"name":"Ada"},{"id":2}]` の場合、`Response` は配列の型エイリアスです。2件目には名前がないため、要素の構造体は `let name: String?` を使います。キーの欠落と明示的な `null` はどちらも `nil` にデコードされます。モデルを再度エンコードすると、これらのキーが省略されることがあります。

## 推定された型を確認

サンプルだけではフィールドが常に存在するとは証明できません。日付は文字列のままです。符号付き64ビット整数には `Int64` を使います。小数を `Double` としてデコードすると丸められることがあります。金額や大きな識別子はAPIの仕様と照合してください。空の配列、混在する値、nullのみのフィールドには付属の `JSONValue` 型が使われることがあります。非常に大きな数値はデコーダーの上限を超えることがあります。

[JSON Schemaジェネレーター](../json-schema-generator/)でレスポンスを別途記述するか、Androidクライアント用に[Kotlinデータクラスを生成](../json-to-kotlin/)できます。
