## Runde die Ecken einer Karte oder eines Buttons ab

Beginne mit einer Vorlage und bewege einen Regler oder fokussiere ihn und nutze die Pfeiltasten. Löse die Verknüpfung, um Ecken einzeln zu bearbeiten. Die Vorschau verwendet denselben `border-radius`-Wert, den du kopierst. Füge die Deklaration in eine CSS-Regel für dein Element ein. Ein sichtbarer Rahmen ist optional.

Verwende `24px` für einen festen Radius. Für einen pillenförmigen Button verwende einen Pixelradius von mindestens der halben Buttonhöhe. Ist der Button breiter als hoch, verkleinert der Browser zu große Radien, bis die Enden Halbkreise bilden. Dagegen ergibt `50%` bei einem Rechteck eine Ellipse und bei einem Quadrat einen Kreis.

## So liest du die Kurzschreibweise von border-radius

Vier Werte verlaufen unabhängig von der Textrichtung im Uhrzeigersinn ab oben links. Der Generator kürzt wiederholte Werte, wenn möglich.

- `border-radius: 24px;` rundet alle vier Ecken gleich ab.
- `border-radius: 40px 0;` rundet oben links und unten rechts ab und lässt die anderen beiden Ecken rechtwinklig.
- `border-radius: 8px 16px 24px;` verwendet 16 Pixel für oben rechts und unten links.

## Wann wird ein Schrägstrich verwendet?

Trenne horizontale und vertikale Radien für elliptische Ecken. In `border-radius: 30% / 15%;` erstreckt sich jede Kurve über 30 % der Breite und 15 % der Höhe der Box. Auf beiden Seiten des Schrägstrichs gilt dieselbe Eckenreihenfolge. Beim Einheitenwechsel bleiben die Zahlen erhalten, ihre Bedeutung ändert sich.

Wenn sich zwei Kurven an einer Kante überlappen würden, verkleinert der Browser alle Radien um denselben Faktor. Prüfe die Form bei den tatsächlichen Abmessungen deines Elements, besonders bei Prozentwerten. Für dieselbe Karte nutze den [CSS-Box-Shadow-Generator](/de/tools/css-box-shadow-generator/) oder den [CSS-Verlaufsgenerator](/de/tools/css-gradient-generator/).
