## Jakie narażenie na hałas daje 100%?

Cztery godziny przy **85 dBA** stanowią **50%** zalecanej dawki dziennej. Godzina przy **91 dBA** dodaje kolejne **50%**. Łącznie pięć godzin daje **100%**, co odpowiada **85 dBA przez osiem godzin** według zasady 3 dB NIOSH.

Wprowadź reprezentatywny poziom dźwięku skorygowany charakterystyką A i czas dla każdego kolejnego zadania. Dla 90 minut wpisz 1 godzinę i 30 minut. Nieużywane pole czasu pozostaw puste. Dodaj maksymalnie 20 okresów o łącznym czasie do 24 godzin. Jeśli maszyny pracują jednocześnie, użyj ich łącznego poziomu na stanowisku pracownika w danym okresie. [Kalkulator decybeli](../decibel-calculator/) pozwala sumować niezależne, jednoczesne źródła.

## Jak obliczana jest dzienna dawka hałasu?

[Zalecany limit narażenia NIOSH](https://www.cdc.gov/niosh/noise/about/index.html) wynosi 85 dBA przez osiem godzin. Każdy wzrost o 3 dB skraca o połowę czas dający tę samą dawkę. Na przykład dwie godziny przy 88 dBA dają taką samą dawkę jak cztery godziny przy 85 dBA.

Dla poziomu L w dBA czas odniesienia w godzinach wynosi `T = 8 × 2^((85 − L) / 3)`. Podziel czas każdego okresu w godzinach przez jego czas odniesienia i dodaj ułamki, aby otrzymać D. Dzienna dawka wynosi `100 × D` procent. Średni poziom ważony czasem dla ośmiu godzin w dBA wynosi `85 + 3 × log₂(D)`. Zaokrąglane są tylko wyświetlane wyniki.

## Jakich pomiarów użyć?

Użyj skalibrowanych pomiarów na wysokości ucha. [Ustawienia dozymetru NIOSH](https://www.cdc.gov/niosh/noise/prevent/understand.html) określają próg 80 dBA. Pomiń okresy stałego hałasu poniżej 80 dBA. Przy hałasie zmiennym, zwłaszcza w pobliżu tego progu, użyj dozymetru osobistego. Pojedynczy pomiar punktowy może nie uchwycić głośnych okresów.

Oszacowanie obejmuje tylko wprowadzone okresy. Nie pozwala ocenić hałasu impulsowego, uwzględnić dopasowania ochronników słuchu ani potwierdzić zgodności z przepisami w miejscu pracy. Dawka poniżej 100% nie gwarantuje ochrony przed utratą słuchu. Inne normy mogą stosować inny próg lub współczynnik wymiany.
