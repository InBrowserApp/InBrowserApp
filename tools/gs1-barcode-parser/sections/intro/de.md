## Welche Daten ein GS1-Barcode enthält

Ein GS1-Barcode kann mehrere Werte in einem Scan übermitteln. Der GS1-Datenbezeichner (Application Identifier, kurz AI) gibt jeweils an, welcher Wert folgt. In `(01)09521234543213(17)271231(10)LOT-204B(21)00042` steht AI (01) für die GTIN, (17) für das Verfallsdatum im Format YYMMDD, (10) für die Chargennummer und (21) für die Seriennummer. Die Auswertung zeigt jedes Feld in einer eigenen Zeile und erhält führende Nullen.

## Scanner-Ausgabe oder GS1 Digital Link einfügen

Füge den gescannten Text aus einem GS1-128-, GS1-DataMatrix- oder GS1-QR-Code ein. Du kannst auch die Klartextzeile mit Klammern unter dem Barcode verwenden. GS1-Digital-Link-URLs wie `https://id.gs1.org/01/09521234543213/10/LOT-204B?17=271231` lassen sich direkt im Browser auswerten. Mit **Felder kopieren** übernimmst du die ausgelesenen Werte in lesbarer Form.

## Feldgrenzen und Datumsangaben prüfen

In der Scanner-Ausgabe steht nach einem Wert variabler Länge, etwa einer Chargennummer, ein Gruppentrennzeichen, wenn ein weiteres Feld folgt. Fehlt es in der Ausgabe, verwende die Klartextzeile mit Klammern oder stelle den Scanner so ein, dass er das Trennzeichen überträgt. In Rohdaten kannst du auch `{GS}` als sichtbares Gruppentrennzeichen eingeben. Die [GS1-Datenbezeichner-Referenz](https://ref.gs1.org/ai/) erläutert den Unterschied zwischen dem Mindesthaltbarkeitsdatum (15) und dem Verfallsdatum (17).
