## Ta bort spårningsparametrar från en länk

Klistra in en HTTP- eller HTTPS-adress i **Länkar att rensa**. För flera URL:er anger du en per rad. Resultatet uppdateras medan du skriver och visar antal och namn på borttagna parametrar. Välj **Kopiera resultat** för att kopiera listan. Verktyget redigerar text i webbläsaren utan att öppna länkarna.

## Vilka spårningsparametrar tas bort?

Verktyget tar bort vanliga kampanjtaggar som `utm_source` och `utm_campaign`, annonsklick-ID:n som `fbclid` och `gclid` samt vissa delningsidentifierare på webbplatser som YouTube, Instagram, Spotify och Bilibili. Till exempel blir `https://example.com/search?q=coffee&utm_source=newsletter#results` till `https://example.com/search?q=coffee#results`. Sökordet och fragmentet pekar fortfarande på samma resultat.

## Vad finns kvar i en rensad URL?

Verktyget behåller sökvägen, fragmentet samt stavning, kodning och ordning för de frågeparametrar som sparas. Det gäller till exempel tidsstämplar på YouTube och okända webbplatsparametrar. URL:er med vanliga signaturfält som `X-Amz-Signature` eller `sig` lämnas intakta eftersom en ändrad fråga kan förhindra åtkomst. Adresser som inte stöds och andra icke-tomma rader behålls som de angavs.
