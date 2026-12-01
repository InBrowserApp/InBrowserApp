## Konwersja konturów SVG na DXF

Otwórz lub upuść plik wektorowy `.svg` albo wypróbuj przykład z płytką montażową. Sprawdź podgląd konturów i ich wymiary, wybierz milimetry lub cale i kliknij **Pobierz DXF**. Plik DXF w formacie ASCII zawiera edytowalne polilinie. Możesz go otworzyć w programie CAD, na przykład aby przygotować projekt do cięcia laserowego lub frezowania na maszynie CNC.

## Jak skala SVG jest przenoszona do DXF?

Konwerter rozmieszcza geometrię na podstawie rozmiaru strony SVG i atrybutu viewBox. Wymiary podane w pikselach są przeliczane według zasady 96 pikseli na cal. Na przykład kontur o szerokości 96 pikseli będzie po wyeksportowaniu miał 25,4 mm lub 1 cal. Zmiana jednostki zmienia wartości współrzędnych i ustawienie jednostki w pliku DXF, zachowując wymiary fizyczne. Przed obróbką sprawdź wymiary w programie CAD lub w oprogramowaniu do cięcia.

## Co podlega konwersji?

Ścieżki, prostokąty, okręgi, elipsy, odcinki i wielokąty są zamieniane na polilinie. Konwerter stosuje atrybuty transform przypisane grupom SVG, a zamknięte kontury pozostają zamknięte. Krzywe są przybliżane krótkimi odcinkami, aby plik można było otworzyć w aplikacjach obsługujących polilinie. Podgląd pokazuje geometrię bez kolorów, wypełnień i grubości obrysu z SVG.

Przed otwarciem SVG zamień w edytorze wektorowym tekst i symbole wstawione przez odwołanie na ścieżki. Obrazy rastrowe, elementy przycięte lub zamaskowane, zagnieżdżone elementy SVG i kształty rozmieszczone za pomocą CSS są pomijane. Aby uwzględnić geometrię określoną przez CSS, wyeksportuj ją z edytora jako ścieżki. Sprawdź wyeksportowany rysunek w [przeglądarce plików DXF](../dxf-viewer/) albo użyj [konwertera DXF na SVG](../dxf-to-svg-converter/) do konwersji w odwrotnym kierunku.
