## 將一欄文字轉成 YAML 清單

貼上一欄名稱、產品代碼或測試輸入，或開啟 UTF-8 TXT 檔案。預設模式會建立 YAML 序列，每個非空白行對應一個字串。順序、重複項目及每行的空格（包括前後空格）都會保留。

例如，貼上下列三行。

```text
001
true
North: blue
```

YAML 讀取器會看到三個字串，等同於 `["001", "true", "North: blue"]`。 轉換器會在必要時加上引號，保留前導零，讓 `true` 維持文字，並避免冒號建立鍵。您可以將結果複製到設定檔或下載為 `.yaml`。

## 將訊息或範本保留在一起

電子郵件範本、版本資訊或段落可選用單一字串選項。整個輸入會成為一個 YAML 值。空白行和最後的換行符號都有意義。兩種模式都會將 Windows 和舊版 Mac 的換行符號統一為 LF。

## 如果文字已經有鍵呢？

此工具將每行視為資料，不會根據標點推斷設定結構。若要保留現有的鍵和值，請使用 [JSON 轉 YAML 轉換器](/zh-TW/tools/json-to-yaml-converter/)、 [TOML 轉 YAML 轉換器](/zh-TW/tools/toml-to-yaml-converter/) 或 [.env 轉換器](/zh-TW/tools/env-converter/)。
