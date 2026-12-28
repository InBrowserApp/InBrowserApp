## Zamień kolumnę tekstu na listę YAML

Wklej kolumnę nazw, kodów produktów lub danych testowych albo otwórz plik TXT w UTF-8. Domyślny tryb tworzy sekwencję YAML z jednym ciągiem znaków na każdy niepusty wiersz. Zachowuje kolejność, duplikaty i spacje w każdym wierszu, również na jego końcach.

Na przykład wklej te trzy wiersze:

```text
001
true
North: blue
```

Czytnik YAML zobaczy trzy ciągi znaków, odpowiadające `["001", "true", "North: blue"]`. Konwerter dodaje cudzysłowy tam, gdzie są potrzebne, aby zachować początkowe zera, tekstową wartość `true` i zapobiec utworzeniu klucza przez dwukropek. Wynik można skopiować do pliku konfiguracyjnego lub pobrać jako `.yaml`.

## Zachowaj wiadomość lub szablon jako całość

Wybierz pojedynczy ciąg znaków dla szablonu e-maila, informacji o wydaniu lub akapitu. Całe wejście staje się jedną wartością YAML. Puste wiersze i końcowy znak nowego wiersza mają znaczenie. W obu trybach zakończenia wierszy Windows i starszych systemów Mac są normalizowane do LF.

## Co jeśli tekst zawiera już klucze?

Narzędzie traktuje każdy wiersz jako dane i nie wyprowadza struktury konfiguracji ze znaków interpunkcyjnych. Aby zachować istniejące klucze i wartości, użyj [konwertera JSON na YAML](/pl/tools/json-to-yaml-converter/), [konwertera TOML na YAML](/pl/tools/toml-to-yaml-converter/) lub [konwertera .env](/pl/tools/env-converter/).
