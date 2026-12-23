## 如何将 CSV 转为 XML

从电子表格中复制并粘贴数据或打开 UTF-8 CSV 或 TSV 文件。查看预览，确认自动识别的分隔符是否正确。如果首行包含列名，请保持表头选项开启；否则首行成为数据，列名为 `column1`、`column2` 等。

根元素包含所有记录，每行数据对应一个子元素。制作商品目录时，将 `rows` 改为 `catalog`，`row` 改为 `product`。表头 `sku,title` 和记录 `001,"Tea & coffee, 2 kg"` 会生成以下 XML。

```xml
<catalog>
  <product>
    <sku>001</sku>
    <title>Tea &amp; coffee, 2 kg</title>
  </product>
</catalog>
```

## 特殊列名如何处理？

像 `sku` 这样不重复且符合命名规则的列名会直接用作元素名。如果任何表头为空、重复或不符合支持的命名规则，所有值都使用 field 元素，例如 `<field name="Unit price">12.50</field>`，以保留原始拼写和列顺序。若导入程序需要特定标签，请在 [CSV 编辑器](/zh-CN/tools/csv-editor/)中重命名表头。

## 准备导入

值保留为文本，空单元格生成空元素。包含分隔符或换行的字段须加引号，字段内引号须重复一次。空行会跳过，所有记录的字段数必须相同。

转换在本地运行。输入上限为 256 KiB、100 列和 50,000 个单元格，XML 输出上限为 2 MiB。若导入系统要求符合特定的 XSD，请用 [XML 架构验证器](/zh-CN/tools/xml-schema-validator/)检查结果。要从现有文档提取行，请使用 [XML 转 CSV](/zh-CN/tools/xml-to-csv-converter/)。
