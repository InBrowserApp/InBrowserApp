## Jak utworzyć diagram Sankeya z arkusza kalkulacyjnego?

Skopiuj trzy kolumny bez wiersza nagłówków. W pierwszej kolumnie umieść źródło, w drugiej cel, a w trzeciej wartość przepływu. Dane możesz wkleić bezpośrednio z Excela lub Arkuszy Google. Wszędzie stosuj tę samą jednostkę, na przykład dolary miesięcznie lub kilowatogodziny rocznie.

Możesz też wpisać `Pensja [3200] Budżet`, aby skierować 3200 z węzła „Pensja” do węzła „Budżet”. Aby połączyć przepływy w jednym węźle, za każdym razem wpisuj jego nazwę identycznie. Wielkość liter ma znaczenie. Przepływy z tego samego źródła do tego samego celu są sumowane.

## Co oznacza szerokość pasma przepływu?

Im szersze pasmo, tym większa wartość przepływu. W przykładzie „Pensja” i „Dorabianie” dają łącznie **4000**. Na mieszkanie przypada 1600, a na oszczędności 800, więc pasmo „Mieszkanie” jest dwa razy szersze niż „Oszczędności”. Pozostałe 1600 rozdzielono między „Utrzymanie” i „Podróże”.

W tabeli od dopływu odejmuje się odpływ. Dodatni wynik w węźle pośrednim oznacza, że część wpływającej wartości nie ma przypisanego celu. Jeśli usuniesz przepływ do węzła „Podróże”, w budżecie pozostanie **500**. Sprawdź, czy nie brakuje wiersza, lub dodaj cel dla nierozdzielonej kwoty. To normalne, że ze źródła przepływy tylko wychodzą, a do węzła końcowego tylko wchodzą.

## Dlaczego pojawia się ostrzeżenie o pętli?

Diagram przedstawia przepływy od lewej do prawej. Jeśli ścieżka wraca do wcześniejszego węzła, powstaje pętla. Gdy to samo konto występuje w różnych okresach, nadaj każdemu etapowi osobną nazwę, na przykład „Saldo w styczniu” i „Saldo w lutym”.

Przed eksportem sprawdź wartości. Pobierz PNG do prezentacji lub SVG do raportu drukowanego w różnych rozmiarach. Niezależnie od powiększenia podglądu oba pliki zawierają cały diagram.
