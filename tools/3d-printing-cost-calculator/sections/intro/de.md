## Filamentkosten für einen 3D-Druck schätzen

Gib nach dem Slicen unter **Filamentverbrauch** den Gesamtverbrauch des Druckauftrags in Gramm ein. Verwende die Gesamtmenge aus dem Slicer einschließlich Stützstrukturen und des dort angegebenen Spülmaterials. Gib unter **Spulenpreis** den gezahlten Betrag und unter **Filament-Nettogewicht pro Spule** das Gewicht vom Spulenetikett ein. Die Filamentkosten ergeben sich aus dem Spulenpreis multipliziert mit dem verbrauchten Anteil des Filaments.

Gib unter **Teile im Druckauftrag** an, wie viele fertige Teile auf der Druckplatte entstehen, um die Auftragskosten durch diese Anzahl zu teilen. Bei mehreren Teilen auf einer Platte verwendest du den geschätzten Filamentverbrauch und die Druckzeit für die gesamte Platte. Verwende dieselbe Währung für alle Preise. Die Währungsauswahl ändert die Anzeige der Beträge.

## Stromverbrauch und Druckerzeit berücksichtigen

Öffne **Strom- und Maschinenkosten** und übernimm die **Druckzeit** für den Auftrag aus dem Slicer. Für die Stromkosten brauchst du die durchschnittliche Leistungsaufnahme des Druckers in Watt und den Preis pro Kilowattstunde aus deiner Stromrechnung. Multipliziere die durchschnittliche Leistung in Watt mit der Druckzeit in Stunden und teile das Ergebnis durch 1.000, um Kilowattstunden zu erhalten. Die Leistungsaufnahme hängt unter anderem von der Aufheizphase, dem Material und der Druckbetttemperatur ab. Ein Steckdosenmessgerät kann dir einen brauchbaren Durchschnittswert für einen typischen Druck liefern.

Wenn du Verschleiß und Wartung erfasst, gib unter **Maschinenkosten pro Stunde** an, wie hoch diese Kosten pro Druckerstunde sind. Wenn du einen Verkaufspreis festlegst, rechne Arbeitszeit, Verpackung und Gewinn separat ein.

## Ein Beispiel durchrechnen

Wähle **Beispiel ausprobieren** für einen Druckauftrag mit 120 g Filament aus einer Spule mit 1.000 g, die 25 kostet. Das Filament kostet 3,00. Bei durchschnittlich 100 W verbraucht ein vierstündiger Druck 0,4 kWh. Bei 0,25 pro kWh kommen 0,10 hinzu. Maschinenkosten von 0,50 pro Stunde ergeben weitere 2,00. Insgesamt kostet der Auftrag 5,10. Bei zwei Teilen auf der Platte sind das 2,55 pro Teil.

Öffne den [G-Code-Betrachter](../gcode-viewer/), um den vorbereiteten Druckauftrag und seine Druckbahnen zu prüfen.
