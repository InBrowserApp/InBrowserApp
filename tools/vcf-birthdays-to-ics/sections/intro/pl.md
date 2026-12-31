## Utwórz kalendarz urodzin z kontaktów

Wyeksportuj książkę adresową do **pliku vCard (.vcf)**. Otwórz go tutaj i przejrzyj urodziny uporządkowane według daty. Odznacz osoby, które chcesz pominąć, i pobierz plik ICS. Dla każdej zaznaczonej osoby powstanie całodniowe wydarzenie powtarzane co roku. Wydarzenie nie blokuje czasu w kalendarzu.

Jeśli na przykład Alex ma urodziny 5 marca, wydarzenie pojawi się w kalendarzu 5 marca każdego roku. Do kalendarza trafią tylko nazwa wyświetlana oraz dzień i miesiąc urodzenia. Rok urodzenia, wiek, numery telefonów, adresy e-mail i notatki zostaną pominięte.

## Jakie daty urodzenia są rozpoznawane?

Narzędzie odczytuje pierwsze pole **BDAY** każdego kontaktu. Obsługuje daty w formatach takich jak `1990-03-05` i `19900305`, a także daty bez roku, np. `--0305` lub `--03-05`. Jeśli brakuje nazwy wyświetlanej, narzędzie używa imienia i nazwiska. Pomija kontakty bez nazwy lub prawidłowej daty urodzenia. Powtarzające się wizytówki pozostają osobnymi wpisami.

Seria wydarzeń rozpoczyna się w bieżącym roku kalendarzowym. Urodziny 29 lutego pojawią się po raz pierwszy w tym roku, jeśli jest przestępny, a w przeciwnym razie w najbliższym roku przestępnym. Powtarzają się tylko w latach przestępnych. Narzędzie nie przesuwa ich na 28 lutego ani na 1 marca.

## Zaimportuj urodziny do kalendarza

Zaimportuj pobrany plik do Kalendarza Google, Kalendarza Apple lub Outlooka. Osobny kalendarz urodzin ułatwi późniejszą wymianę listy. Dwukrotne zaimportowanie pliku może spowodować powielenie wydarzeń. Powiadomienia zależą od ustawień kalendarza.

Plik odzwierciedla stan danych w chwili jego utworzenia. Późniejsze zmiany w kontaktach nie aktualizują kalendarza. Możesz sprawdzić plik w [przeglądarce plików kalendarza ICS](../ics-calendar-viewer/) lub przed konwersją [połączyć pliki VCF](../vcf-merger/).
