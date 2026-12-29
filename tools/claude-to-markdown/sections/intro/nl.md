## Een Claude-export naar Markdown omzetten

Open Claude op het web of op de desktop en vraag onder **Settings → Privacy** een gegevensexport aan. Download de ZIP uit de e-mail zodra die klaar is. Open de ZIP hier, of pak hem uit en selecteer alleen `conversations.json`. Een Claude Code-sessielog of gedeelde chatlink heeft een ander formaat.

Heb je alleen `manifest.json` ontvangen? Download de ZIP-bestanden via de links in dat bestand. Open ze een voor een en pak de notities per ZIP-bestand in een aparte map uit om bestanden met dezelfde naam te behouden.

Zoek op titel, selecteer een gesprek en kopieer de Markdown of sla één **.md**-bestand op. De gedownloade ZIP bevat alle leesbare chats, ook als er een zoekopdracht actief is. Genummerde bestandsnamen houden chats met dezelfde titel apart. Pak de ZIP voor Obsidian uit in een map in je vault.

## Wat staat er in elke notitie?

Een gesprek met de naam ‘Tuinplan’ begint met `# Tuinplan`. Je berichten en de antwoorden van Claude staan onder aparte koppen in de volgorde van de export. Lijsten, regeleinden en codeblokken in de berichttekst blijven behouden. Meerdere versies van een antwoord kunnen samen verschijnen; de omzetter reconstrueert geen geselecteerde tak.

Tekstblokken krijgen voorrang op het oudere veld met platte tekst, zodat een antwoord niet wordt herhaald. Gesprekken zonder leesbare berichten worden overgeslagen. Bewaar de bestanden die je naar Claude hebt geüpload apart. De originele bestanden ontbreken zowel in de export als in de Markdown-notities.

## Privacy en bestandslimieten

De verwerking blijft in deze browser. Het voorbeeld toont Markdown als platte tekst en laadt geen gekoppelde afbeeldingen. Een andere app kan externe links volgen of ingesloten HTML weergeven. Controleer privégegevens en links voordat je een notitie importeert of deelt.

De limiet is **64 MiB voor de uitgepakte JSON** en **10.000 gesprekken**. Gebruik zo nodig de [archiefviewer](../archive-viewer/) om de JSON te vinden. Gebruik voor een OpenAI-export [ChatGPT naar Markdown](../chatgpt-to-markdown/). Probeer [Markdown naar PDF](../markdown-to-pdf-converter/) om een notitie af te drukken.
