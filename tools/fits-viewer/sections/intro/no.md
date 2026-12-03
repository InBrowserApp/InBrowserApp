## Åpne et FITS-bilde

Velg **Åpne FITS-fil**, eller slipp en `.fits`-, `.fit`- eller `.fts`-fil på viseren. FITS er et standardformat for lagring av astronomiske observasjoner. Én fil kan inneholde flere header-/dataenheter (HDU-er), for eksempel et vitenskapelig bilde, et usikkerhetsbilde eller en tabell. Velg **Prøv et eksempel** for å åpne en observasjon fra Hubble-romteleskopet. Din egen fil blir i nettleseren. [Hubble NICMOS-eksempel fra NASA](https://fits.gsfc.nasa.gov/fits_samples.html)

## Juster gråtoneområdet

**Automatisk område** anslår svart- og hvitpunktet ut fra 1. og 99. persentil av pikslene som vises. Velg **Fullt område** for et større område. Angi ditt eget **Svartpunkt** og **Hvitpunkt** for å fremheve detaljer i et smalere område. Verdiene bruker pikselskalaen som er definert av `BSCALE` og `BZERO`, når disse finnes. **Lineær** gir like store lysstyrketrinn for like store endringer i pikselverdien. **Asinh** gir svakere strukturer mer plass samtidig som lysere verdier komprimeres.

## Undersøk en FITS-header eller bildekube

Velg en **HDU** for å bytte mellom primærdataene og utvidelsene. Åpne **FITS-header** for å finne observasjonsdetaljer og metadata som `OBJECT`, `EXPTIME`, `BUNIT` eller WCS-nøkkelord. Bruk **Bildeplan** for å bla gjennom en tredimensjonal kube. Bildeforhåndsvisningen støtter ukomprimerte todimensjonale og tredimensjonale FITS-bildedata. Store bilder nedsamples for å passe i forhåndsvisningen. Tabell-HDU-er og HDU-er med fliskomprimering kan undersøkes via headerne. [FITS-formatstandarden](https://fits.gsfc.nasa.gov/fits_standard.html)
