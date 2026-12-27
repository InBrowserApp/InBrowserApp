## Wie viele Millisekunden dauert ein Audio-Sample?

Bei 48 kHz dauert ein Sample etwa 0,020833 ms. Bei 44,1 kHz sind es etwa 0,022676 ms. Verwende die Abtastrate deines Projekts in Hertz, etwa `48000`. Zähle bei Stereo Sample-Frames. Linkes und rechtes Sample zum selben Zeitpunkt bilden einen Frame.

Für Millisekunden multipliziere die Samplezahl mit 1.000 und teile durch die Abtastrate. Meldet ein Plug-in 480 Samples Verzögerung bei 48 kHz, ergibt das `480 × 1000 / 48000 = 10 ms`. Prüfe vor dem Verschieben eines Clips, ob deine Audiosoftware die Verzögerung bereits ausgleicht.

## Millisekunden in Samples umrechnen

Multipliziere die Zeit in Millisekunden mit der Abtastrate und teile durch 1.000. Für einen Schnitt von 5 ms bei 44,1 kHz ergibt sich `5 × 44100 / 1000 = 220.5` Samples. Ein Editor, der Clips in ganzen Samples verschiebt, benötigt einen gerundeten Wert. Der Konverter rundet hier den Halbwert auf 221 Samples auf, was etwa 5,011338 ms entspricht.

Für ein tempobasiertes Delay nutze zuerst den [BPM-in-Millisekunden-Rechner](/de/tools/bpm-to-ms-calculator/) und gib die Dauer hier ein.

## Wie viel Latenz verursacht ein Audiopuffer?

Ein Puffer mit 256 Samples bei 48 kHz enthält etwa 5,333 ms Audio. Eine Halbierung der Puffergröße halbiert diese Zeit und lässt dem Computer weniger Zeit für jeden Block. Bei Knacksern oder Aussetzern versuche einen größeren Puffer.

Die Tabelle zeigt einen Puffer. Aufnahme und Monitoring können Ein- und Ausgabepuffer, Wandler, Treiber und Plug-ins umfassen. Miss eine Loopback-Aufnahme für die tatsächliche Gesamtlatenz. Für den Speicherbedarf nutze den [Audiodateigrößenrechner](/de/tools/audio-file-size-calculator/).
