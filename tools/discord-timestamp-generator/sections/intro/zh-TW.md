## 如何在 Discord 訊息中加入時間戳

選擇活動的時區並輸入當地日期和時間。複製標籤，直接貼到訊息中，不要加反引號。預覽使用裝置的時區。Discord 會依每位讀者的時區和語言顯示同一時刻，因此日期可能相差一天。

## 該使用哪種 Discord 時間戳格式？

活動公告可以同時使用完整日期時間和倒數。例如，`<t:1767225600:F>` 和 `<t:1767225600:R>` 都表示 UTC 時間 2026 年 1 月 1 日 00:00。前者顯示星期、日期和時間；後者隨活動接近而變化，活動後則顯示經過的時間。

[Discord 時間戳樣式](https://docs.discord.com/developers/reference#message-formatting-timestamp-styles)區分大小寫。時間使用 `t` 或 `T`，日期使用 `d` 或 `D`，含月份名稱和時間的日期使用 `f` 或 `F`，數字日期和時間使用 `s` 或 `S`。預覽的措辭和捨入方式僅為近似。

## 為什麼時間看起來不對？

Discord 使用整數 Unix 秒數。貼上毫秒會多出三位數字。可用 [Unix 時間戳轉換器](/zh-TW/tools/unix-timestamp-converter/)檢查現有數字。時鐘撥回當天，同一本地時間可能出現兩次；複製前請選擇正確的 UTC 偏移量。使用[會議時間規劃器](/zh-TW/tools/meeting-time-planner/)尋找適合多個城市的時間。
