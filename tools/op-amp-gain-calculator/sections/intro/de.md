## Die Verstärkung eines Operationsverstärkers oder seinen Rückkopplungswiderstand berechnen

Wählen Sie einen invertierenden Verstärker, einen nichtinvertierenden Verstärker oder einen Spannungsfolger. Wählen Sie **Verstärkung mit Gegenkopplung**, um die Verstärkung aus zwei Widerständen zu berechnen, oder **Rückkopplungswiderstand**, um den passenden Widerstand für eine Zielverstärkung zu ermitteln. Das Schaltbild zeigt je nach Schaltung den Eingangswiderstand Rᵢₙ, den Referenzwiderstand Rg und den Rückkopplungswiderstand Rf. Beim Spannungsfolger ist der Ausgang direkt mit dem invertierenden Eingang verbunden. Die Verstärkung beträgt 1.

Ein invertierender Verstärker hat die vorzeichenbehaftete Verstärkung −Rf/Rᵢₙ. Ein nichtinvertierender Verstärker hat die Verstärkung 1 + Rf/Rg. Zum Beispiel ergeben ein Referenzwiderstand von 10 kΩ und ein Rückkopplungswiderstand von 90 kΩ eine nichtinvertierende Verstärkung von 10 V/V. Bei einer Referenzspannung von 0 V ergibt eine Eingangsspannung von 0,2 V damit eine ideale Ausgangsspannung von 2 V.

## Referenzspannung einstellen und Ausgangsspannungsbereich prüfen

Für die Widerstandsschaltungen gilt Vout = Vref + A × (Vin − Vref), wobei A die Verstärkung mit Vorzeichen ist. In der invertierenden Schaltung liegt Vref am nichtinvertierenden Eingang. In der nichtinvertierenden Schaltung ist Rg mit Vref verbunden. Stellen Sie die Referenz bei einer massebezogenen Schaltung auf 0 V oder geben Sie die vorgesehene Vorspannung ein.

Geben Sie die untere und obere Grenze der Ausgangsspannung für den vorgesehenen Baustein und die Last ein. Der Rechner zeigt die ideale Ausgangsspannung und begrenzt sie auf den eingegebenen Bereich. Beträgt die ideale Ausgangsspannung beispielsweise 6 V und die obere Grenze 4,5 V, zeigt der begrenzte Ausgang 4,5 V an. Entnehmen Sie den Ausgangsspannungsbereich für Ihre Versorgungsspannung und Last dem Datenblatt.

## Was das ideale Modell berücksichtigt

Der Rechner verwendet eine ideale Gegenkopplung über Widerstände und die von Ihnen eingestellten Ausgangsgrenzen. Der Rückkopplungswiderstand wird genau aus der Zielverstärkung berechnet, bevor der Wert für die Anzeige gerundet wird. Wenn Sie einen Normwert in der Nähe wählen, können Sie den Widerstandswert im Verstärkungsmodus eingeben und das Ergebnis prüfen. Prüfen Sie für den realen Baustein separat den Eingangs-Gleichtaktbereich, den Offset, die Bandbreite, die Anstiegsgeschwindigkeit und den Ausgangsstrom.
