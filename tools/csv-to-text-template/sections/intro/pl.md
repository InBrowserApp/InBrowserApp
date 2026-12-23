## Jak wygenerować tekst z wierszy CSV

Wklej zakres arkusza lub otwórz plik CSV albo TSV w UTF-8. Umieść nazwy kolumn w pierwszym wierszu. Napisz wiadomość i wybierz kolumnę, aby wstawić jej znacznik w miejscu kursora. Każdy wiersz raz wypełnia ten sam szablon w oryginalnej kolejności.

Na przykład zacznij od tej tabeli.

```csv
Name,Order
Mina,0042
Alex,0075
```

Dla `Cześć {{Name}}, Twoje zamówienie {{Order}} jest gotowe.` pierwsza wiadomość brzmi **Cześć Mina, Twoje zamówienie 0042 jest gotowe.** Następna używa Alex i 0075. Wybierz pusty wiersz między wiadomościami lub pojedynczy podział wiersza dla listy produktów. Skopiuj wyniki lub pobierz jeden plik TXT.

## Jak działają znaczniki

W nazwach kolumn liczy się wielkość liter. Spacje wokół nazwy są usuwane. Spacje wewnątrz są dozwolone, jak w `{{First name}}`. Nagłówki muszą być unikalne, bez nawiasów klamrowych i podziałów wierszy. Puste komórki nic nie wstawiają. Wartości pozostają tekstem, więc zera początkowe są zachowane, a wartość zawierająca kolejny znacznik nie jest ponownie rozwijana.

Komórki CSV zawierające przecinki lub podziały wierszy ujmuj w cudzysłowy. Puste wiersze między rekordami są pomijane. Jeśli kolumny wyglądają niepoprawnie, sprawdź separator lub popraw dane w [edytorze CSV](/pl/tools/csv-editor/).

## Korespondencja seryjna jako zwykły tekst

Użyj narzędzia do przypomnień, opisów katalogowych lub list referencyjnych. Przetwarzanie odbywa się w przeglądarce. Narzędzie nie wysyła wiadomości ani nie uruchamia kodu szablonu. Sprawdź wynik przed udostępnieniem. Aby utworzyć osobny sformatowany dokument dla każdego wiersza, użyj [wypełniania szablonu Word](/pl/tools/word-template-filler/).
