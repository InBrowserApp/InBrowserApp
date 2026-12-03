## Leiterplattendaten vor der Bestellung prüfen

Öffne die ZIP-Datei, die du an den Leiterplattenhersteller schicken möchtest, oder wähle die einzelnen Gerber- und Excellon-Dateien gemeinsam aus. Der Online-Gerber-Betrachter legt die Dateien mit ihren exportierten Koordinaten übereinander. Lass die Leiterplattenkontur sichtbar und blende Kupfer, Lötstoppmaske, Bestückungsdruck und Bohrungen ein oder aus, um ihre Ausrichtung zu prüfen. Mit **Alles einpassen** siehst du die gesamte Zeichnung. Vergrößere und verschiebe anschließend die Ansicht, um ein Lötpad oder eine Befestigungsbohrung genauer zu prüfen.

## Was die Lagen zusammen zeigen

- **Leiterplattenkontur** zeigt die vorgesehene Schnittlinie um die Platine. Vergleiche Breite und Höhe mit dem Entwurf und prüfe Aussparungen innerhalb der Kontur.
- **Kupfer und Lötstoppmaske** zeigen die Kupferstrukturen und Öffnungen in der Maske. Blende beide Lagen derselben Seite ein, um die freiliegenden Pads zu prüfen.
- **Bestückungsdruck** zeigt Markierungen wie Bauteilkennzeichen und Polaritätssymbole. Vergleiche ihn mit der Lötstoppmaske, um Aufdrucke über freiliegenden Pads zu erkennen.
- **Excellon-Bohrdateien** zeigen die Positionen von Bohrungen und Langlöchern. Prüfe, ob die Durchkontaktierungen auf ihren Pads liegen und die Befestigungsbohrungen an der vorgesehenen Stelle sitzen. Mit **Ansicht spiegeln** kannst du die andere Seite betrachten, ohne die Lagen gegeneinander zu verschieben.

Probiere die Beispielplatine aus, um zu sehen, wie sich Bohrmarkierungen, Kupfer und Kontur überlagern. Danach kannst du deine eigenen Dateien öffnen.

## Gerber- und Bohrdateien mit demselben Ursprung exportieren

Verwende Extended Gerber (RS-274X oder X2) für die Lagen und Excellon für die Bohrdaten. Wähle beim Export beider Dateisätze aus deinem Leiterplatteneditor denselben Ursprung. Wenn die Bohrungen versetzt erscheinen oder der Maßstab abweicht, prüfe den Exportursprung, die Einheiten und das Koordinatenformat. Öffne danach die aktualisierten Dateien. Dezimalkoordinaten in Excellon sind eindeutig, auch wenn im Dateikopf kein Format mit fester Stellenzahl angegeben ist.

Mit dieser Vorschau kannst du die exportierten Lagen visuell prüfen. Führe die Entwurfsregelprüfung im Leiterplatteneditor aus und nutze die Prüfungen des Herstellers für dessen Fertigungsvorgaben.

[Ablauf im KiCad-Gerber-Betrachter](https://docs.kicad.org/9.0/en/gerbview/gerbview.html) · [Ucamco-Dokumentation zum Gerber-Format](https://www.ucamco.com/en/gerber)
