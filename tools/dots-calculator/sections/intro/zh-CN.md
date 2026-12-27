## 如何计算 DOTS 分数

DOTS（Dynamic Objective Team Scoring）根据运动员的体重折算力量举总成绩，便于比较不同体重级别的表现。选择男子或女子公式并输入过磅时的实际体重，避免直接填写体重级别上限。

使用已记录的总成绩，或输入同一场比赛中深蹲、卧推和硬拉的最高有效成绩。若输入磅，计算器按 1 lb = 0.45359237 kg 将体重和总成绩转换为千克。

## 83 kg 运动员示例

深蹲 210 kg、卧推 140 kg、硬拉 250 kg，得到 **600 kg 总成绩**。体重 83 kg 时，男子系数约为 0.675087。600 乘以完整精度的系数得到 **405.05 DOTS 分**。

反向计算时选择**目标 DOTS 分数**，将目标除以系数。同一体重下要达到 400 分，所需总成绩向上进位到 592.52 kg。如果比赛只允许以 2.5 kg 递增，下一个可达到的总成绩为 595 kg。使用[杠铃片计算器](/zh-CN/tools/barbell-plate-calculator/)规划试举配片。

## 体重如何影响系数

系数等于 500 除以体重的四次多项式。根据 [OpenPowerlifting](https://gitlab.com/openpowerlifting/opl-data/-/blob/main/crates/coefficients/src/dots.rs)，男子公式使用 40 至 210 kg，女子公式使用 40 至 150 kg。超出范围时，最近的端点决定系数，总成绩保持不变。

DOTS、Wilks 和 IPF GL 使用不同公式。请比较使用同一体系及类似装备规则计算的分数。要根据训练组估算，可使用[一次最大重量计算器](/zh-CN/tools/one-rep-max-calculator/)。
