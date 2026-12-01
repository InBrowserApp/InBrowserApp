## Läs OpenAPI-dokumentation från en lokal fil

Öppna din OpenAPI-fil i YAML eller JSON, eller klistra in innehållet och välj **Visa dokumentation**. Visaren gör OpenAPI 3.0- och 3.1-dokument till sökbar dokumentation. Använd den för att kontrollera ett API-kontrakt under utvecklingen, granska en specifikation du fått eller se vilka fält en slutpunkt tar emot. Dokumentet stannar i din webbläsare.

## Se vad en slutpunkt tar emot och returnerar

Välj **Använd exempel** och sedan `GET /books/{id}`. Under **Parametrar** ser du att `id` måste anges i sökvägen. Fäll ut svaret `200` under **Svar** och välj `Book` för att granska det återanvändbara schemat. Om du väljer skrivåtgärden `POST /books` visas innehållstypen, schemat och eventuella exempel från specifikationen under **Begärans innehåll**.

## Öppna en specifikation som är uppdelad i flera filer

Visaren följer referenser inom dokumentet, som `#/components/schemas/Book`. Om en referens pekar på en annan fil eller en webbadress kan du samla filerna i ett enda OpenAPI-dokument och öppna det. De delar av specifikationen som redan finns i dokumentet går att läsa direkt.
