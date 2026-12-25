## 從 JSON 回應產生 Pydantic 模型

貼上 JSON 物件或陣列，或開啟本機檔案。命名根模型，然後複製程式碼或下載 `models.py`。產生器在瀏覽器中執行，並包含 Python 3.10+ 和 Pydantic v2 所需的匯入。

例如，將模型命名為 `User` 並輸入 `{"userId":42,"active":true}`。產生的類別使用名為 `user_id` 的 Python 屬性，同時透過別名接受原始鍵。

```python
from pydantic import BaseModel, Field


class User(BaseModel):
    user_id: int = Field(alias="userId")
    active: bool
```

安裝 Pydantic v2 後，在 JSON 字串上呼叫 `User.model_validate_json(text)`。對產生的執行個體使用 `user.model_dump(by_alias=True, exclude_unset=True)` 可保留原始鍵並省略缺少的欄位。

## 如何處理陣列、缺少的欄位和 null？

頂層陣列使用 `RootModel`。產生器檢查所有項目並合併物件間的欄位。巢狀模型位於使用它們的類別之前。

如果每個物件都包含 `name` 但有些值為 null，`name: str | None` 等欄位仍是必填的。如果有些物件省略它，`name: str | None = None` 允許不提供該欄位。使用 FastAPI 驗證 API 請求時，這些規則很重要。

## 使用程式碼前應檢查什麼？

空陣列、僅含 null 的欄位和不相容的型別可能產生 `Any`。日期和 URL 保持為字串。範例無法說明 API 保證哪些鍵、允許哪些值或應強制哪些限制。請依 API 契約檢查型別和預設值。需要與語言無關的描述，可使用 [JSON Schema 產生器](../json-schema-generator/)。
