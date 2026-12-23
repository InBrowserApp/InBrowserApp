## 如何將 CSV 轉為 XML

貼上試算表範圍或開啟 UTF-8 CSV 或 TSV 檔案。對照預覽檢查偵測出的分隔符號。如果首列包含欄名，請保持標題選項開啟；否則首列成為資料，欄名為 `column1`、`column2` 等。

根元素包住整個文件，每筆資料列成為子元素。製作商品目錄時，將 `rows` 改為 `catalog`，`row` 改為 `product`。標題 `sku,title` 和紀錄 `001,"Tea & coffee, 2 kg"` 會產生以下 XML。

```xml
<catalog>
  <product>
    <sku>001</sku>
    <title>Tea &amp; coffee, 2 kg</title>
  </product>
</catalog>
```

## 特殊欄名如何處理？

唯一標題如 `sku` 會成為元素名稱。如果任何標題為空、重複或不符合支援的命名規則，所有值都使用 field 元素，例如 `<field name="Unit price">12.50</field>`，以保留原始拼寫和欄順序。若匯入程式需要特定標籤，請在 [CSV 編輯器](/zh-TW/tools/csv-editor/)中重新命名標題。

## 準備匯入

值保留為文字，空白儲存格產生空元素。包含分隔符號或換行的欄位須加引號，欄位內引號須重複一次。空白行會略過，所有紀錄的欄位數必須相同。

轉換在本機執行。輸入上限為 256 KiB、100 欄和 50,000 個儲存格，XML 輸出上限為 2 MiB。若有指定綱要，請用 [XML 綱要驗證工具](/zh-TW/tools/xml-schema-validator/)檢查結果。要從現有文件擷取列，請使用 [XML 轉 CSV](/zh-TW/tools/xml-to-csv-converter/)。
