## Så kontrollerar du digitala signaturer i en PDF

Välj en PDF som du har fått, till exempel ett avtal, en faktura eller en rapport. Kontrollen startar automatiskt och visar ett resultat för varje inbäddad digital signatur eller dokumenttidsstämpel. PDF-filen stannar i webbläsaren. Välj **Prova en signerad PDF** för att se hur en certifikatbaserad signatur visas i resultatet.

## Förstå resultatet av integritetskontrollen

**Signerat innehåll oförändrat** betyder att den kryptografiska signaturen stämmer överens med den aktuella PDF-filen. **Ändringar efter signering** betyder att signaturen stämmer överens med en tidigare signerad version och att filen innehåller data som lagts till senare. En ytterligare undertecknare, ändringar i ett formulär eller extra valideringsuppgifter kan skapa en senare version. Granska resultatet för varje signatur om dokumentet har signerats flera gånger.

Vid **Signaturen stämmer inte** har integritetskontrollen misslyckats för signerade data eller signaturuppgifter. Ett separat resultat visar om formatet inte stöds eller om verifieringsuppgifter saknas. Visas **Inga digitala signaturer hittades** kan PDF-filen ändå innehålla en synlig bild av en signatur eller ett tomt fält för signering.

## Granska signeringscertifikatet och fingeravtrycket

Öppna **Signaturinformation** för att se certifikatinnehavare, utfärdare, giltighetsdatum och SHA-256-fingeravtryck när uppgifterna är tillgängliga. Certifikatet finns i den signerade filen. Jämför det med ett certifikat från en betrodd källa och följ organisationens certifikatkontroller för att fastställa vem det tillhör och om det har spärrats. Signeringstiden i PDF-filen kan komma från undertecknarens klocka.

## Vilka PDF-signaturformat går att kontrollera?

Verktyget kontrollerar fristående CMS- eller PKCS#7-signaturer, PAdES-signaturer som använder `ETSI.CAdES.detached` och dokumenttidsstämplar enligt RFC 3161. En dokumenttidsstämpel kopplar en PDF-version till en tid som registrerats av en tidsstämplingstjänst. Certifikatets tillförlitlighet och spärrstatus behöver kontrolleras separat.
