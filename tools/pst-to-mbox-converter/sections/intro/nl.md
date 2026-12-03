## Een e-mailmap uit Outlook-PST omzetten naar MBOX

Kies een Outlook-gegevensbestand (`.pst`) of sleep het naar het bestandsvak. Kies een e-mailmap, bijvoorbeeld Postvak IN of Verzonden items, en klik op **Exporteren naar MBOX**. Download het `.mbox`-bestand zodra het klaar is. Het bevat de berichten die rechtstreeks in de gekozen map staan. Wil je een submap overzetten? Kies die apart en herhaal de export. Begin eventueel met een kleine map en controleer het resultaat in je nieuwe e-mailapp voordat je de rest overzet.

Heb je nog geen PST-bestand? Kies in de klassieke versie van Outlook voor Windows **Bestand → Openen en exporteren → Importeren/exporteren → Naar een bestand exporteren → Outlook-gegevensbestand (.pst)**. Kies de map waarvan je een back-up wilt maken. Neem ook de submappen op om ze later afzonderlijk te kunnen exporteren. Een bestaande PST-back-up kun je hier direct openen.

## Het MBOX-bestand importeren in Apple Mail of Thunderbird

- Kies in **Apple Mail** op de Mac **Archief → Importeer postbussen** en selecteer **Bestanden met mbox-structuur**. Kies vervolgens het gedownloade bestand. Je vindt de berichten onder **Geïmporteerd** in de navigatiekolom. Van daaruit kun je ze naar de gewenste postbus verplaatsen.
- Installeer in **Thunderbird** de add-on [ImportExportTools NG](https://addons.thunderbird.net/en-US/thunderbird/addon/importexporttools-ng/). Klik onder **Lokale mappen** met de rechtermuisknop op de doelmap, open het menu van de add-on en kies de optie om een MBOX-bestand te importeren.

Met de [MBOX-viewer](../mbox-viewer/) kun je de berichten controleren voordat je ze importeert. Heb je losse e-mailbestanden nodig? Gebruik dan de [MBOX naar EML-converter](../mbox-to-eml-converter/).

## Wat er bij het exporteren behouden blijft

MBOX bewaart meerdere berichten in één bestand. De converter bouwt elk bericht opnieuw op met de gegevens uit het PST-bestand. Hij neemt de opgeslagen datums over als die beschikbaar zijn, samen met leesbare platte tekst en HTML en de bijlagen die bij het bericht zijn opgeslagen. Contactpersonen, agenda-items en taken blijven in het PST-bestand. Outlook-categorieën en -regels blijven in Outlook. Opgeslagen tijdstempels komen in UTC in het exportbestand. Ingesloten Outlook-items en berichten waarvan de inhoud alleen in RTF is opgeslagen, kunnen onvolledig zijn. Meldt de converter dat er inhoud ontbreekt? Vergelijk de betreffende map met het origineel voordat je het exportbestand als back-up gebruikt.

De browser leest het PST-bestand en maakt het MBOX-bestand op je apparaat. Je hoeft je niet aan te melden of Outlook te installeren om een bestaand archief om te zetten. Begin bij een groot archief met een kleinere e-mailmap. Heb je een OST-cachebestand? Exporteer de gegevens dan eerst vanuit Outlook naar PST.
