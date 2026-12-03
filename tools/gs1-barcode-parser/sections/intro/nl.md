## Welke gegevens bevat een GS1-barcode?

Eén scan van een GS1-barcode kan meerdere waarden opleveren. Elke GS1-toepassingsidentificator (AI, van Application Identifier) geeft aan wat erna komt. In `(01)09521234543213(17)271231(10)LOT-204B(21)00042` staat (01) voor de GTIN, (17) voor de vervaldatum in JJMMDD-formaat, (10) voor het batch- of lotnummer en (21) voor het serienummer. Voorloopnullen blijven behouden en elk veld krijgt een eigen rij in het resultaat.

## Plak scanneruitvoer of een GS1 Digital Link

Plak de tekst die je scanner uit een GS1-128-, GS1 DataMatrix- of GS1 QR-code leest, of gebruik de tekst met haakjes die onder de barcode staat. Ook voor een GS1 Digital Link-URL zoals `https://id.gs1.org/01/09521234543213/10/LOT-204B?17=271231` kun je de waarden rechtstreeks in je browser uitlezen. Kies **Velden kopiëren** om de uitgelezen waarden in leesbare vorm te bewaren.

## Controleer veldgrenzen en datums

In de onbewerkte scanneruitvoer staat na een veld van variabele lengte, zoals een batchnummer, een groepsscheidingsteken als er nog een veld volgt. Laat je scanner dat teken weg, gebruik dan de tekst met haakjes of stel de scanner zo in dat hij het scheidingsteken doorgeeft. In onbewerkte invoer kun je ook `{GS}` gebruiken om het groepsscheidingsteken zichtbaar te maken. In het [naslagwerk voor GS1-toepassingsidentificatoren](https://ref.gs1.org/ai/) vind je het verschil tussen AI (15) voor de datum van minimale houdbaarheid en AI (17) voor de vervaldatum.
