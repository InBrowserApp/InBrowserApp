## Jak dodać znaczniki czasu do śladu GPX

Ślad narysowany w edytorze mapy może zawierać pozycje bez czasu. Aby obejrzeć podróż w aplikacji odtwarzającej, otwórz plik GPX, ustaw start w UTC i wpisz średnią prędkość lub całkowity czas. Sprawdź szacowany koniec i pobierz nowy plik. Znaczniki są symulacją i nie odtworzą zarejestrowanej podróży.

Na przykład ślad 6 km przy 12 km/h trwa 30 minut. Przy starcie o 09:00 UTC punkt po 2 km otrzymuje 09:10, a koniec 09:30. Wpisanie 30 minut daje te same czasy.

## Jak rozdzielane są czasy?

Każdy punkt otrzymuje część upływającego czasu proporcjonalną do przebytej odległości. Odległość biegnie po łuku koła wielkiego między kolejnymi punktami, bez uwzględnienia wysokości. Bliskie punkty otrzymują mniejsze odstępy czasu. Powtórzone pozycje mogą mieć ten sam znacznik, a czasy są zaokrąglane do milisekund.

Ślady i segmenty przebiegają w kolejności pliku. Nowy segment zaczyna się po zakończeniu poprzedniego bez dodawania odległości przez przerwę. Szacunek nie uwzględnia postojów ani zmian prędkości.

## Co zmienia się w pliku?

Pobierany plik dodaje lub zastępuje czas każdego punktu śladu (`trkpt`). Zachowuje wysokości, rozszerzenia, trasy i punkty nawigacyjne. Oryginał pozostaje na urządzeniu. Kopia nadal zawiera dane lokalizacyjne. Aby usunąć prywatne fragmenty, użyj [przycinania śladu GPX](../gpx-track-trimmer/).

Jeśli ślad ma już dokładne odstępy, ale zegar był błędny, użyj [przesuwania czasu GPX](../gpx-time-shifter/), aby je zachować.
