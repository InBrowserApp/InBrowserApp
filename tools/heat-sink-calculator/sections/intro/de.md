## Welchen Kühlkörper brauche ich?

Mit dem maximal zulässigen Wärmewiderstand kannst du Kühlkörper für einen einzelnen Leistungshalbleiter unter konstanter Last vorauswählen. Je kleiner der Wert in °C/W ist, desto geringer ist der Temperaturanstieg bei gleichem Wärmestrom. In K/W ist der Zahlenwert gleich. Vergleiche die Angaben für die Luftströmung und Einbaulage, die du im Gerätegehäuse erwartest.

Gib die **als Wärme abgegebene Verlustleistung** ein. Die an die Last abgegebene Leistung zählt dabei nicht mit. Fallen an einem Linearregler beispielsweise 5 V bei 2 A ab, entstehen etwa 10 W Verlustleistung, wenn du den Eigenstrom des Reglers vernachlässigst. Bei einer ohmschen Last hilft der [Rechner zum ohmschen Gesetz](../ohms-law-calculator/) bei der Leistungsberechnung.

Verwende die höchste zu erwartende Lufttemperatur in der Nähe des Kühlkörpers. Wähle für die Auslegung einen Grenzwert unterhalb der absolut maximal zulässigen Sperrschichttemperatur. Entnimm dem Datenblatt **RθJC** für die Gehäusefläche, die am Kühlkörper anliegt. **RθCS** umfasst das Wärmeleitpad oder die Wärmeleitpaste und den Kontakt bei der Montage. Der Wärmewiderstand von der Sperrschicht zur Umgebung darf keinen dieser Werte ersetzen.

## Wie berechne ich den Wärmewiderstand des Kühlkörpers?

Der größte zulässige Wärmewiderstand vom Kühlkörper zur Umgebung ergibt sich aus `RθSA = (Tlimit − Ta) / P − RθJC − RθCS`. Bei 10 W, einer Umgebungstemperatur von 40 °C, einem Grenzwert von 100 °C für die Sperrschicht, 1,5 °C/W zwischen Sperrschicht und Gehäuse sowie 0,5 °C/W an der Kontaktstelle darf der Kühlkörper **höchstens 4 °C/W** haben. Der angezeigte Höchstwert wird bei Bedarf abgerundet.

Gib zum Prüfen der Temperaturen 3 °C/W für einen möglichen Kühlkörper ein. Ausgehend von 40 °C kommen 30 °C am Kühlkörper, 5 °C an der Kontaktstelle und 15 °C im Bauteil hinzu. Die Grundplatte des Kühlkörpers erreicht 70 °C, das Bauteilgehäuse 75 °C und die Sperrschicht 90 °C. Damit bleiben 10 °C Reserve.

## Wann gilt diese Schätzung?

Das Modell mit Wärmewiderständen in Reihe setzt voraus, dass fast die gesamte Wärme über das Bauteilgehäuse und den Kühlkörper abfließt. Es berücksichtigt weder einen nennenswerten Wärmefluss über die Leiterplatte noch gemeinsam genutzte Kühlkörper oder kurze Lastimpulse. Luftströmung, Anpressdruck und Verlustleistung können sich im Betrieb ändern. Prüfe die Temperaturen unter den ungünstigsten Betriebsbedingungen, bevor du dich auf die Schätzung verlässt.
