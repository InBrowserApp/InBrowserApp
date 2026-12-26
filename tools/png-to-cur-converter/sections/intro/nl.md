## Een Windows-cursor maken van een PNG

Kies een PNG met een transparante achtergrond. Begin met 32 × 32 pixels voor een standaardaanwijzer of probeer 48 of 64 pixels voor een groter ontwerp. De converter centreert de hele afbeelding in een vierkant en vult de kortere zijde transparant aan. Lijkt de aanwijzer erg klein, [snijd dan eerst lege marges weg](../transparent-image-trimmer/).

Selecteer de punt van de pijl of het midden van het dradenkruis in de vergrote voorvertoning. Beweeg de muis over het testgebied om de uitlijning te controleren en download het statische `.cur`-bestand. De afbeelding blijft in je browser.

## Waar moet het klikpunt komen?

Het klikpunt is de ene pixel die Windows gebruikt voor klikken. De coördinaten beginnen linksboven bij (0, 0). X neemt toe naar rechts en Y naar beneden. Staat de punt van een pijl bijvoorbeeld vier pixels van de linkerrand en twee van de bovenrand, stel X dan in op 4 en Y op 2. Bij een cursor van 32 × 32 pixels loopt elke coördinaat van 0 tot 31.

## Een CUR-bestand gebruiken in Windows

Sla het bestand op een vaste locatie op. Druk op **Win + R**, voer `main.cpl` in en open het tabblad **Aanwijzers**. Selecteer een rol zoals **Normaal selecteren**, kies **Bladeren**, open je CUR-bestand en klik op **Toepassen**. Windows kan de aanwijzer schalen volgens de beeldscherm- en toegankelijkheidsinstellingen.

Door een PNG- of ICO-bestand te hernoemen voeg je geen klikpunt toe. Gebruik de [ICO-converter](../image-to-ico/) voor toepassingspictogrammen. Geanimeerde aanwijzers gebruiken een ander formaat: ANI.
