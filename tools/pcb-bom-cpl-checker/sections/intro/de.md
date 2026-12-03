## Dateien für die Leiterplattenbestückung vor der Bestellung prüfen

Öffne eine Leiterplatten-Stückliste (BOM) und die zugehörige Bestückungsdatei (CPL), auch Pick-and-Place- oder Positionsdatei genannt. Das Tool gleicht Bauteilkennzeichen wie `R1`, `C12` und `U3` ab. Es zeigt, welche Kennzeichen nur in einer der Dateien vorkommen, markiert doppelte Kennzeichen innerhalb derselben Datei und prüft, ob die Bestückungszeilen numerische X- und Y-Koordinaten enthalten.

Verwende Exporte derselben Leiterplattenrevision für genau die Bauteile, die bestückt werden sollen. Die Dateien werden lokal im Browser gelesen.

## Vergleichsergebnisse auswerten

- **Fehlt in der CPL** bedeutet, dass die Stückliste ein Bauteil enthält, zu dem keine Bestückungszeile gefunden wurde. Prüfe, ob der Footprint vom Positionsexport ausgeschlossen wurde oder sich das Bauteilkennzeichen geändert hat.
- **Fehlt in der BOM** bedeutet, dass zu einer Bestückungsposition kein Eintrag in der Stückliste vorhanden ist. Prüfe, ob beide Dateien aus derselben Entwurfsrevision und Bestückungsvariante stammen.
- **Doppeltes Bauteilkennzeichen** bedeutet, dass ein Kennzeichen in derselben Datei mehrfach vorkommt. Prüfe die angegebenen Zeilen. Die Wiederholung kann auch innerhalb einer Zeile mit mehreren Bauteilen in der Stückliste liegen.
- **X/Y fehlt oder ist ungültig** bedeutet, dass in einer Bestückungszeile eine Koordinate leer oder nicht lesbar ist. Null und negative Koordinaten sind gültig, wenn sie sich auf den Bestückungsnullpunkt der Leiterplatte beziehen.

Ein Testpunkt, eine Passermarke oder ein als DNP (nicht bestücken) markiertes Bauteil kann absichtlich nur in einer Datei stehen. Prüfe anhand des Ergebnisses, welche Abweichungen du korrigieren musst. Kontrolliere Drehwinkel, Leiterplattenseite und Teilenummern im Leiterplatteneditor oder beim Bestückungsdienstleister.

## Stückliste und Bestückungspositionen exportieren

Wähle CSV-, TSV- oder XLSX-Dateien. Für die CPL kannst du auch eine KiCad-Positionsdatei im Textformat verwenden. Typische Spaltenüberschriften für Bauteilkennzeichen sind `Designator`, `Reference` und `Ref`. Positionskoordinaten stehen zum Beispiel unter `Mid X` / `Mid Y` oder `PosX` / `PosY`. Bei XLSX-Dateien verwendet das Tool das erste Tabellenblatt mit den erforderlichen Spalten.

Eine Stücklistenzelle wie `R1, R2, R3` zählt als drei Bauteilkennzeichen. Verwende für die Bestückungstabelle genau ein Bauteilkennzeichen je Zeile. Probiere die Beispieldateien aus, um zu sehen, wie eine Stückliste mit gruppierten Bauteilen, eine doppelte Bestückungsposition und eine fehlende Koordinate im Ergebnis erscheinen.

[JLCPCB-Anforderungen an Bestückungsdateien](https://jlcpcb.com/help/article/pick-place-file-for-pcb-assembly) · [Exportdokumentation des KiCad-Leiterplatteneditors](https://docs.kicad.org/9.0/en/pcbnew/pcbnew.html)
