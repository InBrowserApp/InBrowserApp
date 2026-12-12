## Jak ukryć pola w JSON

Wklej obiekt lub tablicę JSON albo otwórz plik UTF-8. Wybierz **Znajdź pola**, aby zobaczyć nazwy pól i liczbę ich wystąpień. Typowe nazwy, takie jak `email`, `password` i `access_token`, są wstępnie zaznaczone. Przeszukaj listę i zaznacz inne pola, które chcesz ukryć. Wyszukiwanie tylko filtruje listę. Wybór nadal dotyczy całego dokumentu.

Sprawdź **JSON z ukrytymi danymi** przed skopiowaniem lub pobraniem. Opcja **Edytuj oryginał** pozwala wrócić do danych wejściowych. Przetwarzanie odbywa się lokalnie w przeglądarce.

## Co dzieje się z zagnieżdżonymi obiektami i tablicami?

Wybranie `email` zastępuje każdą wartość o dokładnie tej nazwie, także wewnątrz tablic. Na przykład `{"user":{"email":"ada@example.com","id":42}}` zmienia się w `{"user":{"email":"[REDACTED]","id":42}}`. Nazwa `Email` jest osobną opcją. Jeśli nazwa występuje dwa razy w tym samym obiekcie, obie wartości zostaną zastąpione.

Wybranie `user` w tym samym przykładzie daje `{"user":"[REDACTED]"}`. Cały obiekt zostaje zastąpiony jednym ciągiem znaków, więc wybrane pola wewnątrz niego nie zwiększają liczby zastąpień. Ta sama zasada dotyczy tablic. Niewybrane wartości zachowują oryginalny zapis, także duże identyfikatory liczbowe.

## Co sprawdzić przed udostępnieniem JSON?

Sugestie opierają się na nazwach pól. Prywatne dane mogą nadal występować w kluczu, adresie URL, wiadomości lub ciągu zawierającym kolejny JSON. Przeczytaj wynik i sprawdź pola używane przez aplikację. Znacznik zastępczy zmienia typ liczby, obiektu lub tablicy na ciąg znaków. Użyj kopii z ukrytymi danymi jako przykładu, a oryginał zachowaj dla aplikacji wymagających pierwotnych typów.
