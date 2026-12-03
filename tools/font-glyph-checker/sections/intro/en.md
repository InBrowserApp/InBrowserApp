## Check a font against the text you will use

Find missing Chinese characters, Japanese kana, accents, and symbols before approving a print proof or shipping a web font. Open one TTF, OTF, WOFF, or WOFF2 file and paste the final text. The checker reads the font and text in your browser.

## Find and copy the missing characters

Use **Choose font file** to open the exact font that will be delivered, such as the subsetted WOFF2 used by your site. Paste your copy into **Text to check** or use **Insert sample text** to test mixed scripts and symbols.

The result lists each missing character once, with its Unicode code point and how often it occurs. Use **Copy missing characters** to check a second font or share the list with a designer. For example, if `漢` appears twice and the font has no mapping for it, the result shows `U+6F22` and two occurrences.

## Interpret font coverage and fallback

The checker looks up Unicode code points in the selected font’s character map. Spaces, control characters, and default-ignorable characters such as variation selectors are skipped. A combining accent is checked as its own code point when it appears separately in the text.

A browser or editor may display a missing character using a fallback font. Use the report to catch those gaps, then inspect a proof in your actual layout for ligatures, emoji sequences, variations, and other shaping effects.
