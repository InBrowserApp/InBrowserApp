## Die Frequenz einer Note bestimmen

Gib einen Notennamen, eine Frequenz in Hertz oder eine MIDI-Notennummer ein. Die beiden anderen Felder werden während der Eingabe aktualisiert. Verwende die Buchstaben A bis G mit einer Oktavzahl. Für eine schwarze Klaviertaste kannst du ein Kreuz oder ein Be eingeben. Beispielsweise haben `F#4` und `Gb4` in der gleichstufigen Stimmung dieselbe Tonhöhe.

Die internationale Schreibweise verwendet `B` für das deutsche H und `Bb` für das deutsche B.

Bei A4 = 440 Hz ist das mittlere C `C4`, MIDI-Note 60, mit etwa 261,626 Hz. Manche Musikprogramme bezeichnen das mittlere C als C3 oder C5. Mit der MIDI-Nummer 60 kannst du dieselbe Taste programmübergreifend vergleichen.

## Was bedeutet die Abweichung in Cent?

Gib 445 Hz bei A4 = 440 Hz ein. Die nächste Note ist A4, und die Eingabe liegt etwa 19,56 Cent höher. Ein negativer Wert bedeutet, dass die Eingabe tiefer als die Note liegt. Ein Halbton entspricht 100 Cent.

Stelle den Kammerton A4 passend zu deinem Instrument oder deiner Aufnahme auf einen Wert zwischen 400 und 480 Hz ein. Der zuletzt bearbeitete Wert bleibt fest, während die anderen angepasst werden. Um einen Ton mit dem Mikrofon zu messen, verwende das [chromatische Stimmgerät](/de/tools/chromatic-tuner/).

## MIDI-Nummern in Hertz umrechnen

In der zwölfstufigen gleichstufigen Stimmung verdoppelt sich die Frequenz bei einem Anstieg um 12 Halbtöne. Für die MIDI-Nummer n beträgt die Frequenz in Hertz `A4 × 2^((n − 69) / 12)`, wobei A4 die Referenzfrequenz ist. MIDI 69 ist A4 und MIDI 81 ist A5.

Für eine Frequenz f lautet die Umkehrrechnung `69 + 12 × log₂(f / A4)`. Die nächste ganze Zahl ergibt die Note. Der verbleibende Bruchteil eines Halbtons, mit 100 multipliziert, ergibt die vorzeichenbehaftete Abweichung in Cent. Dieser Rechner akzeptiert Tonhöhen, deren nächste MIDI-Nummer zwischen 0 und 127 liegt, von C−1 bis G9.
