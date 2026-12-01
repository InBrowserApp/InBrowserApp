## Ein IGES-Modell in STEP umwandeln

Öffne eine `.igs`- oder `.iges`-Datei oder wähle **IGES-Beispiel ausprobieren**. Der Konverter lädt zu Beginn der Umwandlung den CAD-Kern Open CASCADE und erstellt eine `.step`-Datei, auch als STP bekannt. Wähle **STEP herunterladen**, um die Datei in ein CAD-Programm zu importieren oder mit anderen zu teilen, die mit STEP arbeiten. Dein Modell bleibt auf deinem Gerät.

IGES und STEP sind neutrale Austauschformate für CAD-Modelle. STEP speichert übertragbare Kurven, Flächen, Schalen und Volumenkörper als CAD-Geometrie. Der Export konzentriert sich auf Geometrie und Topologie. Die Konstruktionshistorie des ursprünglichen CAD-Modells und IGES-Zeichnungsbeschriftungen bleiben in der Quelldatei.

## Tatsächliche Abmessungen erhalten

Der Konverter liest die in der IGES-Datei angegebene Längeneinheit und schreibt die STEP-Koordinaten in Millimetern. Ein 2 Zoll breites Bauteil behält seine Größe und ist in der exportierten Datei 50,8 mm breit. Offene Flächen aus einer IGES-Datei lassen sich als Flächen exportieren. Erfolgreich übertragene Volumenkörper bleiben Volumenkörper.

## Die umgewandelte STEP-Datei prüfen

Öffne die heruntergeladene Datei im [STEP-Betrachter](../step-viewer/), um Form und Gesamtabmessungen zu prüfen. Mit dem [IGES-Betrachter](../iges-viewer/) kannst du die Quelldatei vor der Umwandlung prüfen. Wenn du ein kompaktes Modell für die Anzeige im Web brauchst, kannst du die STEP-Datei mit dem [STEP-zu-GLB-Konverter](../step-to-glb-converter/) in ein Netz umwandeln. [Dokumentation zum Datenaustausch mit Open CASCADE](https://dev.opencascade.org/doc/overview/html/occt_user_guides__de.html)
