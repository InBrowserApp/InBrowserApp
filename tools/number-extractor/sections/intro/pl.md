## Jak wyodrębnić liczby z ciągu tekstowego?

Wklej tekst z arkusza, listy produktów lub wiadomości. Opcja **Ciągi cyfr** wyświetla każdą grupę kolejnych cyfr, również wewnątrz słów. Przykładowo `A007 B12 A007` daje `007`, `12` i `007` w osobnych wierszach. Włącz **Usuń duplikaty**, aby pozostawić tylko pierwsze wystąpienie każdego identycznego zapisu. Kody `007` i `7` pozostaną odrębne.

## Jak zachować znaki i miejsca po przecinku?

Wybierz **Kropka dziesiętna** dla `-1,234.50` lub **Przecinek dziesiętny** dla `-1.234,50`. Drugi znak może oddzielać tysiące w grupach po trzy cyfry. Spacje rozdzielają liczby. Przy kropce dziesiętnej `1,234` oznacza jedną liczbę. Aby otrzymać dwie, wpisz `1, 234` lub wybierz ciągi cyfr.

Znak bezpośrednio przed liczbą zostaje zachowany, chyba że poprzedza go litera lub cyfra. Z `A-12` otrzymasz `12`, a z `3-5` liczby `3` i `5`. Narzędzie nie interpretuje dat, ułamków zwykłych ani zapisu naukowego. Dlatego `2e3` daje `2` i `3`. Aby zachować całe numery telefonów, użyj narzędzia [Wyodrębnianie numerów telefonów](../phone-number-extractor/).

## Kopiowanie kolumny lub pobieranie pliku tekstowego

Lista zachowuje cyfry, separatory i kolejność. Przed wklejeniem ustaw format tekstowy kolumny docelowej w arkuszu, aby zachować zera wiodące i długie identyfikatory. Jeśli potrzebujesz jednego wiersza, użyj narzędzia [Konwerter list rozdzielanych przecinkami](../comma-separated-list-converter/). Przetwarzanie odbywa się w przeglądarce.
