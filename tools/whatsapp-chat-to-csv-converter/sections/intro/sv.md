## Exportera en WhatsApp-chatt till Excel eller Google Sheets

På Android öppnar du en enskild chatt eller en gruppchatt. Tryck på menyn med tre punkter och välj **Mer → Exportera chatt**. På iPhone trycker du på kontaktens eller gruppens namn högst upp i chatten och väljer sedan **Exportera chatt**. Välj **Utan media** om du bara behöver meddelandena och spara filen där du lätt hittar den. Mer information finns i [WhatsApps hjälpcenter](https://faq.whatsapp.com/1180414079177245/).

Kontrollera förhandsgranskningen och ladda ner CSV-filen. I Excel väljer du **Data → Från text/CSV**, UTF-8 och komma som avgränsare. Importera CSV-filen som en fil i Google Sheets. Importera kolumnerna för avsändare och meddelande som text för att behålla telefonnummer och inledande nollor.

## Vad varje rad innehåller

CSV-filen har fyra fasta kolumnrubriker. Ett meddelande från Alex klockan 09:30 den 14 maj 2026 ger dessa värden.

```text
Date,Time,Sender,Message
2026-05-14,09:30,Alex,Hi!
```

Klockslagen följer den lokala tiden i exportfilen. Valet av datumformat visas bara om det inte framgår av datumen i filen om dagen eller månaden står först. Till exempel kan `04/05/2026` betyda 4 maj eller 5 april. Välj i så fall det format som användes på telefonen innan du laddar ner CSV-filen. Jämför de första raderna med den ursprungliga chatten.

Radbrytningar i ett meddelande stannar i en cell. Systemmeddelanden utan avsändare lämnar den cellen tom. Text som kan starta en kalkylbladsformel får en inledande apostrof. Använd [CSV-redigeraren](../csv-editor/) för att granska raderna eller [maskera kolumner](../csv-column-redactor/) innan du delar.

## Vilka filer kan jag konvertera?

Bearbeta en exporterad konversation åt gången. En ZIP-fil kan innehålla media, men konverteraren läser bara chattens text. Hänvisningar till bilagor förblir text. Den kan inte öppna krypterade säkerhetskopior eller återställa raderade meddelanden. Ovanliga tidsstämpelformat och inklistrade meddelanderubriker kan påverka hur rader grupperas.

Konverteringen sker i webbläsaren. Den nedladdade filen kan innehålla privata meddelanden och telefonnummer. Öppna [WhatsApp-chattvisaren](../whatsapp-chat-viewer/) för att söka i konversationen eller skriva ut ett utdrag.
