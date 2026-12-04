## GGUF-Dateien online öffnen

Wähle eine lokale `.gguf`-Datei aus, ziehe sie in den Betrachter oder probiere das Beispiel aus. Der Betrachter liest die Header der GGUF-Versionen 2 und 3 und zeigt die angegebene Architektur, den Dateityp und die Anzahl der Tensorelemente an. Er liest kleine Ausschnitte der Datei im Browser. So kannst du das Modell prüfen, ohne seine Gewichte in den Arbeitsspeicher zu laden.

## Quantisierung und Tensorformen prüfen

Suche im Reiter **Tensoren** nach Namen. Jede Zeile zeigt die Dimensionen in GGUF-Reihenfolge und den GGML-Typ des Tensors an, etwa `F16`, `Q4_K` oder `Q8_0`. Der Dateityp beschreibt die für das Modell angegebene Kombination von Quantisierungstypen. Einzelne Tensoren können andere Typen verwenden. Bei einem aufgeteilten Modell zeigt jede Datei die Tensoren und die Elementanzahl des jeweiligen Modellteils an.

## GGUF-Metadaten durchsuchen

Suche im Reiter **Metadaten** nach Schlüsseln wie `general.architecture` oder nach Angaben zur Kontextlänge und zur Tokenizer-Konfiguration. Bei großen Metadaten-Arrays wie Tokenizer-Vokabularen siehst du die Elementanzahl und eine kurze Vorschau. Prüfe anhand der Tensor- und Metadatentabellen das Modell, bevor du es in einer Laufzeitumgebung wie llama.cpp oder Ollama öffnest.

[GGUF-Formatspezifikation](https://github.com/ggml-org/ggml/blob/master/docs/gguf.md) · [GGUF-Leitfaden von Hugging Face](https://huggingface.co/docs/hub/gguf)
