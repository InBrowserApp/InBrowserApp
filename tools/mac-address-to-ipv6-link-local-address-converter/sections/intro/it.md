## Cos’è un indirizzo IPv6 link-local?

I dispositivi sullo stesso collegamento di rete usano gli indirizzi IPv6 link-local per operazioni come il rilevamento dei nodi vicini. Questi indirizzi appartengono al blocco `fe80::/10` e i router mantengono il traffico link-local sul collegamento di origine. Il convertitore ricava un possibile indirizzo link-local da un MAC a 48 bit con il metodo EUI-64 modificato descritto nella [RFC 4291](https://www.rfc-editor.org/rfc/rfc4291.html#appendix-A).

### Quando usarlo

Scegli **Singolo indirizzo** per verificare una corrispondenza oppure **In blocco** per convertire un elenco di dispositivi e portare i risultati in un foglio di calcolo. Per conoscere l’indirizzo effettivamente in uso, controlla le impostazioni di rete del dispositivo. Il dispositivo potrebbe usare un indirizzo assegnato manualmente o un altro identificatore di interfaccia, come quelli descritti nella [RFC 8064](https://www.rfc-editor.org/rfc/rfc8064.html).

### Come funziona la conversione con EUI-64

1. Normalizza l'indirizzo MAC a 48 bit.
2. Inverti il bit universale/locale (`U/L bit`) nel primo byte.
3. Inserisci `ff:fe` al centro per creare un identificatore di interfaccia a 64 bit.
4. Inserisci l’identificatore di interfaccia dopo `fe80::` per formare l’indirizzo link-local.

### Formati di input supportati

- `00:11:22:33:44:55`
- `00-11-22-33-44-55`
- `0011.2233.4455`
- `001122334455`

### Conversione in blocco ed esportazione CSV

Seleziona **In blocco** e incolla un indirizzo MAC per riga. Per esempio, `00:11:22:33:44:55` diventa `fe80::211:22ff:fe33:4455` e `AA-BB-CC-DD-EE-FF` diventa `fe80::a8bb:ccff:fedd:eeff`. Puoi combinare formati supportati diversi nello stesso elenco.

Ogni risultato conserva il numero di riga e l’indirizzo MAC originali, anche quando un indirizzo compare più volte. Il convertitore salta le righe vuote e segnala quelle non valide, così puoi correggerle nell’elenco. Con **Scarica CSV** esporti le righe convertite nell’ordine di inserimento, con i campi `line`, `mac_address` e `ipv6_link_local`. La conversione e l’esportazione avvengono nel browser.

### Suffisso di interfaccia opzionale

Inserisci un’interfaccia come `eth0` o `en0` quando un comando locale richiede un indice di zona per scegliere il collegamento di rete. Il convertitore aggiunge `%` seguito dal nome dell’interfaccia al singolo risultato o a tutti i risultati del blocco. Lascia il campo vuoto per ottenere indirizzi IPv6 senza suffisso.
