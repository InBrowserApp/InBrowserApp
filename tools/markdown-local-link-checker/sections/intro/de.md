## So prüfst du Markdown-Links in einem Ordner

Wähle den Repository- oder Dokumentationsordner aus, in dem die Markdown-Dateien und die verlinkten Inhalte liegen. Das Tool prüft Markdown-Links und Bilder, darunter Referenzlinks und Links auf Überschriften in derselben Datei. Öffne bei jedem Problem die angegebene Quelldatei, um den Link zu finden und zu korrigieren. Das Tool liest die ausgewählten Dateien im Browser.

## So funktionieren relative Pfade und Überschriftenlinks

Ein Link wie `../images/logo.png` wird relativ zur Markdown-Datei aufgelöst, in der er steht. Pfade mit einem führenden / werden gemäß den GitHub-Regeln für Repository-Links relativ zum ausgewählten Ordner aufgelöst. Bei Markdown-Zielen prüft das Tool Überschriftenanker im GitHub-Stil, einschließlich der Zusätze für wiederholte Überschriften. Externe URLs werden übersprungen. Bei anderen Dateitypen wird geprüft, ob die Zieldatei existiert.

## So reparierst du defekte Markdown-Links

Prüfe die Schreibweise und Groß- und Kleinschreibung der Datei- und Ordnernamen. Verwende `%20` für Leerzeichen im Linkziel. Fehlt eine Überschrift, vergleiche den Teil nach `#` mit der Überschrift in der Markdown-Zieldatei. Liegt ein Linkziel außerhalb des ausgewählten Ordners, wähle das Projektverzeichnis aus, das das Ziel enthält, und prüfe erneut.
