## Slik lager du en CSS-utklippsbane

Velg en startform og dra de nummererte punktene. Velg et punkt for å justere X- og Y-koordinatene med glidebryterne, eller gi punktet fokus og trykk en piltast for å flytte det ett prosentpoeng. Velg samme startform igjen for å tilbakestille den.

**Legg til punkt** setter inn et nytt punkt halvveis til det neste, også på sluttkanten fra siste til første punkt. Flytt det for å lage et hakk eller et nytt hjørne. **Fjern punkt** sletter det valgte punktet til tre gjenstår. Bruk punktvelgeren for å nå punkter som overlapper.

## Slik fungerer polygonkoordinater

Kopier deklarasjonen inn i en CSS-regel for et bilde, banner eller annet element. Denne trekanten har for eksempel en spiss midt på øvre kant og en grunnlinje langs nedre kant:

```css
clip-path: polygon(50% 0%, 100% 100%, 0% 100%);
```

Hvert par angir vannrett avstand fra venstre og loddrett avstand fra toppen. Nettleseren forbinder punktene i rekkefølge og lukker polygonet. Hvis kantene krysser hverandre, flytt punktene tilbake til omrissrekkefølgen. Prosentverdier skaleres med elementets bredde og høyde, så en kvadratisk forhåndsvisning strekkes på et bredt banner.

Utklipp skjuler området utenfor polygonet, inkludert eventuell tekst der. Den opprinnelige rektangulære boksen tar fortsatt plass i oppsettet. For avrundede hjørner, prøv [CSS border-radius-generatoren](/no/tools/css-border-radius-generator/). For å fylle formen med en fargeovergang, bruk [CSS-gradientgeneratoren](/no/tools/css-gradient-generator/).
