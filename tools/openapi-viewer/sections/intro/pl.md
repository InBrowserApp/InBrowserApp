## Przeglądaj dokumentację OpenAPI z pliku lokalnego

Otwórz plik OpenAPI w formacie YAML lub JSON albo wklej jego zawartość i wybierz **Wyświetl dokumentację**. Przeglądarka zamienia dokumenty OpenAPI 3.0 i 3.1 w dokumentację z wyszukiwarką. Możesz sprawdzić kontrakt API podczas tworzenia aplikacji, przejrzeć otrzymaną specyfikację lub ustalić, jakie pola akceptuje dany punkt końcowy. Dokument pozostaje w Twojej przeglądarce.

## Sprawdź, co przyjmuje i zwraca punkt końcowy

Wybierz **Użyj przykładu**, a następnie `GET /books/{id}`. W sekcji **Parametry** zobaczysz, że `id` jest wymaganym parametrem ścieżki. W sekcji **Odpowiedzi** rozwiń odpowiedź `200` i wybierz `Book`, aby zobaczyć schemat wielokrotnego użytku. Jeśli chcesz sprawdzić operację zapisu, wybierz `POST /books`. W sekcji **Treść żądania** znajdziesz typ zawartości, schemat i ewentualne przykłady ze specyfikacji.

## Otwórz specyfikację rozdzieloną na kilka plików

Przeglądarka obsługuje odwołania wewnątrz dokumentu, takie jak `#/components/schemas/Book`. Jeśli odwołanie wskazuje inny plik lub adres URL, połącz pliki w jeden dokument OpenAPI i otwórz tę kopię. Nadal możesz przeglądać dostępne części specyfikacji.
