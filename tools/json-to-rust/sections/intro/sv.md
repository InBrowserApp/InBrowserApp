## Generera Rust-strukturer från JSON

Klistra in ett API-svar eller öppna en UTF-8 JSON-fil. Välj ett namn för rottypen och kopiera Rust-koden eller ladda ner en `.rs`-fil. Generatorn körs lokalt. Exempelvärden finns inte med i koden, men originalnycklarna gör det.

För `{"userId":42,"active":true}` har strukturen fälten `user_id: i64` och `active: bool`. Attributet `#[serde(rename = "userId")]` bevarar JSON-nyckeln. Nästlade objekt får egna strukturer.

## Deserialisera ett svar med Serde

Kör `cargo add serde --features derive` och `cargo add serde_json` i ditt Cargo-projekt. Med standardnamnet använder du `serde_json::from_str::<Response>(text)` för att parsa en JSON-sträng. Hantera returnerat `Result` i din applikation.

För en array på toppnivå är `Response` ett typalias för en `Vec`. I `[{"id":1,"name":"Ada"},{"id":2}]` saknar det andra elementet namn. Fältet blir `Option<String>`. Saknade värden och nullvärden deserialiseras båda till `None`, som som standard serialiseras som `null`.

## Granska de härledda typerna

Heltal använder `i64` eller `u64` när det är möjligt. Flyttal använder `f64`, som kan avrunda decimaler. Blandade typer, tomma arrayer och fält som bara setts som null kan kräva `serde_json::Value`. Mycket stora tal kan förlora precision eller överskrida parserns intervall. Kontrollera fler exempel innan du litar på de genererade typerna. Om JSON inte kan parsas kan du undersöka det med [JSON-formateraren](../json-formatter/).
