## 将一列文本转换为 YAML 列表

粘贴一列名称、产品代码或测试输入，或打开 UTF-8 TXT 文件。默认模式创建 YAML 序列，每个非空行对应一个字符串。它保留顺序、重复项以及每行中的空格，包括两端的空格。

例如，粘贴以下三行。

```text
001
true
North: blue
```

YAML 读取器会看到三个字符串，等同于 `["001", "true", "North: blue"]`。 转换器会在需要时添加引号，保留前导零，使 `true` 仍为文本，并防止冒号创建键。您可以将结果复制到配置文件或下载为 `.yaml`。

## 将消息或模板保持完整

对于电子邮件模板、发行说明或段落，请选择单个字符串选项。整个输入将成为一个 YAML 值。空行和末尾换行符都有意义。两种模式都会将 Windows 和旧版 Mac 换行符统一为 LF。

## 如果文本已有键怎么办？

此工具将每一行视为数据，不会根据标点推断配置结构。要保留现有键和值，请使用 [JSON 转 YAML 转换器](/zh-CN/tools/json-to-yaml-converter/)、 [TOML 转 YAML 转换器](/zh-CN/tools/toml-to-yaml-converter/) 或 [.env 转换器](/zh-CN/tools/env-converter/)。
