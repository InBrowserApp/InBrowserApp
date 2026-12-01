## GLB in separate glTF-Dateien umwandeln

Öffne ein binäres glTF-2.0-Modell mit der Dateiendung `.glb` oder probiere das Beispiel mit Textur aus. Wähle **glTF-ZIP herunterladen**, um die lesbare `.gltf`-Datei, den vorhandenen `.bin`-Puffer und die extrahierten Texturbilder zu speichern. Entpacke das Archiv, bevor du die glTF-Datei in einem Editor oder Betrachter öffnest. Lass die Dateien und den Texturordner zusammen, damit das Modell seine Ressourcen findet.

Separate glTF-Dateien eignen sich, wenn du das JSON der Szene prüfen, eine Textur ersetzen oder einzelne Ressourcen bearbeiten und versionieren möchtest. Die Umwandlung erhält die ursprüngliche Szene, die Materialien, die Animationen und die Verweise auf Erweiterungen. Binäre Geometrie und komprimierte Netzdaten behalten ihr ursprüngliches Format. Die Verarbeitung läuft in deinem Browser.

## Einzelne Texturbilder extrahieren

Unter **Extrahierte Texturen** stehen die im GLB eingebetteten Bilder. Wähle **Herunterladen** neben einem Bild, um es einzeln zu speichern. Originaldaten und Kodierung bleiben erhalten. Das gilt für gängige Formate wie PNG und JPEG ebenso wie für Erweiterungsformate wie WebP oder KTX2. Ein KTX2-Bild kannst du für einen kompatiblen Editor herunterladen, selbst wenn der Browser keine Miniaturansicht anzeigen kann.

Texturen, auf die das Modell als externe Dateien verweist, werden separat aufgeführt. Behalte ihre ursprünglichen relativen Pfade zur exportierten glTF-Datei bei. Ein Modell kann auch nur Materialfarben und keine Bilder enthalten.

## Exportierte glTF-Datei mit den zugehörigen Dateien öffnen

Öffne die `.gltf`-Datei mit der zugehörigen `.bin`-Datei und den Texturen im [GLB- und glTF-Betrachter](../gltf-viewer/). Wenn Texturen in Unterordnern liegen, wähle den entpackten Ordner. Aus einem GLB-Modell mit eingebetteter Geometrie und einer PNG-Textur werden beispielsweise ein glTF-Dokument, ein Binärpuffer für die Geometrie und eine Texturdatei. Mit dem [glTF-zu-GLB-Konverter](../gltf-to-glb-converter/) kannst du separate Dateien wieder in einer einzigen GLB-Datei bündeln. [glTF-2.0-Dateiformat](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
