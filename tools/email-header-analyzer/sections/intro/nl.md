## De originele e-mailheaders kopiëren

Open de bron van het bericht en kopieer de volledige headers, of open een opgeslagen EML-bestand. Kies in Gmail **Origineel tonen** in het menu Meer van het bericht. In Outlook staan de internetheaders bij de berichtdetails. De analyzer gebruikt het headergedeelte van het bericht en verwerkt dit lokaal in je browser. Zie de instructies voor [Gmail](https://support.google.com/mail/answer/29436?hl=en) en [Outlook](https://support.microsoft.com/en-us/outlook/view-internet-message-headers-in-outlook).

## De SMTP-bezorgroute lezen

Mailservers voegen bovenaan een `Received`-header toe wanneer ze een bericht aannemen. De tijdlijn draait de volgorde van die velden om, zodat de oudste vastgelegde stap eerst staat. Per stap zie je de verzendende en ontvangende servers, het protocol als dat is vermeld en de vastgelegde tijd in UTC. Open **Received-header** om de uitgelezen gegevens met het oorspronkelijke veld te vergelijken. Zie [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.4) en [RFC 5322](https://www.rfc-editor.org/rfc/rfc5322.html).

## Vertragingen tussen stappen interpreteren

De vertraging is het verschil tussen twee opeenvolgende vastgelegde tijden. In het voorbeeld leggen de verzendende en ontvangende relayserver het bericht vast met 42 seconden verschil. Ontbrekende tijdstempels laten gaten in de tijdlijn. Als een tijdstempel vóór de vorige stap ligt, controleer dan of de serverklokken gelijklopen. De headers beschrijven de route zoals die in deze kopie van het bericht staat. Raadpleeg de logboeken van je e-mailprovider om na te gaan waar vertraging ontstond. Je kunt ook controleren of een bericht de inbox bereikte.
