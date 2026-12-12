## Jak porównać dwa skoroszyty Excel

Wybierz starszy plik w polu **Oryginalny skoroszyt**, a nowszą wersję w polu **Zaktualizowany skoroszyt**. Porównanie rozpocznie się automatycznie. Narzędzie sprawdza arkusze o tych samych nazwach, w tym ukryte, i porównuje komórki o tych samych adresach. Możesz użyć plików XLSX i XLSM bez przesyłania ich na serwer.

Filtruj raport według arkusza lub rodzaju zmiany. Wybierz **Pobierz pełny raport CSV**, aby wyeksportować wszystkie różnice, także te wyłączone przez bieżące filtry. Plik CSV oddziela formuły od zapisanych wartości i poprzedza tekst formuły apostrofem, aby arkusze kalkulacyjne odczytywały go jako tekst.

## Znajdź zmianę formuły mimo takiej samej sumy

Wypróbuj przykład budżetu. W `Budget!B4` oryginalna formuła to `=SUM(B2:B3)`, a zaktualizowana to `=B2+B3`. Obie zwracają `1500`, ale formuła się zmieniła. Jeśli formuła pozostaje taka sama, a zmienia się jej zapisany wynik, raport pokazuje zmianę wartości. Komórka z obiema zmianami jest liczona raz, jako zmiana formuły.

Pliki Excel mogą zawierać zapisany wynik ostatniego obliczenia. Narzędzie odczytuje go bez ponownego obliczania formuł. Jeśli wynik jest nieobecny lub nieaktualny, przelicz i zapisz skoroszyty w Excelu przed ponownym porównaniem. Gdy Excel zapisuje formułę raz dla zakresu komórek, tekst taki jak `"Q1"` wewnątrz formuły może zostać pomylony z odwołaniem do komórki. Sprawdź nieoczekiwane zmiany w tych formułach współdzielonych w Excelu.

## Co się dzieje po przeniesieniu wierszy lub arkuszy?

Kolejność arkuszy nie ma znaczenia. Arkusz o zmienionej nazwie pojawia się jako usunięty i dodany. Każdy jest wymieniony raz. Narzędzie porównuje komórki tylko w arkuszach obecnych w obu plikach. Wstawienie wiersza może zmienić wiele adresów. W przypadku tabeli posortowanej inaczej w każdym pliku użyj narzędzia [Porównywanie plików Excel i CSV](../compare-excel-csv/), aby dopasować rekordy według identyfikatora.

## Co obejmuje porównanie?

Raport porównuje zapisane wartości i ich typy, w tym liczby i tekst, oraz wyrażenia formuł. Cudzysłowy odróżniają tekst od liczb w podglądzie. Daty są wyświetlane jako bazowe numery seryjne Excela. Formatowanie, wykresy, komentarze, makra, widoczność arkuszy i zmiany układu nie są porównywane. Pliki chronione hasłem trzeba najpierw odblokować. Otwórz dowolną wersję w [przeglądarce XLSX](../xlsx-viewer/), aby sprawdzić jej układ.
