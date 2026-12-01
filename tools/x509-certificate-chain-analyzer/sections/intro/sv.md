## Kontrollera en PEM-certifikatkedja

Öppna ett PEM-certifikatpaket, till exempel `fullchain.pem`, eller klistra in certifikatblocken. Lägg slutcertifikatet först och placera de mellanliggande CA-certifikaten därefter i utfärdarordning. Om du har rotcertifikatet kan du lägga det sist. Välj **Kontrollera kedjan** för att se varje certifikats utfärdare, giltighetsdatum i UTC och resultatet av signaturkontrollen.

## Hitta en saknad eller felaktig utfärdare

Varje certifikat kontrolleras mot nästa certifikat i paketet. Om utfärdarens namn inte stämmer kontrollerar du ordningen och ser efter om ett mellanliggande certifikat saknas. Om namnen stämmer men signaturen inte kan verifieras kan du ha ett utfärdarcertifikat med rätt namn och fel nyckel. Verktyget kontrollerar också CA-markeringen i utfärdarens grundläggande begränsningar och gränsen för certifieringssökvägens längd. Om nyckelanvändningen finns angiven kontrollerar verktyget att den tillåter signering av certifikat.

TLS-servrar skickar vanligtvis slutcertifikatet och de mellanliggande certifikaten. Om det sista certifikatets utfärdare ligger utanför paketet, kontrollera om det saknade certifikatet är ett mellanliggande certifikat som servern behöver skicka eller ett rotcertifikat som klienterna redan litar på. En giltig självsignatur gäller det angivna certifikatet. Om en klient litar på certifikatet beror på klientens konfigurerade förtroendeankare.

## Tolka giltighet och förtroende

Giltighetstiden jämförs med tiden på din enhet. Kontrollerna hjälper dig att undersöka innehållet i PEM-paketet. Om en viss app accepterar kedjan beror bland annat på klientens lager med betrodda certifikat, värdnamnet, certifikatets användningsområde, spärrinformation och ytterligare regler för certifieringssökvägen. Paketet stannar i webbläsaren. Se [RFC 5280](https://www.rfc-editor.org/rfc/rfc5280.html) för certifikatprofiler och [OpenSSL verify](https://docs.openssl.org/master/man1/openssl-verify/) för kontroller med ett uttryckligen valt lager med betrodda certifikat.
