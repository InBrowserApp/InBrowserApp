## Een PEM-certificaatketen controleren

Open een PEM-certificaatbundel zoals `fullchain.pem` of plak de certificaatblokken. Zet het eindcertificaat vooraan, gevolgd door de tussenliggende CA-certificaten in de volgorde van de uitgevers. Als je het basiscertificaat hebt, kun je dat als laatste blok toevoegen. Kies **Keten controleren** om per certificaat de uitgever, de geldigheidsdatums in UTC en het resultaat van de handtekeningcontrole te zien.

## Een ontbrekende of afwijkende uitgever vinden

De analyzer controleert elk certificaat aan de hand van het volgende certificaat in de bundel. Wijkt de uitgeversnaam af? Controleer dan de volgorde en kijk of er een tussenliggend certificaat ontbreekt. Als de namen overeenkomen maar de handtekeningcontrole mislukt, heb je mogelijk een uitgever met dezelfde naam en een andere sleutel. De analyzer controleert ook de CA-markering in de basisbeperkingen van de uitgever en de limiet voor de padlengte. Als het sleutelgebruik is opgegeven, controleert de analyzer of het ondertekening van certificaten toestaat.

TLS-servers sturen doorgaans het eindcertificaat en de tussenliggende certificaten mee. Als de uitgever van het laatste certificaat buiten de bundel staat, controleer dan of het ontbrekende certificaat een tussenliggend certificaat is dat je server moet meesturen of een basiscertificaat dat je clients al vertrouwen. Een geldige zelfondertekening bevestigt de handtekening van het aangeleverde certificaat. Of de client het vertrouwt, hangt af van de ingestelde vertrouwensankers.

## Geldigheid en vertrouwen begrijpen

De analyzer vergelijkt de geldigheidsperiode met de huidige tijd op je apparaat. Zo kun je nagaan wat er in de PEM-bundel zit. Of een toepassing de keten accepteert, hangt onder meer af van de vertrouwensopslag van de client, de hostnaam, het beoogde gebruik van het certificaat, intrekkingsinformatie en aanvullend beleid voor het certificaatpad. De bundel blijft in je browser. Zie [RFC 5280](https://www.rfc-editor.org/rfc/rfc5280.html) voor certificaatprofielen en [OpenSSL verify](https://docs.openssl.org/master/man1/openssl-verify/) voor controles met een expliciete vertrouwensopslag.
