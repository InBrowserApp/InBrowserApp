## Ongeldige JSON herstellen

Plak de tekst of open een UTF-8-bestand en kies **JSON herstellen**. Vergelijk het resultaat met je invoer. Schakel **Wijzigingen tonen** in om toevoegingen onderstreept en verwijderingen doorgestreept te zien. **JSON kopiëren** en **JSON downloaden** gebruiken altijd het schone resultaat, ook als de vergelijking zichtbaar is. Het herstel gebeurt lokaal in je browser.

## Welke JSON-fouten kunnen worden hersteld?

Zo wordt `{name: 'Ada', active: True,}` omgezet in `{"name": "Ada", "active": true}`. De tool zet sleutels tussen dubbele aanhalingstekens, vervangt enkele aanhalingstekens door dubbele, zet de booleaanse waarde om en verwijdert de laatste komma. Hij kan ook opmerkingen en Markdown-codehekken verwijderen, ontbrekende komma’s invoegen en sommige onafgemaakte arrays of objecten sluiten.

Als een API-antwoord halverwege een array eindigt, kan een sluitende haak het weer geldig maken. Ontbrekende records kunnen daarmee niet worden teruggehaald. Controleer het laatste item aan de hand van de bron voordat je het resultaat importeert. Zie je een regel- en kolomnummer, controleer dan die plek en de voorgaande waarde in het origineel en probeer opnieuw.

## Verandert herstel mijn gegevens?

Geldige JSON blijft ongewijzigd. Een getal zoals `9007199254740993` behoudt zijn cijfers omdat de tool de tekst teruggeeft in plaats van die opnieuw op te bouwen uit JavaScript-getallen. Andere toepassingen kunnen grote identificatienummers afronden wanneer ze het bestand lezen.

Bij ongeldige invoer leidt [jsonrepair](https://github.com/josdejong/jsonrepair) een mogelijke correctie af. De tool controleert of het resultaat als JSON kan worden verwerkt. Een tekenreeks is ook geldige JSON en een herhaalde sleutel kan deze controle doorstaan. Controleer de waarden en structuur voordat je erop vertrouwt. Vereist een systeem specifieke velden of typen, valideer het resultaat dan tegen het bijbehorende JSON Schema.
