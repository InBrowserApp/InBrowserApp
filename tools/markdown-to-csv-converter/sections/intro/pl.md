## Jak przekształcić tabelę Markdown w CSV?

Wklej źródłowy tekst Markdown z pliku README, notatki lub odpowiedzi na czacie. Możesz też otworzyć plik `.md` w kodowaniu UTF-8. Jeśli dokument zawiera kilka tabel, wybierz właściwą po nagłówkach kolumn. Podgląd pokazuje do 10 wierszy. Kopiowanie i pobieranie obejmuje całą wybraną tabelę wraz z nagłówkami.

Przykładowa tabela ma dwie kolumny. Dwukropek w zapisie Markdown wyrównuje wartości w kolumnie „Ilość” do prawej.

```markdown
| Produkt          | Ilość |
| ---------------- | ----: |
| Herbata, zielona |     2 |
| Kawa             |     3 |
```

Wiersz określający wyrównanie nie trafia do CSV. Przecinek w nazwie pierwszego produktu pozostaje w polu ujętym w cudzysłów.

```csv
"Produkt","Ilość"
"Herbata, zielona","2"
"Kawa","3"
```

## Dlaczego brakuje tabeli lub pojawiły się dodatkowe kolumny?

Użyj tabeli w stylu GitHub z pionowymi kreskami. Pod wierszem nagłówków dodaj wiersz oddzielający z taką samą liczbą kolumn. Oddziel tabelę od tekstu pustymi wierszami. Tabele w blokach kodu są traktowane jako przykłady. Aby je przekonwertować, usuń wiersze z grawisami otaczające blok. Do tabel skopiowanych z widoku strony internetowej użyj [konwertera tabeli HTML na CSV](/pl/tools/html-to-csv-converter/).

Aby zachować pionową kreskę w komórce, wpisz `A \| B`. Poprzedź kreskę ukośnikiem odwrotnym nawet we fragmencie kodu w wierszu. Konwerter zachowuje tekst linków i kodu, usuwa znaczniki wyróżnienia i podwaja cudzysłowy wewnątrz pól CSV.

## Otwieranie pliku w arkuszu kalkulacyjnym

Pobierany plik zawiera znacznik BOM dla UTF-8, który pomaga arkuszom rozpoznać polskie litery i inne znaki spoza ASCII. Przed wartościami przypominającymi formuły pojawia się apostrof. Importuj identyfikatory jako tekst, aby zachować początkowe zera. Wartości zmienisz w [edytorze CSV](/pl/tools/csv-editor/), a CSV przekształcisz z powrotem w Markdown w [edytorze tabel Markdown](/pl/tools/markdown-table-editor/).
