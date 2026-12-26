## Generer Rust-strukturer fra JSON

Lim inn et API-svar eller åpne en UTF-8 JSON-fil. Velg et navn på rottypen og kopier Rust-koden eller last ned en `.rs`-fil. Generatoren kjører lokalt. Eksempelverdier tas ikke med i koden, men de opprinnelige nøklene gjør det.

For `{"userId":42,"active":true}` har strukturen feltene `user_id: i64` og `active: bool`. Attributtet `#[serde(rename = "userId")]` bevarer JSON-nøkkelen. Nøstede objekter får egne strukturer.

## Deserialiser et svar med Serde

Kjør `cargo add serde --features derive` og `cargo add serde_json` i Cargo-prosjektet. Med standard rotnavn bruker du `serde_json::from_str::<Response>(text)` til å parse en JSON-streng. Håndter returnert `Result` i programmet.

For en array på toppnivå er `Response` et typealias for en `Vec`. I `[{"id":1,"name":"Ada"},{"id":2}]` mangler navnet i det andre elementet. Feltet blir `Option<String>`. Manglende verdier og nullverdier deserialiseres begge til `None`, som som standard serialiseres som `null`.

## Kontroller de utledede typene

Heltall bruker `i64` eller `u64` når det er mulig. Flyttall bruker `f64`, som kan avrunde desimaler. Blandede typer, tomme arrayer og felt som bare er sett som null, kan kreve `serde_json::Value`. Svært store tall kan miste presisjon eller overskride parserens område. Kontroller flere eksempler før du stoler på de genererte typene. Hvis JSON ikke kan parses, undersøk det med [JSON-formatereren](../json-formatter/).
