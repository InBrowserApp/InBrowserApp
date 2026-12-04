## NPY- oder NPZ-Dateien online öffnen

Wähle eine NumPy-Datei im Format `.npy` oder `.npz` aus oder ziehe sie in den Betrachter. Eine NPY-Datei speichert ein einzelnes Array. Eine NPZ-Datei ist ein ZIP-Archiv mit NPY-Arrays. Über die Array-Auswahl kannst du zwischen den benannten Arrays wechseln. Das gilt auch für Archive, die mit `numpy.savez_compressed` erstellt wurden.

## Form, Datentyp und Werte prüfen

Die Form gibt die Länge jeder Achse an. Beispielsweise steht `[6, 4]` für sechs Zeilen und vier Spalten. Der Datentyp (dtype) wird so angezeigt, wie er in der Datei steht. Prüfe die Daten stichprobenartig in der Wertvorschau. Die Indizes beginnen bei null. Die Vorschau zeigt die Werte in der angegebenen Speicherreihenfolge nach C oder Fortran.

## Unterstützte Formate und Datentypen

Der Betrachter liest die NPY-Formatversionen 1, 2 und 3 und zeigt eine Vorschau für gängige Ganzzahlen, Gleitkommazahlen, komplexe Zahlen, boolesche Werte und Zeichenketten fester Länge. Die Array-Header liefern auch Metadaten für Arrays mit strukturiertem Datentyp oder Python-Objekten. Die Vorschau verwendet einen begrenzten Ausschnitt des ausgewählten Arrays und läuft lokal in deinem Browser. Mit Pickle serialisierte Python-Objekte bleiben ungeöffnet.

[NumPy-Spezifikation des NPY-Formats](https://numpy.org/doc/stable/reference/generated/numpy.lib.format.html) · [NumPy-Dokumentation zu NPZ-Archiven](https://numpy.org/doc/stable/reference/generated/numpy.savez.html)
