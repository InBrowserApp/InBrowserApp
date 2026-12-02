## Zo controleer je digitale handtekeningen in een PDF

Kies een PDF die je hebt ontvangen, zoals een contract, factuur of rapport. De controle begint automatisch en toont een resultaat voor elke ingesloten digitale handtekening of documenttijdstempel. De PDF blijft in je browser. Kies **Ondertekend voorbeeld proberen** om te zien hoe een handtekening op basis van een certificaat eruitziet in de resultaten.

## Het resultaat van de integriteitscontrole begrijpen

**Ondertekende inhoud ongewijzigd** betekent dat de cryptografische handtekening overeenkomt met de huidige PDF. Bij **Wijzigingen na ondertekening** komt de handtekening overeen met een eerdere ondertekende versie en bevat het bestand gegevens die later zijn toegevoegd. Een volgende ondertekenaar, een wijziging in een formulier of aanvullende validatiegegevens kunnen een latere versie opleveren. Controleer bij een document dat meermaals is ondertekend de resultaten van elke handtekening.

Bij **Handtekening komt niet overeen** is de integriteitscontrole van de ondertekende bytes of de handtekeninggegevens mislukt. Een apart resultaat meldt dat een handtekening niet wordt ondersteund of dat verificatiegegevens ontbreken. Bij **Geen digitale handtekeningen gevonden** kan de PDF nog steeds een zichtbare handtekeningafbeelding of een leeg handtekeningveld bevatten.

## Het ondertekeningscertificaat en de vingerafdruk bekijken

Open **Handtekeningdetails** om, indien beschikbaar, de certificaathouder, uitgever, geldigheidsdatums en SHA-256-vingerafdruk te bekijken. Het certificaat is opgenomen in het ondertekende bestand. Vergelijk het met een certificaat uit een bron die je vertrouwt en volg de certificaatcontroles van je organisatie om na te gaan van wie het is en of het is ingetrokken. De ondertekeningstijd in de PDF kan afkomstig zijn van de klok van de ondertekenaar.

## Welke PDF-handtekeningformaten kan ik controleren?

De tool controleert losgekoppelde CMS- of PKCS#7-handtekeningen, PAdES-handtekeningen met `ETSI.CAdES.detached` en RFC 3161-documenttijdstempels. Een documenttijdstempel koppelt een PDF-versie aan een tijd die een tijdstempeldienst heeft vastgelegd. Vertrouwen in het certificaat en eventuele intrekking vereisen een aparte controle.
