## How to read a confusion matrix

Choose the class you want to detect as positive. In a spam filter, spam is positive and ordinary mail is negative. The rows show actual classes and the columns show predictions. Enter **counts** at a single decision threshold. Use zero for an outcome that never occurred.

The example contains 200 messages. The filter correctly delivered 90 ordinary messages (TN) and flagged 80 spam messages (TP). It also flagged 10 ordinary messages (FP) and missed 20 spam messages (FN).

If your software puts predictions in rows, transpose the table first. With negative first and positive second, the top row is `TN, FP` and the bottom row is `FN, TP`. Check the class order before copying a matrix from scikit-learn.

## Precision, recall and F1 score

- **Precision** asks how many flagged messages were spam. `TP / (TP + FP)` gives 80 out of 90, or **88.89%**.
- **Recall** (sensitivity) asks how much spam the filter caught. `TP / (TP + FN)` gives 80 out of 100, or **80%**.
- **F1** is the harmonic mean of precision and recall when both are positive. The count formula `2 × TP / (2 × TP + FP + FN)` gives **84.21%**.

When blocking an important message is costly, watch precision. When missing spam matters more, watch recall. A single matrix describes one threshold. Comparing thresholds requires a separate set of counts for each.

## When accuracy can mislead

Accuracy is the fraction of all cases classified correctly, `(TP + TN) / total`. A filter that delivers every message gets 99% accuracy if just 1% of messages are spam, yet catches none of them.

Specificity is `TN / (TN + FP)`. The false positive rate is `FP / (TN + FP)`. Balanced accuracy averages specificity and recall, giving both actual classes equal weight. To explore how the base rate changes precision, try the [Bayes’ Theorem Calculator](../bayes-theorem-calculator/).

A dash indicates a zero denominator. With no positive predictions, precision is undefined. If there are actual positives, recall and F1 are both zero. Balanced accuracy requires at least one actual case in each class.
