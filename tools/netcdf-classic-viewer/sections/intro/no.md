## Åpne en NetCDF Classic-fil

Velg **Åpne NetCDF-fil** eller slipp en `.nc`-fil på visningen. CDF-1 og CDF-2 er vanlige formater for værdata, havdata og andre vitenskapelige data i rutenett. Bruk **Prøv et eksempel** for å utforske et lite sett med havobservasjoner. Visningen leser filhodet og korte forhåndsvisninger av verdier lokalt i nettleseren.

## Undersøk variabler, dimensjoner og attributter

Velg en variabel under **Variabler** for å se datatype, dimensjonsrekkefølge, form og attributter. Enheter og beskrivelser lagres ofte som attributter. Under **Dimensjoner** ser du lengden på hver dimensjon og kan finne en ubegrenset dimensjon, for eksempel en tidsakse som kan vokse når observasjoner legges til. Åpne **Globale attributter** for informasjon om hele filen, som tittel, kilde og konvensjoner.

## Tolk de lagrede verdiene

**Lagrede verdier** viser et utvalg fra starten av en variabel i filrekkefølge. Verdiene vises slik de er lagret. For en pakket variabel kan attributtene beskrive hvordan de lagrede tallene skal tolkes ved hjelp av `scale_factor`, `add_offset` og `_FillValue`. Denne visningen leser CDF-1- og CDF-2-kodingene av NetCDF Classic. NetCDF-4 og CDF-5 bruker andre kodinger.
