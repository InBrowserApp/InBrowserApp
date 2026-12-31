## Exportera ett bibliotek eller en spellista som XML

Välj **Arkiv → Bibliotek → Exportera bibliotek** i Musik på Mac. För en enskild spellista markerar du listan, väljer **Arkiv → Bibliotek → Exportera spellista** och anger XML som format. Du kan även öppna en äldre säkerhetskopia med namnet iTunes Music Library.xml. En .itl-databas från iTunes eller ett .musiclibrary-paket måste först exporteras som XML.

Välj XML-filen, granska låtarna i förhandsvisningen och ladda ned CSV-filen. Du behöver varken logga in eller ha tillgång till ljudfilerna. För en spellista i M3U- eller M3U8-format kan du använda [konverteraren från M3U till CSV](../m3u-to-csv-converter/).

## Varför kan antalet rader variera?

Väljer du ”Alla låtar i XML-filen” får varje post i Tracks en egen rad i samma ordning som i XML-filen. Väljer du en spellista följer raderna i stället ordningen på låtarnas ID-nummer i listan. Exempelvis ger 42, 7 och 42 tre rader trots att det bara är två olika låtar. Hänvisningar till låtar som saknas räknas och hoppas över. För smarta spellistor används de poster som sparats i exporten utan att reglerna körs igen.

## Öppna CSV-filen i Excel

Sortera efter antal spelningar för att hitta låtar du ofta lyssnar på eller efter datum då låtarna lades till för att se de senaste tillskotten. Ett tomt fält betyder att värdet saknades i exporten. Betyget 80 på skalan 0–100 motsvarar fyra av fem stjärnor. Speltiden anges i millisekunder, så 180000 betyder tre minuter.

Importera CSV-filen som UTF-8 med kommatecken som avgränsare och behandla ID-nummer som text. Celler som liknar formler skyddas med en inledande apostrof. Lokala sökvägar utelämnas, men lyssningshistoriken kan innehålla personliga uppgifter. Granska filen innan du delar den eller [konvertera CSV-filen till en Excel-arbetsbok](../csv-to-xlsx-converter/).
