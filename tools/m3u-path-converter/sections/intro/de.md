## Wiedergabelistenpfade nach dem Verschieben korrigieren

Eine M3U-Wiedergabeliste enthält Dateispeicherorte. Nach dem Kopieren auf ein anderes Gerät kann sie auf ein Laufwerk oder einen Ordner verweisen, das oder der nicht mehr existiert. Öffnen Sie die Liste hier, wählen Sie das Trennzeichen des neuen Players und prüfen Sie die geänderten Pfade, bevor Sie die UTF-8-Datei `.m3u8` speichern. Bewahren Sie das Original auf, bis Sie die neue Kopie getestet haben.

Beispiel: Eine Windows-Wiedergabeliste enthält `D:\Audio\Field\Rain.flac`. Geben Sie als ursprünglichen Ordner `D:\Audio`, als neuen Ordner `/mnt/audio` und als Trennzeichen `/` an. Der neue Eintrag lautet `/mnt/audio/Field/Rain.flac`. Ein Eintrag unter `D:\AudioBooks` bleibt unverändert, da der Ordnername vollständig übereinstimmen muss.

## M3U-Wiedergabeliste portabel machen

Um die Liste im obersten Ordner der Mediathek zu speichern, geben Sie nur den ursprünglichen Ordner an. Das Beispiel wird mit Schrägstrichen zu `./Field/Rain.flac`. Speichern Sie die Liste neben dem Ordner `Field`. Sie können nun den gesamten Ordnerbaum gemeinsam verschieben, sofern der Player relative Pfade vom Speicherort der Liste aus auflöst.

Sind beide Ordnerfelder leer, ändert der Konverter die Trennzeichen in allen lokalen Pfaden. Ein Wechsel der Schrägstriche allein ordnet einen Windows-Laufwerksbuchstaben keinem Linux-Einhängepunkt zu. Beim Ordnerabgleich wird die Groß- und Kleinschreibung beachtet; beide Schrägstricharten gelten als Trennzeichen. `..` wird nicht aufgelöst und die Existenz der Dateien nicht geprüft.

## Was bleibt in der Datei?

Kommentare, `#EXTINF`-Titelinformationen, Leerzeilen, Duplikate und die Reihenfolge der Einträge bleiben erhalten. URLs einschließlich `file://`-Adressen bleiben unverändert. HLS-Streaming-Manifeste sind ausgeschlossen. Es werden keine Titel kopiert, abgespielt oder abgerufen.

Wenn eine ältere M3U-Datei einen veralteten Zeichensatz verwendet, speichern Sie sie zuerst mit dem [Zeichenkodierungskonverter](/de/tools/text-encoding-converter/) als UTF-8. Um die neue Struktur zu prüfen, vergleichen Sie das Ergebnis mit relativen Pfaden aus dem [Dateilistengenerator](/de/tools/file-list-generator/).
