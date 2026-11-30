## Ein GLB-Modell im Browser komprimieren

Öffne eine `.glb`-Datei mit eingebetteten Ressourcen oder ziehe sie hierher. Wähle aus, welche Daten du komprimieren möchtest, und klicke auf **GLB komprimieren**. Vergleiche die ursprüngliche und die komprimierte Dateigröße und lade die kleinere Version herunter. Wenn die Datei mit diesen Einstellungen nicht kleiner wird, behalte das Original. Dein Modell bleibt auf deinem Gerät.

**Geometrie komprimieren** setzt Meshopt für geeignete Eckpunkt- und Indexdaten ein. Dabei ändert sich die Art der Speicherung. Die ursprünglichen Werte, die Dreiecksanzahl, die Materialien und die Animationsdaten bleiben erhalten. Wenn die Geometrie bereits komprimiert ist, lässt sich die Datei möglicherweise kaum weiter verkleinern.

## Eingebettete Texturen verkleinern

Mit **Farbtexturen in WebP umwandeln** kannst du eingebettete PNG- und JPEG-Farbtexturen verkleinern. Senke die **Texturqualität** für eine kleinere Datei oder lege unter **Maximale Texturgröße** fest, wie lang die längste Seite sein darf. Die Proportionen bleiben dabei erhalten. Große Texturen machen bei detaillierten Modellen oft einen beträchtlichen Teil der Dateigröße aus.

Die Umwandlung in WebP kann Bilddetails verändern. Normalmaps, andere Datentexturen und Farbtexturen mit Alphamaske behalten ihr bisheriges Format. Vergleiche das Ergebnis bei der Beleuchtung und aus der Entfernung, die du später verwenden möchtest.

## Kompatibilität mit dem Betrachter prüfen

Das Ergebnis zeigt an, welche Komprimierungserweiterungen hinzugefügt wurden. Für glTF 2.0 muss der Betrachter die von der Datei verwendeten Erweiterungen unterstützen, etwa `EXT_meshopt_compression` oder `EXT_texture_webp`. Öffne die heruntergeladene Datei im [GLB- und glTF-Betrachter](/tools/gltf-viewer/), um das Modell und seine Materialien vor dem Teilen zu prüfen.
