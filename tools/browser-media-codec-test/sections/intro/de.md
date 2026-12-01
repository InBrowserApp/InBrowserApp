## Wiedergabe und Aufnahme in diesem Browser prüfen

Öffne **Video** oder **Audio**, um gängige Medienformate zu vergleichen. Jede Zeile zeigt den genauen MIME-Typ der Prüfung. **Wiedergabe** fragt den HTML-Medienplayer des Browsers, ob er diese Kombination abspielen kann. **Aufnahme** fragt MediaRecorder, ob dieselbe Kombination als Ausgabeformat unterstützt wird. Der Test fragt den Browser auf diesem Gerät ab, ohne ein Video zu laden, eine Datei zu öffnen oder Zugriff auf Kamera oder Mikrofon anzufordern.

Ein Browser kann zum Beispiel MP3-Audio abspielen und in WebM mit Opus aufnehmen. Wenn du ein Format für eine Webaufnahme auswählst, vergleiche die Spalte **Aufnahme** in den Browsern, die du unterstützen möchtest. Lässt sich eine Datei nicht öffnen, beginne mit **Wiedergabe**.

## Einen bestimmten Container und Codec prüfen

Ein Container wie MP4 oder WebM kann unterschiedliche Video- und Audiospuren enthalten. Der optionale Parameter `codecs` beschreibt die Spuren genauer als die Dateiendung. Gib für WebM mit VP9-Video und Opus-Audio unter **MIME-Typ prüfen** den Wert `video/webm; codecs="vp9,opus"` ein und wähle **Prüfen**. Mit dem [Medieninfo-Betrachter](../media-info-viewer/) kannst du die Spuren einer vorhandenen Datei ermitteln.

## Die Ergebnisse einordnen

- **Wahrscheinlich** bedeutet, dass der Browser den angegebenen Typ voraussichtlich abspielen kann. Bei **Unklar** braucht er weitere Angaben, häufig zu den Spuren oder zum Codec-Profil.
- **Unterstützt** in der Spalte **Aufnahme** bedeutet, dass MediaRecorder das Format nach eigener Angabe erzeugen kann. **Nicht verfügbar** bedeutet, dass der Browser keine Prüfung der Aufnahmeunterstützung anbietet.
- **Inkompatibel** bedeutet, dass der Browser für den angefragten MIME-Typ in dieser Spalte keine Unterstützung meldet. Prüfe bei einem eigenen MIME-Typ die Schreibweise und die Codec-Liste.

Die Browser-Angabe gilt für den angezeigten Typ. Die Aufnahmeprüfung kann einen Codec erkennen, ohne alle Details seines Profils oder Levels zu prüfen. Das genaue Codec-Profil, die Auflösung, die Bittiefe, das Betriebssystem und die verfügbare Hardware können sich auf eine konkrete Datei oder Aufnahme auswirken. Wenn eine Datei mit einem unterstützten Typ Probleme macht, prüfe ihre Spuren und teste die Wiedergabe im vorgesehenen Browser und auf dem vorgesehenen Gerät.
