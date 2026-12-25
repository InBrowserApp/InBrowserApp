## C#-klassen uit een JSON-respons genereren

Plak een JSON-object of array of open een UTF-8 JSON-bestand. Kies een naam voor de hoofdklasse en kopieer de code of download `Models.cs`. Generatie gebeurt in je browser. Eigenschapsnamen staan in de broncode, dus controleer ze vóór delen.

Zo levert `{"user_id":42,"isActive":true}` een `long`-eigenschap `UserId` en een `bool`-eigenschap `IsActive` op. De `JsonPropertyName`-attributen behouden de oorspronkelijke JSON-sleutels, ook als C#-namen moeten veranderen.

## Gegevens lezen met System.Text.Json

Voeg het gegenereerde bestand toe aan een .NET 8-project. Deserialiseer met de standaardklassenaam en een string `json` als volgt:

```csharp
var result = System.Text.Json.JsonSerializer.Deserialize<Response>(json);
```

Een array op het hoogste niveau genereert een collectieklasse. Voor `[{"id":1,"name":"Ada"},{"id":2}]` controleert de generator beide records en maakt `Name` nullable omdat het tweede record dit weglaat. Een ontbrekende eigenschap en expliciete null kunnen in C# beide null worden.

## Afgeleide typen controleren

Strings blijven strings, inclusief datums en identificaties met voorloopnullen. Gewone gehele getallen gebruiken `long` en gebruikelijke breukgetallen `decimal`. Lege arrays, velden met alleen null, onverenigbare waarden en getallen buiten de ondersteunde precisie kunnen `JsonElement` opleveren. Controleer die velden tegen de API-documentatie.

Een voorbeeld kan niet elk verplicht veld of elke toekomstige waarde vaststellen. Test meer antwoorden voordat je op het model vertrouwt. Gebruik de [JSON Schema-generator](../json-schema-generator/) voor een aparte beschrijving of [JSON naar TypeScript](../json-to-typescript-zod/) voor een webclient.
