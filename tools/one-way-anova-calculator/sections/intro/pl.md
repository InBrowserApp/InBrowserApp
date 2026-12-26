## Porównaj średnie kilku grup

Jednoczynnikowa analiza wariancji (ANOVA) pozwala porównać wynik liczbowy w niezależnych grupach wyznaczonych przez jeden czynnik. Można na przykład porównać wyniki egzaminu w trzech klasach uczonych różnymi metodami. Wklej każdą grupę w osobnej kolumnie, bez wiersza nagłówków. Każda grupa musi mieć co najmniej dwie wartości. Liczebności grup mogą być różne. Puste komórki arkusza są pomijane w swoich kolumnach.

## Odczytaj tabelę ANOVA

W przykładzie grupy to `1, 2, 3`, `3, 4, 5` i `5, 6, 7`, a ich średnie wynoszą 2, 4 i 6. Hipoteza zerowa zakłada równość wszystkich średnich populacyjnych.

Międzygrupowa suma kwadratów (SS) wynosi 24, a wewnątrzgrupowa SS wynosi 6. Podziel każdą z nich przez odpowiednią liczbę stopni swobody (df), aby otrzymać średni kwadrat (MS). Dla trzech grup i dziewięciu obserwacji stopnie swobody wynoszą 2 i 6. Iloraz średnich kwadratów daje **F(2, 6) = 12** i **wartość p w prawym ogonie równą 0,008**.

Eta kwadrat (η²) to międzygrupowa SS podzielona przez całkowitą SS. Tutaj 24 / 30 = 0,8, więc przynależność do grupy wyjaśnia 80% zaobserwowanej zmienności. Samo to nie dowodzi związku przyczynowego.

## Kiedy ten test jest odpowiedni?

Klasyczny test F zakłada niezależność obserwacji, w przybliżeniu normalny rozkład reszt i równość wariancji populacji. Porównaj odchylenia standardowe prób i sprawdź wartości odstające, szczególnie gdy liczebności grup są różne. Dla dwóch niezależnych grup o nierównych wariancjach użyj [testu t Welcha dla dwóch prób](../two-sample-t-test-calculator/). Dla pomiarów przed i po u tych samych osób użyj [testu t dla prób zależnych](../paired-t-test-calculator/).

Mała wartość p wskazuje, że co najmniej jedna średnia jest inna. Nie wskazuje jednak, które grupy się różnią. Aby zbadać poszczególne pary, użyj procedury porównań wielokrotnych, na przykład testu Tukeya.
