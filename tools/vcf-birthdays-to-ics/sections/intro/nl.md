## Maak een verjaardagskalender van je contacten

Exporteer je adresboek als **vCard-bestand (.vcf)**. Open het hier en bekijk de verjaardagen op volgorde van datum. Vink de contacten uit die je wilt weglaten en download het ICS-bestand. Voor elk geselecteerd contact komt er jaarlijks een activiteit van een hele dag in je agenda. Je blijft die dag als beschikbaar staan.

Als Alex bijvoorbeeld op 5 maart jarig is, verschijnt die verjaardag elk jaar op 5 maart in je agenda. De agenda bevat alleen de weergavenaam en de dag en maand van de verjaardag. Geboortejaar, leeftijd, telefoonnummers, e-mailadressen en notities blijven achterwege.

## Welke verjaardagen worden herkend?

De tool leest per contact het eerste veld **BDAY**. Je kunt datums gebruiken zoals `1990-03-05` en `19900305`, maar ook datums zonder jaar zoals `--0305` of `--03-05`. Ontbreekt de weergavenaam, dan gebruikt de tool de voor- en achternaam. Contacten zonder naam of bruikbare geboortedatum worden overgeslagen. Dubbele contactkaarten blijven apart.

De reeks begint in het huidige kalenderjaar. Voor 29 februari begint de reeks dit jaar als het een schrikkeljaar is, anders in het eerstvolgende schrikkeljaar. De verjaardag verschijnt alleen in schrikkeljaren en verschuift nooit naar 28 februari of 1 maart.

## Importeer verjaardagen in je agenda

Importeer het gedownloade bestand in Google Agenda, Apple Agenda of Outlook. Met een aparte verjaardagskalender kun je de lijst later makkelijker vervangen. Als je het bestand twee keer importeert, kun je dubbele vermeldingen krijgen. Je agenda-instellingen bepalen of je meldingen ontvangt.

Het bestand is een momentopname. Latere wijzigingen in je contacten worden niet doorgevoerd in je agenda. Je kunt het bestand controleren in de [viewer voor ICS-agendabestanden](../ics-calendar-viewer/) of vóór het omzetten [VCF-bestanden samenvoegen](../vcf-merger/).
