## Eksport historii oglądania YouTube do Excela

W Google Takeout wybierz YouTube i YouTube Music oraz uwzględnij historię. Wybierz JSON, jeśli chcesz łatwiej sortować znaczniki czasu. Pobierz i rozpakuj archiwum. W folderze historii wybierz `watch-history.json` lub `watch-history.html`. Nazwa pliku może być przetłumaczona. Użyj historii oglądania, a nie wyszukiwania.

Sprawdź podgląd i pobierz CSV. Zaimportuj go do Excela jako UTF-8 z przecinkiem jako separatorem. Ustaw kolumny identyfikatora i czasu jako tekst, aby zachować oryginalne wartości. Dla skoroszytu użyj [CSV na XLSX](../csv-to-xlsx-converter/).

## Co oznacza każdy wiersz?

Każdy wpis z rozpoznanym linkiem do filmu YouTube otrzymuje wiersz w kolejności pliku. Trzykrotne obejrzenie filmu daje trzy wiersze. Grupuj według `video_id`, aby policzyć powtórzenia, lub `channel`, aby zobaczyć najczęstsze kanały. Wpis historii nie pokazuje, jak długo oglądano film.

- `watched_at` zachowuje wyeksportowany czas. JSON zwykle zawiera znacznik UTC. HTML może pokazywać lokalną datę i strefę czasową.
- `video` zachowuje podlinkowany tytuł w HTML lub tekst aktywności w JSON, który może zawierać słowo „Obejrzano”. `video_url` zachowuje link.
- `channel` i `channel_url` pozostają puste, jeśli ich brak. Wpisy bez użytecznego linku do filmu, w tym niektóre usunięte filmy, są pomijane.

## Przed udostępnieniem CSV

Konwerter działa lokalnie i nigdy nie otwiera linków. Poprzedza możliwe formuły arkusza apostrofem (`video_id = '-abcdefghij`). Tytuły i linki nadal mogą ujawniać prywatne zainteresowania. Przed udostępnieniem sprawdź plik w [edytorze CSV](../csv-editor/).
