## Ein Dockerfile prüfen

Fügen Sie das Dockerfile ein oder wählen Sie **Datei öffnen**. Wählen Sie dann **Dockerfile prüfen**. Wählen Sie einen Befund aus, um zur betreffenden Zeile und Spalte zu springen. Über **Beispiel laden** erhalten Sie ein Dockerfile mit einem Fehler und einer Warnung, an dem Sie den Ablauf ausprobieren können. Die Prüfung läuft in Ihrem Browser.

## Fehler und Warnungen einordnen

Fehler weisen etwa auf eine fehlende `FROM`-Anweisung, eine unbekannte Anweisung oder ungültige Argumente hin. Zum Beispiel benötigt `COPY` eine Quelle und ein Ziel. Warnungen betreffen unter anderem veraltete Anweisungen wie `MAINTAINER` oder wiederholte Anweisungen wie `CMD`. Behalten Sie das passende `CMD` für jede Build-Stufe und verwenden Sie `LABEL` für Image-Metadaten. Wenn eine Option eine Warnung auslöst, prüfen Sie, welche Dockerfile-Syntaxversion sie unterstützt. Die Ergebnisse zeigen neben der übersetzten Erklärung auch die Originalmeldung des Parsers.

## Ein Dockerfile mit mehreren Build-Stufen prüfen

Jede `FROM`-Anweisung startet eine Build-Stufe. Vergeben Sie mit `AS` eindeutige Namen für die Stufen, damit ein Verweis wie `COPY --from=build` die richtige Stufe findet. Der Checker untersucht die Anweisungen und ihre Argumente im eingegebenen Text. Docker kann zusätzlich benannte Build-Kontexte, Basis-Images und Dateien auflösen, auf die die Anweisungen verweisen. [Dockerfile-Referenz](https://docs.docker.com/reference/dockerfile/)

## Das Projekt mit Docker prüfen

Starten Sie die BuildKit-Prüfungen mit `docker build --check .` in Ihrem Projektverzeichnis. BuildKit verwendet dabei den Build-Kontext und die Dockerfile-Syntaxversion des Projekts. Für ein Dockerfile mit anderem Namen verwenden Sie `docker build --check -f Dockerfile.dev .`. Damit können Sie kontextabhängige Probleme erkennen, etwa wenn eine Quelldatei durch `.dockerignore` ausgeschlossen ist. [Docker-Build-Prüfungen](https://docs.docker.com/build/checks/)
