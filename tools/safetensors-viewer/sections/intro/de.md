## Eine Safetensors-Modelldatei untersuchen

Öffne eine lokale `.safetensors`-Datei oder ziehe sie in den Betrachter, um ihre Tensoren zu sehen. Du kannst einen Checkpoint, einen LoRA-Adapter oder einen Teil eines aufgeteilten Modells prüfen. Mit der Beispieldatei kannst du den Betrachter ausprobieren. Dein Browser liest die vorangestellte Längenangabe und den JSON-Dateikopf. So kann er auch mehrere Gigabyte große Dateien untersuchen, ohne die Modellgewichte zu laden oder hochzuladen.

## Tensornamen, Formen und Datentypen finden

Suche nach dem Namen einer Schicht oder eines Parameters, etwa `encoder` oder `weight`. Jede Zeile zeigt die angegebene Tensorform, den Datentyp und die Anzahl der belegten Bytes. `[768, 768]` steht beispielsweise für eine Matrix. `F16` bedeutet 16-Bit-Gleitkomma und `BF16` steht für bfloat16. Anhand dieser Angaben kannst du Schichten vergleichen oder prüfen, ob ein Checkpoint die erwarteten Tensornamen und Dimensionen enthält.

## Metadaten aus Checkpoints und LoRA-Adaptern lesen

Safetensors kann benutzerdefinierte Textfelder im Dateikopf speichern. Je nach Exportprogramm können diese Felder die Trainingseinstellungen, die zum Export verwendete Bibliothek oder das Format der Gewichte enthalten. Kopiere die Metadaten als JSON, um sie zusammen mit deinen Notizen zu speichern. Öffne jeden Modellteil einzeln, um seine Tensoren und Felder zu sehen.
