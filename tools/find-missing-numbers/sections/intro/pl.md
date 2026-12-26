## Jak znaleźć luki w kolumnie liczb?

Wklej do 100 000 wartości z Excela bez nagłówka, w dowolnej kolejności. Użyj nieujemnych liczb całkowitych do 30 cyfr bez prefiksów i separatorów tysięcy. Przecinek rozdziela wartości, więc tysiąc wpisz jako `1000`. Sprawdzane są kolejne liczby od minimum do maksimum włącznie, z krokiem 1. Pola **Początek** i **Koniec** pozwalają rozszerzyć zakres bez wykluczania danych. Puste pole przyjmuje skrajną wartość z listy.

## Przykład z powtórzonym numerem faktury

Na liście `0012, 0010, 0012, 0015` brakuje liczb `0011`, `0013`, `0014`. Drugie wystąpienie `0012` jest pomijane. Ustaw początek na `0009`, by zobaczyć również ten numer. Zera wiodące są zachowywane, gdy numery mają tę samą długość i co najmniej jeden uzupełniono zerami.

Kopiuj po jednym numerze w wierszu lub grupuj kolejne liczby w przedziały, np. `0013–0014`. Powyżej 50 000 brakujących liczb grupowanie jest automatyczne. Przed wklejeniem ustaw format tekstowy kolumny, aby zachować zera wiodące i długie identyfikatory.

## Czy luka oznacza brak dokumentu?

Sprawdź dokumenty źródłowe. Numer mógł zostać zarezerwowany, a faktura anulowana. Przy literach lub celowych lukach użyj [porównywania list](../list-comparer/) z pełną listą wzorcową. Przy stałym kroku innym niż 1 skorzystaj z [kalkulatora ciągów](../sequence-calculator/).
