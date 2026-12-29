## Jak sprawdzić, kto nie obserwuje Cię na Instagramie

Otwórz **Centrum kont** na Instagramie. W sekcji **Twoje informacje i uprawnienia** wybierz **Eksportuj swoje informacje**, utwórz eksport dla profilu na Instagramie i wybierz eksport na urządzenie. Wybierz **Obserwujący i obserwowani**, ustaw zakres dat na **Cały czas** i wybierz **JSON**. Krótszy zakres może pominąć starsze relacje. Nazwy menu mogą się różnić.

Gdy plik będzie gotowy, otwórz tutaj ZIP. Możesz też go rozpakować i wybrać `following.json` wraz z `followers_1.json` oraz każdą kolejną częścią, np. `followers_2.json`. Szukaj w `connections/followers_and_following`. Użyj plików z jednego konta i jednego eksportu. Braku ostatniej części nie da się wykryć automatycznie.

## Co oznaczają trzy grupy?

Jeśli obserwujesz **alex** i **sam**, a Ciebie obserwują **sam** i **lee**, to alex nie obserwuje Cię w odpowiedzi, Ty nie obserwujesz lee, a z sam obserwujecie się wzajemnie. Narzędzie porównuje nazwy bez rozróżniania wielkości liter i liczy duplikaty tylko raz. Wyszukaj w grupie i skopiuj pasujące nazwy, po jednej w wierszu.

## Czy sprawdzę, kto przestał mnie obserwować?

Jeden eksport przedstawia stan z jednego momentu. Osoba, której nie ma wśród Twoich obserwujących, mogła nigdy Cię nie obserwować. Aby sprawdzić zmiany, porównaj dwie listy z datami za pomocą [narzędzia do porównywania list](../list-comparer/). Różnicę może też wyjaśniać zmiana nazwy użytkownika lub dezaktywacja konta.

Porównanie odbywa się w przeglądarce. Narzędzie odczytuje tylko odpowiednie pliki JSON z ZIP-a. Nie loguje się do Instagrama, nie kontaktuje się z profilami ani nie zmienia obserwowanych kont. Traktuj pobrane archiwa i skopiowane listy jako prywatne.
