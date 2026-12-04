## 如何在线打开 NPY 或 NPZ 文件

选择或拖入 NumPy `.npy` 或 `.npz` 文件。NPY 文件存储一个数组，NPZ 文件是包含 NPY 数组的 ZIP 压缩文件。使用数组选择器切换 NPZ 文件中的命名数组，包括使用 `numpy.savez_compressed` 创建的压缩文件。

## 查看数组形状、数据类型和数值

形状列出每个轴的长度。例如，`[6, 4]` 表示六行四列。数据类型（dtype）按文件中的存储形式显示。数值预览可用于抽查数据，索引从零开始，样本按声明的 C 或 Fortran 存储顺序排列。

## 支持的格式和数据类型

查看器读取 NPY 格式版本 1、2 和 3，并预览标准整数、浮点数、复数、布尔值和定长文本。数组头部还提供结构化数组和 Python 对象数组的元数据。数值预览在本地运行，仅使用所选数组的有限部分。经过 pickle 序列化的 Python 对象不会被打开。

[NumPy NPY 格式规范](https://numpy.org/doc/stable/reference/generated/numpy.lib.format.html) · [NumPy NPZ 压缩文件文档](https://numpy.org/doc/stable/reference/generated/numpy.savez.html)
