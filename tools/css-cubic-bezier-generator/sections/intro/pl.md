## Jak utworzyć krzywą łagodzenia CSS

Wybierz ustawienie wstępne lub przeciągnij dwa punkty kontrolne. Możesz też wpisać ich współrzędne. Wybierz **Odtwórz**, aby porównać krzywą z ruchem liniowym w tym samym czasie. Skopiuj wartość do przejścia CSS lub użyj jej jako wartości `animation-timing-function`.

Na przykład `transition: transform 300ms cubic-bezier(0.42, 0, 0.58, 1);` sprawia, że zmiana `transform` zaczyna się powoli, przyspiesza, a następnie zwalnia. Ta krzywa odpowiada `ease-in-out`. Zmień `300ms`, aby dostosować czas trwania bez zmiany krzywej.

## Jak czytać wykres

Oś pozioma pokazuje upływ czasu jako część czasu trwania. Oś pionowa pokazuje postęp od wartości początkowej do końcowej. Bardziej stromy odcinek oznacza szybszą zmianę. Wykres opisuje przebieg w czasie, a nie tor obiektu na ekranie.

Punkty końcowe pozostają w `(0, 0)` i `(1, 1)`. Cztery liczby w `cubic-bezier(x1, y1, x2, y2)` opisują dwa pośrednie punkty kontrolne. CSS wymaga, aby obie współrzędne X mieściły się między 0 a 1. Y może wykraczać poza ten zakres. Wypróbuj `cubic-bezier(0.34, 1.56, 0.64, 1)`, aby zobaczyć, jak obiekt przekracza cel i wraca. Właściwości o ograniczonym zakresie, takie jak krycie, mogą ukrywać ten efekt.

## Które ustawienie wstępne wybrać?

Wypróbuj `ease-out` dla elementu, który szybko pojawia się i zwalnia aż do zatrzymania. Użyj `ease-in` dla znikania, które przyspiesza. Wybierz `linear` dla stałej prędkości. Animując interfejs, uwzględnij ustawienie użytkownika `prefers-reduced-motion`. Aby uzyskać efekt najechania na kartę, użyj [generatora cienia CSS](/pl/tools/css-box-shadow-generator/) do zaprojektowania obu stanów cienia.
