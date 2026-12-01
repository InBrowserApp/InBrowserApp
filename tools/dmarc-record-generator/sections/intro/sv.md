## Skapa en TXT-post för DMARC

Ange domänen i dina e-postmeddelandens Från-adresser, välj en policy och lägg till eventuella e-postlådor som ska få aggregerade rapporter. Generatorn bygger DNS-posten medan du ändrar inställningarna. Kopiera namnet och värdet var för sig till en TXT-post hos din DNS-leverantör. För `example.com` är det fullständiga namnet `_dmarc.example.com`. Om leverantören lägger till zonnamnet utelämnar du det suffixet. Det relativa namnet för `_dmarc.news.example.com` i zonen `example.com` är till exempel `_dmarc.news`. Om det redan finns en publicerad DMARC-post uppdaterar du den.

## Välj en DMARC-policy

Börja med `p=none` för att se vilka avsändare som klarar DMARC-kontrollen. När du anger en adress för aggregerade rapporter läggs taggen `rua` till. Följande post begär rapportering utan att begära karantän eller avvisning.

```text
v=DMARC1; p=none; rua=mailto:reports@example.com
```

Läs rapporterna och se till att legitima avsändare klarar kontrollen med domänmatchning för SPF eller DKIM. `p=quarantine` ber mottagarna att behandla e-post som inte klarar kontrollen som misstänkt. `p=reject` ber dem att avvisa den och passar generellt domäner där man har god kontroll över vem som skickar e-post. Använd policyn först när legitim e-post har en DKIM-signatur som uppfyller kravet på domänmatchning. Mottagarna tillämpar sina egna leveransregler. I de avancerade inställningarna kan du välja en annan policy för underdomäner eller kräva en exakt domänmatchning för DKIM eller SPF.

## Publicera och kontrollera posten

Spara TXT-posten hos din DNS-leverantör och slå upp det fullständiga namnet när ändringen har slagit igenom. Om leverantören har en gräns på 255 byte per sträng delar du upp ett längre värde i flera strängar inom citattecken i samma TXT-post. Om en rapportadress finns på en annan organisations domän kan den mottagande domänen behöva ge tillstånd att skicka dit rapporterna. Generatorn skapar posten i webbläsaren. Publicering, DNS-verifiering och mottagning av rapporter sker via dina DNS- och e-postleverantörer. Se [RFC 9989 om DMARC-policy](https://www.rfc-editor.org/rfc/rfc9989.html) och [RFC 9990 om aggregerad rapportering](https://www.rfc-editor.org/rfc/rfc9990.html).
