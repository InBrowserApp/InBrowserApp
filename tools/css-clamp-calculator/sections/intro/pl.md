## Wygeneruj płynnie zmieniający się rozmiar CSS

Wpisz dwie szerokości viewportu i rozmiar, jaki chcesz uzyskać przy każdej z nich. Na przykład ustaw rozmiar nagłówka na `16px` przy szerokości `320px` i na `32px` przy `1280px`. Skopiuj wygenerowane wyrażenie `clamp()` do właściwości CSS, która przyjmuje długość, np. `font-size`, `padding` lub `gap`.

## Jak działa wyrażenie clamp()

CSS przyjmuje minimum, wartość preferowaną i maksimum. Wartość preferowana łączy część stałą ze składnikiem w jednostce `vw`, aby płynnie przechodzić między wartościami na obu krańcach zakresu. Poza tym zakresem rozmiar pozostaje równy najbliższej wartości granicznej. Jeśli rozmiar ma maleć wraz ze wzrostem szerokości viewportu, ustaw mniejszy rozmiar końcowy. Pierwszym argumentem CSS nadal jest liczbowo mniejszy rozmiar.

## Wybierz px lub rem

Użyj `px`, jeśli oba limity mają być wyrażone w pikselach. Wybierz `rem`, jeśli limity mają zależeć od rozmiaru czcionki elementu głównego strony, i podaj rozmiar używany w projekcie. Przy rozmiarze bazowym `16px` wartość `24px` odpowiada `1.5rem`. Zmiana rozmiaru czcionki elementu głównego może zmienić zarówno uzyskane rozmiary, jak i szerokości viewportu, przy których wyrażenie w rem osiąga limity.

## Sprawdź wynik przy kilku szerokościach

Użyj suwaka podglądu lub wpisz szerokość, aby sprawdzić obliczony rozmiar w pikselach. Porównaj wynik przy obu szerokościach granicznych oraz przy szerokości pośredniej. Podgląd uwzględnia wybrany rozmiar czcionki elementu głównego. Jeśli używasz wyrażenia do skalowania tekstu, przetestuj je na stronie przy różnych szerokościach i poziomach powiększenia.
