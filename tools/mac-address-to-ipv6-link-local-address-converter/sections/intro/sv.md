## Vad är en IPv6 link-local-adress?

Enheter på samma nätverkslänk använder IPv6 link-local-adresser bland annat för grannupptäckt. Adresserna tillhör `fe80::/10`, och routrar håller trafiken kvar på länken. Verktyget härleder en möjlig link-local-adress från en 48-bitars MAC-adress med modifierad EUI-64 enligt [RFC 4291](https://www.rfc-editor.org/rfc/rfc4291.html#appendix-A).

### När verktyget är användbart

Välj **En adress** för att kontrollera en enskild mappning eller **Flera adresser** för att konvertera en enhetslista och öppna resultatet i ett kalkylblad. Kontrollera enhetens nätverksinställningar för att se vilken adress den faktiskt använder. Enheter kan ha en manuellt tilldelad adress eller en annan gränssnittsidentifierare, till exempel en av dem som beskrivs i [RFC 8064](https://www.rfc-editor.org/rfc/rfc8064.html).

### Så fungerar EUI-64-mappningen

1. Normalisera MAC-adressen till 48 bitar.
2. Växla värdet på `U/L bit` i den första byten.
3. Infoga `ff:fe` i mitten för att skapa en 64-bitars gränssnittsidentifierare.
4. Placera gränssnittsidentifieraren efter `fe80::` för att bilda link-local-adressen.

### Inmatningsformat som stöds

- `00:11:22:33:44:55`
- `00-11-22-33-44-55`
- `0011.2233.4455`
- `001122334455`

### Konvertera flera adresser och exportera till CSV

Välj **Flera adresser** och klistra in en MAC-adress per rad. Till exempel blir `00:11:22:33:44:55` till `fe80::211:22ff:fe33:4455`, och `AA-BB-CC-DD-EE-FF` blir till `fe80::a8bb:ccff:fedd:eeff`. Du kan blanda de MAC-format som stöds i samma lista.

Varje resultat behåller ursprungligt radnummer och MAC-adress, även när samma adress förekommer flera gånger. Tomma rader hoppas över. Ogiltiga rader markeras så att du kan rätta dem direkt i listan. **Ladda ner CSV** exporterar de konverterade raderna i inmatningsordning med fälten `line`, `mac_address` och `ipv6_link_local`. Konvertering och export sker i webbläsaren.

### Valfritt gränssnittssuffix

Ange ett gränssnitt som `eth0` eller `en0` när ett lokalt kommando behöver ett zonindex för att välja nätverkslänk. Verktyget lägger till `%` följt av gränssnittet i det enskilda resultatet eller i varje resultat i listan. Lämna fältet tomt för IPv6-adresser utan suffix.
