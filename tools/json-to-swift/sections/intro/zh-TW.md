## 從 JSON 產生 Swift 結構體

貼上 JSON 物件或陣列，或開啟 UTF-8 檔案。設定根型別名稱，然後將程式碼複製到 Xcode 或下載 `.swift` 檔案。產生器在瀏覽器中執行。產生的程式碼包含 JSON 鍵，分享前請檢查。

對於 `{"user_id":42,"active":true}`，產生的結構體包含 `let userId: Int64` 和 `let active: Bool`。`CodingKeys` 列舉將 `userId` 對應到 `"user_id"`。使用預設的鍵解碼策略，讓對應套用至原始鍵。

## 解碼 API 回應

使用預設名稱，將 JSON 放在名為 `data` 的 Foundation `Data` 值中，在可擲出錯誤的函式中解碼。

```swift
import Foundation

let response = try JSONDecoder().decode(Response.self, from: data)
```

對於 `[{"id":1,"name":"Ada"},{"id":2}]`，`Response` 是陣列的型別別名。第二筆紀錄沒有名稱，因此項目結構體使用 `let name: String?`。缺少的鍵和明確的 `null` 都會解碼為 `nil`。再次編碼模型時可能省略這些鍵。

## 檢查推斷的型別

範例無法證明欄位一定存在。日期仍為字串。有號 64 位元整數使用 `Int64`。小數解碼為 `Double` 時可能發生捨入。請依 API 契約檢查金額和大型識別碼。空陣列、混合值和只有 null 的欄位可能使用隨附的 `JSONValue` 型別。極大的數字可能超出解碼器限制。

使用 [JSON Schema 產生器](../json-schema-generator/)另行描述回應，或為 Android 用戶端[產生 Kotlin 資料類別](../json-to-kotlin/)。
