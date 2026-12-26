## Konwersja JSON na tablicę asocjacyjną w PHP

Wklej obiekt lub tablicę JSON albo otwórz plik JSON w UTF-8. Konwersja odbywa się w przeglądarce. **Kopiuj tablicę** udostępnia wyrażenie do wklejenia po przypisaniu, takim jak `$data =`. Dodaj średnik na końcu instrukcji. Wygenerowany kod zawiera rzeczywiste wartości, więc przed udostępnieniem sprawdź, czy nie ma w nim danych prywatnych.

Na przykład `{"id":"007","roles":["editor"],"active":true}` daje następującą tablicę PHP.

```php
[
    "id" => "007",
    "roles" => [
        "editor",
    ],
    "active" => true,
]
```

## Wczytanie pliku konfiguracji lub danych testowych

Wybierz **Pobierz .php**, aby zapisać `data.php`. Plik zaczyna się od `<?php` i zwraca tablicę. Sprawdź go, umieść obok skryptu i wczytaj za pomocą `$data = require __DIR__ . '/data.php';`. W przypadku bieżącej odpowiedzi API dekoduj JSON podczas działania programu za pomocą `json_decode($json, true)`.

## Jak PHP obsługuje klucze i liczby

Obiekty JSON stają się tablicami asocjacyjnymi, a listy używają indeksów od zera. Zarówno `{}`, jak i `[]` stają się `[]`. PHP zmienia klucz taki jak `"8"` na liczbę całkowitą `8`, ale pozostawia `"08"` jako ciąg znaków. Ponowne kodowanie wyniku do JSON może zmienić obiekt z kolejnymi kluczami całkowitymi w listę.

Wynik jest przeznaczony dla 64-bitowego PHP 7 lub nowszego. Identyfikatory w cudzysłowie zachowują początkowe zera. Wartości dziesiętne i wykładnicze używają liczb zmiennoprzecinkowych i mogą być zaokrąglane. Znaki dolara, cudzysłowy i ukośniki odwrotne w ciągach są poprzedzane znakiem ucieczki. Użyj [formatowania JSON](../json-formatter/), aby sprawdzić dane, lub [przekonwertuj JSON na instrukcje SQL INSERT](../json-to-sql-insert-converter/) dla danych testowych bazy.
