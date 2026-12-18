## Die Tonart eines Liedes ändern

Wähle einen Begleittrack oder probiere den Dreiklang aus. Stelle **Tonhöhenänderung (Halbtöne)** ein und wähle **Tonhöhe ändern**. Vergleiche Original und bearbeitete Aufnahme mit den beiden Playern. Sind die höchsten Töne schwer zu singen, beginne mit −2, um das Lied um einen Ganzton zu senken.

Jeder Schritt entspricht einem Halbton. Von C nach D sind es +2, von C abwärts nach H −1. Eine Änderung um +12 erhöht jeden Ton um eine Oktave. Der Referenzton zeigt, wie sich ein Ton mit 440 Hz bei der gewählten Einstellung verändert. Er misst nicht die Tonart deiner Datei.

## Bleibt das Tempo gleich?

Das Werkzeug skaliert Frequenzen mit `2^(n/12)`, wobei `n` die Änderung in Halbtönen ist. Bei −12 wird aus einem Ton mit 440 Hz ein Ton mit 220 Hz. Es gleicht die Geschwindigkeitsänderung aus, indem es das Audio zeitlich streckt oder staucht. Der Takt bleibt ungefähr im ursprünglichen Tempo, die Dauer kann leicht abweichen.

Der Effekt gilt für die gesamte Mischung einschließlich Gesang und Schlagzeug. Große Änderungen können den Charakter einer Stimme verändern oder scharfe Anschläge verwischen. Zum langsameren Üben bei ursprünglicher Tonhöhe verwende den [Audio-Tempolader](/de/tools/audio-speed-changer/).

## Was kann ich herunterladen?

Der Browser verarbeitet die erste Audiospur lokal und exportiert ein 48-kHz-WAV mit 16-Bit-PCM und bis zu zwei Kanälen. Das Ergebnis ist auf 10 Minuten begrenzt. Bei längeren Liedern [schneide zuerst den benötigten Abschnitt zu](/de/tools/audio-trimmer-merger/). Für eine MIDI-Datei verwende den [MIDI-Transponierer](/de/tools/midi-transposer/), um die Noten direkt zu ändern.
