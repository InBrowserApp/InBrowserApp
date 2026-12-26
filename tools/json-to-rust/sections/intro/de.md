## Rust-Strukturen aus JSON erzeugen

Füge eine API-Antwort ein oder öffne eine UTF-8-JSON-Datei. Wähle einen Wurzeltypnamen und kopiere den Rust-Code oder lade eine `.rs`-Datei herunter. Der Generator läuft lokal. Beispielwerte gelangen nicht in den Code, ursprüngliche Schlüssel jedoch schon.

Für `{"userId":42,"active":true}` hat die Struktur die Felder `user_id: i64` und `active: bool`. Das Attribut `#[serde(rename = "userId")]` erhält den JSON-Schlüssel. Verschachtelte Objekte erhalten eigene Strukturen.

## Eine Antwort mit Serde deserialisieren

Führe im Cargo-Projekt `cargo add serde --features derive` und `cargo add serde_json` aus. Verwende mit dem Standardnamen `serde_json::from_str::<Response>(text)`, um eine JSON-Zeichenfolge zu parsen. Behandle das zurückgegebene `Result` in deiner Anwendung.

Bei einem Array auf oberster Ebene ist `Response` ein Typalias für `Vec`. In `[{"id":1,"name":"Ada"},{"id":2}]` fehlt beim zweiten Element der Name. Das Feld wird zu `Option<String>`. Fehlende und Nullwerte werden beide zu `None` deserialisiert, das standardmäßig als `null` serialisiert wird.

## Abgeleitete Typen prüfen

Ganzzahlen verwenden nach Möglichkeit `i64` oder `u64`. Fließkommazahlen verwenden `f64`, wobei Dezimalzahlen gerundet werden können. Gemischte Typen, leere Arrays und nur als null vorkommende Felder benötigen gegebenenfalls `serde_json::Value`. Sehr große Zahlen können Genauigkeit verlieren oder den Bereich des Parsers überschreiten. Prüfe weitere Beispiele, bevor du dich auf die erzeugten Typen verlässt. Falls JSON nicht geparst wird, prüfe es mit dem [JSON-Formatierer](../json-formatter/).
