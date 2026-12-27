## Importer regnearkspørsmål til Moodle

Bruk [Aiken-format](https://docs.moodle.org/en/Aiken_format) for flervalgsspørsmål med ett riktig svar. Lim inn celler fra Excel eller Google Sheets med overskriften, eller åpne en CSV- eller TSV-fil i UTF-8. Spørsmålene og fasiten blir i nettleseren.

1. Bruk den nøyaktige overskriften `Question,A,B,C,Answer`. Behold første og siste navn på engelsk. Bruk 2 til 26 påfølgende svarkolonner fra `A`.
2. Skriv ett spørsmål per rad og riktig bokstav i `Answer`. La ubrukte svar stå tomme til høyre før fasiten.
3. Kontroller forhåndsvisningen og last ned TXT-filen. I Moodles testbank velger du **Import**, deretter **Aiken-format**, laster opp filen og kontrollerer svarene før du bruker testen.

## Slik blir en rad til et spørsmål

Med overskriften over lar `Hva er 6 × 7?,42,36,,A` C stå tom. Moodle leser svarbokstaven etter rekkefølgen i filen, selv om svarene senere blandes.

```text
Hva er 6 × 7?
A) 42
B) 36
ANSWER: A
```

## Rett vanlige importfeil

- Skill kolonner med komma, tabulator eller semikolon. I kommaseparerte filer setter du doble anførselstegn rundt spørsmål med komma. Bruk [CSV-redigering](/no/tools/csv-editor/) til å kontrollere forskjøvede kolonner.
- Hold spørsmål og svar på én linje. Moodle leser en linje som begynner med `A)` eller `B.` som et svar og `ANSWER:` som fasiten. Formuler spørsmål som begynner slik på nytt.
- Postnumrene teller overskriften som 1 og hopper over tomme linjer. Rett den angitte posten for å aktivere eksport. Bruk GIFT eller Moodle XML for flere riktige svar eller tilbakemelding.

For studienotater i to kolonner kan du øve i nettleseren med [verktøyet for læringskort](/no/tools/flashcard-maker/).
