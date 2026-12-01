## Otwórz schemat GraphQL

Wklej definicję schematu GraphQL w języku SDL, otwórz plik ze schematem lub zaimportuj wynik introspekcji GraphQL w formacie JSON. Wybierz **Przeglądaj schemat**, aby zobaczyć typy i niestandardowe dyrektywy. Zapisane schematy możesz przeglądać również wtedy, gdy API nie jest dostępne z poziomu przeglądarki.

## Przejdź od pola do jego typu

Wybierz **Użyj przykładu** i otwórz typ główny zapytań. Znajdź pole `book`, sprawdź jego wymagany argument `id: ID!` i wybierz `Book`, aby zobaczyć, o które pola możesz zapytać. Znak `!` na końcu oznacza, że typ nie dopuszcza wartości null. Nawiasy kwadratowe oznaczają listę. W zapisie `[Book!]!` wykrzykniki wskazują, że ani lista, ani jej elementy nie mogą mieć wartości null.

## Odczytaj wynik introspekcji w JSON

Otwórz wynik introspekcji zapisany w kliencie GraphQL. Eksplorator przyjmuje obiekt JSON zawierający `__schema` lub odpowiedź z polem `data.__schema`. Zwykłe zapytanie GraphQL zwraca rekordy. Aby uzyskać plik opisujący API, wyeksportuj schemat z klienta lub wykonaj zapytanie introspekcyjne.
