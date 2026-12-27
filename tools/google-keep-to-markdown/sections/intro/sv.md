## Exportera Google Keep-anteckningar med Google Takeout

Avmarkera alla produkter i Google Takeout, välj Keep och begär en ZIP-export. Ladda ned arkivet och öppna det här. Du kan också välja enskilda JSON-filer från den uppackade Keep-mappen. ZIP är det bästa valet om dina anteckningar innehåller bilder eller röstinspelningar.

Sök efter titel för att kontrollera en anteckning och kopiera sedan Markdown eller ladda ned en `.md`-fil. Ladda ned ZIP-filen för hela omgången. Sökningen ändrar bara förhandsgranskningen. Filerna bearbetas lokalt i webbläsaren.

## Vad Markdown-filerna innehåller

Varje anteckning får ett numrerat filnamn så att anteckningar med samma titel hålls isär. Titeln blir en rubrik. En markerad punkt blir `- [x] Packa` och en omarkerad punkt blir `- [ ] Packa`. Checklistan behåller ordningen från JSON-exporten. Etiketter, tillgängliga datum i UTC och status som fäst eller arkiverad visas i YAML-metadata.

Arkiverade anteckningar ingår. Anteckningar i papperskorgen och oläsbara poster hoppas över. Konverteraren använder oformaterad text och checklistdata. Textformatering, påminnelser, medarbetare och delningsbehörigheter överförs inte.

## Flytta filerna till Obsidian

Packa upp den nedladdade ZIP-filen i en mapp i ditt valv. Behåll mappen `media` bredvid Markdown-filerna så att relativa länkar fungerar. Bilder och ljudinspelningar som stöds måste finnas i samma arkivmapp som sin anteckning. En fristående JSON-fil innehåller hänvisningar till bilagor, men inte deras innehåll.

Kontrollera antalen innan du raderar originalen. Om bilagor saknas kan du leta efter dem i de andra delarna av Takeout-exporten. När du har organiserat om mappar kan du använda [kontrollen av lokala Markdown-länkar](../markdown-local-link-checker/) eller [Markdown-förhandsgranskaren](../markdown-previewer/) för att granska en anteckning.
