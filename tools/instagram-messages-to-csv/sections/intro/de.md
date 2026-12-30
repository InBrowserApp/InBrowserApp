## Instagram-Nachrichten in CSV exportieren

Öffne in der Kontenübersicht **Deine Informationen und Berechtigungen** und fordere einen Export auf dein Gerät für das gewünschte Instagram-Profil an. Wähle Nachrichten, prüfe den Zeitraum und wähle **JSON**. Ein HTML-Download kann hier nicht konvertiert werden.

Öffne das ZIP oder entpacke es und wähle die nummerierten Dateien einer Unterhaltung zusammen. Suche nach einem Pfad wie `messages/inbox/alex_123/message_1.json`. Nimm `message_2.json` und spätere Teile mit, falls vorhanden. Vermeide überlappende Exporte, da Duplikate erhalten bleiben.

## Was enthält eine Zeile?

Eine Nachricht ergibt eine Zeile. Beispielsweise wird `timestamp_ms` mit `1704067200000` zu `2024-01-01T00:00:00.000Z`. Sortiere die UTC-Spalte zeitlich. Filtere nach Unterhaltung oder Quelldatei, um Chats mit gleichem Titel zu trennen.

Ein Foto kann eine leere Nachricht und einen Pfad in der Medienspalte haben. Geteilte Links und Medienpfade bleiben Text. Bewahre das Originalarchiv für die Dateien auf. Datensätze ohne brauchbaren Absender oder Zeitstempel werden getrennt gezählt. Gelöschte Nachrichten kann der Konverter nicht wiederherstellen.

## Vorschau vor dem Teilen prüfen

Manche Exporte speichern UTF-8-Bytes als Latin-1-Zeichen. Siehst du `cafÃ©` statt `café`, aktiviere die Textreparatur. Lasse sie aus, um Originalzeichenfolgen zu behalten. Die UTF-8-CSV setzt Felder in Anführungszeichen und stellt möglichen Tabellenformeln ein Apostroph voran.

Die Konvertierung läuft lokal. Entferne private Angaben vor dem Teilen mit dem [CSV-Spaltenredaktor](../csv-column-redactor/). Zum Vergleichen gefolgter Konten nutze den [Instagram-Follower-Vergleich](../instagram-followers-checker/).
