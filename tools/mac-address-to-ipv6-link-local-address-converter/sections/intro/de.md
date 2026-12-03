## Was ist eine IPv6-Link-Local-Adresse?

Geräte im selben Netzwerksegment verwenden IPv6-Link-Local-Adressen etwa für die Nachbarschaftserkennung. Diese Adressen gehören zum Bereich `fe80::/10`. Der zugehörige Datenverkehr bleibt auf das lokale Segment beschränkt. Der Konverter leitet aus einer 48-Bit-MAC-Adresse eine mögliche Link-Local-Adresse nach dem Verfahren für modifiziertes EUI-64 aus [RFC 4291](https://www.rfc-editor.org/rfc/rfc4291.html#appendix-A) ab.

### Wann es hilfreich ist

Wählen Sie **Einzeladresse**, um eine Zuordnung zu prüfen, oder **Stapel**, um eine Geräteliste zu konvertieren und die Ergebnisse in eine Tabellenkalkulation zu übernehmen. Welche Adresse ein Gerät tatsächlich verwendet, sehen Sie in seinen Netzwerkeinstellungen. Es kann eine manuell vergebene Adresse oder eine anders erzeugte Schnittstellenkennung verwenden, etwa nach [RFC 8064](https://www.rfc-editor.org/rfc/rfc8064.html).

### So funktioniert das EUI-64-Mapping

1. Normalisieren Sie die MAC-Adresse auf 48 Bit.
2. Kehren Sie das `U/L bit` im ersten Byte um.
3. Fügen Sie in der Mitte `ff:fe` ein, um eine 64-Bit-Schnittstellenkennung zu erzeugen.
4. Setzen Sie die Schnittstellenkennung hinter `fe80::`. So entsteht die Link-Local-Adresse.

### Unterstützte Eingabeformate

- `00:11:22:33:44:55`
- `00-11-22-33-44-55`
- `0011.2233.4455`
- `001122334455`

### Stapelkonvertierung und CSV-Export

Wählen Sie **Stapel** und fügen Sie eine MAC-Adresse pro Zeile ein. Aus `00:11:22:33:44:55` wird zum Beispiel `fe80::211:22ff:fe33:4455` und aus `AA-BB-CC-DD-EE-FF` wird `fe80::a8bb:ccff:fedd:eeff`. Sie können die unterstützten MAC-Adressformate in derselben Liste mischen.

Jedes Ergebnis behält die ursprüngliche Zeilennummer und MAC-Adresse. Wiederholte Einträge bleiben erhalten. Leere Zeilen werden übersprungen. Ungültige Zeilen sind markiert, damit Sie sie direkt korrigieren können. **CSV herunterladen** exportiert die erfolgreich konvertierten Zeilen in Eingabereihenfolge mit den Feldern `line`, `mac_address` und `ipv6_link_local`. Konvertierung und Export laufen im Browser.

### Optionales Schnittstellen-Suffix

Geben Sie eine Schnittstelle wie `eth0` oder `en0` ein, wenn ein lokaler Befehl einen Zonenindex zur Auswahl des Netzwerksegments benötigt. Der Konverter hängt `%` und den Schnittstellennamen an das einzelne Ergebnis oder an alle Ergebnisse im Stapel an. Lassen Sie das Feld leer, wenn Sie nur die IPv6-Adressen benötigen.
