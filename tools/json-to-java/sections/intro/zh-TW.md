## 從 API 回應產生 Java 類別

貼上 JSON 物件或陣列，或開啟 UTF-8 檔案。設定公開類別名稱，然後複製程式碼或下載對應的 `.java` 檔案。處理在瀏覽器中完成。程式碼包含屬性名稱和推斷型別，分享前請檢查這些名稱。

例如，`{"user_id":42,"active":true}` 產生公開欄位 `Long userId` 和 `Boolean active`。Jackson 的 `@JsonProperty("user_id")` 將原始鍵對應到 Java 欄位。巢狀物件成為同一檔案中的靜態類別。

## 使用 Jackson 讀取 JSON

將 Jackson Databind 2.x 加入專案。使用預設類別名稱和名為 `json` 的字串，在處理 `IOException` 的方法中使用以下程式碼。

```java
var mapper = new com.fasterxml.jackson.databind.ObjectMapper();
Response data = mapper.readValue(json, Response.class);
```

頂層陣列產生 `ArrayList` 子類別。對於 `[{"id":1,"name":"Ada"},{"id":2}]`，兩筆記錄都參與產生項目類別。第二項的 `name` 為 null。缺少欄位和明確的 null 在 Java 中可能具有相同值。

## 檢查推斷的型別

字串保持為字串，包括日期和帶前導零的 ID。整數使用 `Long` 或 `BigInteger`，小數使用 `BigDecimal`。空陣列、僅含 null 的欄位和混合型別可能需要 `JsonNode`。請根據 API 文件檢查這些欄位。不支援空屬性名稱。

範例無法證明哪些欄位是必填的。使用 [JSON Schema 產生器](../json-schema-generator/)單獨描述結構，或為網頁用戶端[產生 TypeScript 型別](../json-to-typescript-zod/)。
