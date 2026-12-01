## 分析 HTTP 快取標頭

從瀏覽器開發者工具的「網路」分頁複製某個請求的回應標頭。對於以一致方式處理 HEAD 和 GET 的端點，也可以使用 `curl -I` 的輸出。每行貼上一個標頭，HTTP 狀態行可有可無。如果文字包含一連串 HTTP 回應，分析器會使用最後一個回應。文字會在瀏覽器中處理。

## 比較瀏覽器和 CDN 的快取有效期

對於 `Cache-Control: public, max-age=300, s-maxage=3600`，瀏覽器的新鮮度有效期為五分鐘。CDN 或代理伺服器等共用快取的有效期為一小時，因為 `s-maxage` 在共用快取中優先生效。如果兩個時長指令都不適用，分析器會在可用時使用 `Expires` 與 `Date` 之間的差值。

有效期從來源伺服器產生回應時開始計算，因此回應抵達時可能已經用掉一部分。查看 `Age` 可了解上游快取回報的回應存續時間。這些標頭描述的是快取政策；要確認命中或未命中，請查看 CDN 的回應標頭或記錄。請求方法、回應狀態、授權資訊和 CDN 設定也可能影響儲存。

## 了解儲存與重新驗證

`no-store` 指示快取不要儲存回應。`private` 將儲存範圍限制在使用者自己的快取中。`no-cache` 要求在重複使用前檢查。快取可以使用 `ETag` 或 `Last-Modified` 發出條件式請求來完成檢查。如果內容未變更，伺服器可以回傳 `304 Not Modified`。

`Vary` 告訴快取哪些請求標頭用來區分回應的不同版本。例如，`Vary: Accept-Encoding` 依用戶端接受的編碼區分回應。`Vary: *` 會阻止透過標頭值將已儲存的回應與後續請求比對。請參閱 [MDN 的 HTTP 快取指南](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)和 [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html)。
