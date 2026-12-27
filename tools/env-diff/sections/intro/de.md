## Zwei .env-Dateien vergleichen

Wähle lokale Dateien oder füge deren Inhalt in die beiden Felder ein. Verwende `.env.example` als A und die zu prüfende Datei als B. **Nur in A** zeigt in B fehlende Variablen. **Nur in B** zeigt zusätzliche Schlüssel, die du dokumentieren möchtest. Tausche die Dateien für die umgekehrte Sicht.

Enthält A beispielsweise `PORT=3000` und `LOG_LEVEL=info`, während B `PORT=8080` und `DEBUG=false` enthält, zeigt der Bericht `LOG_LEVEL` nur in A, `DEBUG` nur in B und `PORT` unter unterschiedlichen Werten. Eine leere Zuweisung wie `TOKEN=` zählt als definierte Variable.

## Was zählt als Unterschied?

Namen unterscheiden Groß- und Kleinschreibung. Reihenfolge, Kommentare und gleichwertige Anführungszeichen ändern das Ergebnis nicht. Der Parser akzeptiert ein optionales Präfix `export` und mehrzeilige Werte in Anführungszeichen. Namen verwenden Buchstaben (A–Z, a–z), Ziffern (0–9) und Unterstriche und beginnen mit einem Buchstaben oder Unterstrich. Setze einen Wert mit wörtlichem `#` in Anführungszeichen. Bei doppeltem Namen gilt die letzte Zuweisung. Korrigiere ungültige Zeilen im Editor und lade die Datei erneut.

Der Vergleich verwendet Zeichenfolgen, daher unterscheidet sich `001` von `1`. Verweise wie `${HOST}` bleiben wörtlich. Es werden keine Shell-Befehle ausgeführt. Prüfe die Regeln deines eigenen Loaders für Expansion und Escape-Zeichen. Der [.env-Konverter](/de/tools/env-converter/) verwendet denselben Parser für JSON und YAML.

## Einen Konfigurationsbericht teilen

Das Werkzeug liest beide Eingaben im Browser. Werte sind verborgen und fehlen im kopierten Bericht. Auch Variablennamen können interne Dienste verraten, daher prüfe den Bericht vor dem Teilen. Leere die Eingaben nach Abschluss. Für einen zeilenweisen Vergleich nicht vertraulicher Dateien mit Kommentaren und Formatierung nutze [Textvergleich](/de/tools/text-diff/).
