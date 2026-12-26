## 從 JSON 產生 Rust 結構體

貼上 API 回應或開啟 UTF-8 JSON 檔案。選擇根型別名稱，然後複製 Rust 程式碼或下載 `.rs` 檔案。產生器在本機執行。產生的程式碼會保留原始鍵名，不會包含範例值。

對於 `{"userId":42,"active":true}`，結構體包含欄位 `user_id: i64` 和 `active: bool`。屬性 `#[serde(rename = "userId")]` 保留 JSON 鍵。巢狀物件有各自的結構體。

## 使用 Serde 反序列化回應

在 Cargo 專案中執行 `cargo add serde --features derive` 和 `cargo add serde_json`。使用預設根名稱時，可用 `serde_json::from_str::<Response>(text)` 解析 JSON 字串。在應用程式中處理傳回的 `Result`。

對於頂層陣列，`Response` 是 `Vec` 的型別別名。在 `[{"id":1,"name":"Ada"},{"id":2}]` 中，第二項沒有 name 欄位，因此該欄位的型別為 `Option<String>`。缺少值和 null 都會反序列化為 `None`，預設序列化為 `null`。

## 檢查推斷的型別

整數在可能時使用 `i64` 或 `u64`。浮點值使用 `f64`，可能會對小數捨入。混合型別、空陣列和僅為 null 的欄位可能需要 `serde_json::Value`。非常大的數字可能損失精度或超出剖析器範圍。建議使用更多範例驗證產生的型別。如果 JSON 剖析失敗，可使用 [JSON 格式化工具](../json-formatter/)檢查。
