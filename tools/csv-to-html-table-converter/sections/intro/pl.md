## Zamień komórki arkusza na tabelę HTML

Skopiuj zakres z Excela lub Arkuszy Google i wklej go tutaj. Możesz też otworzyć plik CSV lub TSV w UTF-8. Komórki arkusza zwykle używają tabulatorów. Jeśli podgląd dzieli wartość w niewłaściwym miejscu, wybierz separator ręcznie. Obsługiwane są przecinki, tabulatory, średniki i kreski pionowe.

Na przykład rekord CSV `001,"Tea, green",4` ma trzy pola. Cudzysłowy zachowują przecinek w drugim polu. Zera na początku `001` pozostają bez zmian. Użyj dwóch podwójnych cudzysłowów dla dosłownego cudzysłowu wewnątrz pola ujętego w cudzysłów. Puste wiersze są pomijane, ale puste komórki się liczą. Każdy rekord musi mieć taką samą liczbę pól. Brakujące pole popraw w [edytorze CSV](/pl/tools/csv-editor/).

## Twórz znaczące nagłówki

Użyj pierwszego wiersza na nazwy kolumn, a pierwszej kolumny na nagłówki wierszy, gdy identyfikują one pozostałą część wiersza. Konwerter dodaje `scope="col"` lub `scope="row"` do odpowiednich komórek `<th>`. Krótki `<caption>` może identyfikować tabelę dla osób używających czytnika ekranu, np. „Ceny w kawiarni w euro”. Zobacz [przewodnik W3C po tabelach z dwoma nagłówkami](https://www.w3.org/WAI/tutorials/tables/two-headers/).

## Skopiuj kod lub zapisz stronę

**Kopiuj HTML** kopiuje samą tabelę do witryny lub CMS. **Pobierz HTML** zapisuje kompletną stronę UTF-8. Podgląd korzysta ze stylów witryny. Wygenerowana tabela nie ma wbudowanego stylu i może dziedziczyć CSS strony. Podziały wiersza w polach ujętych w cudzysłów stają się `<br>`, a tekst taki jak `<b>` jest kodowany zamiast interpretowany jako znacznik.

Konwersja odbywa się w przeglądarce. Limit wejściowy to 64 KiB, 2 000 komórek i 50 kolumn. Do pliku README na GitHubie wypróbuj [edytor tabel Markdown](/pl/tools/markdown-table-editor/).
