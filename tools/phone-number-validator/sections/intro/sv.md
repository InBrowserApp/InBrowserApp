## Så kontrollerar du ett telefonnummer

Ange ett nummer med plustecken och landsnummer. För ett nationellt nummer väljer du landet eller regionen där numret tilldelades. Ett inledande `+` har företräde framför det valet. Använd [verktyget för att extrahera telefonnummer](../phone-number-extractor/) för att hitta flera nummer i ett mejl eller dokument.

Välj till exempel Storbritannien och ange `020 7946 0958`. Den inledande nollan är här ett nationellt uppringningsprefix. Samma nummer visas som `+44 20 7946 0958` internationellt. Behåll de ursprungliga siffrorna när du anger ett nationellt nummer. I vissa länder, däribland Italien, kan en inledande nolla ingå i det internationella numret.

## Vilket format ska jag kopiera?

- **E.164** använder ett plustecken och högst 15 siffror inklusive landsnumret. Spara `+442079460958` i en kontaktdatabas för exemplet. Använd ett textfält för att behålla plustecknet.
- **Internationellt** och **Nationellt** använder vanliga mellanslag och skiljetecken för visning. Den nationella formen förutsätter att läsaren känner till regionen.
- **Telefonlänk** ger en URI för en webbplats eller ett [vCard](../vcard-generator/). Ange `+1 202 555 0148 ext. 23` för att få `tel:+12025550148;ext=23`. Anknytningen visas separat från grundnumret och ingår inte i E.164.

## Vad betyder ett giltigt resultat?

En möjlig längd räcker inte i sig. Kontrollen använder nummerreglerna i libphonenumber-js för att även kontrollera siffrorna. Ett nyligen infört nummerintervall kan saknas tills reglerna uppdateras. Korta servicenummer och nödnummer omfattas inte av kontrollen.

Numret stannar i webbläsaren. Inget samtal eller meddelande skickas. En träff bevisar inte att någon äger numret eller att det kan ta emot samtal eller sms.
