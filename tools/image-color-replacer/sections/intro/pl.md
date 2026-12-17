## Jak zamienić kolor na obrazie?

Otwórz plik PNG, JPEG lub WebP bez animacji. Wybierz piksel na podglądzie, aby pobrać jego oryginalny kolor, lub wpisz sześciocyfrowy kod HEX. Wybierz nowy kolor lub ustaw przezroczystość pasujących pikseli. Przed pobraniem pliku PNG porównaj wynik z oryginałem. Obraz pozostaje w przeglądarce.

Aby na przykład zmienić kolor logo z pomarańczowego na niebieski, wpisz `#FF8800` jako kolor do zamiany i `#2563EB` jako nowy kolor. Przy zerowej tolerancji zmienią się tylko piksele o identycznych wartościach RGB. Zmiana obejmie wszystkie obszary w tym kolorze, nawet jeśli są od siebie oddalone.

## Jak działa tolerancja?

Jeśli w pliku JPEG wzdłuż krawędzi widać drobne różnice odcieni, stopniowo zwiększaj tolerancję. Suwak określa maksymalną odległość między kolorami w przestrzeni RGB wyrażoną w procentach odległości między czernią a bielą. Przy 100% zmiana obejmuje wszystkie widoczne piksele. Każdy pasujący piksel otrzymuje ten sam nowy kolor, więc przy wysokiej tolerancji mogą zniknąć cieniowanie i faktura.

## Jak uzyskać przezroczyste tło?

Jeśli tło jest białe, wybierz biel i włącz opcję „Ustaw przezroczystość”. Znikną również białe detale na samym obiekcie. W przypadku zdjęcia ze złożonym tłem wypróbuj narzędzie do [usuwania tła ze zdjęć](/pl/tools/image-background-remover/).

Szachownica oznacza przezroczyste obszary i nie jest zapisywana w pliku PNG. Przy zamianie koloru każdy piksel zachowuje dotychczasowy poziom krycia. Po włączeniu opcji „Ustaw przezroczystość” wszystkie pasujące piksele stają się całkowicie przezroczyste. Pobrany plik PNG zachowuje oryginalne wymiary w pikselach i ma głębię 8 bitów na kanał.
