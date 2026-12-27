## Importera kalkylbladsfrågor till Moodle

Använd [Aiken-format](https://docs.moodle.org/en/Aiken_format) för flervalsfrågor med ett rätt svar. Klistra in celler från Excel eller Google Sheets inklusive rubrikraden, eller öppna en UTF-8-kodad CSV- eller TSV-fil. Frågorna och svaren stannar i webbläsaren.

1. Använd den exakta rubrikraden `Question,A,B,C,Answer`. Behåll den första och sista etiketten på engelska. Använd 2 till 26 svarskolumner i följd från `A`.
2. Skriv en fråga per rad och rätt bokstav i `Answer`. Lämna oanvända alternativ tomma till höger, före svaret.
3. Granska förhandsvisningen och hämta TXT-filen. Välj **Importera** i Moodles frågebank, välj **Aiken format**, ladda upp filen och kontrollera svaren före quizet.

## Så blir en rad en fråga

Med rubrikraden ovan lämnar `Vad är 6 × 7?,42,36,,A` C tomt. Moodle kopplar svarsbokstaven till ordningen i filen även om alternativen blandas senare.

```text
Vad är 6 × 7?
A) 42
B) 36
ANSWER: A
```

## Åtgärda vanliga importfel

- Skilj kolumner med kommatecken, tabbar eller semikolon. Sätt dubbla citattecken runt en fråga med kommatecken i en CSV-fil. Kontrollera förskjutna kolumner i [CSV-redigeraren](/sv/tools/csv-editor/).
- Håll varje fråga och alternativ på en rad. Moodle läser en rad som börjar med `A)` eller `B.` som ett alternativ och `ANSWER:` som svar. Formulera om frågor som börjar så.
- Postnumren räknar rubrikraden som 1 och hoppar över tomma rader. Rätta den angivna posten för att aktivera export. Använd GIFT eller Moodle XML för flera rätta svar eller återkoppling.

För studieanteckningar i två kolumner kan du använda [flashcardverktyget](/sv/tools/flashcard-maker/) och öva i webbläsaren.
