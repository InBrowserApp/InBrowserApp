## Spreadsheetvragen importeren in Moodle

Gebruik de [Aiken-opmaak](https://docs.moodle.org/en/Aiken_format) voor meerkeuzevragen met één goed antwoord. Plak cellen uit Excel of Google Sheets inclusief kopregel, of open een UTF-8-CSV- of TSV-bestand. De vragen en antwoorden blijven in deze browser.

1. Gebruik letterlijk de kopregel `Question,A,B,C,Answer`. Houd de eerste en laatste naam Engels. Gebruik 2 tot 26 opeenvolgende antwoordkolommen vanaf `A`.
2. Zet één vraag per rij en de juiste letter in `Answer`. Laat ongebruikte antwoorden rechts leeg, vóór het antwoord.
3. Controleer het voorbeeld en download het TXT-bestand. Kies in de Moodle-vragenbank **Importeren**, selecteer **Aiken opmaak**, upload het bestand en controleer de antwoorden vóór de quiz.

## Hoe een rij een vraag wordt

Met de kopregel hierboven laat `Hoeveel is 6 × 7?,42,36,,A` C leeg. Moodle koppelt de antwoordletter aan de volgorde in het bestand, ook als antwoorden later worden gehusseld.

```text
Hoeveel is 6 × 7?
A) 42
B) 36
ANSWER: A
```

## Veelvoorkomende importfouten oplossen

- Scheid kolommen met komma’s, tabs of puntkomma’s. Zet in CSV-bestanden dubbele aanhalingstekens om een vraag met een komma. Controleer verschoven kolommen met de [CSV-editor](/nl/tools/csv-editor/).
- Houd elke vraag en elk antwoord op één regel. Moodle leest een regel die begint met `A)` of `B.` als antwoord en `ANSWER:` als sleutel. Formuleer vragen die zo beginnen anders.
- Recordnummers tellen de kopregel als 1 en slaan lege regels over. Corrigeer het aangegeven record om export mogelijk te maken. Gebruik GIFT of Moodle XML voor meerdere juiste antwoorden of feedback.

Gebruik voor studienotities met twee kolommen de [flashcardmaker](/nl/tools/flashcard-maker/) om in de browser te oefenen.
