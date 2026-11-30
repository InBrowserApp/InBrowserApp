## ICS-agendabestanden samenvoegen

Voeg een of meer `.ics`-bestanden toe uit Google Agenda, Apple Calendar, Outlook of een andere agenda-app. Controleer het aantal items per bestand en download één samengevoegde ICS. Heeft een app een ZIP-archief geëxporteerd, pak het dan uit voordat je de agendabestanden daarin selecteert. Probeer het voorbeeld om te zien hoe een nieuwere afspraak een kopie uit een oudere export vervangt.

## Hoe dubbele afspraken en updates worden verwerkt

De tool herkent een afspraak aan de agenda-identificatie (UID) en gebruikt bij een terugkerende afspraak ook de identificatie van de aangepaste afzonderlijke afspraak. De kopie met het hoogste revisienummer blijft behouden. Bij gelijke revisienummers wint de kopie met de recentste wijzigingstijd of tijdstempel. Zijn die ook gelijk, dan blijft de eerste kopie volgens de bestandsvolgorde behouden. Afspraken met dezelfde titel kunnen afzonderlijk blijven en een aangepaste afspraak blijft apart van de terugkerende reeks.

## Datums en tijden in de agenda behouden

De nieuwe agenda behoudt datums van afspraken die de hele dag duren, herhalingsregels, aangepaste afzonderlijke afspraken, herinneringen en ingesloten tijdzonedefinities die de opgeslagen items gebruiken. Als twee behouden items tegenstrijdige definities voor dezelfde tijdzone nodig hebben, verwijder dan vóór het downloaden een conflicterend bestand. Zo voorkomt de tool dat de lokale tijd van een afspraak verandert.

## De samengevoegde agenda importeren

Gebruik **Instellingen → Importeren en exporteren** in Google Agenda of **Archief → Importeer** in Apple Calendar. Wil je de samengevoegde agenda eerst controleren, open hem dan in de [viewer voor ICS-agendabestanden](../ics-calendar-viewer/). De tool maakt een bestand op je apparaat en laat de oorspronkelijke agenda’s ongewijzigd.
