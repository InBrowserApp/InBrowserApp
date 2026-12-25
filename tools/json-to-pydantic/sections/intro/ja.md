## JSONレスポンスからPydanticモデルを生成

JSONオブジェクトや配列を貼り付けるか、ローカルファイルを開きます。ルートモデルに名前を付け、コードをコピーするか `models.py` をダウンロードします。生成器はブラウザー内で動作し、Python 3.10+とPydantic v2用のインポートを含みます。

例えばモデル名を `User` にして `{"userId":42,"active":true}` を入力します。生成されたクラスは `user_id` というPython属性を使い、エイリアスを通じて元のキーを受け入れます。

```python
from pydantic import BaseModel, Field


class User(BaseModel):
    user_id: int = Field(alias="userId")
    active: bool
```

Pydantic v2をインストール後、JSON文字列に対して `User.model_validate_json(text)` を呼び出します。生成されたインスタンスに `user.model_dump(by_alias=True, exclude_unset=True)` を使うと、元のキーを保持し、存在しなかったフィールドを省略できます。

## 配列、欠けたフィールド、nullの扱い

最上位の配列には `RootModel` を使います。生成器は全要素を調べてオブジェクト間のフィールドを結合します。ネストしたモデルは、それを使うクラスより前に現れます。

すべてのオブジェクトに `name` があり、一部の値がnullの場合、`name: str | None` のようなフィールドは依然として必須です。一部のオブジェクトが省略している場合、`name: str | None = None` なら省略できます。FastAPIでAPIリクエストを検証する際に重要なルールです。

## コードを使う前に確認すること

空の配列、nullのみのフィールド、互換性のない型から `Any` が生成される場合があります。日付とURLは文字列のままです。サンプルだけではAPIが保証するキー、許可される値、適用すべき制約はわかりません。API仕様と照らして型とデフォルト値を確認してください。言語に依存しない記述には [JSON Schema生成](../json-schema-generator/)を使えます。
