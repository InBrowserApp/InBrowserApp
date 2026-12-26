## How to find repeated phrases

Paste a draft or survey responses. Start with two words per phrase to find recurring pairs such as **fast delivery**. Select one for a word frequency list, or three to five for longer expressions. Use the filter to find phrases containing a particular word or part of a word. Download the matching rows as a UTF-8 CSV.

The input limit is 50,000 UTF-16 code units. Some characters, including many emoji, count as two units.

## How are counts and percentages calculated?

A sequence of consecutive words is called an **n-gram**. A pair is a bigram and a group of three is a trigram. The counting window moves one word at a time, so occurrences can overlap.

For example, **red blue red blue** contains three pairs. **red blue** occurs twice and **blue red** once. Their shares are **66.67%** and **33.33%**. The denominator is the total number of occurrences at the selected length, even after filtering. Ties follow the order of first appearance.

## What counts as a word?

The browser identifies words using the page language. Numbers count too. A line break or a separate punctuation mark ends a sequence, so two survey responses on different lines never form a phrase together. The browser can keep internal punctuation such as an apostrophe inside a word.

Uppercase and lowercase forms are grouped unless you enable case matching. Different endings remain separate. For reading time and overall word counts, use [Text Statistics](/tools/text-statistics/). To visualize individual words, try the [Word Cloud Generator](/tools/word-cloud-generator/).
