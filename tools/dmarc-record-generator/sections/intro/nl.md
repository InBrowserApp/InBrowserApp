## Een DMARC TXT-record aanmaken

Voer het domein in dat in het Van-adres van je e-mails staat, kies een beleid en geef op welke mailboxen geaggregeerde rapporten moeten ontvangen. De generator stelt het DNS-record samen terwijl je de instellingen aanpast. Kopieer de naam en waarde afzonderlijk naar een TXT-record bij je DNS-provider. Voor `example.com` is de volledige naam `_dmarc.example.com`. Als je provider de zonenaam automatisch toevoegt, laat je dat achtervoegsel weg. In de zone `example.com` is de relatieve naam voor `_dmarc.news.example.com` bijvoorbeeld `_dmarc.news`. Werk het bestaande DMARC-record bij als er al een is gepubliceerd.

## Een DMARC-beleid kiezen

Begin met `p=none` om te zien welke afzenders door de DMARC-controle komen. Als je een adres voor geaggregeerde rapporten opgeeft, komt de tag `rua` in het record te staan. Het volgende record vraagt om rapportage zonder om quarantaine of weigering te vragen.

```text
v=DMARC1; p=none; rua=mailto:reports@example.com
```

Bekijk de rapporten en controleer of legitieme afzenders slagen met SPF of DKIM en de bijbehorende domeinafstemming. Met `p=quarantine` vraag je ontvangers om berichten die niet door de controle komen als verdacht te behandelen. Met `p=reject` vraag je ze die berichten te weigeren. Dit beleid is doorgaans geschikt voor domeinen die nauwkeurig beheren wie e-mail mag versturen. Gebruik dit beleid pas als legitieme e-mail een DKIM-handtekening met domeinafstemming heeft. Ontvangers hanteren hun eigen afleverbeleid. In de geavanceerde instellingen kun je een ander beleid voor subdomeinen kiezen of een exacte domeinovereenkomst vereisen bij de afstemming van DKIM of SPF.

## Het record publiceren en controleren

Sla het TXT-record op bij je DNS-provider en zoek de volledige naam op zodra de wijziging is doorgevoerd. Als je provider maximaal 255 bytes per tekenreeks toestaat, splits je een langere waarde op in meerdere tekenreeksen tussen aanhalingstekens binnen hetzelfde TXT-record. Staat een adres voor geaggregeerde rapporten op het domein van een andere organisatie, dan moet het ontvangende domein mogelijk toestemming geven voor de rapporten. De generator maakt het record aan in je browser. Je DNS- en e-mailproviders verzorgen de publicatie, de DNS-controle en de ontvangst van rapporten. Zie [RFC 9989 voor DMARC-beleid](https://www.rfc-editor.org/rfc/rfc9989.html) en [RFC 9990 voor geaggregeerde rapportage](https://www.rfc-editor.org/rfc/rfc9990.html).
