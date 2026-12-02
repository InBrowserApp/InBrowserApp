## Die Nachhallzeit eines Raums schätzen

RT60 ist die Zeit, in der der Schallpegel um 60 dB sinkt, nachdem die Quelle verstummt ist. Gib die Innenmaße **Länge**, **Breite** und **Höhe** des rechteckigen Raums in Metern oder Fuß ein. Trage für **Boden**, **Decke** und **Wände** je einen Schallabsorptionsgrad ein. Beim Ändern der Werte aktualisieren sich die Schätzungen und Abklingkurven.

## Schallabsorptionsgrade auswählen

Der Wert 0 steht für eine ideal reflektierende Fläche, 1 für vollständige Absorption. Nutze Werte aus Produktdaten für dasselbe Oktavband, etwa bei 500 Hz. Das Feld für die Wände gilt für alle vier Wände. Bei verschiedenen Materialien bilde den nach Flächenanteilen gewichteten Mittelwert. Ein Raum von 6 × 4 × 2,7 m mit einem Absorptionsgrad von 0,15 für den Boden, 0,10 für die Decke und 0,20 für die Wände hat eine äquivalente Schallabsorptionsfläche von 16,8 m². Die geschätzte Nachhallzeit beträgt rund 0,62 s nach Sabine und 0,57 s nach Eyring.

## Die Schätzungen nach Sabine und Eyring vergleichen

Sabine schätzt RT60 mit `0,161 × V / A`. Dabei ist `V` das Raumvolumen in Kubikmetern und `A` die Summe der Flächen, jeweils multipliziert mit ihrem Schallabsorptionsgrad. Eyring verwendet `0,161 × V / [−S × ln(1 − A/S)]`, wobei `S` die gesamte Oberfläche ist. Bei geringer mittlerer Absorption liegen die Werte nahe beieinander. Mit zunehmender Absorption weichen sie stärker voneinander ab. Jede Abklingkurve zeigt den relativen Pegel vom Verstummen der Quelle bis zu einem Pegel von −60 dB.

## Die Annahmen des Raummodells verstehen

Beide Formeln setzen voraus, dass sich der Schall im Raum ausbreitet und die Absorption über seine Oberflächen verteilt ist. Die Berechnung betrachtet die Oberflächenabsorption in einem Frequenzband. Die Absorption in der Luft bleibt unberücksichtigt. In einem echten Raum kann der Schall je nach Frequenz oder Ort unterschiedlich schnell abklingen, besonders nahe einer tiefen Resonanzfrequenz. Vergleiche verschiedene Raumakustikmaßnahmen anhand der Schätzung und überprüfe das Ergebnis im fertigen Raum mit einer Messung.
