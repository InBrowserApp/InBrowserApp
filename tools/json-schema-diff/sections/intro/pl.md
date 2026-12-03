## Porównaj wersje JSON Schema przed zmianą API

Sprawdź dwie wersje JSON Schema, aby znaleźć właściwości, które stały się wymagane, zmiany typów oraz dodane lub usunięte wartości enum. Wklej oba schematy lub otwórz lokalne pliki JSON. Porównanie odbywa się w przeglądarce.

## Sprawdź, w których miejscach zmienił się schemat

Dodaj opublikowaną wersję w polu **Przed**, a proponowaną w polu **Po**, po czym wybierz **Porównaj schematy**. Wybierz **Wczytaj przykład**, aby zobaczyć schemat odpowiedzi API, w którym `name` staje się wymagane, typ `id` zmienia się z `integer` na `string`, a `archived` pojawia się wśród wartości enum właściwości `status`.

Wynik zawiera wskaźnik JSON Pointer do każdego zmienionego słowa kluczowego. Na przykład `/properties/id/type` prowadzi do deklaracji `type` właściwości `id`. Użyj grup, aby przejrzeć wymagane właściwości, typy lub wartości enum, albo przefiltruj wyniki po fragmencie wskaźnika. Sama zmiana kolejności wymaganych właściwości, typów lub wartości enum nie wpływa na wynik porównania.

## Oceń wpływ zmian na API

Narzędzie porównuje zadeklarowane właściwości, nazwane definicje w `$defs` i `definitions` oraz schematy elementów tablic. Pokazuje też zmiany samego odwołania `$ref`. Jeśli schemat odwołuje się do osobnego pliku, porównaj bezpośrednio wersje tego pliku, aby sprawdzić zmiany jego zawartości.

Nowa wymagana właściwość to sygnał, żeby sprawdzić dane, w których jej brakuje. Jeśli usunięto wartość enum, sprawdź przykłady i aplikacje klienckie, które nadal ją wysyłają. Raport obejmuje widoczne słowa kluczowe. Aby sprawdzić, jak schemat i jego reguły walidacji działają razem, użyj walidatora JSON Schema z reprezentatywnymi danymi.
