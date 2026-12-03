## Öppna en FITS-bild

Välj **Öppna FITS-fil** eller släpp en `.fits`-, `.fit`- eller `.fts`-fil på visaren. FITS är ett standardformat för att lagra astronomiska observationer. En fil kan innehålla flera huvud-/dataenheter (HDU:er), till exempel en vetenskaplig bild, en osäkerhetsbild eller en tabell. Välj **Prova ett exempel** för att öppna en observation från rymdteleskopet Hubble. Din egen fil stannar i webbläsaren. [Hubble NICMOS-exempel från NASA](https://fits.gsfc.nasa.gov/fits_samples.html)

## Justera gråskaleområdet

**Automatiskt intervall** uppskattar svart- och vitpunkten utifrån den 1:a och 99:e percentilen för de visade pixlarna. Välj **Hela intervallet** för ett bredare intervall. Ange en egen **Svartpunkt** och **Vitpunkt** för att framhäva detaljer i ett snävare intervall. Värdena använder den pixelskala som definieras av `BSCALE` och `BZERO`, när dessa finns. Med **Linjär** skalning ger lika stora ändringar i pixelvärdet lika stora steg i ljusstyrka. **Asinh** ger svagare strukturer mer utrymme samtidigt som ljusare värden komprimeras.

## Granska ett FITS-huvud eller en bildkub

Välj en **HDU** för att växla mellan primärdata och tillägg. Öppna **FITS-huvud** för att hitta observationsuppgifter och metadata som `OBJECT`, `EXPTIME`, `BUNIT` eller WCS-nyckelord. Använd **Bildplan** för att bläddra genom en tredimensionell kub. Bildförhandsvisningen stöder okomprimerade två- och tredimensionella FITS-bilddata. Stora bilder samplas ned för att passa i förhandsvisningen. Tabell-HDU:er och HDU:er med blockkomprimering kan granskas via sina huvuden. [FITS-formatets standard](https://fits.gsfc.nasa.gov/fits_standard.html)
