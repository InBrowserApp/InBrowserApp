## 如何閱讀 JUnit XML 報告？

從 CI 工作下載 XML 成品，或選擇本機測試報告。例如 Maven Surefire 常將 `TEST-*.xml` 寫入 `target/surefire-reports`。使用 pytest 時，執行 `pytest --junitxml=report.xml` 並開啟產生的檔案。每次選擇一份 UTF-8 報告。

選取狀態數量可篩選結果，並可依測試名稱、類別或套件搜尋。展開有詳細資訊的案例，查看訊息、堆疊追蹤或擷取的輸出。只複製需要的內容，分享前檢查日誌是否含有機密。

## 測試狀態代表什麼？

檢視器讀取單一 `testsuite` 或 `testsuites` 集合下的 `testcase` 元素，包括巢狀套件。例如名為 `test_total` 的案例含有 `<failure message="Expected 42"/>` 時，計為一個失敗測試。`time` 值 `0.25` 表示四分之一秒。

- `failure` 通常代表斷言不成立。
- `error` 常代表非預期例外或設定問題。
- `skipped` 表示測試未執行。
- 沒有這三種子元素的案例計為通過；若同時出現多種，依 error、failure、skipped 的順序優先。

## 為什麼總數可能與 CI 儀表板不同？

數量來自此檔案中的個別案例，而非套件屬性中的總數。重複名稱分別計算。CI 儀表板可能合併多個檔案或將重試分組。本工具不解讀執行器專屬狀態屬性及重試擴充，只顯示直接附於案例的輸出。只有套件總數的報告沒有個別結果可顯示。

搜尋其他主控台日誌可使用[文字日誌檢視器](/zh-TW/tools/text-log-viewer/)；查看 XML 結構可使用 [XML 轉 JSON](/zh-TW/tools/xml-to-json-converter/)。
