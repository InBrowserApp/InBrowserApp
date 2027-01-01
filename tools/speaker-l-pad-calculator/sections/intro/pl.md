## Jak obliczyć tłumik L-pad do głośnika wysokotonowego?

Jeśli w tych samych warunkach pomiaru czułość głośnika wysokotonowego jest o 3 dB większa niż niskotonowego, zacznij od tłumienia 3 dB. Wpisz impedancję przetwornika i podaj żądane tłumienie jako liczbę dodatnią. Kalkulator dobiera dwa rezystory tak, aby w modelu czysto rezystancyjnym impedancja wejściowa była równa impedancji przetwornika.

Podłącz tłumik L-pad za sekcją górnoprzepustową [zwrotnicy głośnikowej](../speaker-crossover-calculator/). Dwa kółka po lewej oznaczają zaciski wejściowe. Włącz R1 szeregowo z przetwornikiem, a R2 podłącz bezpośrednio między jego zaciskami. Na schemacie przetwornik oznaczono literą Z. Tłumik nie zastępuje filtra górnoprzepustowego.

## Przykład dla przetwornika o impedancji 8 Ω

Aby uzyskać tłumienie 6 dB, zastosuj rezystor szeregowy około 3,99 Ω i równoległy około 8,04 Ω. Przy mocy wejściowej 10 W na rezystorze R1 wydziela się w postaci ciepła około 4,99 W, a na R2 około 2,50 W. Do przetwornika trafia około 2,51 W.

Aby sprawdzić posiadane elementy, wybierz „Sprawdź rezystory” i wpisz ich rzeczywiste wartości. Przy R1 równym 4 Ω i R2 równym 8 Ω na tym samym przetworniku występuje połowa napięcia wejściowego. Tłumienie wynosi około 6,02 dB, a impedancja wejściowa 8 Ω.

## Wzory i moc znamionowa

Dla tłumienia A w decybelach i impedancji przetwornika Z stosunek napięć wynosi `k = 10^(−A/20)`. Idealne wartości rezystorów to `R1 = Z(1 − k)` i `R2 = Zk/(1 − k)`. Przy innych wartościach równoległe połączenie R2 i Z tworzy dolne ramię [dzielnika napięcia](../voltage-divider-calculator/). Aby uzyskać impedancję wejściową, dodaj R1 do rezystancji zastępczej tego ramienia.

W rzeczywistości impedancja przetwornika zmienia się z częstotliwością. Sprawdź obciążenie zwrotnicy i wzmacniacza, zmierz charakterystykę częstotliwościową i uwzględnij tolerancje elementów. Użyj rezystorów mocy o mocy znamionowej większej niż obliczona moc strat i zapewnij im odpowiednie chłodzenie. Przestrzegaj zaleceń producenta dotyczących zmniejszania dopuszczalnej mocy wraz ze wzrostem temperatury.
