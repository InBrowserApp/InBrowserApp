## Eksport wiadomości Discord do arkusza

Poproś o dane w ustawieniach Discorda **Dane i prywatność**, uwzględniając wiadomości. Pobierz ZIP z e-maila od Discorda. [Przewodnik Discorda](https://support.discord.com/hc/pl/articles/360004957991) opisuje prośbę i foldery. Wybierz ZIP lub otwórz `messages.json` kanału. Sprawdź podgląd i pobierz CSV UTF-8. Pliki są odczytywane w przeglądarce; konwerter nie loguje się do Discorda ani nie otwiera linków do załączników.

## Zawartość każdego wiersza CSV

Pakiet zawiera Twoje wiadomości wysłane na serwerach, w grupach i prywatnie, ale nie usunięte wiadomości ani odpowiedzi innych osób. Daty, tekst i podziały wierszy są zachowane; linki do załączników mogą wygasnąć. `Messages/c123456789012345678/messages.json` podaje ID kanału `123456789012345678`; osobny JSON pozostawia to pole puste. Importuj obie kolumny ID jako **tekst** w Excelu lub Google Sheets, aby uniknąć zaokrągleń. Apostrof chroni komórki zaczynające się od znaków formuły.

## Limity i prywatność

Użyj aktualnego formatu JSON; stare pakiety zawierające tylko transkrypcje CSV nie są obsługiwane. Limity: 512 MiB na ZIP lub łącznie, 32 MiB na plik wiadomości i 500 000 wiadomości. CSV może zawierać prywatne rozmowy i linki. Sprawdź go w [edytorze CSV](../csv-editor/) lub [ukryj kolumny](../csv-column-redactor/) przed udostępnieniem.
