## 如何计算骑行 TSS

输入骑行当天的功能性阈值功率（FTP），以及码表或训练应用报告的标准化功率（NP）。使用活动计时器运行的时间，不包括暂停。可输入 90 分钟，也可输入 1 小时 30 分钟。空白时间字段按零计算。

要导入骑行记录，请打开包含一次骑行的 FIT 活动文件。计算器读取记录中的 `normalized_power` 和 `total_timer_time` 字段，FTP 需另行输入。有些设备记录功率样本却不保存 NP；计算器不会根据样本重算 NP，也不会用平均功率代替。

## 训练压力分数和强度因子

强度因子（IF）等于标准化功率除以 FTP。骑行时长（小时）乘以 IF 的平方，再乘以 100，即得到基于功率的训练压力分数（TSS）。

例如骑行 90 分钟，NP 为 200 W，FTP 为 250 W，IF 为 `200 ÷ 250 = 0.8`。本次骑行得到 `1.5 × 0.8² × 100 = 96` TSS，即每小时 64 分。以 FTP 骑行一小时得到 100 TSS。短时间高强度运动的 IF 可超过 1。计算使用未经四舍五入的比值。

## 为什么分数可能与训练应用不同？

标准化功率比简单平均值更重视高强度发力，爬坡或间歇骑行时差异可能很大。请检查骑行当天的 FTP、暂停时间处理方式以及应用是否重新计算 NP。心率和跑步分数使用其他方法。相同 TSS 的两次骑行，强度分布可能截然不同。

参阅 [TrainingPeaks 公式](https://www.trainingpeaks.com/learn/articles/estimating-training-stress-score-tss/)。使用[骑行功率区间计算器](/zh-CN/tools/cycling-power-zone-calculator/)将 FTP 转换为训练区间，或[将 FIT 样本导出为 CSV](/zh-CN/tools/fit-to-csv-converter/)查看记录的瓦数。
