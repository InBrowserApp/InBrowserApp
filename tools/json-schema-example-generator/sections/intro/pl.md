## Generowanie przykładowych danych JSON ze schematu

Wklej schemat JSON lub otwórz plik JSON w kodowaniu UTF-8, a następnie kliknij **Generuj przykład**. Narzędzie tworzy przykład i sprawdza jego zgodność ze schematem przed wyświetleniem. Skopiuj lub pobierz wynik do dokumentacji API, danych testowych lub pracy nad aplikacją. Generowanie i sprawdzanie odbywają się w przeglądarce.

## Jak generator dobiera wartości

Generator uwzględnia właściwości i ograniczenia, w tym wymagane pola, wartości z `enum`, elementy tablic i popularne formaty tekstu. Próbuje użyć wartości z `examples` lub `default`, jeśli są podane. Gdy wartości nie przejdą walidacji, może wygenerować inne. Jeżeli na przykład pole `role` dopuszcza tylko `"admin"` i `"member"`, wynik będzie zawierał jedną z tych ról. Ponów generowanie, aby wypróbować inną kombinację.

## Wersje schematu i odwołania

Użyj JSON Schema Draft 7 lub 2020-12. Schemat bez `$schema` jest interpretowany jako 2020-12. Aby odwołać się do definicji w tym samym pliku, użyj lokalnego wskaźnika JSON Pointer, jak w przykładzie `"$ref": "#/$defs/user"`. Jeśli nie uda się znaleźć pasującego przykładu, wypróbuj prostszy schemat. Generator może nie znaleźć pasującej wartości nawet dla poprawnego schematu.
