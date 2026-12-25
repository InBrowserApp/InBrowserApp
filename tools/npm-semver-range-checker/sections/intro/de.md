## Erfüllt eine Version die Anforderungen einer npm-Abhängigkeit?

Gib den Versionsbereich einer Abhängigkeit oder Peer-Abhängigkeit aus der Datei `package.json` ohne die umschließenden Anführungszeichen ein. Füge pro Zeile eine vollständige Versionsnummer ein. Zum Beispiel lässt `^1.2.3` die Versionen `1.2.3` und `1.10.0` zu, schließt aber `2.0.0` aus. Von diesen drei Versionen ist `1.10.0` die höchste passende Version.

Das Werkzeug verwendet die npm-Bibliothek node-semver direkt in deinem Browser. Es prüft nur die von dir eingegebenen Versionen, auch private Builds. Es fragt die Registry nicht ab und sagt nicht voraus, welche Version npm anhand einer Lockdatei installieren wird. Beim Kopieren der passenden Versionen bleiben die Eingabereihenfolge und alle Build-Metadaten erhalten. Haben zwei Versionen denselben Rang, erhält die zuerst eingegebene den Vorrang.

## Caret, Tilde und kombinierte Versionsbereiche verstehen

- Das **Caret** erlaubt Änderungen rechts von der ersten Zahl, die nicht null ist. So lässt `^0.2.3` die Version `0.2.9` zu, schließt aber `0.3.0` aus.
- Die **Tilde** erlaubt Patch-Updates, wenn die Minor-Version angegeben ist. Der Bereich `~1.2.3` endet vor `1.3.0`.
- **Leerzeichen** verbinden Bedingungen. Bei `>=1.2.0 <2.0.0` müssen beide Bedingungen erfüllt sein. Für Alternativen verwendest du `||`, etwa in `1.x || 3.x`.
- Ein **Bindestrich** zwischen zwei vollständigen Versionsnummern schließt beide Grenzen ein, etwa bei `1.2.3 - 2.0.0`. Mit `*` prüfst du alle stabilen Versionen.

## Warum wird eine Vorabversion ausgeschlossen?

npm überspringt Vorabversionen normalerweise. Der Bereich `>=1.2.3-beta.1 <2.0.0` lässt `1.2.3-beta.2` zu, schließt aber `1.3.0-beta.1` wegen der abweichenden Basisversion aus. Eine ausgeschriebene Obergrenze wie `<2.0.0-0` schließt selbst die früheste Vorabversion der nächsten Major-Version aus.

Build-Metadaten wie `+build.7` beeinflussen den Rang einer Version nicht. Ein Tag wie `latest` ist keine Versionsnummer. Zum Prüfen eines Paketmanifests öffne den [JSON-Formatierer](/de/tools/json-formatter/). Die Abhängigkeiten zweier Software-Stücklisten kannst du mit dem [SBOM-Vergleich](/de/tools/sbom-diff/) vergleichen.
