## Så ersätter du alla förekomster

Klistra in ursprungstexten och ange ett ord, en fras eller flera rader i **Sök**. Skriv den nya texten i **Ersätt med**. Antalet träffar och resultatet uppdateras medan du skriver. Kontrollera förhandsvisningen och kopiera resultatet. Ursprungstexten finns kvar medan du provar olika ersättningar.

- **Uppdatera länkar.** Sök efter `old.example` och ersätt med `new.example` för att ändra domänen i en lista med webbadresser utan att ändra sökvägarna. Punkten matchar bara en punkt.
- **Ta bort en upprepad etikett.** Sök efter `TODO: ` inklusive mellanslaget och lämna ersättningen tom. Ta även med radbrytningen om du vill ta bort en hel rad och dess avgränsare.
- **Infoga ett pris.** Ersätt `[price]` med `$10`. Hakparenteser och dollartecken är vanliga tecken. Tryck på Enter i fältet för att infoga en radbrytning.

## Vilka träffar ändras?

**Matcha skiftläge** är aktiverat som standard. Stäng av det för att ersätta både `Blue` och `blue`. Träffar kan finnas i längre ord, så en sökning efter `blue` hittar även början av `blueberry`. Sökningen går från vänster till höger utan överlappning. Att ersätta `aa` med `X` i `aaa` ger `Xa`. Verktyget söker aldrig igenom den infogade texten på nytt.

För hela ord, mönster eller fångstgrupper använder du [regex-testaren och ersättaren](/sv/tools/regex-tester-replacer/). För att granska ändringar sida vid sida kan du jämföra originalet och resultatet i [textjämförelse](/sv/tools/text-diff/).
