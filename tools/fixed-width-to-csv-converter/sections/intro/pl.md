## Podziel raport o stałej szerokości na kolumny

Plik o stałej szerokości przechowuje każde pole w znanej pozycji. Nazwa może zawierać spacje, a brakująca wartość może zajmować całą kolumnę wypełnioną spacjami. Użyj szerokości pól z układu rekordu, aby podzielić każdy wiersz bez zgadywania końca wartości.

Wklej rekordy lub otwórz plik UTF-8. Wpisz szerokości w znakach, uwzględniając wypełnienie. Przy `4,12,*` pierwsze pole obejmuje znaki od 1 do 4, drugie od 5 do 16, a ostatnie wszystko od pozycji 17.

## Przykład z przecinkiem w nazwie

```text
0007Lee, Sam    West
0012Ana Cruz    North
```

Po usunięciu spacji wokół pól CSV wygląda następująco.

```csv
0007,"Lee, Sam",West
0012,Ana Cruz,North
```

Konwerter ujmuje pola zawierające przecinki w cudzysłowy i podwaja wewnętrzne cudzysłowy. Wyłącz usuwanie spacji, aby zachować wypełnienie. Puste wiersze są pomijane. Krótkie wiersze zachowują dostępny tekst, a brakujące pola pozostają puste. Jeśli rekord jest zbyt długi, dostosuj szerokości lub dodaj końcową kolumnę z symbolem wieloznacznym przed eksportem.

## Sprawdź układ pliku

Szerokości liczą punkty kodowe Unicode. Szeroki znak może zajmować dwie pozycje na ekranie, a łączony akcent może używać dodatkowego punktu kodowego. Układy oparte na bajtach mogą dawać inne granice. Dla starszego kodowania użyj najpierw [konwertera kodowania tekstu](/pl/tools/text-encoding-converter/). Dla danych rozdzielonych tabulatorami użyj [konwertera separatorów CSV](/pl/tools/csv-delimiter-converter/).

Konwersja odbywa się lokalnie. Arkusze kalkulacyjne mogą usuwać zera wiodące lub wykonywać formuły. Importuj identyfikatory i niezaufane pola jako tekst. Użyj [edytora CSV](/pl/tools/csv-editor/) do sprawdzenia przekonwertowanych rekordów.
