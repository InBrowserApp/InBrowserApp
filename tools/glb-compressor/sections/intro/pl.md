## Jak skompresować model GLB w przeglądarce

Otwórz lub upuść plik `.glb` ze wszystkimi zasobami. Wybierz dane do kompresji i kliknij **Kompresuj GLB**. Porównaj rozmiar oryginału i wyniku, a następnie pobierz mniejszą wersję. Jeśli przy tych ustawieniach nie uzyskasz mniejszego pliku, zachowaj oryginał. Model pozostaje na Twoim urządzeniu.

Opcja **Kompresuj geometrię** stosuje Meshopt do obsługiwanych danych wierzchołków i indeksów. Zmienia sposób zapisu, zachowując wszystkie oryginalne wartości, liczbę trójkątów, materiały i dane animacji. Jeśli geometria jest już skompresowana, dalsza redukcja rozmiaru może być niewielka.

## Jak zmniejszyć rozmiar osadzonych tekstur

Opcja **Konwertuj tekstury kolorów na WebP** może zmniejszyć rozmiar osadzonych tekstur kolorów PNG i JPEG. Ustaw niższą wartość w polu **Jakość tekstur**, aby zmniejszyć plik, lub ustaw **Maksymalny rozmiar tekstury**, aby skrócić dłuższy bok z zachowaniem proporcji. Duże tekstury często stanowią znaczną część rozmiaru pliku szczegółowego modelu.

Ponowne kodowanie do WebP może powodować utratę szczegółów obrazu. Mapy normalnych, pozostałe tekstury danych i tekstury kolorów z maską alfa zachowują swój dotychczasowy format. Obejrzyj wynik z odległości i przy oświetleniu, których zamierzasz użyć.

## Jak sprawdzić zgodność z przeglądarką modeli

Wynik pokazuje, jakie rozszerzenia kompresji dodano. W przypadku glTF 2.0 przeglądarka modeli musi obsługiwać rozszerzenia użyte w pliku, na przykład `EXT_meshopt_compression` lub `EXT_texture_webp`. Otwórz pobrany plik w narzędziu [Przeglądarka plików GLB i glTF](/tools/gltf-viewer/), aby sprawdzić model i jego materiały przed udostępnieniem.
