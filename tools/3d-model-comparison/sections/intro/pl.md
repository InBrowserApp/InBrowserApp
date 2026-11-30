## Jak porównać dwie wersje modelu 3D

Otwórz lub upuść pliki w odpowiednich polach **Model pierwotny** i **Model zmieniony**. Użyj plików STL, OBJ, GLB lub 3MF. Samodzielny plik GLB zawiera wszystkie dane wymagane do otwarcia modelu. W przypadku OBJ porównanie wykorzystuje geometrię z wybranego pliku. Kliknij **Wypróbuj przykład**, aby porównać dwie płyty montażowe o różnej szerokości i różnych układach otworów.

## Porównanie modeli w tej samej skali

Przeciągnij w dowolnym widoku, aby obrócić oba modele jednocześnie. Zmieniaj powiększenie kółkiem myszy lub przez zsuwanie i rozsuwanie palców. Kliknij **Pokaż oba modele w całości**, aby przywrócić pełny widok. Każdy model jest wyśrodkowany w osobnym widoku. Oba widoki mają ten sam kąt kamery i tę samą skalę, więc większa część wygląda na większą. Do bezpośredniego porównania kształtów użyj wersji wyeksportowanych w tej samej orientacji.

## Odczytywanie wymiarów i danych siatki

Wymiary całkowite są podawane w milimetrach wzdłuż osi X, Y i Z widoku. Oś Y jest skierowana w górę. Pliki GLB i 3MF zapisują informacje o skali. W przypadku STL i OBJ wybierz jednostkę użytą przy eksporcie w polu **Jednostka źródłowa**. W polu **Źródłowa oś pionowa** wskaż oś skierowaną w górę podczas eksportu, Y lub Z. Domyślnie jednostką są milimetry.

**Liczba trójkątów** pozwala sprawdzić gęstość podziału każdej siatki na trójkąty. **Rozmiar pliku** obejmuje wszystkie zapisane w nim dane, w tym ewentualne tekstury. Aby zmierzyć objętość lub wykryć otwory i niespójnie zorientowane ściany, wybierz narzędzie [Analiza objętości i topologii siatki](../mesh-inspector/).
