## Feste Zeilenumbrüche nach Zeichenanzahl einfügen

Füge unformatierten Text ein und lege die Zeichen pro Zeile fest. Die **festen Zeilenumbrüche** bleiben beim Kopieren und beim Download als UTF-8-Datei erhalten. Auf schmalen Bildschirmen kannst du die Vorschau horizontal scrollen. So entspricht jede sichtbare Zeile einer Ausgabezeile.

Für den Hauptteil einer Git-Commit-Nachricht sind 72 Zeichen üblich, für eine reine Textmail 78 und für eine README-Datei 80. Das sind Richtwerte. Gezählt werden sichtbare Zeichen (Graphemcluster). Ein Buchstabe mit Akzent oder ein Familien-Emoji kann trotz mehrerer Codepunkte als ein Zeichen zählen. Breite Zeichen belegen im Terminal mitunter zwei Spalten.

## Wo wird der Text umgebrochen?

Bei einer Grenze von 9 Zeichen wird `one two three` auf zwei Zeilen verteilt. In der ersten steht `one two`, in der zweiten `three`. Der Umbruch erfolgt bevorzugt an Leerzeichen oder Tabulatoren. An den Zeilenenden und -anfängen entfallen sie, innerhalb einer Zeile werden mehrere zu einem Leerzeichen. Das kann Einrückungen verändern. Für Quellcode und ausgerichtete Tabellen ist das Werkzeug daher ungeeignet.

Vorhandene Umbrüche bleiben standardmäßig erhalten. Bei Text aus einer PDF-Datei kannst du die Zeilen innerhalb eines Absatzes vor dem Umbruch verbinden. Ein einzelner Umbruch wird zum Leerzeichen, Leerzeilen zwischen Absätzen bleiben bestehen.

Deaktiviere das Aufteilen langer Wörter, um eine lange URL oder Kennung in einer eigenen Zeile zu behalten. Diese kann die Grenze überschreiten. Möchtest du nur [Zeilenumbrüche entfernen](../remove-line-breaks/), nutze das entsprechende Werkzeug. Zum Versenden einer langen Nachricht in Teilen kannst du den [Text aufteilen](../text-splitter/).
