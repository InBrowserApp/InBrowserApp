## Przeliczaj jednostki px, rem i em

Zmień dowolne z trzech pól, aby przeliczyć wartości w pozostałych dwóch. Ustaw rozmiary czcionki używane w arkuszu stylów. Gdy zmienisz rozmiar odniesienia, ostatnio edytowana wartość pozostanie bez zmian. Użyj przycisku kopiowania obok wyniku, aby otrzymać długość CSS, np. `1.5rem`.

## Dla rem użyj rozmiaru czcionki elementu głównego

W większości deklaracji CSS jednostka `rem` zależy od rozmiaru czcionki elementu głównego, zwykle `html`. Przy rozmiarze `16px` w elemencie głównym `1rem` odpowiada `16px`, a `24px` to `1.5rem`. W polu elementu głównego wpisz obliczony rozmiar czcionki używany przez stronę.

## Wybierz odpowiedni rozmiar czcionki dla em

Gdy ustawiasz `font-size` w jednostkach `em`, jako punkt odniesienia wybierz odziedziczony rozmiar czcionki. Dla właściwości takich jak `padding` lub `margin` użyj obliczonego rozmiaru czcionki danego elementu. Przy rozmiarze odniesienia `20px` wartość `1.2em` odpowiada `24px`. Rozmiary odniesienia em i rem mogą się różnić w obrębie tego samego układu.

## Sprawdź wzór przeliczenia

Aby przeliczyć z pikseli, podziel wartość przez odpowiedni rozmiar odniesienia. Aby wrócić do pikseli, pomnóż przez ten rozmiar. Na przykład długość `24px` to `1.5rem` przy rozmiarze elementu głównego `16px` i `1.2em` przy rozmiarze odniesienia `20px`. Tutaj `px` oznacza piksel CSS. Możesz użyć długości ułamkowych i wartości ze znakiem, jeśli dana właściwość CSS je obsługuje.
