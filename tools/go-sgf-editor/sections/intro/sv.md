## Öppna och spela igenom ett goparti från en SGF-fil

Öppna en `.sgf`-fil eller klistra in ett goparti och välj **Läs in SGF**. Använd navigeringsknapparna för att gå igenom partiet. När en ställning har flera fortsättningar kan du välja vilken variant du vill följa. Stenar i uppställda ställningar, handikappstenar, pass och kommentarer från filen bevaras.

## Registrera drag, varianter och kommentarer

Välj ett bräde på 9×9, 13×13 eller 19×19 för ett nytt parti. Välj en skärningspunkt för att lägga en sten i den färg som står på tur, eller välj **Passa** för att avstå från att spela en sten. Gå tillbaka till en tidigare ställning och spela ett annat drag för att skapa en variant. Använd **Kommentar till ställningen** för att förklara ett drag eller lägga till en lektionsanteckning. Välj **Ladda ned SGF** för att spara hela variantträdet eller kopiera SGF-texten till ett visningsprogram för go eller ett analysverktyg.

## Vad är Smart Game Format?

SGF är ett textformat för brädspelspartier. För go lagras drag, uppställda ställningar, kommentarer och alternativa dragföljder i ett träd. I det här exemplet på ett 9×9-bräde spelar svart i mitten och vit har två möjliga fortsättningar.

```text
(;FF[4]GM[1]CA[UTF-8]SZ[9];B[ee](;W[ge])(;W[eg]))
```

Redigeraren bearbetar filerna i webbläsaren. Den hanterar ett goparti i taget på ett kvadratiskt bräde med högst 25 linjer per sida.
