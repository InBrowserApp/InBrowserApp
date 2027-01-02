## Hoe zet ik een DeepSeek-export om naar Markdown?

Open het ZIP-bestand van je DeepSeek-gegevensexport. Je kunt ook één JSON-bestand tegelijk openen. Kies bij nieuwere archieven een gesprek in `chat_sessions`. Het bestand `chat_session_index.json` bevat een lijst met gesprekken zonder de berichten. Kies bij oudere exports `conversations.json`.

Zoek op titel en kies een gesprek om de Markdown als platte tekst te bekijken. Kopieer de tekst of sla één **.md**-bestand op. Met de ZIP-knop download je **alle leesbare gesprekken**, ook tijdens een zoekopdracht. Genummerde bestandsnamen houden notities met dezelfde titel uit elkaar.

## Welke antwoorden staan er in een notitie?

Een notitie begint met de gesprekstitel, gevolgd door koppen voor je vragen en de antwoorden van DeepSeek. Lijsten en de markeringen rond codeblokken blijven behouden. Denkblokken, zoekresultaten van het web, aanroepen van tools en bijlagen worden weggelaten.

Als je om twee versies van een reisplan hebt gevraagd, wordt alleen de in de export gekozen gesprekstak opgenomen. De omzetter volgt vanaf `current_message_id` of `current_node` de verwijzingen naar bovenliggende berichten. Zonder selectie moet er één eenduidige route zijn. Onduidelijke of onderbroken reeksen en gesprekken zonder leesbare tekst worden overgeslagen. Bewaar het oorspronkelijke archief voor andere antwoorden en bestanden.

## Limieten en privacy

De verwerking gebeurt in je browser. Elk JSON-bestand mag maximaal 64 MiB groot zijn. In totaal is er ruimte voor 256 MiB aan JSON en 10.000 gesprekken. Zit er nog een archief in het ZIP-bestand, zoek dan de gespreksbestanden met de [archiefviewer](../archive-viewer/).

Het voorbeeld laadt geen externe afbeeldingen of gekoppelde pagina’s. Controleer gevoelige tekst en externe verwijzingen voordat je een notitie deelt of in een andere app opent. Voor een afdrukbare versie kun je [Markdown naar PDF omzetten](../markdown-to-pdf-converter/).
