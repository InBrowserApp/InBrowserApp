## 從 JSON 產生 Kotlin 資料類別

貼上 JSON 物件或陣列，或開啟 UTF-8 檔案。選擇根類型名稱，再複製 Kotlin 程式碼或下載 `.kt` 檔案。產生器在瀏覽器中執行。程式碼包含屬性名稱，分享前請先檢查。

對於 `{"user_id":42,"active":true}`，產生器會建立包含 `val userId: Long` 和 `val active: Boolean` 的 `@Serializable` 資料類別。`@SerialName("user_id")` 註解會保留原始 JSON 鍵。巢狀物件會各自產生類別。

## 解碼 API 回應

啟用 Kotlin 序列化編譯器外掛程式，並加入 `kotlinx-serialization-json` 函式庫。使用預設類型名稱，並將 JSON 字串放在 `text` 中，即可在應用程式中使用下列表達式。

```kotlin
kotlinx.serialization.json.Json.decodeFromString<Response>(text)
```

對於最上層陣列，`Response` 是清單的類型別名。在 `[{"id":1,"name":"Ada"},{"id":2}]` 中，第二筆紀錄缺少 name 鍵，因此項目類別使用 `val name: String? = null`。若每筆紀錄都有該鍵，但部分值為 null，屬性可為 null，卻沒有預設值。

## 檢查推斷的類型

範例無法證明哪些欄位為必填。字串會保留為字串，包括日期。符合有號 64 位元範圍的整數使用 `Long`。小數可能使用 `Double`，因而產生捨入；用於金額前請檢查精確度。空陣列、混合類型和超出支援範圍的數字可能需要 `JsonElement`。

使用 [JSON Schema 產生器](../json-schema-generator/)另外描述資料，或為 Jackson [產生 Java 類別](../json-to-java/)。
