## Gör en spellista till ett kalkylblad

Öppna en UTF-8 M3U- eller M3U8-fil för att granska de första tio posterna. Ladda ner CSV-filen för att sortera spår efter längd, kontrollera dubbla sökvägar eller jämföra kanalgrupper i Excel eller LibreOffice. Varje rad med innehåll som inte börjar med `#` anger en plats. Ordning och upprepningar behålls.

Om `#EXTINF:183,Evening walk` till exempel följs av `Music/walk.flac` innehåller raden titeln Evening walk, den relativa sökvägen och längden 183 sekunder. En vanlig sökväg utan metadata lämnar titel och längd tomma. Använd [M3U-sökvägsomvandlaren](/sv/tools/m3u-path-converter/) för att uppdatera mappar efter flytt.

## Vilka IPTV-fält ingår?

CSV-filen har sju kolumner. `title`, `location`, `group` och `duration_seconds` följs av `tvg-id`, `tvg-name` och `tvg-logo`. Titlar kan innehålla kommatecken. En negativ längd som `-1` betyder okänd längd och lämnar fältet tomt. Logotypers URL:er exporteras som text.

Omvandlaren läser `group-title` på en post och stöder `#EXTGRP` för en följd av kanaler. Ett tomt gruppdirektiv eller en uttrycklig grupptitel avslutar föregående grupp. Spelaralternativ och andra kommentarer utelämnas. Ett HLS-manifest med `#EXT-X-`-direktiv beskriver en ström och kan inte omvandlas här. En kanal i en vanlig lista kan ändå peka på en HLS-URL.

## Öppna CSV-filen i Excel

Importera CSV-filen som UTF-8 med kommatecken som avgränsare. Ange ID- och platskolumner som text för att behålla inledande nollor och undvika automatisk omvandling. Formelliknande celler skyddas med en apostrof. Kontrollera privata sökvägar och åtkomsttoken före delning. Filerna stannar i webbläsaren och inga medieadresser kontaktas.

Använd [CSV-redigeraren](/sv/tools/csv-editor/) för att ta bort känsliga kolumner eller [CSV till XLSX-omvandlaren](/sv/tools/csv-to-xlsx-converter/) för att skapa en arbetsbok.
