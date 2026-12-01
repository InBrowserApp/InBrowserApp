## Konwersja modelu IGES na STEP

Otwórz plik `.igs` lub `.iges` albo wybierz **Wypróbuj przykład IGES**. Przy rozpoczęciu konwersji narzędzie wczytuje jądro CAD Open CASCADE i zapisuje plik `.step`, znany także jako STP. Wybierz **Pobierz STEP**, aby zaimportować plik w programie CAD lub przekazać go osobie pracującej z formatem STEP. Model pozostaje na Twoim urządzeniu.

IGES i STEP to neutralne formaty wymiany modeli między programami CAD. STEP zapisuje krzywe, powierzchnie, powłoki i bryły, które udało się przenieść, jako geometrię CAD. Eksport zachowuje geometrię i topologię. Historia operacji modelowania z programu CAD oraz adnotacje rysunkowe IGES pozostają w pliku źródłowym.

## Zachowanie rzeczywistych wymiarów

Konwerter odczytuje jednostkę długości zapisaną w pliku IGES i zapisuje współrzędne STEP w milimetrach. Część o szerokości 2 cali ma po eksporcie szerokość 50,8 mm. Otwarte powierzchnie z pliku IGES można wyeksportować jako powierzchnie. Bryły, które udało się przenieść, zachowują geometrię bryłową.

## Sprawdzanie przekonwertowanego pliku STEP

Otwórz pobrany plik w [przeglądarce plików STEP](../step-viewer/), aby sprawdzić kształt i wymiary całkowite. Przed konwersją obejrzyj plik źródłowy w [przeglądarce plików IGES](../iges-viewer/). Jeśli potrzebujesz lżejszego modelu do wyświetlania w internecie, użyj [konwertera STEP na GLB](../step-to-glb-converter/), aby zamienić STEP na siatkę. [Dokumentacja wymiany danych Open CASCADE](https://dev.opencascade.org/doc/overview/html/occt_user_guides__de.html)
