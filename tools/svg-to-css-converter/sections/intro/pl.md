## SVG jako tło CSS

Wklej element `<svg>`, wybierz `background-image` i skopiuj deklarację do reguły CSS. Konwerter dodaje przestrzeń nazw SVG, jeśli element główny jej nie ma. Podgląd pokazuje obraz źródłowy przed zastosowaniem rozmiaru lub maski przez stronę.

Wypróbuj przykładową ikonę na przycisku. Ustaw `background-repeat: no-repeat;`, `background-position: center;` i `background-size: 24px 24px;`, aby wyświetlić jedną ikonę na środku. Zachowaj `viewBox` w SVG, aby obraz skalował się zgodnie z zamierzeniem.

## Dlaczego adres danych zawiera %23?

Adres danych osadza obraz w arkuszu stylów. Część po `data:image/svg+xml,` to UTF-8 z kodowaniem procentowym. Dosłowny znak `#` rozpoczyna fragment adresu URL, dlatego kolor taki jak `#2563eb` zmienia się w `%232563eb`. Cudzysłowy i znaki nowej linii również są kodowane. Wybierz **Adres danych**, gdy potrzebujesz tylko adresu, bez właściwości CSS i otaczającego go `url()`.

## Zmiana koloru ikony za pomocą maski

SVG wczytany jako tło jest osobnym obrazem i nie dziedziczy koloru otaczającego tekstu. W przypadku jednokolorowej ikony skopiuj `mask-image` do elementu o określonej szerokości i wysokości. Dodaj `background-color: currentColor;`, `mask-size: contain;` i `mask-repeat: no-repeat;`. Nieprzezroczyste obszary pokazują kolor elementu, a przezroczyste go ukrywają.

Najlepiej sprawdzają się małe, samodzielne ikony. Zewnętrzne czcionki i podlinkowane obrazy mogą być niedostępne w trybie obrazu. Kodowanie nie usuwa skryptów ani nie sprawia, że niezaufany SVG można bezpiecznie wstawić do HTML. Użyj [optymalizatora SVG](/pl/tools/svg-optimizer/), aby zmniejszyć kod źródłowy, lub [konwertera plików na data URI](/pl/tools/file-to-data-uri-converter/), aby uzyskać adres pliku w Base64.
