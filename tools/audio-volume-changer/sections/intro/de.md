## Eine Audiodatei lauter oder leiser machen

Wähle eine Aufnahme oder probiere das Beispiel. Bewege den Regler oder wähle eine Verstärkung in Dezibel und wende die Änderung an. Vergleiche beide Versionen vor dem Download bei gleicher Wiedergabelautstärke. Beginne mit niedriger Lautstärke an Lautsprechern oder Kopfhörern.

Für eine leise Sprachnachricht probiere **+6 dB**. Um Hintergrundmusik unter Sprache abzusenken, probiere **−6 dB**. Diese Änderungen verdoppeln beziehungsweise halbieren ungefähr die Signalamplitude, nicht die empfundene Lautheit. Dieselbe Verstärkung gilt für beide Stereokanäle und für Hintergrundgeräusche.

## Warum wurde die Verstärkung begrenzt?

Das Tool prüft den höchsten absoluten Samplewert beider Kanäle. Liegt die Spitze bei −3 dBFS und du wünschst +6 dB, können nur **+3 dB** angewendet werden, bevor die digitale Vollaussteuerung erreicht ist. Das verhindert Sample-Übersteuerung. Bereits vorhandene Verzerrungen werden nicht repariert und Spitzen zwischen Samples nicht gemessen.

Für gleichmäßige empfundene Lautheit verschiedener Aufnahmen nutze den [Audio-Lautheitsnormalisierer](/de/tools/audio-loudness-normalizer/). Für separate Bass- oder Höhenanpassung nutze den [Audio-Equalizer](/de/tools/audio-equalizer/).

## Welche Formate kann ich verwenden?

Übliche Eingaben sind MP3, WAV, FLAC, M4A und OGG, abhängig vom Browser. Die Verarbeitung bleibt auf deinem Gerät. Der Download ist eine 16-Bit-WAV-Datei mit 48 kHz und ursprünglicher Mono- oder Stereoanordnung. Sie kann größer als die komprimierte Quelle sein. Bei längeren Aufnahmen [schneide zuerst Audio](/de/tools/audio-trimmer-merger/) auf höchstens fünf Minuten zu.
