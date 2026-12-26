## Alle Ausgaben in einem Jupyter-Notebook löschen

Wähle eine UTF-8-`.ipynb`-Datei im Notebookformat 4. Lade die bereinigte Kopie herunter und öffne sie in JupyterLab oder VS Code. Die Originaldatei bleibt unverändert. Du kannst die Kopie auch im [Notebook-Viewer](../notebook-viewer/) prüfen.

Gibt eine Zelle beispielsweise ein Protokoll und ein Diagramm aus, verschwinden beide Ausgaben. Der erzeugende Code bleibt erhalten. Führe die Zelle in einer geeigneten Umgebung erneut aus, um die Ergebnisse wiederherzustellen. Das Löschen großer eingebetteter Diagramme kann das Notebook verkleinern und die Prüfung von Codeänderungen in Git erleichtern.

## Was ändert sich in der Datei?

Jede Codezelle erhält eine leere `outputs`-Liste und einen `execution_count` mit dem Wert null. Dadurch werden gespeicherte Ergebnisse einschließlich Fehler-Tracebacks auch in eingeklappten Zellen entfernt. Das Werkzeug entfernt außerdem `metadata.widgets` aus dem Notebook, damit gespeicherte interaktive Widget-Daten nicht in der Kopie enthalten sind.

Zellreihenfolge, IDs, Quelltext, Anhänge und andere Metadaten bleiben erhalten. Prüfe sie vor dem Teilen auf Geheimnisse und persönliche Daten. Das Löschen von Ausgaben entfernt nicht die Git-Historie. Wenn du einen Bericht mit sichtbaren Diagrammen benötigst, [exportiere das Original-Notebook als PDF](../ipynb-to-pdf-converter/).
