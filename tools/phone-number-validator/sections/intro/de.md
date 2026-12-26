## So prüfst du eine Telefonnummer

Gib eine Nummer mit Pluszeichen und Landesvorwahl ein. Wähle bei einer nationalen Nummer das Land oder die Region, in der sie vergeben wurde. Ein vorangestelltes `+` hat Vorrang vor dieser Auswahl. Um mehrere Nummern in einer E-Mail oder einem Dokument zu finden, verwende den [Telefonnummern-Extraktor](../phone-number-extractor/).

Wähle beispielsweise das Vereinigte Königreich und gib `020 7946 0958` ein. Die führende Null ist hier eine nationale Verkehrsausscheidungsziffer. International wird dieselbe Nummer als `+44 20 7946 0958` dargestellt. Behalte bei der Eingabe einer nationalen Nummer die ursprünglichen Ziffern bei. In manchen Ländern, darunter Italien, kann eine führende Null Teil der internationalen Nummer sein.

## Welches Format soll ich kopieren?

- **E.164** verwendet ein Pluszeichen und höchstens 15 Ziffern einschließlich der Landesvorwahl. Speichere für das Beispiel `+442079460958` in einer Kontaktdatenbank. Verwende ein Textfeld, damit das Pluszeichen erhalten bleibt.
- **International** und **National** verwenden vertraute Abstände und Satzzeichen für die Anzeige. Die nationale Form setzt voraus, dass die lesende Person die Region kennt.
- **Telefonlink** liefert eine URI für eine Website oder [vCard](../vcard-generator/). Gib `+1 202 555 0148 ext. 23` ein, um `tel:+12025550148;ext=23` zu erhalten. Die Durchwahl erscheint getrennt von der Basisnummer und gehört nicht zum E.164-Format.

## Was bedeutet ein gültiges Ergebnis?

Eine mögliche Länge allein reicht nicht aus. Die Prüfung verwendet die Nummerierungsregeln von libphonenumber-js, um auch die Ziffern zu prüfen. Ein neu eingeführter Nummernbereich fehlt möglicherweise, bis diese Regeln aktualisiert werden. Kurze Servicenummern und Notrufnummern fallen nicht unter diese Prüfung.

Die Nummer bleibt in deinem Browser. Es wird weder ein Anruf getätigt noch eine Nachricht gesendet. Eine Übereinstimmung beweist weder, dass jemand die Nummer besitzt, noch dass sie Anrufe oder SMS empfangen kann.
