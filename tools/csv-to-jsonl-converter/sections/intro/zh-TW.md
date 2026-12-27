## 如何將 CSV 轉換為 JSON Lines

貼上試算表範圍或開啟 UTF-8 CSV 或 TSV 檔案。對照預覽檢查偵測到的分隔符號。預設以第一列作為 JSON 鍵；每個標頭都必須唯一且非空白。如果檔案以資料開頭，請關閉第一列選項，產生 `column1` 和 `column2` 等鍵。

每筆資料紀錄都會變成獨立的 JSON 物件。空白行會略過，空白儲存格則保留為空字串。包含分隔符號或換行符號的欄位請用引號括住。引號內的換行會變成 `\n` 等跳脫序列，讓物件維持在一行。轉換在瀏覽器本機執行。

## 商品代碼範例

```csv
sku,title,qty
001,"Tea, green",2
002,Coffee,0
```

啟用值偵測後，數量會變成數字。由於商品代碼有前導零，會保留為文字。

```jsonl
{"sku":"001","title":"Tea, green","qty":2}
{"sku":"002","title":"Coffee","qty":0}
```

帳號及其他識別碼請關閉偵測。預設所有值都是字串。偵測功能會辨識 JSON 數字和小寫常值 `true`、`false`、`null`，即使它們位於引號括住的 CSV 欄位中也一樣。轉換器直接寫入數字，但部分讀取程式會將大整數四捨五入。日期、小數逗號和前後有空格的值仍為文字。

## 何時使用 JSONL 或 NDJSON

[JSON Lines](https://jsonlines.org/) 和 NDJSON 使用換行符號分隔紀錄。BigQuery 等批次匯入工具可以逐一讀取物件。下載的 UTF-8 檔案沒有位元組順序標記，並以換行結尾。即使預覽遭截短，複製和下載仍包含所有紀錄。

使用 [JSONL 檢視器](../jsonl-viewer/)檢查個別紀錄。如果 API 需要單一陣列，請選擇 [CSV 轉 JSON](../csv-to-json-converter/)。要將紀錄匯回試算表，請使用 [JSONL 轉 CSV](../jsonl-to-csv-converter/)。
