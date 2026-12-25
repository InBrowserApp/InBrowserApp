## Hoeveel opslag krijgt mijn NAS?

Voer het aantal actieve schijven en de capaciteit op elke schijf in. Vier schijven van 8 TB bieden bijvoorbeeld **32 TB** brutocapaciteit. Bij RAID 5 is **24 TB** bruikbaar (ongeveer **21,83 TiB**) en mag één schijf uitvallen. RAID 6 en RAID 10 bieden elk **16 TB**, maar van deze twee kan alleen RAID 6 gegarandeerd twee willekeurige schijfstoringen opvangen.

## Hoe RAID-niveaus capaciteit gebruiken

Bij **N** even grote schijven met capaciteit **S** is de opslagefficiëntie de bruikbare capaciteit gedeeld door de brutocapaciteit **N × S**.

- **RAID 0** verdeelt gegevens over schijven. Alle **N × S** is bruikbaar, maar uitval van één schijf kan de array vernietigen.
- **RAID 1** bewaart dezelfde gegevens op elke schijf. Deze calculator gaat uit van één meervoudige spiegel: je krijgt **S** en kunt maximaal **N − 1** schijven verliezen. Sommige controllers ondersteunen alleen spiegels met twee schijven.
- **RAID 5** gebruikt verdeelde pariteit ter grootte van één schijf en laat **(N − 1) × S** over. **RAID 6** gebruikt dubbele pariteit en laat **(N − 2) × S** over.
- **RAID 10** verdeelt gegevens over gespiegelde paren en laat **N × S ÷ 2** over. Uitval van beide schijven in één paar kan de array vernietigen.

## Waarom toont mijn systeem minder ruimte?

Schijffabrikanten rekenen **1 TB** als een biljoen bytes. Een **TiB** bevat **1.099.511.627.776 bytes**. Dezelfde ruimte wordt dus met een kleiner getal in TiB weergegeven. Metadata van het bestandssysteem, systeempartities en snapshots kunnen de beschikbare ruimte verder verkleinen.

Controleer vóór aankoop welke configuraties je apparaat ondersteunt. Schijven van verschillende grootte en fabrikantspecifieke hybride arrays kunnen andere resultaten geven. RAID vervangt geen aparte back-up tegen verwijdering of ransomware. Gebruik de [overdrachtstijdcalculator](/tools/download-time-calculator/) om de duur van een netwerkback-up te schatten.
