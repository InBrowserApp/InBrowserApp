## Wat is een IPv6-link-local-adres?

Apparaten op hetzelfde netwerksegment gebruiken IPv6-link-local-adressen bijvoorbeeld om elkaar te vinden. Deze adressen vallen binnen `fe80::/10`. Link-local-verkeer blijft binnen dat segment. Deze omzetter leidt een mogelijk link-local-adres af uit een 48-bits MAC-adres met de Modified EUI-64-methode uit [RFC 4291](https://www.rfc-editor.org/rfc/rfc4291.html#appendix-A).

### Wanneer dit handig is

Kies **Eén adres** om een omzetting te controleren. Kies **Meerdere adressen** om een lijst met apparaten te verwerken en de resultaten in een spreadsheet te gebruiken. Wil je weten welk adres een apparaat daadwerkelijk gebruikt? Kijk dan in de netwerkinstellingen. Een apparaat kan een handmatig ingesteld adres of een andere interface-id gebruiken, zoals beschreven in [RFC 8064](https://www.rfc-editor.org/rfc/rfc8064.html).

### Hoe de EUI-64-mapping werkt

1. Normaliseer het MAC-adres naar 48 bits.
2. Keer de `U/L bit` in de eerste byte om.
3. Voeg in het midden `ff:fe` in om een 64-bits interface-id te maken.
4. Plaats de interface-id achter `fe80::` om het link-local-adres te vormen.

### Ondersteunde invoerformaten

- `00:11:22:33:44:55`
- `00-11-22-33-44-55`
- `0011.2233.4455`
- `001122334455`

### Meerdere adressen omzetten en exporteren als CSV

Kies **Meerdere adressen** en plak één MAC-adres per regel. Zo wordt `00:11:22:33:44:55` omgezet naar `fe80::211:22ff:fe33:4455` en `AA-BB-CC-DD-EE-FF` naar `fe80::a8bb:ccff:fedd:eeff`. Je kunt de ondersteunde MAC-indelingen in dezelfde lijst combineren.

Bij elk resultaat staan het oorspronkelijke regelnummer en MAC-adres, ook als een adres meermaals voorkomt. De omzetter slaat lege regels over en markeert ongeldige regels, zodat je die direct kunt corrigeren. Met **CSV downloaden** exporteer je de geldige regels in invoervolgorde met de velden `line`, `mac_address` en `ipv6_link_local`. De omzetting en export gebeuren in je browser.

### Optioneel interface-achtervoegsel

Vul een interface zoals `eth0` of `en0` in als een lokaal commando een zone-index nodig heeft om het netwerksegment te kiezen. De omzetter voegt `%` en de interface toe aan het resultaat of aan alle resultaten van de lijst. Laat het veld leeg voor IPv6-adressen zonder achtervoegsel.
