## Så läser du ASCII-tabellen

Sök på `A`, decimalt `65`, hexadecimalt `0x41`, oktalt `0o101` eller binärt `0b01000001` för att hitta samma tecken. När du söker på en enskild bokstav skiljer sökningen på stora och små bokstäver. Lilla `a` har koden 97. Siffran `7` har koden 55, medan kod 7 står för BEL.

ASCII använder sju bitar. I den binära kolumnen läggs en nolla till i början så att du ser en hel byte. För längre textsträngar kan du använda [Text till binärt](/sv/tools/text-to-binary-converter/).

## Tabbar, mellanslag och radslut

Koderna 0–31 och 127 (DEL) är styrtecken som inte skrivs ut. De skrivbara tecknen börjar med mellanslag (32) och slutar med `~` (126). En horisontell tabb (HT) är ett enda tecken med koden 9, även när den ser ut som flera mellanslag.

I Unix markeras radslut med LF (10). I textfiler i Windows används ofta CR (13) följt av LF (10). När du kopierar rader visas dessa tecken och mellanslag som förkortningar så att koderna förblir synliga.

## Vad gäller för koder över 127?

Det finns flera olika utökade ASCII-tabeller. I Windows-1252 står bytevärdet 0x80 för eurotecknet. I UTF-8 tar samma tecken tre byte, `E2 82 AC`. UTF-8 behåller alla 128 ursprungliga ASCII-värden.
