## Standaardafwijking en percentielen berekenen

Plak een lijst met waarnemingen in **Gegevensreeks**. Kopieer je een kolom uit een spreadsheet, zet dan één waarde per regel om de duizendtalscheidingstekens te behouden. Scheid getallen zonder duizendtalscheidingstekens met spaties of puntkomma’s. Laat het minteken bij negatieve waarden staan. Kies **Steekproef** of **Populatie** en vul een percentiel tussen 0 en 100 in.

Vul bijvoorbeeld de vijf waarden `2`, `4`, `6`, `8` en `10` in. Het gemiddelde en de mediaan zijn beide `6`. De steekproefvariantie is `10` en de steekproefstandaardafwijking ongeveer `3,1623`. Kies je **Populatie**, dan is de variantie `8` en de standaardafwijking ongeveer `2,8284`. Het 90e percentiel is in beide gevallen `9,2`.

## Standaardafwijking van een steekproef of populatie

De standaardafwijking meet de spreiding rond het gemiddelde in dezelfde eenheid als de oorspronkelijke gegevens. De variantie is het kwadraat van de standaardafwijking. Bereken de populatievariantie door de som van de gekwadrateerde afwijkingen te delen door het aantal waarden `n`. Deel door `n − 1` om de populatievariantie op basis van een steekproef te schatten. De standaardafwijking is de vierkantswortel van de variantie. Een populatie met één waarneming heeft een standaardafwijking van nul. Voor de standaardafwijking van een steekproef heb je minstens twee waarnemingen nodig.

## Hoe wordt het percentiel berekend?

De calculator sorteert de waarden en berekent de positie `(n − 1) × p/100`, waarbij de eerste positie 0 is en `p` het gevraagde percentiel. Valt de positie tussen twee waarden, dan gebruikt de calculator lineaire interpolatie. In het voorbeeld ligt het 90e percentiel op positie `3,6`, op 60% van de afstand van `8` naar `10`. Dat geeft `9,2`. Het minimum, de mediaan en het maximum zijn het 0e, 50e en 100e percentiel. Andere percentielmethoden kunnen een andere uitkomst geven, vooral bij kleine gegevensreeksen.
