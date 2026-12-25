## JSONレスポンスからC#クラスを生成

JSONオブジェクトや配列を貼り付けるか、UTF-8 JSONファイルを開きます。ルートクラス名を選び、コードをコピーするか `Models.cs` をダウンロードします。生成はブラウザー内で行われます。プロパティ名はソースに現れるため、共有前に確認してください。

例えば `{"user_id":42,"isActive":true}` から、`UserId` という `long` プロパティと `IsActive` という `bool` プロパティが生成されます。C#名の変更が必要な場合も `JsonPropertyName` 属性が元のJSONキーを保持します。

## System.Text.Jsonでデータを読む

生成ファイルを.NET 8プロジェクトに追加します。既定のクラス名と `json` という文字列を使う場合、次のように逆シリアル化します。

```csharp
var result = System.Text.Json.JsonSerializer.Deserialize<Response>(json);
```

最上位の配列からはコレクションクラスが生成されます。`[{"id":1,"name":"Ada"},{"id":2}]` では両方のレコードを調べ、2件目に `Name` がないためnull許容にします。C#では欠けたプロパティと明示的なnullはいずれもnullになり得ます。

## 推論された型を確認

日付や先頭にゼロのある識別子も含め、文字列は文字列のままです。通常の整数には `long`、一般的な小数には `decimal` を使います。空の配列、nullのみのフィールド、互換性のない値、対応精度を超える数値は `JsonElement` になる場合があります。API文書と照らして確認してください。

サンプルだけでは必須フィールドや将来の値すべてを確定できません。モデルを利用する前に複数のレスポンスでテストしてください。データを別途記述するには [JSON Schema生成](../json-schema-generator/)、ウェブクライアントには [JSONからTypeScript](../json-to-typescript-zod/)を使えます。
