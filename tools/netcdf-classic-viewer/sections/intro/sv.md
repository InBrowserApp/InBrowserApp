## Öppna en NetCDF Classic-fil

Välj **Öppna NetCDF-fil** eller släpp en `.nc`-fil på visaren. CDF-1 och CDF-2 är vanliga format för väderdata, havsdata och andra vetenskapliga data i rutnät. Använd **Prova ett exempel** för att utforska en liten uppsättning havsobservationer. Visaren läser filhuvudet och korta förhandsvisningar av värden lokalt i webbläsaren.

## Granska variabler, dimensioner och attribut

Välj en variabel under **Variabler** för att se dess datatyp, dimensionernas ordning, form och attribut. Enheter och beskrivningar lagras ofta som attribut. Under **Dimensioner** ser du längden på varje dimension och kan identifiera en obegränsad dimension, till exempel en tidsaxel som kan växa när observationer läggs till. Öppna **Globala attribut** för information om hela filen, till exempel titel, källa och konventioner.

## Tolka de lagrade värdena

**Lagrade värden** visar ett urval från början av en variabel i filordning. Värdena visas så som de är lagrade. För en packad variabel kan attributen beskriva hur de lagrade talen ska tolkas med hjälp av `scale_factor`, `add_offset` och `_FillValue`. Visaren läser CDF-1- och CDF-2-kodningarna av NetCDF Classic. NetCDF-4 och CDF-5 använder andra kodningar.
