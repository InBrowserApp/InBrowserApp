## 如何将 CSV 转换为 JSON Lines

粘贴电子表格区域或打开 UTF-8 CSV 或 TSV 文件。对照预览检查检测到的分隔符。默认使用首行作为 JSON 键；每个表头都必须唯一且非空。如果文件以数据开头，请关闭首行选项，生成 `column1` 和 `column2` 等键。

每条数据记录都会变成独立的 JSON 对象。空行会被跳过，空单元格则保留为空字符串。包含分隔符或换行符的字段请用引号括起。带引号字段内的换行符会变成 `\n` 等转义序列，使对象保持在一行中。转换在浏览器本地完成。

## 商品代码示例

```csv
sku,title,qty
001,"Tea, green",2
002,Coffee,0
```

启用值检测后，数量会变成数字。由于商品代码有前导零，它们会保留为文本。

```jsonl
{"sku":"001","title":"Tea, green","qty":2}
{"sku":"002","title":"Coffee","qty":0}
```

账号及其他标识符请关闭检测。默认所有值都是字符串。检测功能识别 JSON 数字和小写字面量 `true`、`false`、`null`，即使它们位于带引号的 CSV 字段中也一样。转换器直接写入数字标记，但某些读取程序会对大整数进行舍入。日期、逗号小数和首尾带空格的值仍为文本。

## 何时使用 JSONL 或 NDJSON

[JSON Lines](https://jsonlines.org/) 和 NDJSON 使用换行符分隔记录。BigQuery 等批量导入工具可以逐个读取对象。下载的 UTF-8 文件没有字节顺序标记，并以换行符结尾。即使预览被截短，复制和下载仍包含所有记录。

使用 [JSONL 查看器](../jsonl-viewer/)检查单条记录。如果 API 需要单个数组，请选择 [CSV 转 JSON](../csv-to-json-converter/)。要将记录导回电子表格，请使用 [JSONL 转 CSV](../jsonl-to-csv-converter/)。
