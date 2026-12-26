## Så skapar du en Windows-pekare från en PNG

Välj en PNG med transparent bakgrund. Börja med 32 × 32 pixlar för en vanlig pekare eller prova 48 eller 64 pixlar för en större design. Konverteraren centrerar hela bilden i en kvadrat och fyller ut den kortare sidan med transparens. Om pekaren ser mycket liten ut kan du [beskära tomma marginaler](../transparent-image-trimmer/) först.

Välj pilspetsen eller mitten av ett hårkors i den förstorade förhandsvisningen. Flytta musen över testområdet för att kontrollera placeringen och ladda sedan ner den statiska `.cur`-filen. Bilden stannar i webbläsaren.

## Var ska klickpunkten vara?

Klickpunkten är den enda pixel som Windows använder för klick. Koordinaterna börjar vid (0, 0) längst upp till vänster. X ökar åt höger och Y nedåt. Om en pilspets till exempel är fyra pixlar från vänsterkanten och två från överkanten anger du X som 4 och Y som 2. För en markör på 32 × 32 pixlar går varje koordinat från 0 till 31.

## Så använder du en CUR-fil i Windows

Spara filen på en permanent plats. Tryck på **Win + R**, ange `main.cpl` och öppna fliken **Pekare**. Välj en roll som **Normal markering**, välj **Bläddra**, öppna CUR-filen och klicka på **Verkställ**. Windows kan skala pekaren enligt inställningarna för bildskärm och hjälpmedel.

Att byta namn på en PNG- eller ICO-fil lägger inte till någon klickpunkt. Använd [ICO-konverteraren](../image-to-ico/) för programikoner. Animerade pekare använder ett annat format, ANI.
