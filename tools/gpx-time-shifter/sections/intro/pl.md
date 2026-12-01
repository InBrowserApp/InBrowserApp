## Jak przesunąć znaczniki czasu śladu GPX

Otwórz plik `.gpx` i wybierz **Przesuń o podany czas**. Wpisz wartość dodatnią, aby przesunąć czasy śladu na później, lub ujemną, aby przesunąć je na wcześniej. Wybierz sekundy, minuty, godziny lub dni jako jednostkę. W ten sposób możesz skorygować błąd zegara urządzenia lub znane przesunięcie strefy czasowej.

## Jak ustawić pierwszy znacznik czasu śladu

Wybierz **Ustaw pierwszy znacznik czasu**, jeśli wiesz, kiedy faktycznie rozpoczęła się aktywność. Wpisz nową datę i godzinę w UTC dla pierwszego punktu ze znacznikiem czasu zgodnie z kolejnością w pliku. Ta sama korekta obejmie wszystkie punkty śladu ze znacznikiem czasu, dzięki czemu odstępy między punktami i segmentami się zachowają.

## Jak odczytać czas pierwotny i czas po korekcie

Podgląd pokazuje czasy pierwszego i ostatniego punktu ze znacznikiem czasu w UTC. Jeśli źródłowy znacznik zawiera przesunięcie względem UTC, narzędzie je uwzględnia. Znaczniki bez strefy czasowej są interpretowane jako UTC. Pobrany plik GPX zapisuje poprawione znaczniki w UTC i zachowuje ułamki sekund.

## Jak pobrać poprawiony plik GPX

Pobrany plik zachowuje współrzędne, wysokości, strukturę śladu i pola rozszerzeń. Narzędzie aktualizuje znaczniki czasu zarejestrowanych punktów śladu. Wypróbuj przykład, aby sprawdzić obie metody korekty przed otwarciem własnego pliku. Przetwarzanie odbywa się w przeglądarce.
