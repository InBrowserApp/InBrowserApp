## Så öppnar du en RIS-fil i Excel

Exportera referenser från en forskningsdatabas eller en referenshanterare som Zotero eller EndNote. Välj RIS och inkludera sammanfattningar och nyckelord om du behöver dem för urvalet. Släpp UTF-8-filen här, granska förhandsvisningen och ladda ner CSV-filen. Importera den i Excel eller Google Kalkylark som en kommaseparerad fil. Ange identifierar- och datumkolumner som text för att behålla inledande nollor och ursprungliga datum.

Varje referens blir en rad, även dubbletter. Konverteraren körs lokalt och söker inte efter saknade metadata. Filgränsen är 10 MiB och tabellgränsen en miljon celler.

## Vad betyder kolumnrubrikerna?

CSV-filen behåller de ursprungliga RIS-taggarna med två tecken som rubriker. En post börjar med `TY` (typ) och slutar med `ER`, som markerar gränsen och saknar kolumn. Vanliga fält är `TI` för titel, `AU` för författare, `PY` för publiceringsdatum, `DO` för DOI, `AB` för sammanfattning och `KW` för nyckelord.

Två `AU`-rader med **Lee, Kim** och **Costa, Ana** blir exempelvis **Lee, Kim | Costa, Ana** i en cell. Fortsättningsrader förenas med mellanslag. Saknade fält lämnas tomma. Alternativa taggar som `TI` och `T1` förblir separata kolumner även om båda visas som titlar i förhandsvisningen. En inledande apostrof skyddar text som kalkylprogram kan tolka som en formel.

## Förbered en litteraturöversikt

Sortera kalkylarket efter år eller lägg till kolumner för urvalsbeslut och anteckningar. Behåll RIS-filen som ursprungligt referensbibliotek. För BibTeX eller formaterade citeringar, använd [bibliografikonverteraren](/sv/tools/bibliography-converter/). För att granska upprepade DOI före urvalet, prova [verktyget för CSV-dubbletter](/sv/tools/csv-duplicate-remover/).
