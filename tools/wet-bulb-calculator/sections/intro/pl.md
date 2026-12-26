## Jak bardzo parowanie może ochłodzić powietrze?

Zwykła temperatura powietrza to **temperatura termometru suchego**. Woda parująca do nienasyconego powietrza pochłania ciepło. Termodynamiczna temperatura termometru mokrego szacuje poziom, na którym chłodzenie ustałoby po nasyceniu powietrza bez wymiany ciepła z otoczeniem.

Przy **30 °C, wilgotności względnej 50% i ciśnieniu 1013,25 hPa** temperatura mokra wynosi około **22,0 °C (71,6 °F)**. Różnica 8,0 °C to różnica psychrometryczna, wyznaczająca idealną granicę bezpośredniego chłodzenia wyparnego. Rzeczywiste urządzenia zwykle chłodzą mniej. Przy wilgotności 100% temperatury są równe.

## Jakie ciśnienie podać?

Użyj ciśnienia na stacji w miejscu pomiaru. Aplikacje pogodowe często pokazują ciśnienie przeliczone na poziom morza, które na wysokości może być zbyt wysokie. Jeden milibar to jeden hektopaskal (hPa). Kilopaskale pomnóż przez 10, aby uzyskać hPa. Przy tych samych 30 °C i wilgotności 50% ciśnienie 850 hPa obniża wynik do około 21,6 °C.

## Jak działa obliczenie?

Kalkulator stosuje równania psychrometryczne ASHRAE. Iloczyn wilgotności względnej wyrażonej jako ułamek i ciśnienia pary nasyconej daje ciśnienie pary `e`. Gdy ciśnienie całkowite `P` jest w tych samych jednostkach, zawartość wilgoci wynosi `W = 0.621945 × e / (P − e)` kilogramów pary wodnej na kilogram suchego powietrza. Wynik jest wyświetlany w gramach na kilogram.

Dla temperatury `T` w °C entalpia wilgotnego powietrza wynosi `1.006T + W(2501 + 1.86T)` kJ na kilogram suchego powietrza. Algorytm zawęża zakres temperatur, aż bilans energii w stanie nasycenia odpowie zadanej zawartości wilgoci. Poniżej zera przyjmuje lód na mokrej powierzchni. Knot z ciekłą wodą może dać inny odczyt blisko zera. Jeśli blisko zera zarówno lód, jak i woda dają rozwiązanie, kalkulator wybiera wynik dla ciekłej wody.

## Temperatura mokra, punkt rosy i obciążenie cieplne

[Punkt rosy](/pl/tools/dew-point-calculator/) to temperatura, w której powietrze chłodzone bez dodawania wilgoci osiąga nasycenie. [Indeks ciepła](/pl/tools/heat-index-calculator/) szacuje odczuwalną temperaturę wilgotnego powietrza w cieniu. Ocena obciążenia cieplnego za pomocą WBGT wymaga dodatkowych pomiarów, w tym promieniowania cieplnego. Ten kalkulator nie określa bezpiecznego czasu ekspozycji.
