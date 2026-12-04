## Aprire un’acquisizione PCAP o PCAPNG

Seleziona **Apri acquisizione** o trascina un file `.pcap` o `.pcapng` nel visualizzatore. Usa un’acquisizione esistente di Wireshark, tcpdump o un altro strumento di acquisizione pacchetti. L’esempio mostra conversazioni UDP e TCP. I file vengono letti sul dispositivo da un worker del browser.

## Esaminare tempi, indirizzi e lunghezze dei pacchetti

**Pacchetti** elenca ogni frame nell’ordine di acquisizione. Il tempo è misurato in secondi dal primo timestamp mostrato sopra la tabella. Le lunghezze sono quelle originali registrate nell’acquisizione. A seconda delle impostazioni di acquisizione, potrebbero essere stati salvati meno byte. Filtra per protocollo, indirizzo IP o porta per trovare rapidamente il traffico cercato.

## Confrontare le conversazioni e verificare i formati supportati

**Conversazioni** raggruppa il traffico tra due estremi in entrambe le direzioni e somma il numero di pacchetti e i byte originali. Il visualizzatore riconosce acquisizioni Ethernet, IP grezzo, loopback e Linux cooked e legge le intestazioni IPv4, IPv6, TCP, UDP, ICMP e ARP. Per gli altri tipi di collegamento mostra comunque tempi e lunghezze dei pacchetti quando il file li contiene. L’anteprima legge e riepiloga fino a 200.000 pacchetti. Il contenuto dei pacchetti non viene mostrato nell’anteprima.
