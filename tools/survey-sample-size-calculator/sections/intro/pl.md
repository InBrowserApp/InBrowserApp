## Wybór potrzebnej dokładności

Użyj kalkulatora, aby zaplanować prostą próbę losową do oszacowania odsetka, na przykład odsetka klientów, którzy odpowiedzą „tak” na pytanie. Poziom ufności 95% oznacza, że przy wielokrotnym pobieraniu prób około 95% przedziałów wyznaczonych tą metodą zawierałoby rzeczywisty odsetek w populacji. Margines błędu 5% oznacza ±5 punktów procentowych.

Jeśli nie masz wcześniejszego oszacowania, przyjmij oczekiwany odsetek równy 50%. Dla odsetka 50% wymagana wielkość próby jest największa przy tym samym marginesie błędu i poziomie ufności. Jeśli masz wiarygodne wcześniejsze oszacowanie, użyj go do zaplanowania badania dla tego pytania.

## Jak obliczana jest wielkość próby

Dla dużej populacji lub populacji o nieznanej liczebności użyj wzoru `n₀ = z² × p × (1 − p) / e²`. Wartość `z` to wartość krytyczna ze standardowego rozkładu normalnego dla wybranego poziomu ufności, `p` to oczekiwany odsetek, a `e` to margines błędu. W kalkulatorze wpisz wartości w procentach. Wzór używa liczb dziesiętnych, więc 5% odpowiada 0,05. W przypadku rzadkich wyników lub małych planowanych prób przybliżenie rozkładem normalnym może dać rzeczywiste prawdopodobieństwo pokrycia niższe od wybranego poziomu ufności.

Dla populacji o znanej liczebności `N` poprawka na skończoną populację daje `n = N × n₀ / (N + n₀ − 1)`. Ta poprawka dotyczy losowania bez zwracania. Kalkulator zaokrągla końcowy wynik w górę do całkowitej liczby wypełnionych ankiet.

## Przykładowe obliczenia

Przy poziomie ufności 95%, marginesie błędu 5 punktów procentowych i oczekiwanym odsetku 50% w przypadku dużej populacji potrzeba **385 wypełnionych ankiet**. Przy tych samych ustawieniach i populacji liczącej 1 000 osób potrzeba **278 wypełnionych ankiet**. Jeśli spodziewasz się, że część osób nie weźmie udziału w ankiecie, zaplanuj liczbę zaproszeń osobno od liczby wypełnionych ankiet.
