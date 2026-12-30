## Een Trello-bord exporteren naar CSV

Open het bordmenu in Trello, kies **Afdrukken, exporteren en delen** en exporteer JSON. Sla het bestand op en open het hier. Controleer het voorbeeld en download de CSV. Pak bij een Workspace-ZIP eerst de JSON van één bord uit.

De [exporthandleiding van Trello](https://support.atlassian.com/trello/docs/exporting-data-from-trello/) legt uit dat bordleden JSON kunnen exporteren. De ingebouwde CSV-export vereist een Premium Workspace. Deze converter leest het bestand lokaal zonder verbinding met je account.

## Wat elke rij bevat

Elke rij stelt één kaart voor in bestandsvolgorde. Een kaart in de lijst Review toegewezen aan Ana en Sam blijft bijvoorbeeld één rij. De ledennamen staan in één cel, gescheiden door puntkomma’s. Lijsten en leden worden op ID gekoppeld. Een niet-gekoppelde ID blijft zichtbaar. Naamloze labels gebruiken hun kleur als die beschikbaar is.

De CSV gebruikt Engelse kolomkoppen. Hij bevat beschrijvingen, kaart-ID’s, links, start- en vervaldatums, voltooiing van de vervaldatum en laatste activiteit. Datums behouden hun oorspronkelijke tijdzone. Gearchiveerde kaarten zijn inbegrepen. Filter `Card archived` en `List archived` afzonderlijk om gearchiveerde kaarten en kaarten in gearchiveerde lijsten uit te sluiten.

## Voordat je de spreadsheet deelt

Kaarten zonder bruikbare naam worden overgeslagen. Reacties, bijlagen, aangepaste velden en checklistitems ontbreken. De CSV is voor rapportage en kan het bord niet herstellen. Tekst die als spreadsheetformule kan worden gelezen krijgt een apostrof vooraan.

Controleer privébeschrijvingen en ledennamen in de [CSV-editor](../csv-editor/) of [verwijder gevoelige kolommen](../csv-column-redactor/) vóór het delen. Voor een Excel-werkmap [converteer je CSV naar XLSX](../csv-to-xlsx-converter/).
