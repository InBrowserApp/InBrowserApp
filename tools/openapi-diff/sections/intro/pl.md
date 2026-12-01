## Porównaj dwie specyfikacje OpenAPI

Wklej lub otwórz wcześniejszą wersję w polu **Specyfikacja bazowa**, a późniejszą w polu **Nowa specyfikacja**. Następnie wybierz **Porównaj specyfikacje**. Możesz porównać dokument OpenAPI w formacie YAML z dokumentem w formacie JSON. Jeśli kolejność jest odwrotna, użyj opcji **Zamień wersje miejscami**. Oba dokumenty są przetwarzane w przeglądarce.

## Przejrzyj zmianę w jej kontekście

Wybierz **Użyj przykładów** i porównaj dokumenty. W przykładzie dodano `POST /books` oraz zmieniono schemat wielokrotnego użytku `Book`. Użyj filtrów **Dodane**, **Usunięte** lub **Zmienione** albo wyszukaj nazwę punktu końcowego lub komponentu. Otwórz wynik, aby porównać wartości obok siebie.

## Odczytaj różnice strukturalne

Porównanie pomija białe znaki i kolejność kluczy w obiektach. Uwzględnia kolejność elementów na listach, a zmiany opisów lub przykładów pokazuje obok zmian kontraktu API. Zmiany wspólnego schematu pojawiają się w sekcji **Komponenty**. Sprawdź operacje korzystające z tego schematu, aby ocenić wpływ zmiany na klientów API.
