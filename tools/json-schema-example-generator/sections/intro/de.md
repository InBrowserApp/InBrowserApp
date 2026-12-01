## Beispiel-JSON aus einem Schema generieren

Füge ein JSON-Schema ein oder öffne eine JSON-Datei in UTF-8. Klicke dann auf **Beispiel generieren**. Das Tool erzeugt ein Beispiel und prüft es anhand des Schemas, bevor es das Ergebnis anzeigt. Kopiere oder lade das JSON herunter, um es für API-Dokumentation, Testdaten oder die Entwicklung zu verwenden. Generierung und Prüfung laufen direkt im Browser.

## So wählt der Generator Werte aus

Der Generator berücksichtigt Eigenschaften und Vorgaben wie Pflichtfelder, zulässige Werte aus `enum`, Array-Elemente und gängige Zeichenkettenformate. Sind `examples` oder `default` vorhanden, probiert er diese Werte aus. Falls sie die Prüfung nicht bestehen, kann er Alternativen erzeugen. Sind für `role` beispielsweise nur `"admin"` und `"member"` erlaubt, enthält das Ergebnis eine dieser Rollen. Starte die Generierung erneut, um eine andere Kombination auszuprobieren.

## Entwürfe und Verweise

Verwende JSON Schema Draft 7 oder 2020-12. Ein Schema ohne `$schema` wird als 2020-12 behandelt. Verweise mit einem lokalen JSON Pointer auf Definitionen in derselben Datei, etwa mit `"$ref": "#/$defs/user"`. Falls das Tool kein passendes Beispiel findet, probiere ein einfacheres Schema. Auch bei einem gültigen Schema findet der Generator nicht immer einen passenden Wert.
