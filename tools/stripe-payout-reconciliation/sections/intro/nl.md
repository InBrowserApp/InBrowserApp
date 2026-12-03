## Vergelijk Stripe-uitbetalingen met bijschrijvingen

Open **Payout reconciliation** in Stripe en download de CSV **Itemized** voor automatische uitbetalingen. Neem de uitbetalings-ID en -datum, de saldotransactie-ID, de rapportagecategorie, de valuta en de bruto-, kosten- en nettobedragen op. Voeg de uitbetalingsreferentie of tracking-ID toe als die beschikbaar is. Exporteer het afschrift van dezelfde bankrekening over een periode waarin deze uitbetalingen vallen.

Open beide CSV-bestanden en koppel zo nodig de kolommen voor datum, bedrag en valuta uit het bankafschrift. Kies de valuta van de bankrekening als het bestand geen valutakolom heeft. Bedragen staan in hele valuta-eenheden met eventueel decimalen, bijvoorbeeld `1234.56` USD. Inkomende bedragen op het bankafschrift moeten positief zijn. Je kunt ook een kolom met een referentie of omschrijving koppelen om uitbetalingen beter te herkennen. Beide bestanden blijven in je browser.

Zet de kolomnamen op de eerste rij van de bank-CSV. Gebruik in de Stripe-export een punt als decimaalteken voor bedragen.

## Controleer koppelingen, kosten en terugbetalingen per uitbetaling

De tool groepeert Stripe-rijen per uitbetalings-ID, telt de nettobedragen op en toont de kosten en terugbetalingen in die valuta. Hij zoekt eerst naar een unieke uitbetalings-ID, uitbetalingsreferentie of tracking-ID. Als de referentie overeenkomt maar het bedrag of de valuta afwijkt, blijft de regel in het rapport staan ter controle. Zonder referentie stelt de tool een unieke bijschrijving voor met hetzelfde bedrag en dezelfde valuta binnen drie dagen van de Stripe-uitbetalingsdatum.

Controleer het bankafschrift voordat je een koppeling kiest als meerdere bijschrijvingen of uitbetalingen mogelijk overeenkomen. De Stripe-uitbetalingsdatum is een rapportagedatum. De bank kan de bijschrijving op een andere dag boeken. Andere stortingen in het bankbestand kunnen als niet-gekoppelde bijschrijvingen worden weergegeven.

## Exporteer verschillen voor verdere controle

Kies **Verschillen exporteren** om voorgestelde koppelingen, verschillen in bedrag of valuta en niet-gekoppelde rijen in een CSV op te slaan. Gebruik de uitbetalings-ID en het rijnummer van het bankafschrift om elke regel in de oorspronkelijke bestanden terug te vinden. Raadpleeg het [Stripe-rapport voor uitbetalingsafstemming](https://docs.stripe.com/reports/payout-reconciliation) voor de exportvelden en de timing van automatische uitbetalingen.

Het verschil is de bankbijschrijving min het Stripe-nettobedrag. Dit wordt alleen berekend als beide bedragen dezelfde valuta hebben.
