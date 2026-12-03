## Sprawdź folder DCP przed dostarczeniem lub importem

Kliknij **Wybierz folder DCP** i wskaż folder zawierający `ASSETMAP` lub `ASSETMAP.xml`. Narzędzie korzysta z mapy zasobów (AssetMap), aby dopasować identyfikatory zasobów do ścieżek plików. Odczytuje listy pakowania (PKL) i listy odtwarzania kompozycji (CPL), po czym zgłasza brakujące pliki i niezgodności rozmiarów. Pliki XML i rozmiary plików odczytuje na Twoim urządzeniu.

Otwórz kompozycję z listy, aby zobaczyć tytuł materiału, czas trwania, liczbę rolek i języki ścieżek dźwiękowych podane w CPL. Do obliczenia czasu trwania narzędzie wykorzystuje częstotliwość jednostek montażowych (Edit Rate) i długość odtwarzanego odcinka każdej rolki. Jeśli lista nie zawiera informacji o językach ścieżek dźwiękowych, pojawi się komunikat „Nie podano”.

## Jak wyświetlić sam plik CPL w formacie XML

Kliknij **Otwórz plik CPL (XML)**, jeśli masz tylko listę odtwarzania kompozycji lub chcesz sprawdzić wyłącznie informacje o materiale. Otwórz cały folder DCP, aby odszukać wskazane zasoby i porównać rozmiary plików. Narzędzie obsługuje manifesty w standardach SMPTE i Interop.

## Dlaczego w uzupełniającym pakiecie DCP może brakować zasobów?

Plik wersji (VF) może odwoływać się do plików obrazu, dźwięku lub napisów zapisanych w wersji oryginalnej (OV). Jeśli otrzymasz VF, ustal, której wersji OV wymaga, i sprawdź, czy można zaimportować obie. Jeśli pakiet ma być samodzielny, podaj dostawcy ścieżkę brakującego pliku lub identyfikator zasobu, aby mógł ponownie wysłać właściwy plik.

Sprawdzanie folderu obejmuje odwołania w manifestach, obecność plików i rozmiary, które można porównać. Weryfikacja sum kontrolnych, komunikatów KDM i zgodności odtwarzania wymaga pełnego weryfikatora DCP lub próby importu.
