## Jak podzielić model STL do druku 3D

Otwórz lub upuść plik `.stl` w formacie ASCII albo binarnym. W sekcji **Cięcie** wybierz oś X, Y lub Z. Płaszczyzna cięcia jest prostopadła do wybranej osi. Przesuń suwak lub wpisz położenie w oryginalnych współrzędnych modelu, a następnie kliknij **Przetnij model**. Podgląd pokazuje części odsunięte od siebie, aby ułatwić sprawdzenie nowych powierzchni cięcia. Pobierz stronę dodatnią lub ujemną jako plik STL albo zapisz obie części i zaimportuj je do programu do cięcia modeli.

Przydaje się to, gdy model jest zbyt wysoki dla drukarki, gdy chcesz wydrukować części w różnych orientacjach lub gdy potrzebujesz tylko fragmentu modelu. Cięcie dodaje ściany w miejscu przecięcia bryły z płaszczyzną. Eksportowane części zachowują oryginalne położenie, więc można je złożyć ponownie w programie, który zachowuje współrzędne STL przy imporcie.

## Jak zmienić rozmiar modelu STL o zadany procent

W sekcji **Skalowanie** podaj wartość procentową i porównaj nowe wymiary wzdłuż osi X, Y i Z z pierwotnymi. Ustaw 50%, aby zmniejszyć wszystkie wymiary o połowę, lub 200%, aby je podwoić. Skalowanie zachowuje proporcje modelu i odbywa się względem początku układu współrzędnych pliku. STL zapisuje współrzędne bez oznaczenia jednostki. Użyj jednostki długości z oryginalnego modelu lub programu do cięcia.

## Cięcie zamkniętej siatki

Do przecięcia płaszczyzną potrzebna jest zamknięta bryła ze spójnie zorientowanymi ścianami. Dzięki temu można wypełnić nowe powierzchnie cięcia. Jeśli siatka ma szczeliny lub błędnie zorientowane ściany, użyj narzędzia [Naprawa siatki STL](/tools/stl-mesh-repair/) i sprawdź wynik przed kolejną próbą. Skalowanie działa także dla otwartych siatek powierzchniowych. Wszystkie operacje odbywają się w przeglądarce.
