## DMARC-TXT-Eintrag erstellen

Gib die Domain ein, die in den Absenderadressen im From-Feld deiner E-Mails steht. Wähle eine Richtlinie und gib die Postfächer an, die Sammelberichte erhalten sollen. Der Generator aktualisiert den DNS-Eintrag bei jeder Änderung. Kopiere Namen und Wert getrennt in einen TXT-Eintrag bei deinem DNS-Anbieter. Für `example.com` lautet der vollständige Name `_dmarc.example.com`. Wenn dein Anbieter den Zonennamen anhängt, lass dieses Suffix weg. Der relative Name für `_dmarc.news.example.com` in der Zone `example.com` lautet beispielsweise `_dmarc.news`. Aktualisiere den vorhandenen Eintrag, falls bereits ein DMARC-Eintrag veröffentlicht ist.

## DMARC-Richtlinie wählen

Beginne mit `p=none`, wenn du herausfinden willst, welche Absender die DMARC-Prüfung bestehen. Sobald du eine Adresse für Sammelberichte angibst, ergänzt der Generator das Tag `rua`. Dieser Beispieleintrag fordert Berichte an, ohne Quarantäne oder Ablehnung anzufordern.

```text
v=DMARC1; p=none; rua=mailto:reports@example.com
```

Prüfe die Berichte und kontrolliere, ob legitime Absender die DMARC-Prüfung mit einem erfolgreichen SPF- oder DKIM-Domainabgleich bestehen. Mit `p=quarantine` bittest du empfangende Mailserver, Nachrichten bei fehlgeschlagener Prüfung als verdächtig zu behandeln. `p=reject` bittet darum, solche Nachrichten abzulehnen, und eignet sich meist für Domains mit streng kontrolliertem Versand. Verwende diese Richtlinie erst, wenn legitime E-Mails eine DKIM-Signatur tragen, deren Domain zur Absenderdomain passt. Empfangende Mailserver wenden ihre eigenen Zustellregeln an. In den erweiterten Einstellungen kannst du eine andere Richtlinie für Subdomains wählen oder eine exakte Übereinstimmung der Domains beim DKIM- oder SPF-Abgleich verlangen.

## Eintrag veröffentlichen und überprüfen

Speichere den TXT-Eintrag bei deinem DNS-Anbieter und frage den vollständigen Namen ab, sobald die Änderung im DNS verbreitet ist. Wenn dein Anbieter jede Zeichenfolge auf 255 Byte begrenzt, teile längere Werte in mehrere Zeichenfolgen in Anführungszeichen innerhalb desselben TXT-Eintrags auf. Liegt eine Adresse für Sammelberichte auf der Domain einer anderen Organisation, muss die empfangende Domain den Berichtsempfang gegebenenfalls autorisieren. Der Generator erstellt den Eintrag in deinem Browser. Veröffentlichung, DNS-Prüfung und Berichtsempfang laufen über deine DNS- und E-Mail-Anbieter. Weitere Informationen findest du in [RFC 9989 zur DMARC-Richtlinie](https://www.rfc-editor.org/rfc/rfc9989.html) und [RFC 9990 zu Sammelberichten](https://www.rfc-editor.org/rfc/rfc9990.html).
