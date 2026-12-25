## So liest du die ASCII-Tabelle

Ob du nach `A`, dezimal `65`, hexadezimal `0x41`, oktal `0o101` oder binär `0b01000001` suchst, du findest immer dasselbe Zeichen. Bei einzelnen Buchstaben kommt es auf die Groß- und Kleinschreibung an. Das kleine `a` hat den Code 97. Die Ziffer `7` hat den Code 55, während Code 7 für BEL steht.

ASCII verwendet sieben Bit. Die Binärspalte zeigt mit einer führenden Null ein ganzes Byte an. Für längere Zeichenfolgen kannst du den [Text-Binär-Umrechner](/de/tools/text-to-binary-converter/) verwenden.

## Tabulatoren, Leerzeichen und Zeilenenden

Die Codes 0–31 und 127 (DEL) stehen für nicht druckbare Zeichen. Der Bereich der druckbaren Zeichen beginnt mit dem Leerzeichen (32) und endet mit `~` (126). Ein horizontaler Tabulator (HT) ist ein einzelnes Zeichen mit dem Code 9, auch wenn er wie mehrere Leerzeichen aussieht.

Unter Unix endet eine Zeile mit einem Zeilenvorschub (LF, 10). In Windows-Textdateien steht davor oft ein Wagenrücklauf (CR, 13). Damit du diese Zeichen und das Leerzeichen auch in kopierten Tabellenzeilen erkennst, werden sie dort als Kürzel dargestellt.

## Was bedeuten Codes über 127?

Für erweitertes ASCII gibt es keine einheitliche Tabelle. In Windows-1252 steht das Byte 0x80 für das Eurozeichen. In UTF-8 belegt dasselbe Zeichen drei Bytes (`E2 82 AC`). Die ursprünglichen 128 ASCII-Werte bleiben in UTF-8 unverändert.
