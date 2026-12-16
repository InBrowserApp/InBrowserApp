## Translate text to binary and back

Type in either field. Text becomes a sequence of UTF-8 bytes written as zeros and ones. Paste a binary string to decode it in the other direction. Use **Remove spaces** for a continuous string or **Group bytes** for blocks of eight bits. The conversion runs in your browser.

For example, `Hi` becomes `01001000 01101001`. The first byte is 72 in decimal, the ASCII code for `H`. The second is 105, the code for `i`. Keep the leading zeros so each byte has eight bits.

## How many bits are in a character?

ASCII characters use one byte each in UTF-8. Other Unicode characters may need more. For example, `é` becomes `11000011 10101001` and `😀` takes four bytes, or 32 bits. A visible symbol can also contain several Unicode code points.

A space in the text is data and becomes `00100000`. Spaces, tabs and line breaks in the binary field are separators and are ignored when decoding. Editing the text normalizes CRLF and CR line breaks to LF.

## Why does a binary string fail to decode?

Check that the number of bits is a multiple of eight and that the bytes form valid UTF-8. For example, `11111111` is a complete byte but cannot appear in UTF-8 text. The converter processes up to 65,536 bytes at once.

To convert a number such as `72` to base two, use the [Number Base Converter](/tools/number-base-converter/). Here the text `72` is two characters, so it produces `00110111 00110010`. For a more compact text representation of bytes, try [Base64](/tools/base64-encoder-decoder/).
