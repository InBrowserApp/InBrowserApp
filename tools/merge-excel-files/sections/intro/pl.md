## Łączenie plików Excel w jeden skoroszyt

Wybierz lub upuść co najmniej dwa pliki XLSX. Ustaw kolejność skoroszytów strzałkami, sprawdź listę nowych kart i pobierz `merged.xlsx`. Każdy skoroszyt wnosi widoczne arkusze w oryginalnej kolejności. Pliki pozostają w przeglądarce.

Na przykład jeśli styczeń i luty mają arkusz `Sales`, nowy skoroszyt zawiera `Sales` i `Sales (2)`. Powtórzone nazwy są porównywane bez uwzględnienia wielkości liter. Długie nazwy są w razie potrzeby skracane do limitu Excela wynoszącego 31 znaków.

## Co dzieje się z formułami i ukrytymi danymi?

Skoroszyt zachowuje wartości komórek i formaty liczb. Formuły stają się ostatnio zapisanymi wynikami. Wynik może być nieaktualny lub pusty, jeśli nigdy go nie zapisano. Przed połączeniem przelicz i zapisz każde źródło w Excelu. Wykresy, komentarze, hiperłącza i formatowanie wizualne są usuwane.

Ukryte arkusze są pomijane. **Ukryte wiersze i kolumny w widocznych arkuszach są uwzględniane.** Zapisane wyniki formuł mogą też ujawnić dane z ukrytego arkusza. Sprawdź pobrany plik przed udostępnieniem.

## Które skoroszyty można połączyć?

Używaj zwykłych, niezaszyfrowanych plików XLSX. Dla starszych plików użyj [konwertera XLS na XLSX](/pl/tools/xls-to-xlsx-converter/). Wszystkie skoroszyty muszą używać tego samego systemu dat. Połączenie systemów 1900 i 1904 może przesunąć daty o 1 462 dni.

Narzędzie zachowuje osobne arkusze. Aby ułożyć wiersze pod jednym nagłówkiem, wyeksportuj arkusze jako CSV i użyj [łączenia plików CSV](/pl/tools/merge-csv-files/). Aby zapisać karty jako osobne skoroszyty, użyj [dzielenia skoroszytu Excel](/pl/tools/excel-workbook-splitter/).
