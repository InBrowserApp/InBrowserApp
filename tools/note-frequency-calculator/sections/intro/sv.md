## Hitta frekvensen för en ton

Ange ett tonnamn, en frekvens i hertz eller ett MIDI-notnummer. De andra två fälten uppdateras medan du skriver. Använd bokstäverna A till G följda av ett oktavnummer. För en svart pianotangent kan du ange ett kors eller ett b. Exempelvis har `F#4` och `Gb4` samma tonhöjd i liksvävande temperatur.

I internationell notation motsvarar `B` det äldre svenska H och `Bb` ett sänkt H.

Med A4 inställt på 440 Hz är mittre C `C4`, MIDI-not 60, vid ungefär 261,626 Hz. Vissa musikprogram kallar mittre C för C3 eller C5. Använd MIDI-nummer 60 för att jämföra samma tangent mellan program.

## Vad betyder skillnaden i cent?

Ange 445 Hz med A4 på 440 Hz. Närmaste ton är A4 och inmatningen är ungefär 19,56 cent högre. Ett negativt värde betyder att inmatningen är lägre än tonen. En halvton består av 100 cent.

Ställ in A4-referensen efter ditt instrument eller din session, från 400 till 480 Hz. Värdet du senast ändrade förblir fast medan de andra justeras. Använd den [kromatiska stämapparaten](/sv/tools/chromatic-tuner/) för att mäta ljud med en mikrofon.

## Så omvandlas MIDI-nummer till hertz

I tolvtonig liksvävande temperatur fördubblas frekvensen när man går upp 12 halvtoner. För MIDI-nummer n är frekvensen i hertz `A4 × 2^((n − 69) / 12)`, där A4 är referensfrekvensen. MIDI 69 är A4 och MIDI 81 är A5.

För en frekvens f är den omvända beräkningen `69 + 12 × log₂(f / A4)`. Närmaste heltal ger tonen. Den återstående delen av en halvton multiplicerad med 100 ger skillnaden i cent med tecken. Kalkylatorn accepterar tonhöjder vars närmaste MIDI-nummer är 0 till 127, från C−1 till G9.
