## Dlaczego data w Excelu zmieniła się w liczbę?

Excel przechowuje daty jako liczbę dni. Eksport CSV lub format liczbowy komórki może ujawnić tę wartość. Wklej kolumnę, aby zamienić liczby na daty, a daty na numery seryjne, i skopiuj wyniki do arkusza. Puste wiersze pozostają na miejscu, zachowując wyrównanie kolumny, a dane pozostają w przeglądarce.

W systemie **1900** liczba `40729` oznacza `2011-07-05`. Część ułamkowa oznacza czas, więc `40729,5` to `2011-07-05 12:00:00`. W drugą stronę `2011-07-05 06:00` daje `40729,25`. Czas jest zaokrąglany do najbliższej sekundy bez zmiany strefy czasowej.

## Który system dat wybrać?

Większość skoroszytów używa systemu **1900**, w którym `1` oznacza `1900-01-01`. Niektóre starsze skoroszyty Mac używają systemu **1904**, gdzie `0` oznacza `1904-01-01`. Numery seryjne tej samej daty różnią się o **1 462 dni**. Na przykład `2011-07-05` to `39267` w systemie 1904. Jeśli daty różnią się o około cztery lata, przed zmianą danych sprawdź ustawienie skoroszytu.

Dla zgodności ze starszymi arkuszami kalkulacyjnymi Excel uwzględnia fikcyjny dzień przestępny w 1900 roku. Numer `59` oznacza 28 lutego, a `61` — 1 marca. Konwerter oznacza dzień `60` zamiast zwracać błędną datę.

## Jak wkleić daty z powrotem do Excela?

Użyj kolejności rok-miesiąc-dzień, aby uniknąć niejednoznaczności. Wprowadzaj liczby bez separatorów tysięcy; część dziesiętną możesz oddzielić przecinkiem lub kropką. Aby wyświetlić numery seryjne jako daty lub godziny, ustaw format komórek docelowych na **Data** lub **Godzina**. Aby zachować przekonwertowane ciągi dat w pokazanej postaci, przed wklejeniem ustaw format **Tekst**.

Dla sekund od 1970 roku użyj [konwertera znaczników czasu Unix](/tools/unix-timestamp-converter/). Aby sprawdzić oryginalny format komórek, otwórz skoroszyt w [przeglądarce Excel](/tools/xlsx-viewer/).
