## Genera un record TXT per DMARC

Inserisci il dominio che usi negli indirizzi del campo From delle tue email, scegli un criterio e aggiungi le caselle che devono ricevere i report aggregati. Il generatore aggiorna il record DNS man mano che modifichi i campi. Copia separatamente nome e valore in un record TXT presso il tuo provider DNS. Per `example.com`, il nome completo è `_dmarc.example.com`. Se il provider aggiunge il nome della zona, ometti quel suffisso. Ad esempio, il nome relativo di `_dmarc.news.example.com` nella zona `example.com` è `_dmarc.news`. Se hai già pubblicato un record DMARC, aggiorna quello esistente.

## Scegli un criterio DMARC

Inizia con `p=none` se vuoi capire quali mittenti superano i controlli DMARC. L’aggiunta di un indirizzo per i report aggregati inserisce il tag `rua`. Questo esempio richiede l’invio dei report senza chiedere di mettere in quarantena o rifiutare i messaggi.

```text
v=DMARC1; p=none; rua=mailto:reports@example.com
```

Esamina i report e verifica che i mittenti legittimi superino i controlli con SPF o DKIM allineati. `p=quarantine` chiede ai server destinatari di trattare come sospetti i messaggi che non superano i controlli. `p=reject` chiede di rifiutarli ed è in genere adatto ai domini con un controllo rigoroso degli invii. Applica questo criterio solo quando i messaggi legittimi sono firmati con DKIM allineato. I server destinatari applicano le proprie regole di recapito. Nelle impostazioni avanzate puoi scegliere un criterio diverso per i sottodomini o richiedere una corrispondenza esatta del dominio per l’allineamento DKIM o SPF.

## Pubblica e verifica il record

Salva il record TXT presso il provider DNS e cerca il nome completo quando la modifica si è propagata. Se il provider impone un limite di 255 byte per stringa, suddividi i valori più lunghi in più stringhe tra virgolette all’interno dello stesso record TXT. Se un indirizzo per i report aggregati appartiene al dominio di un’altra organizzazione, il dominio di destinazione potrebbe dover autorizzare la ricezione dei report. Il generatore crea il record nel browser. La pubblicazione, la verifica DNS e la ricezione dei report passano attraverso i tuoi provider DNS ed email. Consulta la [RFC 9989 sui criteri DMARC](https://www.rfc-editor.org/rfc/rfc9989.html) e la [RFC 9990 sui report aggregati](https://www.rfc-editor.org/rfc/rfc9990.html).
