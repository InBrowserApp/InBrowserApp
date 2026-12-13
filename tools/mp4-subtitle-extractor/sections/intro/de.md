## Untertitel aus einer MP4-Datei extrahieren

Wähle eine lokale MP4-, M4V- oder MOV-Datei. Die erste unterstützte Untertitelspur wird automatisch geöffnet. Hat das Video mehrere Spuren, wechsle die Sprache über das Spurmenü. Eine Spurnummer hilft, Untertitel mit gleicher oder fehlender Sprachangabe zu unterscheiden.

Prüfe Text und Zeitstempel in der Vorschau. Wähle **SRT** für die meisten Videoplayer und Editoren oder **WebVTT** für einen HTML-Videoplayer. Kopiere den Text oder lade eine UTF-8-Datei herunter. Beim Wechsel des Ausgabeformats bleibt dieselbe Spur ausgewählt. Das Video bleibt unverändert auf deinem Gerät.

## Warum gibt es keine Untertitelspuren?

Dieses Tool liest auswählbare MPEG-4 Timed Text-Untertitel (tx3g / UTF-8, auch mov_text genannt). Schalte versuchsweise die Untertitel im Player aus. Bleibt der Text sichtbar, ist er möglicherweise ins Bild eingebrannt. Ein Player kann Untertitel auch aus einer separaten Datei oder einem Streamingdienst laden. Diese Untertitel liegen außerhalb der MP4-Datei.

Bildbasierte Untertitel, geschützte Spuren und andere nicht unterstützte Formate lassen sich hier nicht extrahieren. Um neue Untertitel aus Sprache zu erstellen, verwende [Untertitel für Videos erstellen](../video-subtitle-generator/). Für Matroska-Videos nutze den [MKV-Spurextraktor](../mkv-track-extractor/).

## Extrahierte Untertitel weiterverwenden

Speichere die Untertiteldatei neben dem Video und gib beiden denselben Basisnamen für Player, die Begleitdateien automatisch laden. Kombiniere beispielsweise `lesson.mp4` mit `lesson.srt`. Schriftarten, Farben und Positionen auf dem Bildschirm können sich bei der Konvertierung ändern.

Mit dem [Untertitelkonverter](../subtitle-converter/) erhältst du ein reines Texttranskript oder ein anderes Untertitelformat. Um Untertitel dauerhaft sichtbar zu machen, [brenne sie ins Video ein](../burn-subtitles-into-video/).
