## PDF-Beschnitt und Endformat vor dem Druck prüfen

Öffne ein Druck-PDF und lege den Mindestbeschnitt nach den Vorgaben deiner Druckerei fest. Das Tool prüft alle vier Seiten jeder Seite und vergleicht Breite und Höhe des Endformats mit der ersten Seite, deren Rahmen messbar sind. Aktiviere **Zu prüfende Seiten anzeigen**, um abweichende Formate, nicht definierte Druckrahmen oder Seitenränder unter dem Mindestwert zu finden. Wähle eine Seite aus, um ihre Maße und ein Rahmendiagramm zu sehen. Das PDF bleibt in deinem Browser.

## Was die PDF-Seitenrahmen bedeuten

Die **TrimBox** kennzeichnet den vorgesehenen Schnitt und legt das Endformat fest. Die **BleedBox** markiert die äußere Grenze des Beschnittbereichs. Die **MediaBox** umfasst die gesamte PDF-Seite; sie kann Schnittmarken und Platz außerhalb des Beschnitts enthalten. Die **CropBox** legt den Bereich fest, der normalerweise im PDF-Betrachter angezeigt wird. Fehlt die TrimBox oder BleedBox, verwendet das PDF standardmäßig die CropBox oder, falls auch diese fehlt, die MediaBox. Der Prüfer kennzeichnet diese Standardwerte, damit ausdrücklich exportierte Angaben erkennbar bleiben.

## Beschnitt an jeder Kante ablesen

Eine A4-TrimBox von 210 × 297 mm mittig in einer BleedBox von 216 × 303 mm ergibt 3 mm Beschnitt an jeder Seite. Verschiebt man einen der Rahmen, ändern sich die einzelnen Abstände auch dann, wenn die Rahmengrößen gleich bleiben. Vergleiche die Maße jeder Seite mit den Vorgaben der Druckerei. Das Diagramm zeigt die Geometrie der Rahmen. Öffne das PDF selbst und prüfe, ob Hintergründe oder Bilder überall dort in den Beschnitt reichen, wo das Motiv bis zum Rand gedruckt werden soll.

Wenn eine Seite angepasst werden muss, ändere Dokumentgröße oder Beschnitteinstellungen in der Quelldatei, exportiere sie erneut mit den Druckrahmen und prüfe das neue PDF.

[Adobe Acrobat: Druckproduktionswerkzeuge](https://helpx.adobe.com/acrobat/using/print-production-tools-overview-acrobat.html)
