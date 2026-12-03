## Kontroller Google Shopping-feeden før opplasting

Åpne en produktfil for Google Merchant Center eller lim inn innholdet. Verktøyet leser tabulatordelt tekst og XML-feeder for Google i RSS- eller Atom-format. Du kan også kontrollere CSV-data før du lagrer dem som en tabulatordelt fil for Merchant Center. Velg **Prøv eksempel** for å se hvordan manglende attributter og ugyldige lenker vises. Filen behandles i nettleseren din.

## Rett opp attributter, priser, lagerstatus og lenker

Hvert produkt trenger en unik `id` og grunnleggende attributter som tittel, beskrivelse, produktlenke, bildelenke, pris og lagerstatus. Bruk engelske attributtnavn og understrek i navn som `image_link`. Rapporten viser raden i regnearket eller varen i XML-filen og oppgir produkt-ID-en når den finnes.

Skriv priser som `19.99 USD`, med desimalpunktum og en valutakode på tre bokstaver. For lagerstatus bruker du `in_stock`, `out_of_stock`, `preorder` eller `backorder`. Legg til `availability_date` for forhåndsbestilte og restbestilte varer. Bruk fullstendige HTTP- eller HTTPS-lenker og kod mellomrom i nettadresser som `%20`.

## Kontroller den oppdaterte feeden på nytt

Rediger originalfilen. Åpne den på nytt eller lim inn de oppdaterte opplysningene og velg **Kontroller feeden**. I tekstfiler er rad 1 overskriftsraden. I XML nummereres varene i den rekkefølgen de står i filen.

Kontrollen vurderer innholdet i feeden og formatet på lenkene. Merchant Center sammenligner også feeden med produktsidene og bruker regler for markedet, kategorien og kontoen din. Se [Googles spesifikasjon for produktdata](https://support.google.com/merchants/answer/7052112?hl=en) for disse kravene og flere attributter.
