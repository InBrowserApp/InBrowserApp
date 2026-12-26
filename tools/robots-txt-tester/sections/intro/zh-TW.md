## Googlebot 能檢索這個網址嗎？

貼上網站 `/robots.txt` 的規則，輸入完整網址或 `/shop/item` 這類路徑，再選擇檢索器名稱。結果會隨編輯更新，可利用行號找到決定結果的規則。若要建立新檔案，請開啟 [robots.txt 產生器](../robots-txt-generator/)。

測試工具會將提供的規則套用至路徑和查詢字串，忽略 `#reviews` 等片段。它不會連線至網站、檢查 HTTP 回應，也不會驗證檔案是否屬於該主機。實際使用時，通訊協定、主機和連接埠必須相符。

## 哪條規則生效？

測試工具會合併使用者代理程式識別碼相同的群組，不區分大小寫。只有沒有完全相符的群組時才使用 `*` 群組。請測試 `Googlebot` 或 `Bingbot` 等產品識別碼，而非瀏覽器的完整使用者代理程式字串。不同檢索器可能使用別名或其他備用群組。

路徑區分大小寫。最長的相符模式生效；長度相同時 `Allow` 優先。例如，`Disallow: /shop/` 會封鎖 `/shop/item`，但 `Allow: /shop/public/` 允許檢索器造訪 `/shop/public/catalog`。空白的 `Disallow:` 不會施加限制。

星號符合零個或多個字元，結尾的錢字號限定字串結尾。因此 `Disallow: /*.pdf$` 會封鎖 `/guide.pdf`，但不符合 `/guide.pdf?v=2`。測試工具接受最大 500 KiB 的檔案，並評估 `User-agent`、`Allow` 和 `Disallow`。`Sitemap` 等其他欄位不決定檢索權限。

## 遭封鎖的網頁仍可能出現在搜尋結果中嗎？

可能。搜尋引擎可以透過連結發現網址。遭 robots.txt 封鎖的檢索器通常無法讀取網頁的 `noindex` 指令。請使用身分驗證保護私人內容。配對規則請參閱 [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309) 和 [Google 範例](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt)。
