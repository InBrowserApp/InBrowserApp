## 從 JSON 回應產生 C# 類別

貼上 JSON 物件或陣列，或開啟 UTF-8 JSON 檔案。選擇根類別名稱，然後複製程式碼或下載 `Models.cs`。產生作業在瀏覽器中執行。屬性名稱會出現在原始碼中，分享前請檢查。

例如，`{"user_id":42,"isActive":true}` 會產生名為 `UserId` 的 `long` 屬性和名為 `IsActive` 的 `bool` 屬性。即使 C# 名稱需要更改，`JsonPropertyName` 屬性也會保留原始 JSON 鍵。

## 使用 System.Text.Json 讀取資料

將產生的檔案加入 .NET 8 專案。使用預設類別名稱和名為 `json` 的字串，可如下反序列化：

```csharp
var result = System.Text.Json.JsonSerializer.Deserialize<Response>(json);
```

頂層陣列會產生集合類別。對於 `[{"id":1,"name":"Ada"},{"id":2}]`，產生器檢查兩筆記錄，由於第二筆省略了 `Name`，因此將其設為可為 null。在 C# 中，缺少的屬性和明確的 null 都可能變成 null。

## 檢查推斷的型別

字串保持為字串，包括日期和帶前導零的識別碼。一般整數使用 `long`，常見小數使用 `decimal`。空陣列、僅含 null 的欄位、不相容的值及超出支援精度的數字可能產生 `JsonElement`。請根據 API 文件檢查這些欄位。

範例無法確定所有必填欄位或未來的值。依賴模型前請使用更多回應進行測試。使用 [JSON Schema 產生器](../json-schema-generator/)單獨描述資料，或為網頁用戶端使用 [JSON 轉 TypeScript](../json-to-typescript-zod/)。
