## 設定 Slack 應用程式通知格式

貼上版本說明、議題或報告中的 Markdown。複製 mrkdwn 文字供接受此格式的 Slack API 欄位使用，或選擇 **Section JSON** 取得單一 Block Kit section。將該物件加入負載的 `blocks` 陣列。轉換器在本機執行，不會傳送訊息或開啟連結。

Slack 在不同位置使用不同格式。訊息編輯器可能會原樣顯示 API 語法。如果應用程式已使用 [Markdown block](https://docs.slack.dev/reference/block-kit/blocks/markdown-block/)，就能直接接受標準 Markdown。

## mrkdwn 會有什麼變化？

- `**Ready**` 變成 `*Ready*`。標題變成粗體行，斜體使用底線，刪除線兩側各使用一個波浪號。
- `[Docs](https://example.org/guide)` 變成 `<https://example.org/guide|Docs>`。HTTP、HTTPS 和 mailto 連結使用 Slack 語法。相對連結需要絕對 URL 才能點擊。
- 清單使用項目符號、數字或工作符號。表格變成程式碼區塊中的純文字。圖片使用替代文字和連結。原始 HTML 會顯示為文字。

轉換器會逸出字面字元 `&`、`<` 和 `>`，讓 `<@U123>` 等文字不會變成手動提及。Slack 無法完全對應所有 Markdown 功能。傳送前請檢查巢狀強調、字面格式字元，以及包含反引號的程式碼。

## section 可以有多長？

[section block](https://docs.slack.dev/reference/block-kit/blocks/section-block/) 最多接受 3,000 個字元。計數器在 JSON 編碼前計算轉換後的 mrkdwn，包括逸出序列。JSON 選項將 `verbatim` 設為 `true`，以限制自動剖析。詳見 [Slack 文字格式](https://docs.slack.dev/messaging/formatting-message-text/)。

較長的訊息可在段落邊界拆分 Markdown。使用 [Markdown 轉文字轉換器](/zh-TW/tools/markdown-to-text-converter/)取得純文字，或在 [Markdown 預覽器](/zh-TW/tools/markdown-previewer/)查看來源。
