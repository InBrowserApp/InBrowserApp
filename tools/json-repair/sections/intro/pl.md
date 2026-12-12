## Jak naprawić nieprawidłowy JSON

Wklej tekst lub otwórz plik UTF-8, a następnie wybierz **Napraw JSON**. Porównaj wynik z danymi wejściowymi. Włącz **Pokaż zmiany**, aby zobaczyć podkreślone dodatki i przekreślone usunięcia. **Kopiuj JSON** i **Pobierz JSON** zawsze używają czystego wyniku, nawet gdy porównanie jest widoczne. Naprawa odbywa się lokalnie w przeglądarce.

## Jakie błędy JSON można naprawić?

Na przykład `{name: 'Ada', active: True,}` zmienia się w `{"name": "Ada", "active": true}`. Narzędzie ujmuje klucze w cudzysłowy, zmienia pojedyncze cudzysłowy na podwójne, przekształca wartość logiczną i usuwa ostatni przecinek. Może też usuwać komentarze i znaczniki bloków kodu Markdown, wstawiać brakujące przecinki oraz zamykać niektóre niedokończone tablice lub obiekty.

Jeśli odpowiedź API kończy się w połowie tablicy, nawias zamykający może przywrócić jej poprawność. Nie odzyska jednak brakujących rekordów. Przed importem sprawdź ostatni element ze źródłem. Jeśli widzisz numer wiersza i kolumny, sprawdź to miejsce i poprzednią wartość w oryginale, a następnie spróbuj ponownie.

## Czy naprawa zmieni moje dane?

Poprawny JSON pozostaje bez zmian. Liczba taka jak `9007199254740993` zachowuje cyfry, ponieważ narzędzie zwraca tekst zamiast odtwarzać go z liczb JavaScript. Inne aplikacje mogą zaokrąglić duże identyfikatory podczas odczytu pliku.

Dla niepoprawnych danych [jsonrepair](https://github.com/josdejong/jsonrepair) wnioskuje możliwą poprawkę. Narzędzie sprawdza, czy wynik można odczytać jako JSON. Ciąg znaków też jest poprawnym JSON, a powtórzony klucz może przejść tę kontrolę. Sprawdź wartości i strukturę, zanim na nich polegasz. Jeśli system wymaga określonych pól lub typów, zweryfikuj wynik względem jego JSON Schema.
