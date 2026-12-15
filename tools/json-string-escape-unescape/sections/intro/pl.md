## Jak zapisać znaki specjalne w ciągu JSON?

Wpisz lub wklej treść w polu **Zwykły tekst**. W polu **Ciąg JSON** pojawi się kompletna wartość ujęta w podwójny cudzysłów. Możesz ją od razu wkleić po kluczu, na przykład `"message":`. Tekst `Powiedziała "Cześć".` przyjmie postać `"Powiedziała \"Cześć\"."`. Kliknij **Kopiuj ciąg**, aby skopiować dokładnie to, co widzisz. Tekst pozostaje w tej karcie przeglądarki.

Znak podwójnego cudzysłowu zapisuje się jako `\"`, ukośnik odwrotny jako `\\`, znak nowego wiersza jako `\n`, a tabulator jako `\t`. Ścieżka systemu Windows `C:\notes\plan.txt` przyjmie postać `"C:\\notes\\plan.txt"`. Dzięki podwojeniu ukośników odwrotnych sekwencja `\n` na początku ścieżki nie zostanie odczytana jako znak nowego wiersza. Zwykłe litery i emoji można w JSON pozostawić bez zmian.

## Jak przywrócić zwykły tekst z ciągu JSON?

W polu **Ciąg JSON** wklej wartość z logu lub odpowiedzi API. Możesz zachować zewnętrzne cudzysłowy albo wkleić tylko znaki między nimi. Zarówno `"first\nsecond"`, jak i `first\nsecond` dają dwa wiersze tekstu. Przycisk **Kopiuj tekst** kopiuje oba wiersze bez zewnętrznych cudzysłowów.

Każde dekodowanie usuwa tylko jeden poziom znaków ucieczki. Na przykład z `"first\\nsecond"` otrzymasz jeden wiersz `first\nsecond` z ukośnikiem odwrotnym i literą `n`. W razie błędu sprawdź, czy w tekście nie ma niedokończonej sekwencji ucieczki, dosłownego znaku nowego wiersza lub podwójnego cudzysłowu bez poprzedzającego go ukośnika odwrotnego. Sekwencja Unicode taka jak `\u00E9` wymaga czterech cyfr szesnastkowych.

## Jak umieścić dokument JSON w innym dokumencie JSON?

Niektóre interfejsy API oczekują ciągu znaków zawierającego cały dokument JSON. Wklej `{"id":42}` w polu **Zwykły tekst**, aby otrzymać `"{\"id\":42}"`. Narzędzie traktuje dokument jak tekst, więc zachowuje spacje, podziały wierszy i oryginalny zapis liczb. Nie sprawdza składni osadzonego dokumentu ani nie zmienia jego formatowania.

Aby sprawdzić cały obiekt lub tablicę i dodać wcięcia, otwórz [Formatter JSON](/pl/tools/json-formatter/). Do zapisywania liter w postaci punktów kodowych Unicode, takich jak `U+00E9`, użyj narzędzia [Kodowanie i dekodowanie Unicode](/pl/tools/unicode-escape-unescape/).
