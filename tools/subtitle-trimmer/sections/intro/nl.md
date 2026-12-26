## Ondertitels inkorten voor een videofragment

Als je een kort fragment uit een langere opname knipt, gebruikt het oorspronkelijke ondertitelbestand nog steeds de tijdlijn van de volledige opname. Kies het SRT- of WebVTT-bestand en voer dezelfde begin- en eindtijd in als in je video-editor. Gebruik voor het einde de positie op de oorspronkelijke tijdlijn, niet de lengte van het fragment. Laat het einde leeg om alles na het begin te behouden.

Controleer de nieuwe tijdcodes en download het bestand. Voor spelers die ondertitels op naam zoeken, plaats je de video en de ondertitels in dezelfde map met overeenkomende namen, zoals `demo.mp4` en `demo.srt`.

## Wat gebeurt er bij de knippunten?

Bij een fragment van **01:30 tot 02:00** verschijnt een ondertitel van 01:32–01:35 op 00:02–00:05. De twee seconden zonder ondertitels aan het begin blijven behouden. Tijden kunnen ook in seconden en met maximaal drie decimalen worden ingevoerd: 90.5 en 01:30.500 duiden hetzelfde moment aan.

Een ondertitel van 01:29 tot 01:31 blijft behouden van 00:00 tot 00:01. Ondertitels die precies op 01:30 eindigen of precies op 02:00 beginnen, worden uitgesloten. De volledige tekst van een ondertitel die een knippunt overlapt blijft behouden. Controleer die woorden aan de hand van de audio.

## Bestandsformaten en timing

De download gebruikt UTF-8 en het oorspronkelijke ondertitelformaat. SRT-items worden opnieuw genummerd vanaf 1. Zelfstandige WebVTT-bestanden behouden cue-identificaties en positionering. Streamingsegmenten met X-TIMESTAMP-MAP hebben eerst een zelfstandige tijdlijn nodig.

Gebruik [Video inkorten](/nl/tools/video-trimmer/) om de video zelf te knippen. Als ondertitels tijdens het afspelen geleidelijk uit de pas gaan lopen, gebruik dan [Ondertitels synchroniseren](/nl/tools/subtitle-drift-fixer/) om de afwijking te corrigeren.
