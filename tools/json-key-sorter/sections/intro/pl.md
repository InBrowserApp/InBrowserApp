## Sortowanie kluczy JSON przed porównaniem plików

Wklej JSON lub otwórz plik UTF-8. Domyślnie klucze są sortowane rosnąco. Wybierz kolejność malejącą, aby odwrócić porównanie w każdym obiekcie. Skopiuj sformatowany wynik lub pobierz plik JSON. Przetwarzanie odbywa się w przeglądarce.

Na przykład `{"z":2,"a":[{"y":1,"b":0},3]}` zmienia się w `{"a":[{"b":0,"y":1},3],"z":2}` z dodanymi wcięciami. Obiekt w tablicy też jest sortowany. Liczba `3` pozostaje na drugim miejscu, ponieważ kolejność elementów tablicy może mieć znaczenie.

Przed użyciem narzędzia [Text Diff](../text-diff/) zastosuj tę samą kolejność do obu wersji pliku konfiguracyjnego. Łatwiej wtedy dostrzec zmienione wartości. Aby zmienić tylko odstępy, użyj narzędzia [JSON Formatter](../json-formatter/).

## Jak porównywane są nazwy właściwości?

Narzędzie porównuje zdekodowane nazwy według jednostek kodowych UTF-16, uwzględniając wielkość liter. W kolejności rosnącej `"10"` występuje przed `"2"`, a `"Z"` przed `"a"`. Kolejność jest taka sama we wszystkich językach interfejsu. Ciągi zachowują sekwencje ucieczki, a liczby takie jak `9007199254740993`, `-0` i `1.20e+3` zachowują oryginalny zapis.

## Dlaczego dane wejściowe zostały odrzucone?

Powtórzone nazwy mogą spowodować, że czytnik JSON odrzuci wartość. W tym samym obiekcie `"a"` i `"\u0061"` oznaczają ten sam klucz. Usuń duplikaty przed sortowaniem. Każdy obiekt w tablicy może nadal mieć własny klucz `"a"`.

Użyj ścisłego JSON z podwójnymi cudzysłowami. W przypadku komentarzy, końcowych przecinków lub brakujących cudzysłowów przejrzyj zmiany proponowane przez [JSON Repair](../json-repair/). Limity to 1 MiB danych wejściowych, 50 000 wartości wraz z kontenerami, 64 poziomy zagnieżdżenia i 2 MiB sformatowanego wyniku. Wcięcia mogą znacznie zwiększyć rozmiar głęboko zagnieżdżonych plików.
