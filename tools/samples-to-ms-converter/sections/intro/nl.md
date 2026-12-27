## Hoeveel milliseconden duurt één audiosample?

Bij 48 kHz duurt één sample ongeveer 0,020833 ms. Bij 44,1 kHz is dat ongeveer 0,022676 ms. Gebruik de samplefrequentie van je project in hertz, zoals `48000`. Tel bij stereo sampleframes. De linker- en rechtersample op hetzelfde moment vormen één frame.

Voor milliseconden vermenigvuldig je het aantal samples met 1.000 en deel je door de frequentie. Meldt een plug-in 480 samples vertraging bij 48 kHz, dan is dat `480 × 1000 / 48000 = 10 ms`. Controleer vóór het verschuiven van een clip of je audiosoftware die vertraging al compenseert.

## Milliseconden naar samples omrekenen

Vermenigvuldig de tijd in milliseconden met de frequentie en deel door 1.000. Voor een bewerking van 5 ms bij 44,1 kHz is het resultaat `5 × 44100 / 1000 = 220.5` samples. Een editor die clips in hele samples verplaatst heeft een afgeronde waarde nodig. De converter rondt het halve geval naar boven af op 221 samples, ongeveer 5,011338 ms.

Gebruik voor een tempogebaseerde delay eerst de [BPM-naar-milliseconden-calculator](/nl/tools/bpm-to-ms-calculator/) en vul die duur hier in.

## Hoeveel latentie voegt een audiobuffer toe?

Een buffer van 256 samples bij 48 kHz bevat ongeveer 5,333 ms audio. Een halve buffergrootte halveert die tijd en geeft de computer minder tijd om elk blok te verwerken. Probeer een grotere buffer bij klikken of onderbrekingen.

De tabel toont één buffer. Opname en monitoring kunnen invoer- en uitvoerbuffers, converters, drivers en plug-ins omvatten. Meet een loopbackopname voor de werkelijke retourlatentie. Gebruik de [audiobestandsgroottecalculator](/nl/tools/audio-file-size-calculator/) voor opslagruimte.
