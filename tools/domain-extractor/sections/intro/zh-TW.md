## 從一欄 URL 擷取網域

從試算表、書籤清單或報告中，每行貼上一個網址。工具會移除通訊協定、登入資訊、連接埠、路徑、查詢參數和片段識別碼，依原始順序保留每個網域第一次出現的結果。可將結果複製到新欄位或下載為純文字檔案。

例如，`https://shop.example.co.uk/cart?id=42` 和 `www.example.co.uk` 會得到一個結果 `example.co.uk`。保留子網域後，則會得到兩個主機名稱：`shop.example.co.uk` 和 `www.example.co.uk`。關閉去重即可保留重複結果。

## 什麼算是網域？

預設結果是可註冊網域，有時也稱為根網域。它包含公共後綴及其左側的一個標籤。如果只取主機名稱最後兩部分，使用該後綴的網站都會得到 `co.uk`。

內建的公共後綴清單也包含私人後綴。例如，`alice.github.io` 和 `bob.github.io` 仍會視為不同網站。輸出皆為小寫。國際化網域名稱使用 ASCII [Punycode](/zh-TW/tools/unicode-punycode-converter/)，因此 `bücher.de` 會變成 `xn--bcher-kva.de`。

## 為什麼結果比輸入行數少？

工具接受 HTTP 和 HTTPS 連結、以 `//` 開頭的網址，以及可帶路徑的裸主機名稱。空行、電子郵件地址、IP 位址、無效主機名稱、沒有網站名稱的後綴，以及內建清單中沒有的後綴都會被略過。即使關閉去重，被略過的行也不會留下佔位項目。處理完全在瀏覽器中進行，不會檢查網站是否存在。

段落中的連結可先[從文字擷取 URL](/zh-TW/tools/url-extractor/)。網頁原始碼則可使用 [HTML 連結擷取工具](/zh-TW/tools/html-link-extractor/)。
