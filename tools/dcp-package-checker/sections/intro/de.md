## DCP-Ordner vor der Anlieferung oder dem Ingest prüfen

Wähle **DCP-Ordner auswählen** und öffne den Ordner, der `ASSETMAP` oder `ASSETMAP.xml` enthält. Das Tool ordnet die Asset-IDs anhand der AssetMap den Dateipfaden zu, liest die Packing Lists (PKLs) und Composition Playlists (CPLs) und meldet fehlende Dateien oder abweichende Dateigrößen. Es liest die XML-Dateien und die Dateigrößen auf deinem Gerät.

Öffne eine Komposition aus der Liste, um Programmtitel, Laufzeit, Anzahl der Reels und die in der CPL angegebenen Sprachen der Tonspuren zu sehen. Die Laufzeit ergibt sich aus der Edit Rate und der abspielbaren Dauer jedes Reels. Fehlt eine Sprachangabe in der CPL, erscheint der Hinweis „Nicht angegeben“.

## Eine CPL-XML-Datei einzeln öffnen

Wähle **CPL-XML öffnen**, wenn dir nur die Composition Playlist vorliegt oder du lediglich die Programmdaten prüfen möchtest. Öffne den gesamten DCP-Ordner, um Dateiverweise nachzuverfolgen und Dateigrößen zu vergleichen. Das Tool unterstützt SMPTE- und Interop-Manifeste.

## Warum können bei einem ergänzenden DCP Assets fehlen?

Ein Version File (VF) kann auf Bild-, Ton- oder Untertitel-Assets der Original Version (OV) verweisen. Wenn dir der Absender ein VF geliefert hat, kläre, welche OV es benötigt, und prüfe, ob beide für den Ingest vorliegen. Nenne dem Absender bei einem eigenständigen Lieferpaket den fehlenden Dateipfad oder die Asset-ID, damit er dir die betreffende Datei erneut schicken kann.

Bei der Ordnerprüfung gleicht das Tool die Manifestverweise mit den vorhandenen Dateien und verfügbaren Größenangaben ab. Für die Prüfung von Prüfsummen, KDMs und Wiedergabekompatibilität brauchst du ein vollständiges DCP-Prüfprogramm oder einen Test-Ingest.
