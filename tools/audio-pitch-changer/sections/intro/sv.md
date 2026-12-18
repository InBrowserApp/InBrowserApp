## Ändra tonart på en låt

Välj ett komp eller prova klangen med tre toner. Ställ in **Tonhöjdsändring (halvtoner)** och välj **Ändra tonhöjd**. Jämför originalet och den ändrade inspelningen med de två spelarna. Om de högsta tonerna är svåra att sjunga, börja med −2 för att sänka låten en helton.

Varje steg är en halvton. Från C till D är det +2, och från C ned till H är det −1. En ändring på +12 höjer varje ton en oktav. Referenstonen visar hur en ton på 440 Hz ändras med den valda inställningen. Den mäter inte filens tonart.

## Förblir tempot detsamma?

Verktyget skalar frekvenser med `2^(n/12)`, där `n` är ändringen i halvtoner. Vid −12 blir en ton på 440 Hz 220 Hz. Verktyget kompenserar för hastighetsändringen genom att sträcka ut eller komprimera ljudet i tiden. Takten behåller ungefär det ursprungliga tempot och längden kan variera något.

Effekten gäller hela mixen, inklusive sång och trummor. Stora ändringar kan förändra röstens karaktär eller göra skarpa anslag otydliga. För långsammare övning med ursprunglig tonhöjd, använd [verktyget för ljudhastighet](/sv/tools/audio-speed-changer/).

## Vad kan jag ladda ner?

Webbläsaren bearbetar det första ljudspåret lokalt och exporterar en 48 kHz, 16-bitars PCM-WAV med upp till två kanaler. Resultatet är begränsat till 10 minuter. För en längre låt kan du först [klippa ut avsnittet du behöver](/sv/tools/audio-trimmer-merger/). För en MIDI-fil kan du använda [MIDI-transponeraren](/sv/tools/midi-transposer/) för att ändra noterna direkt.
