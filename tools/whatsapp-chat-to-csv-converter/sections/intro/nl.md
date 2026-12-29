## Een WhatsApp-chat exporteren naar Excel of Google Sheets

Open op Android het individuele gesprek of groepsgesprek, tik op de drie puntjes en kies **Meer → Chat exporteren**. Tik op de iPhone bovenaan de chat op de naam van het contact of de groep en kies **Chat exporteren**. Kies **Zonder media** als je alleen de berichten nodig hebt. Sla het bestand daarna op een plek op waar je het makkelijk terugvindt. Bekijk de stappen in het [WhatsApp-helpcentrum](https://faq.whatsapp.com/1180414079177245/).

Controleer het voorbeeld en download de CSV. Kies in Excel **Gegevens → Uit tekst/CSV**, UTF-8 en een komma als scheidingsteken. Importeer de CSV in Google Sheets als bestand. Importeer de kolommen met afzender en bericht als tekst om telefoonnummers en voorloopnullen te behouden.

## Wat elke rij bevat

De CSV heeft vier vaste kolomkoppen. Een bericht van Alex om 09:30 op 14 mei 2026 levert deze waarden op.

```text
Date,Time,Sender,Message
2026-05-14,09:30,Alex,Hi!
```

De tijden blijven in de lokale tijd van het exportbestand staan. Je ziet de keuze voor de datumvolgorde alleen als uit de datums in het bestand niet blijkt of de dag of de maand vooropstaat. Zo kan `04/05/2026` 4 mei of 5 april betekenen. Kies in dat geval vóór het downloaden de volgorde die de telefoon gebruikte. Vergelijk de eerste rijen met de oorspronkelijke chat.

Regelafbrekingen binnen een bericht blijven in één cel. Bij systeemberichten zonder afzender blijft die cel leeg. Tekst die een spreadsheetformule kan starten krijgt een apostrof vooraan. Gebruik de [CSV-editor](../csv-editor/) om de rijen te controleren of [kolommen af te schermen](../csv-column-redactor/) vóór het delen.

## Welke bestanden kan ik converteren?

Verwerk één geëxporteerd gesprek tegelijk. Een ZIP kan media bevatten, maar de converter leest alleen de chattekst. Verwijzingen naar bijlagen blijven tekst. Versleutelde back-ups openen en verwijderde berichten herstellen kan niet. Ongebruikelijke tijdstempels en geplakte berichtkoppen kunnen de groepering van regels beïnvloeden.

De conversie gebeurt in je browser. Het gedownloade bestand kan privéberichten en telefoonnummers bevatten. Open de [WhatsApp-chatviewer](../whatsapp-chat-viewer/) om in het gesprek te zoeken of een fragment af te drukken.
