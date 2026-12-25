## Jak obliczyć przedział ufności dla średniej

Dla niezależnych pomiarów przy nieznanym odchyleniu standardowym populacji wpisz liczebność próby, średnią i odchylenie standardowe **próby** (obliczone z `n − 1`). Mając pojedyncze wartości, użyj najpierw [kalkulatora odchylenia standardowego](../standard-deviation-percentile-calculator/).

Załóżmy, że 25 dostaw trwało średnio 40 minut, a odchylenie standardowe próby wyniosło 5 minut. Błąd standardowy to `5 / √25 = 1` minuta. Przy ufności 95% i 24 stopniach swobody krytyczna wartość t wynosi około 2,064. Po uwzględnieniu marginesu błędu otrzymujemy **od 37,94 do 42,06 minuty** dla średniej populacji. Pojedyncze dostawy mogą trwać znacznie dłużej. Dla małych prób metoda t zakłada w przybliżeniu normalny rozkład populacji. Silna skośność lub wartości odstające mogą zniekształcić wynik.

## Szacowanie proporcji z liczebności

Jeśli 60 ze 100 respondentów odpowiedziało tak, wpisz 100 i 60. Obserwowana proporcja to 60%, a 95% przedział Wilsona wynosi około **od 50,20% do 69,06%**. Użyj niezależnych obserwacji z dwoma możliwymi wynikami i wspólnym prawdopodobieństwem sukcesu.

Granice Wilsona pozostają między 0% a 100% nawet przy małych liczebnościach. Przy zerze sukcesów w 10 próbach górna granica 95% nadal wynosi około 27,75%. Prosty przedział symetryczny wokół obserwowanej proporcji miałby tu zerową szerokość.

## Co oznacza 95% ufności?

Dla wielu porównywalnych prób losowych około 95% tak obliczonych przedziałów zawierałoby prawdziwą wartość populacji przy założeniach modelu. Rzeczywiste pokrycie może się różnić, zwłaszcza dla dyskretnych liczebności. Procent opisuje procedurę, a nie odsetek obserwacji w przedziale.

Wyższa ufność poszerza przedział dla tych samych danych. Większe próby zwykle go zawężają, lecz nie usuwają błędu doboru. Do planowania ankiety z żądanym marginesem błędu użyj [kalkulatora liczebności próby](../survey-sample-size-calculator/).
