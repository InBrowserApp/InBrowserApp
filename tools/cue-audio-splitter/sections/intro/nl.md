## Een FLAC- of WAV-album splitsen met een CUE-bestand

1. Kies het audiobestand van het hele album en het bijbehorende `.cue`-bestand of sleep ze naar het invoervak. Je kunt ze tegelijk of één voor één toevoegen.
2. Controleer de titels, begintijden en duur in de tracklijst. Komen de tijden niet overeen met het album? Vervang het CUE-bestand door het bestand dat bij het album zat.
3. Kies **Splitsen in tracks**. Download de gewenste tracks afzonderlijk of kies **Alles downloaden als ZIP** om ze allemaal op te slaan.

Een FLAC-album levert FLAC-tracks op en een PCM-WAV-album levert WAV-tracks op. De tool ondersteunt 16- en 24-bits audio en behoudt de audiosamples, de samplefrequentie en de kanalen. De bestandsnamen bevatten het tracknummer en de titel. De beschikbare titel, artiest, albumnaam en het tracknummer komen in de tags van de uitvoerbestanden terecht. De bestanden worden op je apparaat verwerkt.

## Hoe bepaalt het CUE-bestand de knippunten?

Een CUE-bestand is een tekstbestand met de tracks van één opname. Elke `INDEX 01` geeft het begin van een track aan in minuten, seconden en cd-frames. `03:12:37` betekent bijvoorbeeld 3 minuten, 12 seconden en 37/75 van een seconde. De tool splitst de audio op de sampleposities die overeenkomen met die tijden.

Audio in de ruimte tussen `INDEX 00` en de daaropvolgende `INDEX 01` blijft aan het einde van de vorige track staan. Audio vóór het begin van de eerste track komt in track 1 terecht, zodat de hele opname behouden blijft. Verwijst het CUE-bestand naar meerdere bestanden? Gebruik dan een CUE-bestand dat alleen hoort bij het albumbestand dat je wilt splitsen.

## Waarom staan er vreemde tekens in sommige tracktitels?

Oudere CUE-bestanden kunnen een regionale tekencodering gebruiken. Zie je de keuzelijst **Tekencodering van CUE**? Kies dan vóór het splitsen de codering waarmee de titels goed worden weergegeven. Je kunt het CUE-bestand ook in een teksteditor als UTF-8 opslaan en opnieuw openen.
