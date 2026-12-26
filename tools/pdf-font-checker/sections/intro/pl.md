## Jak sprawdzić, czy fonty są osadzone w pliku PDF

Wybierz plik PDF, aby zobaczyć jego zasoby fontów. Najpierw sprawdź wpisy **Nieosadzone**. Jeśli drukarnia wymaga osadzonych fontów, otwórz dokument źródłowy, wybierz font pozwalający na osadzanie i ponownie wyeksportuj PDF z włączonym osadzaniem fontów. Przed wysłaniem sprawdź nowy plik.

Wyszukaj nazwę fontu, aby zawęzić raport. Kopiowanie obejmuje wszystkie pasujące wyniki, także te poza widoczną listą. Strony są numerowane od 1, łącznie z okładką. Różne zasoby fontów mogą mieć tę samą nazwę i różny stan osadzenia.

## Co oznaczają szczegóły fontów?

- **Osadzone** oznacza, że PDF zawiera strumień programu fontu lub definicje glifów fontu Type 3. Nie potwierdza to poprawności każdego glifu. Nawet standardowy font, taki jak Helvetica, może być zastępowany, jeśli nie jest osadzony.
- **Prefiks podzbioru**, np. `ABCDEF+` w `ABCDEF+MyFont`, sugeruje, że podczas eksportu uwzględniono tylko wybrane glify. Podzbiór może być osadzony. Sama nazwa nie dowodzi, które glify są obecne.
- **ToUnicode** oznacza jawną mapę kodów znaków na tekst Unicode. Bez niej kopiowanie nadal może działać dzięki innym kodowaniom. Spróbuj [wyodrębnić tekst](../pdf-text-extractor/), aby sprawdzić wynik.

## Dlaczego lista może różnić się od wydrukowanej strony?

Narzędzie sprawdza zasoby stron i zagnieżdżone obiekty Form XObject. Wspólny zasób może być wymieniony na stronach, które nigdy go nie rysują. Narzędzie nie przeszukuje wyglądu adnotacji ani wzorków. Zeskanowane strony i litery zamienione na krzywe mogą w ogóle nie mieć zasobów fontów.

Użyj [narzędzia do sprawdzania spadów PDF](../pdf-bleed-checker/), aby sprawdzić wymiary po przycięciu, lub [walidatora PDF/A](../validate-pdfa/), aby sprawdzić wymagania archiwizacji. Sama lista fontów nie potwierdza gotowości do druku ani zgodności.
