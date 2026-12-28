## Jak wyeksportować czat Telegram do CSV?

W Telegram Desktop otwórz rozmowę, użyj menu z trzema kropkami i wybierz **Eksportuj historię czatu**. Wybierz format JSON. Jeśli potrzebujesz tylko tekstu wiadomości, możesz odznaczyć multimedia. Po zakończeniu eksportu otwórz tutaj plik `result.json`.

Jeśli eksport konta zawiera wiele rozmów w `chats.list`, wybierz czat. Podgląd i pobrany plik obejmują tylko tę rozmowę. Otwórz plik UTF-8 w [edytorze CSV](/pl/tools/csv-editor/) lub [przekonwertuj CSV do Excela](/pl/tools/csv-to-xlsx-converter/).

## Co zawiera każdy wiersz?

Wiadomość może zawierać zwykły tekst i sformatowane fragmenty. Na przykład `["Meet at ", {"type":"bold","text":"10"}]` staje się `Meet at 10` w jednej komórce. CSV zachowuje podziały wierszy i widoczny tekst linków. Pomija formatowanie i nigdy nie pobiera plików z linków.

Każdy wiersz zawiera identyfikatory czatu i wiadomości, oryginalną datę, nadawcę, tekst wiadomości oraz ewentualny identyfikator odpowiedzi lub ścieżkę do multimediów. Przy zdarzeniach systemowych zapisywane są osoba i działanie. Zdjęcie bez podpisu może mieć ścieżkę, ale nie tekst. Daty pozostają w postaci z eksportu, bez przeliczania strefy czasowej.

## Dlaczego niektóre wpisy są pomijane?

Wpisy bez identyfikatora wiadomości lub daty albo z nierozpoznanym typem wiadomości są pomijane. Arkusz nie zawiera książki adresowej konta, ale nazwy, identyfikatory i ścieżki plików nadal mogą wskazywać osoby. [Ukryj wrażliwe kolumny](/pl/tools/csv-column-redactor/) przed udostępnieniem. Wartości, które mogą zostać wykonane jako formuły arkusza, otrzymują na początku apostrof.
