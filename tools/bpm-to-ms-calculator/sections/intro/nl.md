## Zo stel je een delaytijd in vanuit BPM

Voer het tempo van je track in slagen per minuut (BPM) in. De tabel gaat ervan uit dat **één tel een kwartnoot is**. Zoek de nootlengte in de eerste kolom en selecteer een tijd om die te kopiëren. Plak het getal in een delayplug-in die op milliseconden (ms) staat, of stel het in op een pedaal. Waarden worden afgerond op twee decimalen en gekopieerd met een decimale punt en zonder eenheid.

Heb je alleen een opname, schat het tempo dan met de [BPM-detector](/nl/tools/bpm-detector/). Je kunt ook meetikken met de [online metronoom](/nl/tools/metronome/).

## Rechte, gepunteerde en triool-delaytijden

Een minuut bevat 60.000 milliseconden. Deel 60.000 door de BPM voor de duur van een kwartnoot. Bij **120 BPM** duurt een kwartnoot **500 ms**. Een achtste noot (`1/8`) duurt half zo lang.

- Een rechte achtste noot duurt **250 ms**.
- Een gepunteerde achtste noot voegt de helft van de oorspronkelijke lengte toe en duurt **375 ms**. Elke echo volgt drie zestiende noten na de vorige.
- Drie achtste-trioolnoten passen in één kwartnoot. Elk duurt twee derde van een rechte achtste noot, ongeveer **166,67 ms**.

## Wat als de tel een gepunteerde kwartnoot is?

Controleer de teleenheid in de partituur. In 6/8 komt een aanduiding van 80 gepunteerde kwartnoten per minuut bijvoorbeeld overeen met **120 kwartnoten per minuut**. Voer 120 in voor de juiste nootlengtes. De gepunteerde kwartnoot (`1/4` in de kolom Gepunteerd) duurt dan **750 ms**.
