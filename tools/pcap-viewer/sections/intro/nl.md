## Een PCAP- of PCAPNG-opname openen

Kies **Opname openen** of sleep een `.pcap`- of `.pcapng`-bestand naar de viewer. Gebruik een bestaande opname uit Wireshark, tcpdump of een ander programma voor pakketopname. Het voorbeeld toont zowel UDP- als TCP-conversaties. Bestanden worden op je apparaat gelezen in een browserworker.

## Pakkettijden, adressen en lengtes lezen

Onder **Pakketten** staan alle frames in opnamevolgorde. De tijd wordt gemeten in seconden vanaf de eerste tijdstempel boven de tabel. De pakketlengtes zijn de oorspronkelijke lengtes die in de opname zijn vastgelegd. Afhankelijk van de opname-instellingen zijn mogelijk minder bytes opgeslagen. Filter op protocol, IP-adres of poort om verkeer snel te vinden.

## Conversaties vergelijken en ondersteunde formaten bekijken

Onder **Conversaties** wordt verkeer tussen twee eindpunten in beide richtingen gegroepeerd en worden aantallen pakketten en oorspronkelijke bytes opgeteld. De viewer herkent opnamen van Ethernet, raw IP, loopback en Linux cooked en leest headers van IPv4, IPv6, TCP, UDP, ICMP en ARP. Bij andere verbindingstypen worden pakkettijden en lengtes nog steeds weergegeven als het bestand die bevat. Het voorbeeld leest maximaal 200.000 pakketten en vat deze samen. Pakketinhoud wordt niet in het voorbeeld weergegeven.
