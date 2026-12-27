## Import pytań z arkusza do Moodle

Użyj [formatu Aiken](https://docs.moodle.org/en/Aiken_format) do pytań wielokrotnego wyboru z jedną poprawną odpowiedzią. Wklej komórki z Excel lub Google Sheets wraz z nagłówkiem albo otwórz plik CSV lub TSV w UTF-8. Pytania i klucz odpowiedzi pozostają w przeglądarce.

1. Użyj dokładnego nagłówka `Question,A,B,C,Answer`. Pierwszą i ostatnią nazwę pozostaw po angielsku. Użyj od 2 do 26 kolejnych kolumn odpowiedzi od `A`.
2. Umieść jedno pytanie w każdym wierszu. Wpisz literę poprawnej odpowiedzi w `Answer`. Niewykorzystane odpowiedzi po prawej stronie przed kluczem pozostaw puste.
3. Sprawdź podgląd i pobierz plik TXT. W banku pytań Moodle wybierz **Importuj**, następnie **Format Aiken**, prześlij plik i sprawdź odpowiedzi przed użyciem testu.

## Jak wiersz staje się pytaniem

Przy powyższym nagłówku `Ile wynosi 6 × 7?,42,36,,A` pozostawia C puste. Moodle odczytuje literę odpowiedzi według kolejności w pliku, nawet jeśli odpowiedzi zostaną później wymieszane.

```text
Ile wynosi 6 × 7?
A) 42
B) 36
ANSWER: A
```

## Rozwiązywanie typowych błędów importu

- Oddzielaj kolumny przecinkami, tabulatorami lub średnikami. W pliku rozdzielanym przecinkami ujmij pytanie zawierające przecinek w cudzysłów. Sprawdź przesunięte kolumny w [edytorze CSV](/pl/tools/csv-editor/).
- Pytania i odpowiedzi muszą mieścić się w pojedynczych wierszach. Moodle odczytuje wiersz zaczynający się od `A)` lub `B.` jako odpowiedź, a `ANSWER:` jako klucz. Zmień pytania zaczynające się w ten sposób.
- Numeracja rekordów liczy nagłówek jako 1 i pomija puste wiersze. Popraw wskazany rekord, aby umożliwić eksport. Dla wielu poprawnych odpowiedzi lub informacji zwrotnej użyj GIFT albo Moodle XML.

Do nauki z notatek w dwóch kolumnach użyj [generatora fiszek](/pl/tools/flashcard-maker/) w przeglądarce.
