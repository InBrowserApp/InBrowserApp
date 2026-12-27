## Jak prawdopodobna jest rzeczywista wada po alarmie?

Załóżmy, że 1% części jest wadliwych. Skaner oznacza 90% wadliwych i 5% dobrych części. Wśród 10 000 części oczekujemy 90 trafnych alarmów ze 100 wadliwych oraz 495 fałszywych alarmów z 9 900 dobrych. Tylko 90 z 585 oznaczonych części jest wadliwych, czyli około 15,38%. Nawet niewielki odsetek fałszywie dodatnich ma znaczenie, gdy dobre części są znacznie częstsze.

## Wpisz trzy prawdopodobieństwa

Użyj częstości bazowej w badanej populacji jako prawdopodobieństwa a priori. Odsetek prawdziwie dodatnich to także czułość. Jeśli znasz swoistość, odejmij ją od 100%, aby uzyskać odsetek fałszywie dodatnich. Na przykład 95% swoistości oznacza 5% fałszywie dodatnich wśród dobrych części.

## Twierdzenie Bayesa

Niech `A` oznacza wadę, a `B` alarm. Prawdopodobieństwo alarmu to `P(B) = P(A) × P(B|A) + (1 − P(A)) × P(B|¬A)`. Podziel prawdopodobieństwo jednoczesnej wady i alarmu przez tę sumę, aby uzyskać prawdopodobieństwo a posteriori: `P(A|B) = P(A) × P(B|A) / P(B)`.

Jeśli alarm jest niemożliwy, prawdopodobieństwo a posteriori jest niezdefiniowane. Oczekiwane liczby mogą być ułamkowe. Aby oszacować szansę określonej liczby alarmów w niezależnych kontrolach o jednakowym prawdopodobieństwie alarmu, użyj opcji dwumianowej w [kalkulatorze rozkładów prawdopodobieństwa](../probability-distribution-calculator/).
