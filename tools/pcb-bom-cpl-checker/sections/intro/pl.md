## Sprawdź pliki do montażu PCB przed zamówieniem

Otwórz listę materiałową płytki (BOM) i odpowiadający jej plik rozmieszczenia elementów (CPL), nazywany także plikiem pick-and-place lub centroid. Narzędzie dopasowuje oznaczenia elementów, takie jak `R1`, `C12` i `U3`. Pokazuje, które oznaczenia występują tylko w jednym pliku, wskazuje powtórzenia w obrębie poszczególnych plików i sprawdza, czy wiersze z pozycjami zawierają liczbowe współrzędne X i Y.

Użyj plików wyeksportowanych z tej samej wersji płytki i dla tego samego zestawu elementów przeznaczonych do montażu. Pliki są odczytywane lokalnie w przeglądarce.

## Jak odczytać wyniki porównania

- **Brak w CPL** oznacza, że dla elementu z listy BOM brakuje wiersza w pliku rozmieszczenia. Sprawdź, czy footprint został pominięty przy eksporcie pozycji albo czy zmieniło się oznaczenie elementu.
- **Brak w BOM** oznacza, że pozycja montażowa nie ma odpowiednika na liście materiałowej. Sprawdź, czy oba pliki pochodzą z tej samej wersji projektu i wariantu montażu.
- **Powtórzone oznaczenie elementu** oznacza, że to samo oznaczenie występuje w pliku więcej niż raz. Sprawdź wskazane wiersze. Powtórzenie może się pojawić także w jednym wierszu BOM zawierającym grupę elementów.
- **Brakujące lub nieprawidłowe X/Y** oznacza, że w wierszu z pozycją brakuje współrzędnej lub nie można jej odczytać. Zero i wartości ujemne są prawidłowe, jeśli odnoszą się do początku układu współrzędnych montażowych płytki.

Punkt testowy, znacznik pozycjonujący lub element oznaczony DNP (nie montować) może celowo występować tylko w jednym pliku. Skorzystaj z raportu, aby ustalić, które różnice wymagają poprawienia. Sprawdź kąty obrotu, strony płytki i numery katalogowe elementów w edytorze PCB lub u wykonawcy montażu.

## Przygotuj eksport BOM i danych o rozmieszczeniu

Wybierz pliki CSV, TSV lub XLSX. Jako CPL możesz też użyć tekstowego pliku pozycji z KiCad. Typowe nagłówki kolumn z oznaczeniami to `Designator`, `Reference` i `Ref`. Współrzędne montażowe często znajdują się w kolumnach `Mid X` / `Mid Y` albo `PosX` / `PosY`. W pliku XLSX narzędzie używa pierwszego arkusza zawierającego wymagane kolumny.

Komórka BOM z wpisem `R1, R2, R3` liczy się jako trzy oznaczenia. W tabeli rozmieszczenia wpisz jedno oznaczenie w każdym wierszu. Wypróbuj przykładowe pliki, aby zobaczyć, jak raport przedstawia elementy zgrupowane w BOM, powtórzoną pozycję montażową i brakującą współrzędną.

[Wymagania JLCPCB dotyczące plików pick-and-place](https://jlcpcb.com/help/article/pick-place-file-for-pcb-assembly) · [Dokumentacja eksportu z edytora PCB w KiCad](https://docs.kicad.org/9.0/en/pcbnew/pcbnew.html)
