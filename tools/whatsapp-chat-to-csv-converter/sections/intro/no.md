## Eksporter en WhatsApp-chat til Excel eller Google Sheets

På Android åpner du en individuell chat eller en gruppechat, trykker på menyen med tre prikker og velger **Mer → Eksporter chat**. På iPhone trykker du på kontaktens eller gruppens navn øverst i chatten, og velger deretter **Eksporter chat**. Velg **Uten medier** hvis du bare trenger meldingene, og lagre filen der du enkelt finner den igjen. Se [hjelpesenteret til WhatsApp](https://faq.whatsapp.com/1180414079177245/) for en trinnvis veiledning.

Kontroller forhåndsvisningen og last ned CSV-filen. I Excel velger du **Data → Fra tekst/CSV**, UTF-8 og komma som skilletegn. I Google Sheets importerer du CSV-filen som en fil. Importer avsender- og meldingskolonnene som tekst for å bevare telefonnumre og innledende nuller.

## Hva hver rad inneholder

CSV-filen har fire faste kolonnenavn. En melding fra Alex klokken 09:30 den 14. mai 2026 gir disse verdiene.

```text
Date,Time,Sender,Message
2026-05-14,09:30,Alex,Hi!
```

Klokkeslettene følger lokal tid i eksportfilen. Valget for datorekkefølge vises bare hvis det er uklart om dagen eller måneden kommer først i filen. For eksempel kan `04/05/2026` bety 4. mai eller 5. april. Velg i så fall formatet som ble brukt på telefonen før du laster ned CSV-filen. Sammenlign de første radene med den opprinnelige chatten.

Linjeskift i en melding blir i én celle. Systemmeldinger uten avsender lar den cellen stå tom. Tekst som kan starte en regnearkformel, får en apostrof foran. Bruk [CSV-redigeringen](../csv-editor/) til å kontrollere radene eller [sladde kolonner](../csv-column-redactor/) før du deler.

## Hvilke filer kan jeg konvertere?

Behandle én eksportert samtale om gangen. En ZIP-fil kan inneholde medier, men konverteren leser bare chatteksten. Henvisninger til vedlegg forblir tekst. Den kan ikke åpne krypterte sikkerhetskopier eller gjenopprette slettede meldinger. Uvanlige tidsstempelformater og innlimte meldingshoder kan påvirke gruppering av linjer.

Konverteringen skjer i nettleseren. Den nedlastede filen kan inneholde private meldinger og telefonnumre. Åpne [WhatsApp-chatviseren](../whatsapp-chat-viewer/) for å søke i samtalen eller skrive ut et utdrag.
