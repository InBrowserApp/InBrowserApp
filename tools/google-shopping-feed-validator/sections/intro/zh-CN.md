## 上传前检查 Google Shopping Feed

打开 Google Merchant Center 商品文件或粘贴其内容。检查工具支持制表符分隔的文本以及 Google RSS 或 Atom XML。您也可以先检查 CSV 数据，再将其保存为供 Merchant Center 使用的制表符分隔文件。选择 **试用示例**，了解缺失属性和错误链接的显示方式。文件会在浏览器中处理。

## 修正字段、价格、库存状况和链接

每个商品都需要独立的 `id` 和基本属性，包括商品名、说明、商品链接、图片链接、价格和库存状况。属性名称请使用英文，多词名称使用下划线，例如 `image_link`。报告会标明表格行或 XML 商品，并在有商品 ID 时显示该 ID。

价格请写成 `19.99 USD` 这样的格式，使用小数点和三位字母货币代码。库存状况请使用 `in_stock`、`out_of_stock`、`preorder` 或 `backorder`。预订和延期交货商品需添加 `availability_date`。请使用完整的 HTTP 或 HTTPS 链接，并将网址中的空格编码为 `%20`。

## 再次检查修正后的 Feed

编辑原始文件，然后重新打开或粘贴更新后的数据，选择 **检查 Feed**。文本文件的第 1 行是标题行。XML 商品按文件顺序编号。

这些检查涵盖 Feed 内容和链接语法。Merchant Center 还会将 Feed 与商品页面进行比较，并应用适用于您的市场、类别和账号的规则。相关要求和其他属性请参阅 [Google 商品数据规范](https://support.google.com/merchants/answer/7052112?hl=en)。
