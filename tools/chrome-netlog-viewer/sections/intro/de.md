## Ein Chrome-NetLog exportieren

Öffnen Sie `chrome://net-export` in Chrome, wählen Sie **Start Logging to Disk** und reproduzieren Sie das Netzwerkproblem. Beenden Sie die Protokollierung, um die JSON-Datei fertigzustellen. Öffnen Sie diese Datei hier oder probieren Sie das Beispiel mit einem DNS-Fehler, einer abgelehnten Verbindung und einem HTTP-Fehler aus. Der Viewer liest den Export in Ihrem Browser.

## DNS-, Verbindungs- und Anfragefehler finden

Chrome ordnet zusammengehörige Ereignisse derselben Quelle zu. Filtern Sie **Quellen** nach **Anfragen**, **DNS** oder **Verbindungen** und suchen Sie nach einer URL, einem Host oder einem Fehlernamen. Aktivieren Sie **Nur Fehler**, um Quellen mit Chrome-Netzwerkfehlern oder HTTP-Antworten mit dem Status 4xx oder 5xx zu finden. Chrome-Fehlernamen stammen aus dem Export, sofern verfügbar.

## Die Ereignisse einer Quelle verfolgen

Öffnen Sie eine Quelle, um ihre Ereignisse in der Reihenfolge der Aufzeichnung zu lesen. Die Zeiten werden in Millisekunden seit Beginn des Protokolls angezeigt. Klappen Sie **Parameter** auf, um die aufgezeichneten Felder zu prüfen, oder folgen Sie einer zugehörigen Quelle, wenn Chrome eine Verknüpfung aufgezeichnet hat. Der Viewer akzeptiert vollständige NetLog-JSON-Exporte bis zu 100 MiB. Der Standard-Protokollierungsmodus von Chrome reicht für die meisten DNS- und Verbindungsprüfungen aus.
