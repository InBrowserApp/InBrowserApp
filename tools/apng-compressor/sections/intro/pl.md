## Jak skompresować APNG

Wybierz animowany plik PNG z rozszerzeniem `.png` lub `.apng`. Narzędzie wyświetli animację na tle szachownicy i od razu sprawdzi plik. Wybierz **Kompresuj APNG**, aby zoptymalizować plik, a następnie porównaj jego rozmiar przed kompresją i po niej. Użyj przycisku **Pobierz PNG**, aby zapisać wynik z rozszerzeniem wymaganym przez LINE. Plik jest przetwarzany w przeglądarce.

APNG (animowany PNG) przechowuje wiele klatek i pozwala zachować zarówno przezroczyste tło, jak i miękkie, częściowo przezroczyste krawędzie. Kompresja bezstratna zapisuje dane obrazu w bardziej zwartej postaci, zachowując piksele, wymiary obszaru roboczego, czasy wyświetlania klatek i liczbę odtworzeń. Jeśli plik jest już dobrze zoptymalizowany, narzędzie zachowa oryginał i pozwoli pobrać kopię PNG.

## Wymagania APNG dla animowanych naklejek LINE

- **Format i rozmiar.** Prześlij animowany plik `.png` o rozmiarze do 1 MB w formacie RGB lub RGBA. Obszar roboczy naklejki może mieć najwyżej **320 × 270 px**, a co najmniej jeden z boków musi mieć **270 px** lub więcej. Plik o wymiarach 320 × 240 px mieści się w tych granicach. Przy 256 × 256 px oba boki są za krótkie.
- **Klatki i czas odtwarzania.** Użyj **5–20 klatek** i ustaw **1–4 odtworzenia**. Jedno odtworzenie musi trwać dokładnie 1, 2, 3 lub 4 sekundy, a wszystkie razem mogą trwać najwyżej 4 sekundy. Na przykład 10 klatek po 100 ms daje sekundę na jedno odtworzenie i cztery sekundy przy czterech odtworzeniach. Co najmniej dwie klatki muszą się widocznie różnić.
- **Przezroczyste tło.** Narzędzie szuka całkowicie przezroczystych pikseli w każdej wyświetlanej klatce. Użyj podglądu, aby sprawdzić, czy obszar wokół grafiki jest rzeczywiście przezroczysty. LINE wyświetla pierwszą klatkę jako statyczny obraz w sklepie z naklejkami, więc wybierz taką, która sama w sobie jest czytelna.

Kontrole dotyczą pojedynczego pliku naklejki. Wymagania dotyczące obrazu głównego, ikony karty czatu, całego zestawu oraz oceny treści opisują [wytyczne LINE Creators Market](https://creator.line.me/en/guideline/animationsticker/) i [szczegółowe zasady odtwarzania](https://creator.line.me/en/guideline/animationsticker/detail/).

## Co zrobić, jeśli plik APNG nadal przekracza 1 MB?

W edytorze animacji uprość złożone efekty, przejścia tonalne lub duże poruszające się obszary. Możesz użyć mniej klatek, zachowując ich co najmniej pięć i dobierając czasy wyświetlania tak, by animacja spełniała wymagania. Wyeksportuj plik w formacie RGB lub RGBA z przezroczystym tłem i sprawdź go ponownie. Jeśli materiał źródłowy jest plikiem GIF, zacznij od [konwertera GIF na APNG](/pl/tools/gif-to-apng-converter/). Jeśli masz już osobne obrazy, skorzystaj z [kreatora APNG](/pl/tools/apng-maker/).
