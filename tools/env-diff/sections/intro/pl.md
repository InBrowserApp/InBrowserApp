## Jak porównać dwa pliki .env

Wybierz plik lokalny lub wklej zawartość do każdego panelu. Użyj `.env.example` jako A, a sprawdzanego pliku jako B. **Tylko w A** pokazuje zmienne brakujące w B. **Tylko w B** pokazuje dodatkowe klucze, które można udokumentować. Zamień pliki, aby odwrócić porównanie.

Na przykład A zawiera `PORT=3000` i `LOG_LEVEL=info`, a B zawiera `PORT=8080` i `DEBUG=false`. Raport pokaże `LOG_LEVEL` tylko w A, `DEBUG` tylko w B, a `PORT` wśród różnych wartości. Puste przypisanie takie jak `TOKEN=` również liczy się jako zdefiniowana zmienna.

## Co jest uznawane za różnicę?

Wielkość liter w nazwach ma znaczenie. Kolejność, komentarze i równoważne cytowanie nie wpływają na wynik. Parser akceptuje opcjonalny prefiks `export` i wielowierszowe wartości w cudzysłowach. W nazwach używaj liter (A–Z, a–z), cyfr (0–9) i podkreśleń, zaczynając od litery lub podkreślenia. Wartość zawierającą dosłowny `#` ujmij w cudzysłów. Jeśli nazwa występuje dwa razy, używane jest ostatnie przypisanie. Popraw nieprawidłowe wiersze w edytorze i ponownie wczytaj plik.

Porównywane są ciągi znaków, więc `001` różni się od `1`. Odwołania takie jak `${HOST}` pozostają dosłowne. Polecenia powłoki nie są uruchamiane. Sprawdź zasady rozwijania i znaków ucieczki swojego programu wczytującego. [Konwerter .env](/pl/tools/env-converter/) używa tego samego parsera do konwersji JSON i YAML.

## Udostępnianie raportu konfiguracji

Narzędzie odczytuje oba wejścia w przeglądarce. Wartości są ukryte i pomijane w skopiowanym raporcie. Same nazwy zmiennych mogą ujawnić usługi wewnętrzne, więc sprawdź raport przed udostępnieniem. Po zakończeniu wyczyść dane. Do porównania wiersz po wierszu niepoufnych plików, gdy komentarze i formatowanie mają znaczenie, użyj [porównania tekstu](/pl/tools/text-diff/).
