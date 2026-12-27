## Kiedy stosować test Kruskala–Wallisa

Ten test rangowy porównuje niezależne grupy pod względem uporządkowanego wyniku, na przykład ocen satysfakcji klientów trzech sklepów lub czasu oczekiwania w kilku przychodniach. Nadaje się do ocen porządkowych i asymetrycznych pomiarów. Każda obserwacja musi być niezależna. Przy powtarzanych pomiarach tych samych osób w co najmniej trzech warunkach rozważ test Friedmana.

Wklej po jednej grupie w każdej kolumnie arkusza. Usuń nagłówki i użyj separatora dziesiętnego właściwego dla języka. Grupy mogą mieć różne liczebności. Pozostaw brakujące komórki puste, używając tabulatorów, aby kolejne wartości pozostały we właściwych kolumnach. Spacje oddzielają wartości, ale nie oznaczają brakujących komórek. Kalkulator wymaga co najmniej dwóch obserwacji w kolumnie i działa w przeglądarce.

## Przykład z wartościami wiązanymi

Wczytaj przykład, aby porównać trzy grupy po pięć ocen. Pierwsza grupa ma oceny 1, 2, 2, 3 i 4. Po połączeniu wszystkich 15 ocen dwie dwójki zajmują rangi 2 i 3, więc każda otrzymuje rangę 2,5. Średnie rangi trzech grup wynoszą 3,4, 8,1 i 12,5.

Statystyka z poprawką na rangi wiązane wynosi H ≈ 10,5051 przy 2 stopniach swobody. Przybliżona wartość p to 0,00523. Na poziomie istotności 5% stanowi to argument przeciw hipotezie zerowej o jednakowym rozkładzie we wszystkich grupach. Wyższa średnia ranga wskazuje na tendencję do wyższych wartości.

## Interpretacja H i wartości p

H mierzy odchylenie średniej rangi każdej grupy od średniej rangi ogółem, ważone liczebnością grupy. Kalkulator uwzględnia wartości wiązane i używa prawego ogona rozkładu chi-kwadrat o liczbie stopni swobody o jeden mniejszej niż liczba grup. Gdy wszystkie wartości są równe, nie ma zmienności rang do zbadania.

- Przybliżenie może być niewiarygodne, gdy w którejkolwiek grupie jest mniej niż pięć obserwacji lub występuje wiele wartości wiązanych. Dla małych prób rozważ test permutacyjny.
- Niska wartość p nie wskazuje, które pary się różnią. Do porównań następczych rozważ test Dunna z korektą wielokrotnych testów, np. metodą Holma.
- Różnice rang mogą wynikać z różnic rozrzutu lub kształtu rozkładów. Interpretuj je jako przesunięcie median tylko przy podobnych kształtach i rozrzutach. Duża wartość p nie dowodzi równości.

Dla dwóch niezależnych grup [test U Manna–Whitneya](../mann-whitney-u-test-calculator/) umożliwia porównanie dwóch grup. Aby porównać średnie przy typowych założeniach normalności i równości wariancji, użyj [jednoczynnikowej ANOVA](../one-way-anova-calculator/).
