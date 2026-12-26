## Eksport danych treningowych TCX do Excela

Otwórz aktywność lub trasę `.tcx` w UTF-8, sprawdź podgląd i pobierz CSV w UTF-8. Każdy punkt śladu staje się wierszem w kolejności pliku. Użyj numerów okrążenia i śladu do grupowania pomiarów. Znaczniki czasu zachowują pierwotne przesunięcia strefy czasowej. Odstępy zapisu mogą się różnić, więc do wykresów użyj kolumny czasu.

## Odczyt pomiarów

Pojawiają się tylko kolumny z danymi. Na przykład trening na rowerze stacjonarnym może zawierać `heart_rate_bpm` i `power_w` bez trasy. Pusta komórka oznacza brakujący lub nieprawidłowy pomiar. Zapisane 0 W pozostaje zerem. Dystans i wysokość są w metrach, a prędkość w metrach na sekundę.

Prędkość, waty i kadencja biegu pochodzą z rozszerzeń Garmin TPX. CSV oddziela kadencję biegu od kadencji rowerowej i podaje pierwotną liczbę na minutę. Niektóre urządzenia liczą podwójne kroki, więc wartość 85 może odpowiadać 170 krokom na minutę.

## Co pozostaje prywatne?

Przetwarzanie odbywa się w przeglądarce. Współrzędne GPS są domyślnie wyłączone. CSV używa angielskich nagłówków i kropek dziesiętnych oraz pomija nazwy, notatki i podsumowania okrążeń. Czasy i pomiary czujników nadal mogą zidentyfikować trening. Otwórz [przeglądarkę TCX](../tcx-viewer/), aby obejrzeć trasę. Dla pliku FIT użyj [FIT na CSV](../fit-to-csv-converter/).
