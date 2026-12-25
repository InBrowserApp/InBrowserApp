## Gör en bild av vågformen i ett ljudklipp

Välj en inspelning eller prova exempelsignalen. Välj **Fylld** för en detaljerad kontur eller **Staplar** för en enklare bild som fungerar i litet format. Ställ in bildens mått och vågformens färg. Låt bakgrunden vara genomskinlig om du vill lägga vågformen över ett foto, eller stäng av genomskinligheten och välj en bakgrundsfärg.

Spela till exempel in en kort hälsning med [ljudinspelaren](/tools/audio-recorder/). [Klipp bort långa pauser](/tools/audio-trimmer-merger/) i början och slutet så att hälsningen fyller hela bildens bredd. Spara en bred PNG-fil till en presentation eller en skalbar SVG-fil till ett tryckt kort.

## Vad visar vågformen?

Tiden går från vänster till höger. För varje tidsintervall används det största absolutvärdet bland samplingsvärdena i alla kanaler. Den högsta toppen bestämmer skalan för hela bilden. Vågformen speglas längs mittlinjen så att båda halvorna visar samma toppar. En svag inspelning kan därför ge lika höga toppar på bilden som en stark.

Exemplets tre toner ger tre grupper av toppar som gradvis avtar. Även ett kort klick kan ge en hög topp. Med [ljudspektrogrammet](/tools/audio-spectrogram/) ser du vilka frekvenser som finns i inspelningen.

## PNG eller SVG?

En PNG-fil har fasta pixelmått och fungerar i de flesta bildredigeringsprogram. En SVG-fil håller sig skarp när du förstorar bilden. Det rutiga mönstret visar bara genomskinliga områden i förhandsvisningen. Ingen av filerna innehåller ljud som går att spela upp.

Bearbetningen sker i webbläsaren. Använd en mono- eller stereoinspelning på högst 5 minuter och 64 MiB. Vilka format som stöds beror på webbläsaren. Om inspelningen inte går att öppna kan du prova att konvertera den till WAV med [ljudkonverteraren](/tools/audio-converter/).
