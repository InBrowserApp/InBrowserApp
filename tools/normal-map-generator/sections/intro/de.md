## Aus einer Höhenkarte eine Normalmap erstellen

Wähle ein Standbild im Format PNG, JPEG oder WebP oder lade das Beispiel mit Relieffliesen. Am besten eignet sich eine Höhenkarte in Graustufen mit hellen Erhebungen. Wirkt eine Rille im Renderer erhaben, kehre die Höhen um. Passe die Stärke an und prüfe das Ergebnis vor dem PNG-Download in Originalgröße.

Eine Normalmap verändert die Lichtwirkung an der Oberfläche ohne zusätzliche Geometrie. Fugen einer Ziegelwand können tiefer wirken, die Wand behält aber ihre Kontur. Bei Farbfotos dient die Helligkeit als Höhe. Bemalung, Schatten und Reflexionen können so ungewollte Unebenheiten erzeugen.

## OpenGL oder DirectX?

Zeigt die positive Richtung des Grünkanals wie bei Godot nach oben, wähle **OpenGL (+Y)**. Für die Gegenrichtung gilt **DirectX (−Y)**. Wirkt die Beleuchtung vertikal gespiegelt, wechsle das Format oder invertiere beim Import den Grünkanal. Beides zusammen hebt sich auf. Importiere das PNG als Normalmap oder als Nicht-Farbdaten, damit der Renderer die Kanäle als Richtungen liest.

## Farben und Randbereiche verstehen

Ein Sobel-Filter misst die Steigung in einem Bereich von 3 × 3 Pixeln. Die Stärke skaliert die Steigung vor der Normierung des Normalenvektors. Rot, Grün und Blau stehen für X, Y und Z im Tangentenraum. Ebene Flächen sind blauviolett mit den RGB-Werten `128, 128, 255`. Der Browser liest 8 Bit pro Kanal und behandelt Transparenz wie auf schwarzem Hintergrund. Das PNG ist vollständig deckend und behält die ursprünglichen Pixelmaße.

Bei bereits kachelbaren Texturen kannst du die Kanten verbinden, damit der Filter die gegenüberliegende Seite einbezieht. Sonst wiederholt er das nächstgelegene Randpixel. Passe vorab [Helligkeit und Kontrast](../image-brightness-contrast/) an oder prüfe vorhandene GPU-Texturen im [DDS- und KTX2-Viewer](../dds-ktx2-viewer/).
