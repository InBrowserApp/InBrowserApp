## Zamień listę odtwarzania w arkusz

Otwórz plik M3U lub M3U8 w UTF-8, aby sprawdzić pierwsze dziesięć pozycji. Pobierz CSV, aby sortować utwory według czasu, sprawdzać powtórzone ścieżki lub porównywać grupy kanałów w Excelu albo LibreOffice. Każdy niepusty wiersz niezaczynający się od `#` podaje lokalizację. Konwerter zachowuje pierwotną kolejność i powtórzenia.

Na przykład jeśli po `#EXTINF:183,Evening walk` występuje `Music/walk.flac`, wiersz zawiera tytuł Evening walk, tę ścieżkę względną i czas 183 sekund. Zwykła ścieżka bez metadanych pozostawia tytuł i czas puste. Po przeniesieniu plików użyj [konwertera ścieżek M3U](/pl/tools/m3u-path-converter/), aby zaktualizować nazwy folderów.

## Które pola IPTV są uwzględniane?

CSV ma siedem kolumn. Po `title`, `location`, `group` i `duration_seconds` następują `tvg-id`, `tvg-name` i `tvg-logo`. Tytuły mogą zawierać przecinki. Ujemny czas, taki jak `-1`, oznacza nieznaną długość i pozostawia pole czasu puste. Adresy URL logo są eksportowane jako tekst.

Konwerter odczytuje `group-title` przy pozycji i obsługuje `#EXTGRP` dla ciągu kanałów. Pusta dyrektywa grupy lub jawny tytuł grupy kończy poprzednie grupowanie. Opcje odtwarzacza i inne komentarze są pomijane. Manifest HLS z dyrektywami `#EXT-X-` opisuje strumień i nie może być tutaj skonwertowany. Kanał w zwykłej liście może jednak wskazywać URL HLS.

## Otwieranie CSV w Excelu

Zaimportuj CSV jako UTF-8 z przecinkiem jako separatorem. Ustaw kolumny ID i lokalizacji jako tekst, aby zachować zera wiodące i zapobiec automatycznym konwersjom. Komórki przypominające formuły są chronione apostrofem. Przed udostępnieniem sprawdź prywatne ścieżki i tokeny dostępu. Pliki pozostają w przeglądarce, a adresy mediów nie są odwiedzane.

Użyj [edytora CSV](/pl/tools/csv-editor/) do usunięcia poufnych kolumn lub [konwertera CSV na XLSX](/pl/tools/csv-to-xlsx-converter/) do utworzenia skoroszytu.
