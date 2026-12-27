## Einen JUnit-XML-Testbericht lesen

Laden Sie die XML-Datei aus den Artefakten Ihres CI-Jobs herunter oder wählen Sie einen lokalen Testbericht aus. Maven Surefire legt Dateien wie `TEST-*.xml` meist unter `target/surefire-reports` ab. Für pytest führen Sie `pytest --junitxml=report.xml` aus und öffnen die erzeugte Datei. Wählen Sie jeweils einen UTF-8-Bericht aus.

Klicken Sie auf die Anzahl neben einem Status, um die Ergebnisse zu filtern. Sie können nach Testnamen, Klassen und Testsuiten suchen. Klappen Sie die Details eines Testfalls auf, um Meldungen, Stacktraces oder aufgezeichnete Ausgaben zu lesen. Kopieren Sie nur die benötigten Angaben und prüfen Sie Protokolle vor der Weitergabe auf vertrauliche Daten.

## Was bedeuten die Testergebnisse?

Der Betrachter liest die `testcase`-Elemente einer einzelnen `testsuite` oder einer Sammlung unter `testsuites`, auch bei verschachtelten Testsuiten. Enthält etwa der Testfall `test_total` das Element `<failure message="Expected 42"/>`, zählt er als fehlgeschlagen. Ein Wert von `0.25` für `time` entspricht einer Viertelsekunde.

- `failure` bedeutet meist, dass eine Zusicherung nicht erfüllt war.
- `error` weist oft auf eine unerwartete Ausnahme oder ein Problem bei der Testvorbereitung hin.
- `skipped` kennzeichnet einen übersprungenen Test.
- Ohne eines dieser drei Kindelemente gilt der Test als bestanden. Bei mehreren Angaben hat error Vorrang vor failure und danach folgt skipped.

## Warum können die Zahlen vom CI-Dashboard abweichen?

Die Zählung beruht auf den Testfällen in dieser Datei. Summen aus den Attributen einer Testsuite bleiben unberücksichtigt. Gleichnamige Fälle zählen einzeln. Ein CI-Dashboard kann mehrere Dateien oder Wiederholungen zusammenfassen. Spezielle Statusattribute und Erweiterungen für Wiederholungen werden nicht ausgewertet. Nur Ausgaben direkt am Testfall sind sichtbar. Reine Zusammenfassungen enthalten keine Einzelergebnisse.

Durchsuchen Sie separate Konsolenprotokolle im [Log-Viewer](/de/tools/text-log-viewer/). Mit [XML in JSON umwandeln](/de/tools/xml-to-json-converter/) können Sie die XML-Struktur untersuchen.
