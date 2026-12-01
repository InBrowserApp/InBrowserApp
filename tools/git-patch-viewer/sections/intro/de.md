## Einen Git-Patch anzeigen

Fügen Sie die Ausgabe von `git diff --no-color` oder `git show --format=` ein oder wählen Sie **Datei öffnen**, um eine lokale `.patch`- oder `.diff`-Datei zu lesen. Wählen Sie **Patch anzeigen** und dann eine Datei, um ihre Änderungen zu sehen. **Beispiel verwenden** zeigt einen Patch mit Textänderungen und Änderungen an Dateieigenschaften. Der Betrachter liest den Patch in Ihrem Browser.

## Einen Unified-Diff lesen

Ein Unified-Diff fasst benachbarte Änderungen zu Änderungsblöcken (Hunks) zusammen. Eine Kopfzeile wie `@@ -4,3 +4,4 @@` gibt an, in welcher Zeile der Block in der alten und in der neuen Fassung beginnt und wie viele Zeilen er jeweils umfasst. Zeilen mit `-` am Anfang wurden entfernt, Zeilen mit `+` hinzugefügt. Ein führendes Leerzeichen markiert unveränderte Kontextzeilen. Die Spalten für die alte und die neue Fassung zeigen die jeweilige Zeilennummer. Der Hinweis auf einen fehlenden Zeilenumbruch bezieht sich auf die Zeile unmittelbar darüber.

## Umbenennungen, Berechtigungen und binäre Änderungen erkennen

Ein Git-Patch kann eine Umbenennung, eine Kopie oder einen geänderten Dateimodus angeben, ohne dass sich Textzeilen ändern. Wechselt der Modus zum Beispiel von `100644` auf `100755`, wird eine reguläre Datei ausführbar. Der Betrachter kennzeichnet binäre Änderungen in der Dateiliste. Er liest auch die von `git format-patch` erzeugten Standard-Textanhänge.

## Änderungen in einem Merge-Commit ansehen

Ein kombinierter Merge-Diff hat mehrere Spalten für die alten Zeilennummern im selben Änderungsblock. Führen Sie für den aktuellen Merge-Commit `git show -m --format= HEAD` aus, um einen separaten Unified-Diff gegen jeden Eltern-Commit zu erhalten. Der Betrachter zeigt die Änderungen aus einem Patch. Wenn Sie zwei vollständige Textfassungen vergleichen möchten, verwenden Sie das Werkzeug Text-Diff. [Git-Patch-Format](https://git-scm.com/docs/diff-generate-patch.html)
