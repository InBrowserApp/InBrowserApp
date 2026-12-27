## Ilu użytkowników potrzeba do testu A/B?

Dla A użyj aktualnego współczynnika konwersji. Dla B wpisz wartość odpowiadającą najmniejszej zmianie, którą warto wykryć. Jeśli 10% użytkowników się rejestruje, a względny wzrost o 20% uzasadnia wdrożenie, wpisz 10 i 12. Minimalny wykrywalny efekt (MDE) wynosi **2 punkty procentowe**. Można też podać niższy cel.

Przy poziomie istotności 5% i mocy 80% ten przykład wymaga około **3 841 użytkowników na wariant**, czyli 7 682 łącznie. Przy 1 000 nowych kwalifikujących się użytkowników dziennie w obu wariantach przeznacz na zbieranie próby co najmniej 8 dni. Każdego użytkownika policz raz. Jeśli potrzebujesz tylko wielkości próby, pozostaw dzienny ruch pusty.

## Co oznaczają moc i poziom istotności

Przy mocy 80% około 80 ze 100 porównywalnych testów wykryje różnicę, jeśli rzeczywiste współczynniki odpowiadają dwóm wpisanym wartościom. Poziom istotności 5% oznacza około 5 wyników fałszywie dodatnich na 100 testów, gdy współczynniki są równe. Zwiększenie mocy, obniżenie poziomu istotności lub próba wykrycia mniejszej zmiany wymaga większego ruchu.

Oszacowanie zakłada jeden wynik binarny na niezależnego użytkownika, losowy przydział w równych proporcjach oraz stałą wielkość próby. Daj użytkownikom czas na konwersję po dołączeniu i uwzględnij tygodniowe wzorce ruchu. Wielokrotne sprawdzanie wyników i zatrzymanie testu przy pierwszej małej wartości p zwiększa odsetek wyników fałszywie dodatnich. Po zebraniu zaplanowanych obserwacji użyj [kalkulatora istotności testu A/B](../ab-test-significance-calculator/).

## Wzór na wielkość próby dla dwóch proporcji

Niech `a` i `b` oznaczają dwa współczynniki jako ułamki, a `m = (a + b) / 2`. Dla każdego wariantu zaokrąglij poniższe wyrażenie w górę do całkowitej liczby użytkowników.

`n = ((z₁ √(2m(1−m)) + z₂ √(a(1−a) + b(1−b))) / (b−a))²`

Kwantyle standardowego rozkładu normalnego są pobierane dla `1 − α/2` w przypadku z₁ oraz dla żądanej mocy w przypadku z₂. To dwustronne przybliżenie normalne nie stosuje poprawki ciągłości. Jeśli w którejkolwiek grupie oczekuje się mniej niż 10 konwersji lub wyników bez konwersji, oszacowanie nie jest wyświetlane. Do oceny precyzji pojedynczej proporcji w badaniu użyj [kalkulatora wielkości próby ankietowej](../survey-sample-size-calculator/).
