## Spara en TXT-fil som PDF

Öppna en lokal textfil eller klistra in anteckningar i redigeraren. Redigera texten, välj A4 eller US Letter och ange textstorleken i punkter. Välj **Skriv ut / Spara som PDF**. Välj **Spara som PDF** (eller **Spara till PDF**) som destination i förhandsgranskningen, kontrollera sidbrytningarna och spara filen. På macOS finns också ett sparalternativ i PDF-menyn i utskriftsdialogen.

Endast texten skrivs ut. Stäng av sidhuvud och sidfot i utskriftsinställningarna för att utelämna datum, webbadress och webbläsarens sidnummer. Kontrollera även pappersstorlek och skalning där. Redigerarens bredd anpassas till skärmen. De slutliga rad- och sidbrytningarna beror på utskriftsinställningarna och tillgängliga typsnitt.

## Behåll mellanrum och tecken

Använd ett typsnitt med fast teckenbredd för loggar, kod eller justerade kolumner. Tabbstoppen motsvarar fyra mellanslag, tomma rader bevaras och långa rader bryts för att passa papperet. Exempelvis behåller `# Anteckningar` och `**klar**` sina tecken. HTML-taggar visas som text. Använd [Markdown till PDF-konverteraren](../markdown-to-pdf-converter/) för formaterade rubriker och betoning.

Webbläsaren skriver ut texten direkt, så du kan vanligtvis söka och markera den i den sparade PDF-filen. Kontrollera förhandsgranskningen för saknade tecken, särskilt när du blandar skriftsystem.

## Filkodning och integritet

Redigeraren läser UTF-8-text och UTF-16-filer med byte order mark (BOM). För äldre kodningar kan du först använda [textkodningskonverteraren](../text-encoding-converter/). När du öppnar en fil ersätts den aktuella texten. Verktyget laddar inte upp eller sparar något utkast. Behåll originalfilen innan du stänger sidan.
