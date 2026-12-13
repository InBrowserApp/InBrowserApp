## Jak podzielić arkusze Excel na osobne pliki

Wybierz lokalny skoroszyt `.xlsx`. Sprawdź nazwy arkuszy i używane zakresy, a następnie zaznacz potrzebne karty. Jedna wybrana karta zostanie pobrana jako jeden plik XLSX. Wiele kart zostanie pobranych jako ZIP z osobnym skoroszytem dla każdego arkusza. Na przykład wybór January i February daje pliki `January.xlsx` i `February.xlsx`.

Każdy plik ma jeden widoczny arkusz z oryginalną nazwą karty. Narzędzie dostosowuje nazwy plików zawierające zastrzeżone znaki lub powodujące konflikt. Oryginalny skoroszyt pozostaje bez zmian na urządzeniu.

## Co dzieje się z formułami?

Każdy nowy skoroszyt zawiera zapisane wartości komórek. Formuła odwołująca się do innej karty zachowuje ostatni zapisany wynik, dzięki czemu można udostępnić podsumowanie bez arkusza źródłowego. Sama formuła jest usuwana. Przeglądarka nie przelicza skoroszytu. Jeśli wyników brakuje, komórki pozostają puste. Jeśli wartości wymagają aktualizacji, przelicz i zapisz skoroszyt w Excelu przed podziałem.

## Co sprawdzić przed udostępnieniem?

Początkowo wybrane są tylko widoczne arkusze. Ukryty lub bardzo ukryty arkusz stanie się widoczny, jeśli wybierzesz go do eksportu. **Ukryte wiersze i kolumny są uwzględniane.** Przed wysłaniem sprawdź wyeksportowane dane, w tym zapisane wyniki z innych arkuszy.

Tekst, liczby, daty, typowe formaty liczb i scalone komórki są zachowywane. Kolory, czcionki, wykresy, obrazy, komentarze, linki i ustawienia skoroszytu są pomijane. Narzędzie przyjmuje niezaszyfrowane skoroszyty XLSX. Starszy plik najpierw przekonwertuj za pomocą [XLS na XLSX](../xls-to-xlsx-converter/).

Aby wyeksportować jeden CSV na arkusz, użyj [eksportera danych arkusza](../spreadsheet-data-export/). Aby podzielić jedną tabelę według liczby wierszy lub rozmiaru, użyj [narzędzia do dzielenia CSV](../csv-splitter/).
