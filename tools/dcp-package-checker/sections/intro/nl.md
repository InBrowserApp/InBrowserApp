## Een DCP-map controleren vóór aanlevering of import op de bioscoopserver

Selecteer **DCP-map kiezen** en kies de map met `ASSETMAP` of `ASSETMAP.xml`. De tool koppelt de ID's van de onderdelen via de AssetMap aan hun bestandspaden, leest de paklijsten (PKL's) en de afspeellijsten van de composities (CPL's) en meldt ontbrekende bestanden of afwijkende groottes. De tool leest de XML en de bestandsgroottes op je apparaat.

Open een compositie in de lijst om de programmatitel, speelduur, het aantal reels en de in de CPL opgegeven audiotalen te bekijken. De tool berekent de speelduur aan de hand van de edit rate en de afspeelbare duur per reel. Als de CPL geen audiotaal vermeldt, zie je ‘Niet opgegeven’.

## Een los CPL-bestand in XML bekijken

Selecteer **CPL in XML openen** als je alleen de afspeellijst hebt ontvangen of alleen de programmagegevens wilt zien. Open de volledige DCP-map om te controleren waarnaar de bestandsverwijzingen leiden en of de bestandsgroottes overeenkomen. De tool ondersteunt manifesten in zowel SMPTE- als Interop-formaat.

## Waarom kunnen er onderdelen ontbreken in een aanvullend DCP?

Een versiebestand (VF) kan verwijzen naar beeld, geluid of ondertitels in de oorspronkelijke versie (OV). Heb je een VF ontvangen, ga dan na welke OV erbij hoort en zorg dat je beide versies kunt importeren. Als het pakket zelfstandig moet kunnen worden gebruikt, geef het ontbrekende pad of de ID van het ontbrekende onderdeel dan door aan de afzender, zodat die het bestand opnieuw kan sturen.

De mapcontrole loopt de verwijzingen in de manifesten na, kijkt of de bestanden aanwezig zijn en vergelijkt de opgegeven groottes. Gebruik een volledig DCP-verificatieprogramma of voer een proefimport uit om hashes, KDM's of afspeelcompatibiliteit te controleren.
