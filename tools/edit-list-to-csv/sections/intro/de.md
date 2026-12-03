## Eine Clipliste für die Postproduktion erstellen

Wähle eine CMX-3600-EDL oder eine FCPXML-Datei aus Final Cut Pro. Wähle bei einer EDL die Bildrate des Projekts, aus dem sie exportiert wurde. Prüfe die Vorschau und etwaige übersprungene Einträge. Gib die Clipliste über **CSV herunterladen** an Farbkorrektur, Ton oder Produktion weiter. Die Datei wird in deinem Browser verarbeitet.

## In- und Out-Punkte lesen

Quell-In und Quell-Out zeigen, welcher Ausschnitt des Mediums verwendet wird. Timeline-In und Timeline-Out geben seine Position im Schnitt an. Der Out-Punkt liegt direkt nach dem letzten Frame. Die Dauer wird auf der Timeline gemessen. Die CSV übernimmt Timecodes und Bandnamen aus der EDL. Bei FCPXML zeigt sie Timecodes mit Frame-Angabe, wenn die Zeit auf einer Frame-Grenze der angegebenen Bildrate liegt. Die exakten Zeiten in Sekunden stehen zusätzlich in separaten Spalten.

## Welche Schnitte sind enthalten?

Bei CMX-3600-Ereignissen bleiben die Schnittcodes erhalten. Unterstützt werden Final-Cut-Pro-Projekte mit direkten Medienclips, einschließlich Clips, die mit unterstützten Medienclips oder Lücken verbunden sind. Zusammengesetzte Clips, Multicam-Clips, synchronisierte Clips und Clips mit geänderter Geschwindigkeit erscheinen unter den übersprungenen Einträgen, wenn sich ihre Medien und Zeiten nicht ermitteln lassen. Öffne bei einem FCPXML-Bundle die darin enthaltene XML-Datei. Verwende die Clipliste zusammen mit dem Originalprojekt, um die Übergabe zu prüfen.

[Adobe-Anleitung zum EDL-Export](https://helpx.adobe.com/uk/premiere/desktop/render-and-export/export-files/export-a-project-as-an-edl-file.html) · [Apple-Referenz zu FCPXML-Zeitangaben](https://developer.apple.com/documentation/professional-video-applications/timing-attributes)
