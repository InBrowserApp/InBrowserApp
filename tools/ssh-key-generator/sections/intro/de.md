## Was ist ein SSH-Schlüsselpaar?

Ein SSH-Schlüsselpaar besteht aus einem öffentlichen und einem privaten Schlüssel, mit denen du dich bei Servern, Git-Hosts, Deployment-Systemen und anderen SSH-basierten Diensten authentifizierst. Der öffentliche Schlüssel kann geteilt werden. Der private Schlüssel muss geheim bleiben.

Dieser Generator erstellt Schlüssel für Ed25519, RSA, ECDSA und ML-DSA-44 + Ed25519 im OpenSSH-Format vollständig in deinem Browser. Er zeigt auch den SHA-256-Fingerabdruck an, also den kompakten Wert, den OpenSSH beim Prüfen eines Schlüssels üblicherweise anzeigt.

## Wann du dieses Tool verwenden solltest

- Erstelle einen Entwicklungsschlüssel für einen Testserver, ein Git-Remote, einen Container oder eine temporäre Laborumgebung.
- Erzeuge einen Ed25519-Schlüssel, wenn du einen modernen, kompakten Standard für neuen SSH-Zugriff brauchst.
- Erzeuge einen RSA-Schlüssel, wenn ein älterer Dienst Ed25519 nicht unterstützt.
- Kopiere einen öffentlichen Schlüssel nach `authorized_keys` und behalte den privaten Schlüssel auf deinem Gerät.

## So wählst du einen Algorithmus aus

Ed25519 ist für die meisten neuen SSH-Schlüssel die beste Voreinstellung, weil es klein, schnell und von aktuellen OpenSSH-Versionen breit unterstützt wird. RSA ist nützlich für Kompatibilität mit älteren Appliances, Legacy-Git-Servern oder Richtlinien, die weiterhin RSA-Schlüssel erwarten.

Für RSA sind 4096 Bit eine konservative Voreinstellung. Kleinere 2048-Bit-Schlüssel sind schneller und weiterhin verbreitet, aber viele Teams bevorzugen für neue langlebige Schlüssel inzwischen 3072 oder 4096 Bit.

Für ECDSA kannst du zwischen P-256, P-384 und P-521 wählen. Wähle eine Kurve, die dein Zielsystem unterstützt.

ML-DSA-44 + Ed25519 ist ein hybrides Post-Quanten-Signaturverfahren für die SSH-Authentifizierung. Der erzeugte Schlüssel vom Typ `ssh-mldsa44-ed25519` nutzt das Format, das seit [OpenSSH 10.6](https://www.openssh.org/txt/release-10.6) standardmäßig aktiviert ist. Prüfe, ob dein Client und Server dieses Format unterstützen. Einen Post-Quanten-Schlüsselaustausch wie `mlkem768x25519-sha256` handeln Client und Server unabhängig von deinem Anmeldeschlüssel aus.

Für FIDO2-Schlüssel schließt du deinen Sicherheitsschlüssel an und führst lokal `ssh-keygen -t ed25519-sk` aus. Falls dein Authenticator ECDSA benötigt, verwende `ssh-keygen -t ecdsa-sk`. Für die Anmeldung brauchst du den Authenticator.

## Was du beachten solltest

- Die Verschlüsselung des privaten Schlüssels ist standardmäßig aktiviert. Verwende für einen persönlichen Schlüssel eine lange, einzigartige Passphrase. Für die Automatisierung oder den vorübergehenden Einsatz kannst du die Verschlüsselung deaktivieren.
- Speichere den privaten Schlüssel mit restriktiven Berechtigungen, zum Beispiel `chmod 600 <key-file>`.
- Füge private Schlüssel nicht in Tickets, Chats, Logs oder unbekannte Webseiten ein.
- Wechsle Schlüssel aus, wenn ein Laptop, ein CI-Secret oder ein Backup mit dem privaten Schlüssel möglicherweise offengelegt wurde.
