## Zwischen px, rem und em umrechnen

Bearbeiten Sie eines der drei Felder, um die beiden anderen Werte umzurechnen. Passen Sie die Referenzschriftgrößen an Ihr Stylesheet an. Wenn Sie eine Referenzschriftgröße ändern, bleibt der zuletzt bearbeitete Wert gleich. Mit der Schaltfläche neben einem Ergebnis kopieren Sie einen CSS-Längenwert wie `1.5rem`.

## Für rem die Root-Schriftgröße verwenden

In den meisten CSS-Deklarationen bezieht sich `rem` auf die Schriftgröße des Wurzelelements, normalerweise `html`. Bei einer Root-Schriftgröße von `16px` entspricht `1rem` genau `16px`, und `24px` entsprechen `1.5rem`. Geben Sie im Root-Feld die berechnete Schriftgröße des Wurzelelements Ihrer Seite ein.

## Die passende Schriftgröße für em wählen

Wenn Sie `font-size` in `em` angeben, verwenden Sie die geerbte Schriftgröße als Referenz. Bei Eigenschaften wie `padding` oder `margin` gilt die berechnete Schriftgröße des Elements selbst. Bei einer Referenzschriftgröße von `20px` entsprechen `1.2em` genau `24px`. Die Referenzschriftgrößen für em und rem können im selben Layout unterschiedlich sein.

## Die Umrechnungsformel prüfen

Teilen Sie einen Pixelwert durch die passende Referenzschriftgröße, um ihn umzurechnen. Multiplizieren Sie mit derselben Referenzschriftgröße, um wieder Pixel zu erhalten. So werden aus `24px` bei einer Root-Schriftgröße von `16px` genau `1.5rem` und bei einer em-Referenz von `20px` genau `1.2em`. Die Einheit `px` steht hier für CSS-Pixel. Dezimalwerte und Vorzeichen sind möglich, sofern die jeweilige CSS-Eigenschaft sie zulässt.
