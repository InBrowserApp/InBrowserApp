## Text in Binärcode und zurück umwandeln

Gib Text oder Binärcode in eines der Felder ein. Text wird zu einer Folge von UTF-8-Bytes aus Nullen und Einsen. Füge eine Binärfolge ein, um sie in die andere Richtung zu dekodieren. Nutze **Leerzeichen entfernen** für eine zusammenhängende Folge oder **Bytes gruppieren** für Blöcke aus acht Bits. Die Umwandlung erfolgt im Browser.

Beispielsweise wird `Hi` zu `01001000 01101001`. Das erste Byte entspricht dezimal 72, dem ASCII-Code für `H`. Das zweite ist 105, der Code für `i`. Behalte die führenden Nullen, damit jedes Byte acht Bits hat.

## Wie viele Bits hat ein Zeichen?

ASCII-Zeichen benötigen in UTF-8 jeweils ein Byte. Andere Unicode-Zeichen können mehr benötigen. Beispielsweise wird `é` zu `11000011 10101001`, und `😀` benötigt vier Bytes oder 32 Bits. Ein sichtbares Symbol kann auch mehrere Unicode-Codepunkte enthalten.

Ein Leerzeichen im Text ist ein Datum und wird zu `00100000`. Leerzeichen, Tabulatoren und Zeilenumbrüche im Binärfeld sind Trennzeichen und werden beim Dekodieren ignoriert. Beim Bearbeiten des Textes werden CRLF- und CR-Zeilenumbrüche zu LF vereinheitlicht.

## Warum lässt sich eine Binärfolge nicht dekodieren?

Prüfe, ob die Anzahl der Bits ein Vielfaches von acht ist und die Bytes gültiges UTF-8 bilden. Beispielsweise ist `11111111` ein vollständiges Byte, kann aber nicht in UTF-8-Text vorkommen. Der Umrechner verarbeitet höchstens 65.536 Bytes auf einmal.

Um eine Zahl wie `72` ins Zweiersystem umzurechnen, nutze den [Zahlensystem-Umrechner](/de/tools/number-base-converter/). Hier besteht der Text `72` aus zwei Zeichen und ergibt daher `00110111 00110010`. Für eine kompaktere Textdarstellung von Bytes probiere [Base64](/de/tools/base64-encoder-decoder/).
