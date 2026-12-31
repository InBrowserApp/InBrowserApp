## 将 Google Tasks 导出到 Excel 或 Google 表格

打开 [Google 导出（Takeout）](https://takeout.google.com/)，先取消全选，再选中 Google Tasks 并创建导出。下载归档文件并解压，然后在这里打开 Tasks 文件夹中的 `Tasks.json`。检查预览后下载 CSV。转换在浏览器中完成，无需访问你的 Google 账号。

## 任务列表和子任务在表格中如何显示？

每个任务占一行，顺序与源文件一致。例如，如果“预订会议室”是“筹备研讨会”的子任务，表格中会同时列出这两个任务。子任务所在行的 `Parent task` 列会显示“筹备研讨会”。工具只在同一列表内匹配父任务 ID。如果找不到父任务，或该 ID 对应多个任务，父任务标题会留空，但仍会导出父任务 ID。

CSV 使用英文列名，保留 `needsAction` 和 `completed` 等状态代码。已完成的任务也会导出。源文件中如有已删除或隐藏的条目，也会保留。可筛选 `Deleted` 和 `Hidden` 列来排除这些条目。标题、备注和 ID 都没有的条目会被跳过。

## 截止日期与计划开始时间

截止时间和计划开始时间可能不同。CSV 将两者分别保存在 `Due` 和 `Scheduled start` 列中。开始时间优先采用标记为当前的时间，否则使用第一个可用的开始时间。日期字符串保留原始时区。文件只反映导出时的状态，不会重新创建重复提醒。

请按 UTF-8 编码导入 CSV，并将 ID 列和日期列设为文本，防止内容被自动更改。可能被当作公式的内容前会加一个英文单引号。分享前可用 [CSV 编辑器](/zh-CN/tools/csv-editor/) 检查私人备注，也可[将 CSV 转为 XLSX](/zh-CN/tools/csv-to-xlsx-converter/) 以生成 Excel 工作簿。
