## Jak połączyć dwie kolumny wiersz po wierszu

Wklej listy do osobnych kolumn w tej samej kolejności. Pierwszy wiersz jednej listy zostanie połączony z pierwszym wierszem drugiej, drugi z drugim i tak dalej. W ten sposób połączysz imiona z adresami e-mail, imiona z nazwiskami lub kody produktów z etykietami bez używania formuły w arkuszu.

Na przykład wklej kody produktów i etykiety do osobnych kolumn. Wybierz **Własny** i wpisz `-` ze spacją po obu stronach łącznika.

| Pierwsza kolumna | Druga kolumna | Połączony tekst |
| ---------------- | ------------- | --------------- |
| A01              | Blue          | A01 - Blue      |
| A02              |               | A02 -           |
| A03              | Red           | A03 - Red       |

Pusty wiersz sprawia, że `Red` pozostaje w parze z `A03`. Drugi wiersz wyniku również kończy się separatorem, wraz ze spacją na jego końcu.

## Co się dzieje, gdy listy mają różną długość?

Liczbę wierszy wyniku wyznacza dłuższa lista. Brakujące elementy są puste, a separator pozostaje w każdym wierszu. Jeden znak nowego wiersza na końcu kolumny zamyka ostatni wiersz; każdy kolejny dodaje pusty wiersz. Spacje i powtarzające się elementy są zachowywane.

Wybierz **Tabulator**, aby wkleić wynik do dwóch kolumn arkusza, **Spacja** dla imion lub **Brak**, aby połączyć fragmenty kodu bezpośrednio. Przycisk **Zamień kolumny** odwraca kolejność. Skopiuj wynik lub pobierz plik tekstowy UTF-8. Wartości są zwykłym tekstem, więc sprawdź dane z niezaufanych źródeł przed wklejeniem ich do arkusza obliczającego formuły.

## Gdy kolejność wierszy jest różna

Jeśli listy są inaczej posortowane, [połącz pliki CSV według wspólnej kolumny](../join-csv-files/), na przykład identyfikatora produktu. Aby zestawić każdy element ze wszystkimi możliwymi opcjami, użyj [generatora kombinacji list](../list-combination-generator/). Aby dołączyć całe dokumenty jeden po drugim, [połącz pliki tekstowe](../merge-text-files/).
