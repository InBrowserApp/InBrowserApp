## Åpne et PCAP- eller PCAPNG-opptak

Velg **Åpne opptak** eller slipp en `.pcap`- eller `.pcapng`-fil i visningen. Bruk et eksisterende opptak fra Wireshark, tcpdump eller et annet verktøy for pakkeopptak. Eksempelet viser både UDP- og TCP-samtaler. Filene leses på enheten din i en nettleserworker.

## Les pakketider, adresser og lengder

Under **Pakker** vises hver ramme i opptaksrekkefølge. Tiden måles i sekunder fra det første tidsstempelet over tabellen. Pakkelengdene er de opprinnelige lengdene som er registrert i opptaket. Avhengig av opptaksinnstillingene kan færre byte ha blitt lagret. Filtrer etter protokoll, IP-adresse eller port for å finne trafikk raskt.

## Sammenlign samtaler og se støttede formater

Under **Samtaler** grupperes trafikk mellom to endepunkter i begge retninger, og antall pakker og opprinnelige byte summeres. Visningen gjenkjenner opptak av Ethernet, raw IP, loopback og Linux cooked og leser headere for IPv4, IPv6, TCP, UDP, ICMP og ARP. For andre lenketyper vises fortsatt pakketider og lengder når filen inneholder dem. Forhåndsvisningen leser og oppsummerer opptil 200 000 pakker. Pakkeinnhold vises ikke i forhåndsvisningen.
