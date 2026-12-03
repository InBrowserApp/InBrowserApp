## Netzwerkaktivität vor und nach einem Release vergleichen

Vergleiche zwei Exporte im Format HTTP Archive (HAR), um Änderungen beim Laden derselben Seite oder beim Ausführen derselben Aktion zu sehen. Finde zusätzliche Anfragen nach einer Bereitstellung, erkenne langsamere API-Aufrufe oder prüfe, ob eine neue Ressource das übertragene Datenvolumen erhöht hat. Beide Aufzeichnungen werden in deinem Browser gelesen.

## Zwei HAR-Dateien aufzeichnen

1. Öffne die Entwicklertools deines Browsers und wechsle zu **Netzwerk**. Leere die Anfrageliste und lade die Seite neu oder wiederhole die Aktion, die du messen möchtest.
2. Exportiere das Netzwerkprotokoll als HAR-Datei. Verwende in Chrome **HAR exportieren (bereinigt)**.
3. Wiederhole die Aufzeichnung nach der Änderung mit denselben Cache- und Drosselungseinstellungen. Lade die ursprüngliche Aufzeichnung unter **Vorher** und die neue unter **Nachher**.

## Den Vergleich auswerten

Anfragen werden anhand der HTTP-Methode und der vollständigen URL samt Abfragezeichenfolge zugeordnet. Kommt dieselbe Anfrage mehrmals vor, wird jeweils das erste Vorkommen mit dem ersten in der anderen Aufzeichnung verglichen, das zweite mit dem zweiten und so weiter. Ändert sich der Dateiname einer Ressource oder die Abfragezeichenfolge, erscheint die neue Anfrage als hinzugefügt und die alte als entfernt.

Jede Zeile zeigt die Dauer, die Übertragungsgröße der Antwort und den HTTP-Status vor und nach der Änderung. Steigt die Dauer von 120 ms auf 340 ms, zeigt das Tool +220 ms an. Sortiere nach **Größte Verlangsamung**, um die deutlichsten Verzögerungen zuerst zu sehen. **Größter Anstieg der Übertragungsgröße** zeigt zuerst die Antworten, deren übertragene Datenmenge am stärksten zugenommen hat. Ist die Übertragungsgröße aufgezeichnet, wird dieser Wert verwendet. Andernfalls wird sie aus der Größe der Antwort-Header und des Antwortinhalts berechnet. Ein Strich bedeutet, dass der Wert fehlt oder die Anfrage in der Aufzeichnung nicht vorkommt.

Einzelne Anfragen können sich zeitlich überschneiden. Vergleiche Aufzeichnungen desselben Ablaufs und wiederhole die Messung, wenn Cache, Netzwerkbedingungen oder Hintergrundverkehr den Unterschied erklären könnten.
