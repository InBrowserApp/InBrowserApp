## Berechtigungen zweier APK-Dateien vergleichen

Wähle den früheren Build unter **Ältere APK** und den späteren unter **Neuere APK**. Das Werkzeug liest AndroidManifest.xml in beiden APKs und zeigt Paketnamen und Versionen. Prüfe hinzugefügte und entfernte Berechtigungen, Änderungen bestehender Deklarationen und die Anzahl unveränderter Einträge. Mit **APKs tauschen** kehrst du den Vergleich um; mit **Unterschiede kopieren** speicherst du eine Textübersicht.

## Änderungen an Android-Berechtigungsdeklarationen lesen

Der Bericht vergleicht Berechtigungen, die mit `<uses-permission>` und seinen API-spezifischen Varianten angefordert werden. Eine Berechtigung wie `android.permission.CAMERA` erscheint als hinzugefügt, wenn nur die neuere APK sie anfordert. Eine Berechtigung kann ihren Namen behalten und dennoch ihre Deklaration ändern, etwa durch eine andere `maxSdkVersion`-Grenze oder `usesPermissionFlags` mit dem Wert `neverForLocation`. Die SDK-spezifische Deklaration `<uses-permission-sdk-23>` gilt ab Android-API-Level 23.

## Android-Update mit dem Vergleich prüfen

Verwende APKs derselben App, um ein Versionsupdate zu prüfen. Paketnamen und Versionen helfen, die Auswahl zu bestätigen. Der Bericht zeigt die Deklarationen der APK-Manifeste. Android bestimmt tatsächlich gewährte Berechtigungen anhand der Geräteversion, Systemrichtlinien und Nutzerentscheidungen. Die Dateien werden im Browser gelesen, ohne eine App zu installieren.
