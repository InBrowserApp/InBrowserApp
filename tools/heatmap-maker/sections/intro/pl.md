## Jak utworzyć mapę cieplną z arkusza?

Skopiuj prostokątny zakres komórek i wklej go w polu danych tabeli. Uwzględnij pierwszy wiersz i pierwszą kolumnę, jeśli zawierają nazwy. Jeśli wklejasz same liczby, wyłącz obie opcje nazw. Każda komórka zachowuje swoją wartość i położenie. Aby najpierw zestawić pojedyncze rekordy w tabeli, użyj [generatora tabel przestawnych](../pivot-table-generator/).

Zostaw separatory po obu stronach pustego pola. W wierszu `A;12;;0` sklep A ma kolejno wynik 12, brak pomiaru i zarejestrowane zero. Puste komórki są oznaczone ukośnikiem i nie wpływają na zakres skali kolorów.

## Którą skalę kolorów wybrać?

Do porównywania pomiarów w tej samej jednostce wybierz skalę dla całej tabeli. Jak przy formatowaniu warunkowym w arkuszu, najniższa wartość ma tu najjaśniejszy kolor, a najwyższa najciemniejszy. W zakresie od 10 do 50 wartość 30 wypada w połowie skali.

Skala dla każdego wiersza pozwala znaleźć dni z najwyższym i najniższym wynikiem w każdym sklepie. Skala dla każdej kolumny ułatwia porównanie sklepów w danym dniu. Jeśli jeden wiersz obejmuje wartości od 10 do 50, a drugi od 20 do 100, liczby 30 i 60 otrzymają ten sam środkowy kolor. Ten kolor otrzyma też wiersz lub kolumna, w których wszystkie liczby są równe.

## Jak pokazać zyski i straty?

Aby pokazać różnice ze znakiem, ustaw zero na środku skali. Wartości ujemne są pomarańczowe, a dodatnie niebieskie. Oba końce skali są jednakowo oddalone od zera. Przy minimum −8 i maksimum 12 legenda obejmuje zakres od −12 do 12.

Pozostaw liczby widoczne, aby dokładnie porównać wyniki, lub ukryj je, aby łatwiej dostrzec prawidłowości. Tabela pod mapą zachowuje wartości źródłowe. Pobierz PNG do prezentacji lub SVG do dalszej edycji.
