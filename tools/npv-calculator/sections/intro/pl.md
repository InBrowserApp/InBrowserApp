## Jak obliczyć wartość bieżącą netto?

Kwotę, którą płacisz dziś, wpisz jako dodatni nakład początkowy. Jeśli nie ponosisz kosztów na początku, wpisz 0. Wklej przepływy pieniężne netto w kolejności chronologicznej, po jednym w każdym wierszu. Wszystkie okresy są jednakowo długie, a wpływy i wydatki przypadają na koniec każdego okresu. Wydatki poprzedź minusem. Dla każdego okresu bez przepływów wpisz `0` w osobnym wierszu. Wszystkie kwoty podaj w tej samej walucie.

Dopasuj stopę dyskontową do długości okresu. Dla przepływów rocznych zastosuj stopę roczną, a dla miesięcznych – miesięczną. Jeśli każdy wiersz odpowiada jednemu rokowi, dla stopy 10% rocznie wpisz `10`.

## Wzór na NPV i przykład obliczeń

Podziel każdy przyszły przepływ pieniężny przez `(1 + r)^t`, gdzie `r` to stopa dyskontowa w postaci ułamka dziesiętnego, a `t` to numer okresu. Zsumuj wartości bieżące i odejmij nakład początkowy. Kwota z okresu 0 nie podlega dyskontowaniu. Kalkulator wyświetla kwoty zaokrąglone do dwóch miejsc po przecinku, a sumę oblicza na podstawie wartości przed zaokrągleniem.

Maszyna kosztuje dziś 10 000, a w kolejnych trzech latach przyniesie odpowiednio 3000, 4200 i 6800. Przy stopie 10% wartość bieżąca tych wpływów wynosi 11 307,29. Po odjęciu ceny zakupu otrzymujemy NPV równe **1307,29**. W polskiej wersji Excela wzór ma postać `=NPV(10%;3000;4200;6800)-10000`. Nakład początkowy odejmij poza funkcją NPV.

## Jak interpretować wynik?

Dodatnia wartość NPV oznacza, że przy wybranej stopie dyskontowej wartość bieżąca prognozowanych przepływów przewyższa nakład początkowy. Przy ujemnej NPV jest od niego niższa. Zwiększ stopę lub zmniejsz przewidywane wpływy, aby sprawdzić, jak zmiana założeń wpływa na wynik.

Jeśli odstępy między płatnościami są nieregularne, użyj funkcji XNPV w Excelu. [Kalkulator procentu składanego](/pl/tools/compound-interest-calculator/) pomoże oszacować, jak będą rosły oszczędności przy regularnych wpłatach.
