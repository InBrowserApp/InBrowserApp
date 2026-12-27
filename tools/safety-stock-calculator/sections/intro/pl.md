## Ile zapasu bezpieczeństwa utrzymywać?

Zapas bezpieczeństwa to dodatkowy zapas jednego towaru na wypadek wzrostu popytu lub opóźnienia dostawy. Stosuj te same jednostki i tę samą podstawę czasu dla popytu i czasu dostawy, np. dni kalendarzowe. Uwzględnij dni bez popytu. Sprzedaż podczas braków może zaniżać rzeczywisty popyt.

## Metoda maksimum i średniej

Od ilości potrzebnej przy maksymalnym dziennym popycie przez cały najdłuższy czas dostawy odejmij oczekiwany popyt w czasie dostawy.

`Zapas bezpieczeństwa = maksymalny dzienny popyt × maksymalny czas dostawy − średni dzienny popyt × średni czas dostawy`

Na przykład sklep sprzedaje średnio 40 jednostek dziennie, a maksymalnie 60. Dostawy trwają średnio 9 dni, a maksymalnie 12 dni. Zapas wynosi `60 × 12 − 40 × 9 = 360` jednostek. Po dodaniu 360 jednostek oczekiwanego popytu punkt ponownego zamówienia wynosi 720. Metoda może zawyżać zapas, jeśli wartości maksymalne rzadko występują jednocześnie. Nie gwarantuje poziomu obsługi.

## Zapas bezpieczeństwa według poziomu obsługi

Poziom obsługi cyklu 95% oznacza cel około 95 na 100 cykli uzupełnienia bez braku zapasu. Wskaźnik realizacji zamówień mierzy natomiast udział jednostek dostarczonych natychmiast. Kalkulator używa jednostronnego przybliżenia rozkładem normalnym.

`Zapas bezpieczeństwa = z × √(L × σD² + D² × σL²)`

`D` to średni dzienny popyt, a `L` to średni czas dostawy w dniach. Użyj [kalkulatora odchylenia standardowego](../standard-deviation-percentile-calculator/) dla dziennego popytu, aby uzyskać `σD`, i dla czasów dostawy, aby uzyskać `σL`. Przy stałym czasie dostawy 9 dni, odchyleniu standardowym dziennego popytu 8 i celu 95% zapas wynosi około `1.645 × 8 × √9`, czyli po zaokrągleniu w górę 40 jednostek.

Model zakłada niezależny dzienny popyt o stabilnych średnich oraz czas dostawy niezależny od popytu. Porównuj wynik z rzeczywistymi brakami, zwłaszcza dla produktów sezonowych lub rzadko sprzedawanych. Przy ciągłym przeglądzie porównuj pozycję zapasu z [punktem ponownego zamówienia](../reorder-point-calculator/). Wielkość zamówienia pomoże ustalić [kalkulator EOQ](../eoq-calculator/).
