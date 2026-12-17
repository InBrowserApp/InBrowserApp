## Kapitalwert berechnen

Gib die heutige Auszahlung als positiven Betrag ein. Falls zu Beginn keine Kosten anfallen, trage 0 ein. Füge die Netto-Cashflows in zeitlicher Reihenfolge ein, einen pro Zeile. Jede Zahlung erfolgt am Ende einer gleich langen Periode. Gib Auszahlungen mit Minuszeichen ein und trage für Perioden ohne Zahlungen jeweils eine `0` ein. Verwende durchgehend dieselbe Währung.

Der Kalkulationszins muss zur Periodenlänge passen. Verwende für jährliche Zahlungen den Jahreszins und für monatliche Zahlungen den Monatszins. Steht jede Zeile für ein Jahr, gib für 10 % Jahreszins `10` ein.

## Formel und Beispiel für den Kapitalwert (NPV)

Teile jeden künftigen Cashflow durch `(1 + r)^t`. Dabei ist `r` der Kalkulationszins als Dezimalzahl und `t` die Periodennummer. Addiere die Barwerte und ziehe die Anfangsinvestition ab. Der Betrag in Periode 0 wird nicht abgezinst. Der Rechner zeigt Beträge mit zwei Nachkommastellen an und bildet die Summe aus den ungerundeten Werten.

Eine Maschine kostet heute 10.000 und bringt in den nächsten drei Jahren jeweils 3.000, 4.200 und 6.800 ein. Bei 10 % beträgt der heutige Wert dieser Zahlungen 11.307,29. Nach Abzug des Kaufpreises ergibt sich ein Kapitalwert von **1.307,29**. In der deutschen Excel-Version lautet die Formel `=NBW(10%;3000;4200;6800)-10000`. Ziehe den Kaufpreis außerhalb der Funktion NBW ab.

## Was bedeutet das Ergebnis?

Ein positiver Kapitalwert bedeutet, dass der Barwert der erwarteten Cashflows beim gewählten Zinssatz die Anfangsinvestition übersteigt. Bei einem negativen Kapitalwert reicht er dafür nicht aus. Probiere einen höheren Zinssatz oder niedrigere Einnahmen aus, um zu prüfen, wie stark sich deine Annahmen auf das Ergebnis auswirken.

Für unregelmäßige Zahlungstermine eignet sich die Excel-Funktion XKAPITALWERT. Mit dem [Zinseszinsrechner](/de/tools/compound-interest-calculator/) kannst du abschätzen, wie dein Guthaben bei regelmäßigen Einzahlungen wächst.
