## 為 Flutter 產生 Dart 模型

貼上 API 回應或開啟 UTF-8 JSON 檔案。設定根型別名稱，然後將程式碼複製到專案或下載 `.dart` 檔案。產生過程在本機執行，程式碼保留原始 JSON 鍵。分享前請檢查這些鍵。

對於 `{"user_id":42,"active":true}`，類別包含 final 欄位 `int userId` 和 `bool active`。`fromJson` 工廠讀取 `user_id`，`toJson` 寫入相同的鍵。巢狀物件會產生各自的類別。

## 解碼及編碼回應

產生的 Dart 3 程式碼使用 `dart:convert`，不必安裝套件或執行建置步驟。使用預設名稱並將 JSON 字串放在 `text` 中，即可在應用程式中呼叫以下輔助函式。

```dart
final data = decodeResponse(text);
final body = encodeResponse(data);
```

對於 `[{"id":1,"name":"Ada"},{"id":2}]`，`Response` 是 `List<ResponseItem>` 的別名。第二個項目沒有 name，因此 `name` 變成 `String?`。缺少的欄位寫回時可能是 `null`。

## 檢查推斷的型別

範例無法涵蓋 API 所有可能的回應。字串（包括日期）仍為字串。空列表和不相容的值可能產生 `Object?`。請檢查大型識別碼和小數金額，因為 JSON 解碼可能損失精度，尤其在網頁上。可考慮以字串傳送識別碼。

使用 [JSON 格式化工具](../json-formatter/)檢查更多範例，或使用 [JSON Schema 產生器](../json-schema-generator/)描述預期結構。
