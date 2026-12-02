## Utwórz tablicę prawdy i mapę Karnaugha

Wybierz dwie, trzy lub cztery zmienne. Wybierz wyjście w tablicy prawdy lub na mapie Karnaugha, aby przełączać kolejno `0`, `1` i `X`. Oba widoki pozostają zsynchronizowane. Małe liczby na mapie są indeksami wierszy tablicy prawdy, więc komórka `5` na mapie czterech zmiennych odpowiada `A B C D = 0 1 0 1`.

Wybierz **SOP** lub **POS**, aby zobaczyć minimalne wyrażenie boolowskie. Wybierz grupę, aby podświetlić jej komórki, a następnie użyj opcji **Kopiuj wyrażenie**, aby skopiować wynik. **Wyczyść** ustawia bieżącą tablicę na `0`; każda liczba zmiennych zachowuje własną tablicę podczas przełączania. Użyj opcji **Cofnij**, aby przywrócić poprzednią tablicę po zmianie wartości, wyczyszczeniu tablicy lub wczytaniu przykładu.

## Wypróbuj grupę przechodzącą przez krawędzie mapy

W domyślnym przykładzie dla czterech zmiennych komórki o wartości `1` to `0, 2, 5, 7, 8, 10, 13, 15`. Nagłówki wierszy i kolumn są uporządkowane według kodu Graya `00, 01, 11, 10`, więc sąsiednie komórki różnią się jednym bitem wejścia. Lewa i prawa krawędź są sąsiadami, podobnie jak górna i dolna.

Cztery narożniki mają wspólne wartości `B = 0` i `D = 0`, co daje składnik `B'D'`. Komórki `5, 7, 13, 15` mają wspólne wartości `B = 1` i `D = 1`, co daje `BD`. Razem upraszczają się do `B'D' + BD`, które jest prawdziwe zawsze, gdy `B` i `D` mają tę samą wartość.

## Czym są SOP, POS i komórki ze stanem obojętnym?

**Suma iloczynów (SOP)** grupuje komórki `1`. Każda grupa daje składnik AND, a OR łączy składniki. **Iloczyn sum (POS)** grupuje komórki `0`. Każda grupa daje składnik OR, a AND łączy składniki. Apostrof oznacza negację, więc `B'` oznacza NOT B.

Ustaw wyjście na `X`, gdy dla danej kombinacji wejść dopuszczalna jest dowolna wartość. Grupa może obejmować te komórki, jeśli dzięki temu wyrażenie ma mniej składników lub mniej wystąpień zmiennych. Kalkulator najpierw minimalizuje liczbę składników, a następnie liczbę wystąpień zmiennych. Różne wyrażenia mogą osiągnąć to samo minimum.
