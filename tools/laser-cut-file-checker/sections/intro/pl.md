## Sprawdź rysunek przed wysłaniem go do cięcia laserowego

Otwórz plik SVG lub DXF w formacie ASCII, aby sprawdzić kontury wektorowe przeznaczone do cięcia. Podgląd zaznacza otwarte końce i powtórzone odcinki, pokazuje szerokość i wysokość rysunku oraz szacuje łączną długość cięcia. Wypróbuj przykładowy rysunek wspornika, aby zobaczyć oznaczenia przed sprawdzeniem własnego pliku.

## Jak odczytać oznaczenia i długość cięcia

- **Otwarte końce** wskazują punkty końcowe, które nie łączą się z innym odcinkiem. Sprawdź, czy kontury przeznaczone do cięcia są zamknięte, także wokół otworów i szczelin. Linia grawerowania może celowo pozostać otwarta.
- **Powtórzone odcinki** wskazują odcinki o tych samych punktach końcowych, również zapisane w odwrotnym kierunku. Program sterujący może poprowadzić laser po tej samej krawędzi więcej niż raz. Częściowo nakładające się linie możesz sprawdzić w edytorze.
- **Szacowana długość cięcia** jest sumą narysowanych odcinków wektorowych. Uwzględnia odcinki powtórzone i otwarte ścieżki. Długość krzywych jest przybliżona. Ruchy maszyny, odcinki najazdowe i kompensacja szerokości szczeliny cięcia zależą od ustawień cięcia.

Tekst, obrazy rastrowe, powierzchnie z wypełnieniem i inne nieobsługiwane obiekty mogą zostać pominięte. Zamień tekst na kontury, jeśli ma być wycięty. Jeśli raport ma dotyczyć wyłącznie cięcia, wyeksportuj jego kontury oddzielnie od warstw grawerowania i warstw pomocniczych.

## Sprawdź skalę rysunku i wymiary arkusza

Szerokość i wysokość obejmują całą geometrię. Ramka lub zbędna linia może powiększyć wynik pomiaru względem wymiarów elementu. Użyj opcji **Porównaj z rozmiarem arkusza**, jeśli znasz dostępne wymiary w orientacji rysunku.

Narzędzie odczytuje jednostki z pliku DXF, gdy zostały w nim określone. Jeśli ich brakuje, wybierz te użyte w programie CAD. Atrybuty długości w SVG są interpretowane według standardowych jednostek SVG, gdzie 96 pikseli odpowiada jednemu calowi. Przed wysłaniem pliku porównaj krawędź o znanej długości z wyświetlonymi wymiarami.

[Wytyczne SendCutSend dotyczące przygotowania plików](https://sendcutsend.com/guidelines/)
