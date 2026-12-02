## Eine digitale Logikschaltung aufbauen und testen

Mit diesem Online-Simulator für Logikgatter bauen Sie aus Eingangsschaltern, Gattern und Ausgangsanzeigen eine kombinatorische Schaltung auf. Der Simulator läuft im Browser und zeigt das Ergebnis an, sobald Sie einen Eingang oder eine Verbindung ändern.

1. Öffnen Sie ein Beispiel oder wählen Sie **Leere Schaltung**. Über die Bauteilauswahl können Sie Eingangsschalter, Ausgangsanzeigen oder Gatter hinzufügen.
2. Wählen Sie rechts an einem Bauteil einen Ausgangsanschluss und dann links an einem anderen Bauteil einen Eingangsanschluss. Ein Ausgang kann mit mehreren Eingängen verbunden werden. Wenn Sie einen bereits belegten Eingang mit einer neuen Quelle verbinden, wird die bisherige Verbindung ersetzt.
3. Schalten Sie die Eingänge zwischen `0` und `1` um. Die Werte in der Schaltung ändern sich sofort. Um eine Verbindung zu entfernen, wählen Sie den verbundenen Eingangsanschluss und dann **Trennen**. Mit **Rückgängig** stellen Sie eine frühere Anordnung oder Verbindung wieder her.

## Halbaddierer und Volladdierer ausprobieren

Ein Halbaddierer addiert zwei Bits, `A` und `B`. Ein XOR-Gatter liefert das Summenbit `S`, ein AND-Gatter das Übertragsbit `C`. Im Standardbeispiel gilt anfangs `A = 0` und `B = 1`. Daher sind `S = 1` und `C = 0`. Setzen Sie beide Eingänge auf `1`, um das Binärergebnis `10` zu sehen. Das Summenbit wird `0` und der Übertrag wird `1`.

Ein Volladdierer berücksichtigt mit dem eingehenden Übertrag `Cin` einen dritten Eingang. Wählen Sie **Volladdierer**, um zu sehen, wie zwei XOR-Gatter, zwei AND-Gatter und ein OR-Gatter aus den drei Eingängen `S` und `Cout` bilden. Wenn Sie alle drei Eingänge auf `1` setzen, sind sowohl das Summenbit als auch der ausgehende Übertrag `1`.

## Was bedeuten die Gatter und Signale?

- **AND** gibt `1` aus, wenn beide Eingänge auf High liegen. **OR** gibt `1` aus, wenn mindestens ein Eingang auf High liegt.
- **XOR** gibt `1` aus, wenn die beiden Eingangswerte verschieden sind. **XNOR** gibt `1` aus, wenn sie gleich sind.
- **NOT** kehrt den Wert seines einzigen Eingangs um. **NAND** invertiert AND, **NOR** invertiert OR.

Ein Strich (`–`) steht für ein unbekanntes Signal. Prüfen Sie, ob ein vorgeschalteter Eingang unbelegt ist. Manche Gatter können ihr Ergebnis schon aus einem Eingang bestimmen, etwa AND bei einem Eingangswert von `0`. Der Simulator wertet kombinatorische Schaltungen aus und gibt Signaländerungen sofort weiter. Rückkopplungen sind gesperrt, weil ihr Ergebnis vom vorherigen Zustand abhängen kann.
