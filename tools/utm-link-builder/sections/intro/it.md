## Crea un link UTM per una campagna

Incolla l’URL di destinazione e compila i campi della campagna. Seleziona **Copia URL** per aggiungere il link generato a una newsletter, a un annuncio o a un post sui social. Seleziona **Usa esempio** per vedere un URL che contiene già un parametro di query e un frammento.

## Scegli i parametri della campagna

Google Analytics consiglia `utm_source` per la sorgente della visita, `utm_medium` per il mezzo di marketing e `utm_campaign` per il nome della campagna. Per una newsletter potresti usare `newsletter`, `email` e `spring_launch`. Aggiungi un ID campagna o una piattaforma di origine se li usi nei report. Usa `utm_term` per una parola chiave a pagamento e `utm_content` per distinguere link o varianti delle creatività. [Guida di Google Analytics agli URL delle campagne](https://support.google.com/analytics/answer/10917952)

## Mantieni i parametri di query e i frammenti esistenti

Il generatore sostituisce un tag UTM quando compili il campo corrispondente. I campi vuoti conservano i tag esistenti. Ad esempio, se un URL termina con `?category=shoes#featured`, la categoria e il frammento vengono conservati quando il generatore aggiunge i tag della campagna. Gli spazi e i caratteri non ASCII vengono codificati nell’URL risultante.

## Usa nomi di campagna coerenti

Analytics può registrare `Newsletter` e `newsletter` come valori separati. Usa la stessa grafia e le stesse maiuscole e minuscole in tutti i link. Per confrontare posizionamenti diversi nella stessa campagna, mantieni il nome della campagna e cambia il valore del contenuto, ad esempio `header_button` e `footer_link`.
