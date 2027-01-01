## WordPress-berichten exporteren naar Markdown

Ga in het WordPress-dashboard naar **Gereedschap → Exporteren**. Kies de gehele inhoud, berichten of pagina’s en download het exportbestand. WordPress noemt deze XML-indeling **WXR** (WordPress eXtended RSS). Krijg je een ZIP-bestand, pak het dan eerst uit en open één XML-bestand tegelijk. Exporteer bij grote sites de berichten per periode.

Zoek op titel om de Markdown-broncode van een bericht of pagina te bekijken. Kopieer de tekst, download één `.md`-bestand of sla alle omgezette bestanden op in een ZIP. De zoekopdracht filtert alleen de lijst voor de voorbeeldweergave.

## Wat staat er in elk bestand?

De YAML-frontmatter bevat de titel, het inhoudstype, de oorspronkelijke slug, de publicatiedatum, categorieën en tags voor zover beschikbaar. Een bericht met de slug `river-walk` kan bijvoorbeeld de bestandsnaam `1-river-walk.md` krijgen. Het nummer vooraan houdt bestanden met dezelfde slug uit elkaar.

Koppen, lijsten, nadruk, links en code worden omgezet vanuit de opgeslagen inhoud. Zo wordt de kop `<h2>Route</h2>` omgezet in `## Route`. Controleer shortcodes, aangepaste blokken, tabellen en ingesloten inhoud handmatig. De converter kan geen WordPress-plugins uitvoeren of thema’s nabootsen.

## Wat blijft er buiten het ZIP-bestand?

Alleen gepubliceerde berichten en pagina’s zonder wachtwoord worden opgenomen. Concepten, privéberichten, bijlagen en aangepaste berichttypen tellen mee als overgeslagen items. Reacties, wachtwoorden en aangepaste velden worden weggelaten.

Afbeeldingslinks verwijzen nog steeds naar de oorspronkelijke locaties. Maak een aparte back-up van de media voordat je de site offline haalt. Controleer de Markdown en de links voordat je de tekst publiceert of opent in een programma dat externe afbeeldingen laadt. Gebruik na het verplaatsen van bestanden de [controle van lokale Markdown-links](/nl/tools/markdown-local-link-checker/) of voor één HTML-fragment de [HTML-naar-Markdown-converter](/nl/tools/html-to-markdown-converter/).
