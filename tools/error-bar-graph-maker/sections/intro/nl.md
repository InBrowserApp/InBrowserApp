## Een foutbalkgrafiek maken van meetgegevens

Plak een tabel uit een spreadsheet of open een CSV- of TSV-bestand om meetwaarden met foutbalken weer te geven. Gebruik herhaalde metingen om groepsgemiddelden en hun spreiding te berekenen, of voer al berekende centrumwaarden en foutafstanden in. Elk punt toont de gemeten of berekende centrumwaarde. De lijn met dwarsstreepjes aan de uiteinden toont het foutinterval.

## Gegevens opmaken

### Herhaalde metingen

Selecteer **Herhaalde metingen** en gebruik twee kolommen. De eerste bevat een groepsnaam of numerieke X-waarde en de tweede één meetwaarde. Om drie metingen voor groep A weer te geven, voert u een kopregel zoals `Group,Measurement` in, gevolgd door `A,8`, `A,10` en `A,12` op afzonderlijke rijen. Deze metingen hebben een gemiddelde van 10 en een steekproefstandaardafwijking van 2.

### Waarden met berekende fouten

Selecteer **Waarden met fouten** als u de centrumwaarde en de grootte van de foutbalken al kent. Een rij zoals `A,10,2` geeft een punt op 10 met uiteinden op 8 en 12. Met vier kolommen geeft `A,10,1,3` uiteinden op 9 en 13. Voer de foutafstanden vanaf het midden in, in dezelfde eenheden als de meetwaarde. Geef met **Eerste rij bevat kolomnamen** aan of de eerste rij als gegevens moet worden gelezen of moet worden overgeslagen.

## Kies wat de foutbalken voorstellen

Bij herhaalde metingen beschrijft de **Steekproefstandaardafwijking (SD)** hoeveel de afzonderlijke meetwaarden rond hun gemiddelde variëren. De **Standaardfout van het gemiddelde (SEM)** schat de precisie van het gemiddelde bij onafhankelijke metingen. Het hulpmiddel berekent de SEM door de steekproefstandaardafwijking te delen door de wortel van het aantal metingen. Een groep met slechts één meting krijgt een punt zonder foutbalk.

Als u fouten rechtstreeks invoert, gebruikt u **Label voor foutbalken** om aan te geven wat de afstanden in uw analyse betekenen, bijvoorbeeld SD of een 95%-betrouwbaarheidsinterval. Vermeld de definitie van de fout en de steekproefgrootte in het bijbehorende rapport, zodat lezers de intervallen kunnen interpreteren.

## Labels en schaal instellen en de grafiek exporteren

Gebruik **Categorieën** voor groepen zoals controles of behandelingen. Kies **Numerieke waarden** om tijdstippen, doses of andere getallen volgens hun werkelijke onderlinge afstand op de X-as te plaatsen. Stel de aslabels en eenheden in voordat u exporteert. Voer bijvoorbeeld Time en min in voor de X-as om Time (min) te tonen.

Kies **PNG downloaden** om de grafiek in een rapport of presentatie in te voegen, of **SVG downloaden** om markeringen, assen en tekst bewerkbaar te houden. Importeren, berekenen en exporteren gebeuren in uw browser.
