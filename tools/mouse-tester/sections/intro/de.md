## So testest du Maustasten und Doppelklicks

Bewege den Mauszeiger in den Testbereich. Drücke die linke, rechte und mittlere Taste und lasse sie wieder los. Probiere anschließend die seitlichen Zurück- und Vorwärts-Tasten aus, falls deine Maus welche hat. Jede Taste leuchtet auf, solange sie gedrückt wird, und zählt beim Drücken eine Betätigung. Doppelklicke mit der primären Maustaste, um zu prüfen, ob der Browser die beiden Betätigungen als Doppelklick erkennt.

## So testest du das Mausrad

Scrolle im Testbereich nach oben und unten. Verwende ein neigbares Mausrad oder eine Zwei-Finger-Geste auf dem Touchpad, um das horizontale Scrollen zu testen. Die letzte Scrollbewegung zeigt beide Achsen und die vom Browser gemeldete Einheit. Je nach Gerät und Einstellungen kann diese Pixel, Zeilen oder Seiten sein.

## So prüfst du das Ziehen und die Mauszeigerbewegung

Bewege den Zeiger im Kreis oder ziehe eine langsame Linie, um die aktuelle Zeigerspur zu betrachten. Halte eine Maustaste gedrückt, bewege den Zeiger und lasse die Taste los, um das Ziehen zu testen. Die Strecke zeigt in CSS-Pixeln an, wie weit sich der Zeiger beim Ziehen vom Ausgangspunkt entfernt hat. Mit **Zurücksetzen** löschst du die Spur und die Zähler für einen neuen Vergleich.

## Die Abfragerate der Maus schätzen

Wähle **Messung starten** und bewege die Maus etwa drei Sekunden lang ohne Pause im Testbereich. Das Ergebnis zeigt die beobachtete Rate in Hertz (Hz), also Meldungen pro Sekunde. Längere Pausen zwischen Bewegungen gehen nicht in die Messung ein. Mit **Zurücksetzen** löschst du die Rate und die anderen Messwerte.

Der Test nutzt rohe Zeigerereignisse, sofern sie verfügbar sind. Ansonsten nutzt er Zeigerbewegungsereignisse. Wenn der Browser die einzelnen Messpunkte eines zusammengefassten Ereignisses bereitstellt, zählt der Test sie einzeln. Die Messung erfasst die Meldungen, die diese Seite erreichen. Wie der Browser Ereignisse bündelt und das Betriebssystem Aufgaben einplant, kann den Messwert ebenso beeinflussen wie die Bildwiederholrate des Displays.

## Warum wird eine Taste nicht erkannt?

Maussoftware, Bedienungshilfen, das Betriebssystem oder dein Browser können Tasten anders belegen oder reservieren. Die Erkennung eines Doppelklicks hängt vom eingestellten Zeitabstand zwischen den Klicks ab. Der Test zeigt die Ereignisse, die diese Seite erreichen. Wenn sich eine Taste unerwartet verhält, vergleiche die Ergebnisse auch mit einer anderen Maus oder einem anderen Browser. Weitere Eingabegeräte kannst du mit dem [Tastaturtester](../keyboard-tester/) und dem [Gamepad-Tester](../gamepad-tester/) prüfen.
