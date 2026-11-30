## STEP oder STP in GLB umwandeln

Wähle **Datei öffnen** oder ziehe ein `.step`- oder `.stp`-Modell in den Konverter. Die Umwandlung läuft im Browser und die Datei bleibt auf deinem Gerät. Exportiere eine Baugruppe mitsamt allen Bauteilen in eine einzige STEP-Datei. Mit **Beispiel ausprobieren** wandelst du den Montagewinkel um. Wähle dann **GLB herunterladen** und öffne das Ergebnis im [GLB- und glTF-Betrachter](../gltf-viewer/).

## Maßstab und Ausrichtung prüfen

Eine GLB-Datei bündelt eine 3D-Szene in einer einzigen binären glTF-Datei für Web-Betrachter und andere Anwendungen. GLB verwendet Meter. Eine Kante von 60 mm im STEP-Modell ist deshalb in der GLB-Datei 0,06 m lang. Der Konverter bildet die Z-Achse des STEP-Modells auf die nach oben gerichtete Y-Achse von glTF ab. Die Positionen der Bauteile zueinander bleiben erhalten.

## Was die GLB-Datei übernimmt

Der Konverter wandelt unterstützte CAD-Flächen in ein Dreiecksnetz um. Jedes Bauteil bleibt als separates Netz erhalten, und unterstützte Farben von Körpern und Flächen werden übernommen. Gekrümmte Flächen werden durch das Netz angenähert. Bewahre die STEP-Datei auf, um die ursprünglichen CAD-Flächen zu bearbeiten oder zu vermessen.

Öffne das CAD-Modell vor der Umwandlung im [STEP-Betrachter](../step-viewer/), um es zu prüfen. Für einen Slicer, der STL einliest, nutze den [STEP-zu-STL-Konverter](../step-to-stl-converter/).
