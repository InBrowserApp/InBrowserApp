## Extrahera bilagor från sparad e-post

Öppna ett e-postmeddelande i EML-, EMLX- eller MSG-format för att se dess inbäddade filer. Ladda ner en enskild bilaga eller välj flera filer och skapa en ZIP-fil. Allt stannar i din webbläsare; inget laddas upp och inget fjärrinnehåll hämtas.

## Välj de filer du behöver

Vanliga bilagor, resurser som ingår i meddelandet och bifogade e-postmeddelanden har olika etiketter. Resurser i meddelandet är inte valda från början, men du kan ta med dem. Tomma bilagor förblir giltiga tomma filer. Justerade nedladdningsnamn undviker osäkra namn och namnkonflikter, medan de ursprungliga namnen fortfarande visas.

Bifogade RFC 822-meddelanden laddas ner som EML-filer. Bifogade Outlook-meddelanden sparas som fristående MSG-filer. Bilagor laddas ner som filer; deras innehåll förhandsvisas eller körs inte av det här verktyget.

## Exportera bilagor från ett MBOX-arkiv

Öppna en `.mbox`-fil som du har hämtat från Gmail via Google Takeout eller exporterat från Thunderbird eller Apple Mail. Om nedladdningen är en ZIP-fil behöver du först packa upp MBOX-filen. Verktyget läser in hela brevlådan och sparar bilagorna från varje meddelande i en egen mapp i ZIP-filen. Mappnamnen innehåller meddelandets ordningsnummer och ämnesrad, så att filer med samma namn hålls isär när de hör till olika meddelanden.

ZIP-filen innehåller vanliga bilagor och bifogade e-postmeddelanden. Inbäddade resurser som signaturbilder stannar i originalmeddelandet. Resultatet visar hur många meddelanden som hoppades över eftersom de inte kunde läsas i sin helhet. Öppna arkivet i [MBOX-visaren](../mbox-viewer/) om du vill granska enskilda meddelanden först.

## E-postformat som stöds och begränsningar

Använd ett fullständigt, okrypterat e-postmeddelande med inbäddade bilagor. Separat lagrade Apple Mail-resurser, externt länkade filer, ofullständiga meddelanden och oläsbara bilagor kan inte extraheras. En oläsbar meddelandetext hindrar inte extrahering när bilagorna kan läsas. Avsändarens identitet, leverans och digitala signaturer verifieras inte.

Webbläsarens minne och vilka format som stöds avgör vad som kan bearbetas; det finns ingen fast gräns för filstorlek eller antal bilagor. Använd [E-postvisaren](/tools/email-viewer/) för att läsa meddelandet. Använd [Konverteraren från e-post till HTML/text](/tools/email-content-export/) för att spara meddelandetexten i stället.
