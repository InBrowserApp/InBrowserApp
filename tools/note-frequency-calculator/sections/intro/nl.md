## De frequentie van een noot bepalen

Voer een nootnaam, een frequentie in hertz of een MIDI-nootnummer in. De andere twee velden worden tijdens het typen bijgewerkt. Gebruik de letters A tot en met G gevolgd door een octaafnummer. Voor een zwarte pianotoets kun je een kruis of een mol invoeren. Zo hebben `F#4` en `Gb4` dezelfde toonhoogte in de gelijkzwevende stemming.

Bij A4 = 440 Hz is de centrale C `C4`, MIDI-noot 60, met ongeveer 261,626 Hz. Sommige muziekprogramma's noemen de centrale C C3 of C5. Gebruik MIDI-nummer 60 om dezelfde toets tussen programma's te vergelijken.

## Wat betekent het verschil in cent?

Voer 445 Hz in bij A4 = 440 Hz. De dichtstbijzijnde noot is A4 en de invoer ligt ongeveer 19,56 cent hoger. Een negatieve waarde betekent dat de invoer lager is dan de noot. Een halve toon bestaat uit 100 cent.

Stel de referentie A4 in op je instrument of sessie, van 400 tot 480 Hz. De laatst bewerkte waarde blijft vast terwijl de andere worden aangepast. Gebruik het [chromatische stemapparaat](/nl/tools/chromatic-tuner/) om geluid met een microfoon te meten.

## MIDI-nummers omrekenen naar hertz

In de twaalfdelige gelijkzwevende stemming verdubbelt de frequentie bij een stijging van 12 halve tonen. Voor MIDI-nummer n is de frequentie in hertz `A4 × 2^((n − 69) / 12)`, waarbij A4 de referentiefrequentie is. MIDI 69 is A4 en MIDI 81 is A5.

Voor een frequentie f is de omgekeerde berekening `69 + 12 × log₂(f / A4)`. Het dichtstbijzijnde gehele getal geeft de noot. Het resterende deel van een halve toon, vermenigvuldigd met 100, geeft het verschil in cent met teken. Deze calculator accepteert toonhoogtes waarvan het dichtstbijzijnde MIDI-nummer van 0 tot 127 loopt, van C−1 tot G9.
