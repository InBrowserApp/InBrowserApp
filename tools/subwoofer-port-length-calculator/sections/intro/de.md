## Wie lang muss das Bassreflexrohr sein?

Bei **50 L** Nettovolumen, **35 Hz** Abstimmung und einem runden Rohr mit **10 cm Innendurchmesser** beträgt die geschätzte Länge **31,15 cm (12,26 in)**. Ein Ende schließt bündig mit der Schallwand ab, das andere liegt frei im Gehäuse. Bildet die Bohrung einen Teil des Rohrs, zählt die Plattendicke mit.

Gib Nettovolumen, Innendurchmesser und Anzahl gleicher Rohre ein. Das Ergebnis gilt für **jedes einzelne Rohr**. Wähle bei einer vorhandenen Box **Abstimmfrequenz** und gib die gemessene Länge eines Rohrs ein.

## Nettovolumen und Rohrquerschnitt

Berechne das [Leervolumen](../volume-calculator/) aus den Innenmaßen. Ziehe Chassis, Verstrebungen und die innen liegenden Rohrabschnitte samt Luft darin ab. Ändert sich mit der Rohrlänge das verdrängte Volumen, passe das Nettovolumen an und rechne erneut.

Zwei Rohre gleichen Durchmessers verdoppeln den Querschnitt. Bei gleichem Nettovolumen und gleicher Abstimmung müssen sie länger sein. Prüfe den Platz für die Rohre und den freien Luftstrom an den inneren Öffnungen.

## Formel und Endkorrektur

Für Bassreflexboxen gilt näherungsweise die Helmholtz-Formel `L = 23562.5 × N × D² / (V × f²) − k × D`. `L` und `D` sind Länge und Innendurchmesser in cm, `V` das Nettovolumen in Litern, `f` die Abstimmfrequenz in Hz und `N` die Rohranzahl. Der Gesamtquerschnitt beträgt `N × π × D² / 4`.

Die Luft vor den Öffnungen schwingt mit. `k × D` korrigiert die zusätzliche akustische Länge. Für ein bündiges und ein freies Ende gilt `k = 0.732`, für zwei freie `0.614` und für zwei bündige `0.850`. Bündig bedeutet hier in einer großen ebenen Platte, keine trichterförmige Aufweitung.

Schlitzports, starke Aufweitungen, nahe Wände und Strömungsgeschwindigkeit bleiben unberücksichtigt. Miss die Abstimmung vor dem endgültigen Einbau. Bei der Verkabelung hilft der [Subwoofer-Impedanzrechner](../subwoofer-wiring-calculator/).
