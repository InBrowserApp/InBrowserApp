## Jak obliczyć zysk z opcji w dniu wygaśnięcia

Wybierz opcję kupna (call) lub sprzedaży (put) oraz to, czy została kupiona czy sprzedana w celu otwarcia pozycji. Wpisz w tej samej walucie cenę wykonania, premię na akcję i możliwą cenę akcji w dniu wygaśnięcia. Sprawdź wielkość kontraktu u brokera. Standardowa amerykańska opcja na akcje obejmuje zwykle 100 akcji. Korzystaj z kalkulatora tylko wtedy, gdy liczba dostarczanych akcji odpowiada zarówno mnożnikowi ceny wykonania, jak i premii. Kalkulator nie obejmuje niestandardowych skorygowanych kontraktów.

Na przykład kup jedną opcję call z ceną wykonania 100 i premią 4 na akcję. Przy 100 akcjach na kontrakt zapłacisz **400**. Jeśli cena akcji na koniec wyniesie 110, opcja będzie warta 10 na akcję. Po odjęciu premii zysk wyniesie **600**. Przy cenie 102 opcja nadal ma wartość, ale strata wynosi **200**. Cena akcji w progu rentowności wynosi **104**.

## Wzory na wynik opcji call i put

Niech `S` oznacza cenę akcji w dniu wygaśnięcia, `K` cenę wykonania, a `P` premię na akcję. Pomnóż wynik na akcję przez liczbę kontraktów i liczbę akcji na kontrakt.

- Zysk na akcję dla **długiej pozycji call** wynosi `max(S − K, 0) − P`. Próg rentowności to `K + P`.
- Zysk na akcję dla **długiej pozycji put** wynosi `max(K − S, 0) − P`. Próg rentowności to `K − P`. Jeśli premia przewyższa cenę wykonania, żadna nieujemna cena akcji nie zapewnia wyjścia na zero.
- **Krótkie pozycje** odwracają znak zysku kupującego. Sprzedający otrzymuje premię i przyjmuje obowiązek dostarczenia lub kupna akcji w razie przydziału wykonania.

## Co ogranicza zysk lub stratę?

Kupujący może stracić całą premię. Cena akcji może spaść do zera, co ogranicza zysk kupującego opcję put i stratę sprzedającego. Cena akcji nie ma stałego górnego limitu, więc sprzedający niezabezpieczoną opcję call ponosi ryzyko nieograniczonej potencjalnej straty. Wykres pokazuje skończony zakres cen akcji.

Obliczenie zakłada jedną pozycję opcyjną utrzymywaną do wygaśnięcia. Nie uwzględnia finansowania, kosztów transakcyjnych, podatków ani akcji kompensujących pozycję. Przed wygaśnięciem na cenę opcji wpływają także pozostały czas i zmienność. Dla oddzielnej pozycji w akcjach użyj [kalkulatora zysku z akcji](../stock-profit-calculator/). Aby odnieść zysk do zainwestowanej kwoty, wypróbuj [kalkulator ROI](../roi-calculator/).
