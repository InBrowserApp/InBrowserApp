## Ile niedostępności dopuszcza dostępność 99,9%?

Umowa o poziomie usług (SLA) może gwarantować dostępność 99,9%. Dla usługi działającej całą dobę pozostawia to 0,1% okresu pomiaru na awarie. W ciągu 30 dni limit wynosi **43 minuty i 12 sekund**, a w ciągu 31 dni **44 minuty i 38,4 sekundy**. Przyjmij liczbę dni z umowy, w tym 366 w roku przestępnym.

## Porównaj incydent z celem

Wybierz gotową wartość lub wpisz procent, a następnie liczbę dni. Aby sprawdzić rzeczywistą dostępność, zsumuj minuty niedostępności. Nakładające się incydenty policz tylko raz. Na przykład 45 minut niedostępności w 30 dni daje około 99,89583% dostępności, czyli **o 1 minutę i 48 sekund ponad** limit dla celu 99,9%.

- Dopuszczalna niedostępność w minutach = dni × 1440 × (1 − procent celu / 100).
- Rzeczywista dostępność (%) = 100 × (1 − minuty niedostępności / łączna liczba minut).

Użyj [kalkulatora czasu](../time-adder/) do dodania okresów niedostępności. Sekundy podziel przez 60, aby otrzymać minuty. Pozostaw pole niedostępności puste, aby porównać cele bez podawania incydentu.

## Co liczy się jako niedostępność?

Obliczenie zakłada ciągłą usługę 24/7. Sprawdź zasady dostawcy dotyczące planowanych prac, częściowych awarii i wyłączonych okresów. Umowa oparta na udanych żądaniach wymaga liczby żądań. Do terminu wsparcia liczonego tylko w godzinach pracy użyj [kalkulatora godzin pracy](../business-hours-calculator/).
