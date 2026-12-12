## Jak połączyć pliki CSV z jednym nagłówkiem

Wybierz co najmniej dwa pliki CSV lub TSV albo upuść je razem. Pierwszy wiersz każdego pliku zawiera nazwy kolumn. Podgląd pokazuje dopasowanie danych. Użyj strzałek, aby zmienić kolejność plików, a następnie wybierz **Pobierz połączony CSV**. Wiersze w każdym pliku zachowują pierwotną kolejność, łącznie z duplikatami.

## Co zrobić, gdy kolumny są w innej kolejności?

Wypróbuj raporty miesięczne. Styczeń zawiera `Order ID,Item,Units`, a luty `Item,Order ID,Region`. Połączony plik ma cztery kolumny w kolejności `Order ID,Item,Units,Region`. Numery zamówień z lutego trafią pod `Order ID`, mimo że kolumna zmieniła miejsce. Region dla stycznia i liczba sztuk dla lutego pozostaną puste.

Kolumny pojawiają się w kolejności pierwszego wystąpienia. Spacje wokół nagłówka są ignorowane, ale `SKU` i `sku` to osobne kolumny. Przed połączeniem zmień puste lub powtarzające się nagłówki w [edytorze CSV](../csv-editor/). Aby ustalić, z którego raportu pochodzi wiersz, wybierz **Uwzględnij nazwę pliku źródłowego w każdym wierszu**. Dodana zostanie kolumna `source_file`, z przyrostkiem liczbowym, jeśli nazwa jest już zajęta.

## Dopisać wiersze czy dopasować rekordy według identyfikatora?

Dopisz wiersze, gdy każdy plik zawiera kolejną partię rekordów tego samego rodzaju, np. zamówienia z różnych miesięcy. Jeśli jeden plik zawiera zamówienia, a drugi dane klientów, użyj narzędzia [Łączenie plików CSV według kolumny](../join-csv-files/), aby dopasować je według identyfikatora klienta. Aby podzielić połączony plik na mniejsze części do importu, użyj narzędzia [Dzielenie CSV](../csv-splitter/).

## Jakie formaty CSV są obsługiwane?

Użyj UTF-8 lub UTF-16 ze znacznikiem kolejności bajtów. Narzędzie wykrywa typowe separatory, w tym przecinki, średniki, tabulatory i pionowe kreski. Jeśli przecinki dziesiętne zakłócają wykrywanie, umieść `sep=;` w osobnym wierszu nad nagłówkiem, aby wymusić średnik jako separator. Zachowuje podziały wierszy ujęte w cudzysłów wewnątrz komórki i pomija puste wiersze. Pobrany plik używa kodowania UTF-8 ze znacznikiem kolejności bajtów i przecinków jako separatorów. Wartości takie jak `00123` zachowują zera w pliku CSV. Zaimportuj tę kolumnę jako tekst, aby zera były widoczne w arkuszu kalkulacyjnym.

Łączenie odbywa się w przeglądarce. Wartości komórek są zachowywane, także tekst, który arkusz kalkulacyjny może wykonać jako formułę. Sprawdź pliki z nieznanych źródeł przed otwarciem wyniku w arkuszu kalkulacyjnym.
