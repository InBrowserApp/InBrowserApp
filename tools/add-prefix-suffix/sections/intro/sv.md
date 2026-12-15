## Lägg till text före eller efter varje rad

Klistra in en lista eller en kolumn från ett kalkylblad. Ange ett **prefix** för början av varje rad och ett **suffix** för slutet. Lämna ett fält tomt för att bara ändra ena sidan. Kontrollera resultatet som visas direkt och kopiera tillbaka det till din redigerare.

- **Skapa länkar.** Med prefixet `https://example.com/` och suffixet `.html` blir raden `news` till `https://example.com/news.html`.
- **Skapa en punktlista.** Ange ett bindestreck följt av ett mellanslag som prefix. Raden `Tea` blir `- Tea`.
- **Omslut varje objekt.** Använd ett dubbelt citattecken i båda fälten för att göra `blue` till `"blue"`. Citattecken inuti ett objekt behålls.

## Vad händer med mellanslag och tomma rader?

Verktyget behåller indrag, avslutande mellanslag, dubbletter och den ursprungliga ordningen. Som standard lämnas tomma rader och rader med enbart blanktecken oförändrade. Stäng av **Lämna tomma rader oförändrade** för att lägga till prefix och suffix även där. En avslutande radbrytning avslutar sista raden utan att lägga till ett nytt objekt.

Fälten tar emot bokstavlig text. Ett dollartecken eller omvänt snedstreck kopieras som det skrivs. För mönsterbaserade ändringar använder du [regex-testaren och ersättaren](/sv/tools/regex-tester-replacer/). För att först sortera eller ta bort dubbletter använder du [textradsorteraren](/sv/tools/text-line-sorter/).
