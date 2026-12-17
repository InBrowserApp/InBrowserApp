## Einen Button für deine Seite gestalten

Wähle einen Ausgangsstil und ändere den Buttontext und die Farben. Farbauswahl und sechsstellige Hex-Felder steuern dieselben Farben. Mit dem Innenabstand schaffst du Platz innerhalb des Rahmens. Zum Beispiel geben 12 px vertikaler und 24 px horizontaler Innenabstand dem Text an den Seiten doppelt so viel Platz wie oben und unten.

Bewege den Mauszeiger über die Vorschau oder wechsle auf einem Touchscreen zum Hover-Zustand. Drücke Tab, um den Button zu fokussieren und seinen Fokusring zu sehen. Die Vorschau löst keine Aktion aus.

## Beide Hintergrundfarben prüfen

Die beiden Verhältnisse vergleichen den Text mit dem Standard- und dem Hover-Hintergrund. Jedes Ergebnis verwendet den WCAG-AA-Grenzwert für normalen Text von mindestens 4,5 zu 1, auch bei größerer Schrift. Weiß auf #2563eb besteht, Weiß auf #93c5fd nicht.

Diese Prüfungen betreffen nur die Beschriftung. Prüfe auch den Rand und den Fokusring des Buttons gegen den Hintergrund deiner Seite. Vergleiche weitere Farbpaare mit dem [Farbkontrastprüfer](/de/tools/color-contrast-checker/).

## HTML und CSS verwenden

Füge das HTML dort ein, wo der Button erscheinen soll, und ergänze das CSS in deinem Stylesheet. Verwende in beiden denselben Klassennamen. Der Button erbt die Schriftfamilie der Seite, daher können sich Zeilenumbrüche ändern.

Das HTML verwendet `type="button"`, damit kein Formular abgesendet wird. Verbinde den Button mit einer eigenen Aktion oder verwende `type="submit"` zum Absenden eines Formulars. Für Navigation verwende einen Link mit `href` und derselben Klasse. Behalte die Regel `:focus-visible`, damit Tastaturnutzer sehen, wo sie sich befinden.
