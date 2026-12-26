## Een telefoonnummer controleren

Voer één nummer in met een plusteken en de landcode. Selecteer voor een nationaal nummer het land of de regio waar het nummer is uitgegeven. Een `+` aan het begin krijgt voorrang op die selectie. Gebruik de [telefoonnummers-extractor](../phone-number-extractor/) om meerdere nummers in een e-mail of document te vinden.

Selecteer bijvoorbeeld het Verenigd Koninkrijk en voer `020 7946 0958` in. De eerste nul is hier een nationaal kiesprefix. Internationaal wordt hetzelfde nummer weergegeven als `+44 20 7946 0958`. Behoud de oorspronkelijke cijfers wanneer je een nationaal nummer invoert. In sommige landen, waaronder Italië, kan een voorloopnul deel uitmaken van het internationale nummer.

## Welke notatie moet ik kopiëren?

- **E.164** gebruikt een plusteken en maximaal 15 cijfers, inclusief de landcode. Sla in dit voorbeeld `+442079460958` op in een contactendatabase. Gebruik een tekstveld om het plusteken te behouden.
- **Internationaal** en **Nationaal** gebruiken vertrouwde spaties en leestekens voor de weergave. De nationale vorm gaat ervan uit dat de lezer de regio kent.
- **Telefoonlink** geeft een URI voor een website of [vCard](../vcard-generator/). Voer `+1 202 555 0148 ext. 23` in om `tel:+12025550148;ext=23` te krijgen. Het doorkiesnummer wordt apart van het basisnummer weergegeven en blijft buiten E.164.

## Wat betekent een geldig resultaat?

Een mogelijke lengte alleen is niet genoeg. De controle gebruikt de nummerregels van libphonenumber-js om ook de cijfers te controleren. Een pas ingevoerd nummerbereik kan ontbreken totdat deze regels zijn bijgewerkt. Korte servicenummers en alarmnummers vallen buiten deze controle.

Het nummer blijft in je browser. Er wordt niet gebeld en er wordt geen bericht verstuurd. Een overeenkomst bewijst niet dat iemand eigenaar is van het nummer of dat het oproepen of sms-berichten kan ontvangen.
