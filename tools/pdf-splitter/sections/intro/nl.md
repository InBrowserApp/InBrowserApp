## Een PDF in hoofdstukken splitsen of pagina’s selecteren

Open een PDF en kies **Splitsen op bladwijzers** om een handleiding, rapport of boek met bladwijzers in afzonderlijke hoofdstukbestanden te verdelen. Gebruik **Paginabereiken** of het paginaraster om slechts enkele pagina’s te bewaren. Beide methoden werken lokaal in je browser.

## Een PDF splitsen op bladwijzers

1. Kies **Splitsen op bladwijzers**. Begin met niveau 1 voor de hoofdhoofdstukken. Bij geneste bladwijzers bevat niveau 2 zowel hoofdstukken als hun subhoofdstukken.
2. Controleer de bestandsnamen en paginabereiken. Elk bestand eindigt vlak voor het volgende hoofdstuk begint. Nummers aan het begin van de bestandsnamen houden de bestanden in paginavolgorde, ook bij dubbele titels.
3. Kies **ZIP maken** en daarna **ZIP downloaden** om de afzonderlijke PDF’s op te slaan.

Heeft een rapport van 20 pagina’s bijvoorbeeld hoofdstukbladwijzers op pagina 3, 8 en 15, dan bevat de ZIP het voorwerk op pagina 1–2 en drie hoofdstukken op pagina 3–7, 8–14 en 15–20. Bladwijzers op dezelfde pagina leveren maar één splitsing op. Een bladwijzer halverwege een pagina laat het hoofdstuk bovenaan die pagina beginnen.

Directe links naar pagina’s buiten elk uitvoerbestand worden verwijderd wanneer pagina’s worden gekopieerd. Een gedrukte inhoudsopgave bevat niet altijd PDF-bladwijzers. Externe links en bladwijzers zonder doelpagina worden overgeslagen. Voeg voor eigen hoofdstukbeginnen bladwijzers toe in de [PDF-bladwijzereditor](../pdf-bookmark-editor/) of voer zelf de bereiken in.

## Hoe paginabereiken werken

Gebruik kommagescheiden paginanummers en inclusieve bereiken. `1-3,5,8-10`
selecteert pagina's 1, 2, 3, 5, 8, 9 en 10. Een pagina mag maar één keer in de
expressie voorkomen, en aflopende bereiken zoals `7-4` worden geweigerd zodat
de uitvoervolgorde helder en voorspelbaar blijft.

Bij een enkele uitvoer-PDF worden de geselecteerde pagina's in een nieuw
document gekopieerd in de volgorde die door de bereikexpressie wordt aangegeven.
Bij meerdere uitvoer-PDF's houdt "één bestand per bereik" elk ingevoerd
segment bij elkaar, terwijl "één bestand per pagina" voor elke geselecteerde
pagina een aparte PDF maakt.

## Privacyopmerkingen

De PDF wordt lokaal in je browser verwerkt en niet door deze tool geüpload.
Gegenereerde downloadlinks zijn tijdelijke object-URL's die alleen in het
huidige tabblad bestaan. Controleer de resulterende bestanden voordat je ze
deelt, omdat gekopieerde pagina's nog steeds ingesloten metadata, annotaties,
formulierwaarden of verborgen inhoud uit het oorspronkelijke document kunnen
bevatten.

## Beperkingen

Versleutelde, met een wachtwoord beveiligde of beschadigde PDF's kunnen
mogelijk niet worden geopend in de PDF-bibliotheek aan browserzijde. Deze
splitter kopieert pagina's naar nieuwe PDF's, maar is geen hulpmiddel om tekst
of gegevens visueel weg te lakken en garandeert niet dat alle documentmetadata
worden verwijderd. Voor rechtsgeldige weglakking, toegankelijkheidsherstel of
geavanceerde optimalisatie gebruik je na het splitsen een gespecialiseerde
PDF-editor.
