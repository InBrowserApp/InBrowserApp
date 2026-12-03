## Konvertera en e-postmapp från Outlook-PST till MBOX

Välj en Outlook-datafil (`.pst`) eller släpp den i filområdet. Välj en e-postmapp, till exempel Inkorgen eller Skickat, och klicka på **Exportera till MBOX**. Ladda ner `.mbox`-filen när den är klar. Filen innehåller meddelandena som ligger direkt i den valda mappen. Om du vill flytta en undermapp väljer du den separat och upprepar exporten. Börja gärna med en liten mapp och kontrollera resultatet i din nya e-postapp innan du flyttar resten.

Om du behöver skapa en PST-fil väljer du **Arkiv → Öppna och exportera → Importera/exportera → Exportera till en fil → Outlook-datafil (.pst)** i klassiska Outlook för Windows. Välj mappen som du vill säkerhetskopiera. Inkludera undermappar om du vill kunna exportera dem var för sig senare. En befintlig PST-säkerhetskopia kan du öppna direkt här.

## Importera MBOX-filen i Apple Mail eller Thunderbird

- Välj **Arkiv → Importera brevlådor** i **Apple Mail** på Mac och sedan **Filer i mbox-format**. Välj filen du laddade ner. Meddelandena finns under **Import** i sidofältet. Därifrån kan du flytta dem till rätt brevlåda.
- Installera tillägget [ImportExportTools NG](https://addons.thunderbird.net/en-US/thunderbird/addon/importexporttools-ng/) i **Thunderbird**. Högerklicka på målmappen under **Lokala mappar**, öppna tilläggets meny och välj alternativet att importera en MBOX-fil.

Du kan öppna resultatet i [MBOX-visaren](../mbox-viewer/) och kontrollera meddelandena innan du importerar dem. Om du behöver separata e-postfiler använder du [konverteraren från MBOX till EML](../mbox-to-eml-converter/).

## Det här följer med i e-postexporten

MBOX samlar flera meddelanden i en fil. Konverteraren återskapar varje meddelande från innehållet i PST-filen. Sparade datum följer med när de finns, liksom läsbar oformaterad text, HTML och bilagor som har sparats med meddelandet. Kontakter, kalenderobjekt och uppgifter ligger kvar i PST-filen. Outlook-kategorier och regler ligger kvar i Outlook. Sparade tidsstämplar skrivs i UTC. Inbäddade Outlook-objekt och meddelanden vars innehåll bara har sparats som RTF kan vara ofullständiga i exporten. Om konverteraren meddelar att innehåll saknas, jämför den berörda mappen med originalet innan du använder exporten som säkerhetskopia.

Webbläsaren läser PST-filen och skapar MBOX-filen på din enhet. Du kan konvertera ett befintligt arkiv utan att logga in eller installera Outlook. Börja med en mindre e-postmapp om arkivet är stort. Om du har en OST-fil från Outlooks offlinecache exporterar du först en PST-fil från Outlook.
