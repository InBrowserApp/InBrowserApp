## Konwersja STL lub OBJ na GLB

Wybierz plik STL lub OBJ albo wypróbuj jeden z przykładowych modeli. W przypadku OBJ z teksturami zaznacz jednocześnie plik OBJ, bibliotekę materiałów MTL i obrazy tekstur PNG, JPEG lub WebP. Konwerter zapisuje siatkę, obsługiwane materiały i obrazy w jednym binarnym pliku glTF 2.0. Obróć model na podglądzie, aby sprawdzić wynik, a następnie wybierz **Pobierz GLB**. Cała konwersja odbywa się na Twoim urządzeniu.

Wybierz GLB, gdy potrzebujesz jednego pliku na stronę internetową, do prezentacji lub do przeglądarki modeli 3D. STL zwykle przechowuje trójkąty na potrzeby druku 3D. OBJ może też zawierać nazwane grupy, współrzędne tekstur i odwołania do materiałów. Te dane są przenoszone, gdy dostępne są pliki towarzyszące.

## Dołączanie materiałów i tekstur OBJ

Zachowaj oryginalne nazwy plików, do których odwołują się OBJ i MTL. Użyj opcji **Otwórz folder**, gdy tekstury znajdują się w podfolderach lub mają tę samą nazwę. Jeśli plik OBJ jest już otwarty, wybierz **Dodaj materiały i tekstury**, aby dołączyć odpowiedni plik MTL i obrazy. Gdy części plików brakuje, konwerter nadal tworzy GLB z dostępnymi materiałami.

Konwerter zachowuje obsługiwane kolory rozproszenia, krycie i tekstury koloru bazowego. Złożone ustawienia starszych shaderów mogą wyglądać inaczej w przeglądarkach glTF. Wypróbuj przykład OBJ z teksturą, aby zobaczyć, jak model, plik materiałów i obraz trafiają do jednego GLB.

## Dopasowanie rozmiaru i orientacji modelu

W GLB jednostką długości jest metr, a oś Y jest skierowana w górę. Format STL ani OBJ nie określa standardowej jednostki długości współrzędnych. W polu **Jednostki źródłowe** wybierz jednostkę używaną w programie, z którego wyeksportowano model. Na przykład model STL o szerokości 50 jednostek utworzony w milimetrach będzie miał w GLB szerokość 0,05 metra. Domyślnie STL używa milimetrów i osi Z skierowanej w górę, a OBJ metrów i osi Y skierowanej w górę.

Zmień ustawienie **Oś pionowa**, jeśli w modelu źródłowym inna oś wskazuje górę. Otwórz pobrany plik w [przeglądarce plików GLB i glTF](../gltf-viewer/), aby sprawdzić go oddzielnie. Jeśli chcesz najpierw sprawdzić lub naprawić siatkę do druku, użyj narzędzia [Naprawa siatki STL](../stl-mesh-repair/).
