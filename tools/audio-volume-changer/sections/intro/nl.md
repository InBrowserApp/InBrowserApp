## Een audiobestand harder of zachter maken

Kies een opname of probeer het voorbeeld. Verplaats de schuifregelaar of kies een versterking in decibellen en pas de wijziging toe. Vergelijk beide versies vóór het downloaden op hetzelfde afspeelvolume. Begin met je luidsprekers of hoofdtelefoon op een laag niveau.

Probeer **+6 dB** voor een zachte spraaknotitie. Probeer **−6 dB** om achtergrondmuziek onder spraak te verlagen. Dit verdubbelt of halveert ongeveer de signaalamplitude, niet de ervaren luidheid. Dezelfde versterking geldt voor beide stereokanalen en achtergrondruis.

## Waarom is de versterking beperkt?

De tool controleert de hoogste absolute samplewaarde in beide kanalen. Is de piek −3 dBFS en vraag je +6 dB, dan kan slechts **+3 dB** worden toegepast vóór het digitale maximum. Dit voorkomt sampleclipping. Bestaande vervorming wordt niet hersteld en pieken tussen samples worden niet gemeten.

Gebruik de [audionormalisatie voor luidheid](/nl/tools/audio-loudness-normalizer/) voor een consistente ervaren luidheid tussen opnames. Gebruik de [audio-equalizer](/nl/tools/audio-equalizer/) om bas of hoge tonen afzonderlijk aan te passen.

## Welke formaten kan ik gebruiken?

Veelvoorkomende invoer is MP3, WAV, FLAC, M4A en OGG, afhankelijk van je browser. De verwerking blijft op je apparaat. De download is een 16-bits WAV op 48 kHz met de oorspronkelijke mono- of stereo-indeling. Die kan groter zijn dan de gecomprimeerde bron. [Knip langere audio](/nl/tools/audio-trimmer-merger/) eerst tot maximaal vijf minuten.
