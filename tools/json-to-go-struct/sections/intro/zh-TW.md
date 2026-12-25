## 從 JSON 產生 Go 結構體

貼上 JSON 物件或陣列，或開啟本機檔案。選擇如 `User` 的匯出型別名稱。將宣告複製到套件中，或下載完整 Go 原始碼檔案並調整套件名稱。處理在瀏覽器中完成。

例如，`{"user_id":42,"active":true}` 會產生以下欄位。Go 讀取資料時，標籤保留原始 JSON 鍵。

```go
type User struct {
    UserID json.Number `json:"user_id"`
    Active bool `json:"active"`
}
```

## 陣列和缺少的欄位如何處理？

產生器檢查所有陣列項目並合併物件欄位。巢狀物件使用內嵌結構體。型別已知的缺少欄位或有時為 null 的欄位會使用指標，缺少的欄位還會加入 `omitempty`。解碼到新結構體時，缺少和 null 都可能變成 nil。

數字使用 `json.Number` 保持大型 ID 的精確度。匯入 `encoding/json`，依需要呼叫 `Int64()` 或 `Float64()` 並檢查錯誤。字串（包括日期）保持為字串。

## 需要檢查什麼？

空陣列、混合型別和只有 null 的範例會使某些型別未知，因此程式碼使用 `any`（Go 1.18 或更新版本）。鍵無法表示為標籤的物件（例如鍵含逗號）使用 `map[string]any`。對於 `any` 中的數字，使用 `Decoder.UseNumber()` 避免捨入。

依 API 契約檢查推斷的型別。範例無法保證哪些欄位是必填的。使用 [JSON Schema 產生器](/zh-TW/tools/json-schema-generator/)探索結構描述。
