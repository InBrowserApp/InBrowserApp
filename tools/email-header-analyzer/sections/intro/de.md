## Original-Kopfzeilen der E-Mail kopieren

Öffne den Quelltext der Nachricht und kopiere alle Kopfzeilen, oder öffne eine gespeicherte EML-Datei. Wähle in Gmail im Menü Mehr der Nachricht **Original anzeigen**. In Outlook findest du die Internetkopfzeilen in den Nachrichtendetails. Das Tool verarbeitet den Kopfzeilenabschnitt lokal in deinem Browser. Sieh dir die Anleitungen für [Gmail](https://support.google.com/mail/answer/29436?hl=en) und [Outlook](https://support.microsoft.com/en-us/outlook/view-internet-message-headers-in-outlook) an.

## Den SMTP-Zustellweg lesen

Wenn Mailserver eine Nachricht annehmen, fügen sie oben eine `Received`-Kopfzeile hinzu. Der Zeitverlauf kehrt die Reihenfolge dieser Felder um, sodass die älteste erfasste Station zuerst erscheint. Für jede Station siehst du den sendenden und den empfangenden Server, das Protokoll, sofern angegeben, und die erfasste Zeit in UTC. Öffne **Received-Kopfzeile**, um die ausgewerteten Angaben mit dem ursprünglichen Feld zu vergleichen. Siehe [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.4) und [RFC 5322](https://www.rfc-editor.org/rfc/rfc5322.html).

## Verzögerungen zwischen Stationen einordnen

Die Verzögerung ist die Differenz zwischen zwei aufeinanderfolgenden Zeitstempeln. Im Beispiel erfassen das sendende und das empfangende Relay die Nachricht im Abstand von 42 Sekunden. Fehlt ein Zeitstempel, bleibt die Zeitdifferenz offen. Liegt ein Zeitstempel vor dem der vorherigen Station, prüfe, ob die Serveruhren voneinander abweichen. Die Kopfzeilen zeigen den in dieser Kopie der Nachricht erfassten Weg. Prüfe in den Protokollen deines E-Mail-Anbieters, wo eine Verzögerung aufgetreten ist oder ob die Nachricht einen Posteingang erreicht hat.
