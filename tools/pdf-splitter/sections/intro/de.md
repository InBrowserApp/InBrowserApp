## PDF in Kapitel aufteilen oder ausgewählte Seiten extrahieren

Öffne eine PDF und wähle **Nach Lesezeichen aufteilen**, um ein Handbuch, einen Bericht oder ein Buch mit Lesezeichen in separate Kapiteldateien aufzuteilen. Um nur einige Seiten zu behalten, nutze **Seitenbereiche** oder das Seitenraster. Beide Methoden laufen lokal in deinem Browser.

## PDF nach Lesezeichen aufteilen

1. Wähle **Nach Lesezeichen aufteilen**. Beginne mit Ebene 1 für die Hauptkapitel. Bei verschachtelten Lesezeichen umfasst Ebene 2 sowohl Kapitel als auch Unterkapitel.
2. Prüfe Dateinamen und Seitenbereiche. Jede Datei endet unmittelbar vor Beginn des nächsten Kapitels. Zahlen am Anfang der Dateinamen halten die Dateien in Seitenreihenfolge, auch bei gleichen Titeln.
3. Wähle **ZIP erstellen** und dann **ZIP herunterladen**, um die einzelnen PDFs zu speichern.

Hat ein 20-seitiger Bericht beispielsweise Kapitel-Lesezeichen auf den Seiten 3, 8 und 15, enthält das ZIP den Vorspann auf den Seiten 1–2 und drei Kapitel auf den Seiten 3–7, 8–14 und 15–20. Lesezeichen auf derselben Seite erzeugen nur eine Teilung. Ein Lesezeichen in der Seitenmitte beginnt das Kapitel am Anfang dieser Seite.

Direkte Links zu Seiten außerhalb der jeweiligen Ausgabedatei werden beim Kopieren der Seiten entfernt. Ein gedrucktes Inhaltsverzeichnis muss keine PDF-Lesezeichen enthalten. Externe Links und Lesezeichen ohne Seitenziel werden übersprungen. Für eigene Kapitelanfänge füge Lesezeichen im [PDF-Lesezeichen-Editor](../pdf-bookmark-editor/) hinzu oder gib die Bereiche selbst ein.

## So funktionieren Seitenbereiche

Verwende durch Kommas getrennte Seitenzahlen und inklusive Bereiche.
`1-3,5,8-10` wählt die Seiten 1, 2, 3, 5, 8, 9 und 10 aus. Eine Seite darf im
Ausdruck nur einmal vorkommen, und absteigende Bereiche wie `7-4` werden
abgelehnt, damit die Ausgabereihenfolge klar und vorhersehbar bleibt.

Bei einer einzelnen Ausgabe-PDF werden die ausgewählten Seiten in der durch den
Bereichsausdruck vorgegebenen Reihenfolge in ein neues Dokument kopiert. Bei
mehreren Ausgabe-PDFs hält "eine Datei pro Bereich" jedes eingegebene Segment
zusammen, während "eine Datei pro Seite" für jede ausgewählte Seite eine eigene
PDF erstellt.

## Datenschutzhinweise

Die PDF wird lokal im Browser verarbeitet und von diesem Tool nicht
hochgeladen. Erstellte Download-Links sind temporäre Object-URLs, die nur im
aktuellen Tab existieren. Prüfe die Ergebnisdateien vor dem Teilen, weil
kopierte Seiten weiterhin eingebettete Metadaten, Anmerkungen, Formularwerte
oder versteckte Inhalte aus dem Originaldokument enthalten können.

## Einschränkungen

Verschlüsselte, passwortgeschützte oder beschädigte PDFs lassen sich
möglicherweise nicht in der browserseitigen PDF-Bibliothek öffnen. Dieser
Splitter kopiert Seiten in neue PDFs, ist aber kein visuelles
Schwärzungswerkzeug und garantiert nicht, dass alle Dokumentmetadaten entfernt
werden. Für rechtliche Schwärzungen, Reparaturen der Barrierefreiheit oder
erweiterte Optimierung nach dem Aufteilen einen spezialisierten PDF-Editor
verwenden.
