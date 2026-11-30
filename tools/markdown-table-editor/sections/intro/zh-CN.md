## 如何制作 Markdown 表格

在首行填写各列表头，按需添加行或列，再设置各列的对齐方式。生成的 Markdown 可以直接复制到 GitHub README、文档页面，或支持 GitHub Flavored Markdown 的笔记中。

```markdown
| Item     | Quantity |
| -------- | -------: |
| Notebook |        2 |
| Pen      |        5 |
```

## 将电子表格单元格或 CSV 转为 Markdown

在 Excel 或 Google 表格中选中并复制一组单元格，打开「导入表格」，选择「电子表格单元格（TSV）」。如果数据以逗号分隔，请选择 CSV。导入后，第一行会作为表头。你也可以导入现有 Markdown 文档中的第一个顶层表格。导入和编辑均在浏览器中完成。

## 单元格格式与列对齐

单元格支持粗体、链接和行内代码等 Markdown 格式。编辑器会自动转义竖线，让它保留在单元格内。导入的 CSV 或电子表格单元格中的换行会转为 HTML 换行。使用默认对齐方式时，由渲染器决定如何对齐。
