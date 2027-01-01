## Visa en säkerhetskopierad samtalslogg från Android

Ta med samtalsloggen när du gör en säkerhetskopia i **SMS Backup & Restore** från SyncTech. Kopiera XML-filen med samtalsloggen till den här enheten och öppna den här. Packa upp eventuella ZIP-filer först. Välj en UTF-8-kodad XML-fil på högst 32 MiB med upp till 100000 samtal. Använd [Konvertera SMS-säkerhetskopia till CSV](/sv/tools/sms-backup-to-csv-converter/) för den separata meddelandefilen.

## Hitta missade samtal eller se den totala samtalstiden

De senaste samtalen visas överst. Sök på kontaktnamn eller telefonnummer och välj en samtalstyp. Du kan till exempel filtrera på missade samtal för att se vilka samtal från ett visst nummer du inte svarade på. Avvisade och blockerade samtal har egna filter. Vid dolt nummer kan nummerfältet vara tomt eller innehålla en negativ kod i äldre säkerhetskopior.

Antalet samtal och den totala samtalstiden omfattar alla träffar, även dubbletter. Tiden visas i timmar, minuter och sekunder. Två utgående samtal på 90 och 45 sekunder blir tillsammans `00:02:15`. Summan bygger på registrerade samtalstider. Operatören kan beräkna den debiterade tiden på ett annat sätt. Klockslagen visas i UTC, så datumet kan skilja sig från det som visas på telefonen.

## Exportera samtalsloggen till ett kalkylark

Ladda ned den filtrerade listan som en UTF-8-kodad CSV-fil. Varje rad innehåller tidsstämpeln i UTC, den ursprungliga Unix-tiden i millisekunder, telefonnummer, kontaktnamn, samtalstyp med kod, samtalslängd i sekunder och eventuell kod för nummerpresentation. SIM-kortsidentifierare och siffror som slagits efter uppringningen utelämnas. Läs mer om källfälten i [SyncTechs beskrivning av XML-fälten](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/).

Importera telefonnummer som text så att inledande nollor finns kvar. En apostrof skyddar cellvärden som kan tolkas som formler, bland annat nummer som börjar med ett plustecken. All bearbetning sker i den här webbläsaren. Behåll den nedladdade filen för dig själv eller [dölj kolumner med känsliga uppgifter](/sv/tools/csv-column-redactor/) innan du delar den.
