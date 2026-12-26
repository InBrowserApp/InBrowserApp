## Rust-structs genereren uit JSON

Plak een API-respons of open een UTF-8 JSON-bestand. Kies een naam voor het hoofdtype en kopieer de Rust-code of download een `.rs`-bestand. De generator werkt lokaal. Voorbeeldwaarden komen niet in de code, maar oorspronkelijke sleutels wel.

Voor `{"userId":42,"active":true}` heeft de struct de velden `user_id: i64` en `active: bool`. Het attribuut `#[serde(rename = "userId")]` behoudt de JSON-sleutel. Geneste objecten krijgen eigen structs.

## Een respons deserialiseren met Serde

Voer in je Cargo-project `cargo add serde --features derive` en `cargo add serde_json` uit. Gebruik met de standaardnaam `serde_json::from_str::<Response>(text)` om een JSON-tekenreeks te parsen. Handel de teruggegeven `Result` af in je toepassing.

Bij een array op het hoogste niveau is `Response` een typealias voor een `Vec`. In `[{"id":1,"name":"Ada"},{"id":2}]` ontbreekt de naam bij het tweede item. Het veld wordt `Option<String>`. Ontbrekende waarden en nullwaarden deserialiseren beide naar `None`, dat standaard als `null` wordt geserialiseerd.

## Afgeleide typen controleren

Gehele getallen gebruiken waar mogelijk `i64` of `u64`. Kommagetallen gebruiken `f64`, dat decimalen kan afronden. Gemengde typen, lege arrays en velden die alleen null bevatten kunnen `serde_json::Value` vereisen. Zeer grote getallen kunnen precisie verliezen of buiten het bereik van de parser vallen. Controleer extra voorbeelden voordat je op de gegenereerde typen vertrouwt. Als JSON niet kan worden geparseerd, controleer het met de [JSON-formatter](../json-formatter/).
