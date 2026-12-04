## Öppna en PCAP- eller PCAPNG-insamling

Välj **Öppna insamling** eller släpp en `.pcap`- eller `.pcapng`-fil i visaren. Använd en befintlig insamling från Wireshark, tcpdump eller ett annat verktyg för paketinsamling. Exemplet visar både UDP- och TCP-konversationer. Filerna läses på din enhet i en webbläsarworker.

## Läs pakettider, adresser och längder

Under **Paket** visas varje ram i insamlingsordning. Tiden mäts i sekunder från den första tidsstämpeln ovanför tabellen. Paketlängderna är de ursprungliga längder som registrerats i insamlingen. Beroende på insamlingsinställningarna kan färre byte ha sparats. Filtrera på protokoll, IP-adress eller port för att snabbt hitta trafik.

## Jämför konversationer och se vilka format som stöds

Under **Konversationer** grupperas trafik mellan två slutpunkter i båda riktningarna och antalet paket och ursprungliga byte summeras. Visaren känner igen insamlingar av Ethernet, raw IP, loopback och Linux cooked och läser huvuden för IPv4, IPv6, TCP, UDP, ICMP och ARP. För andra länktyper visas fortfarande pakettider och längder om filen innehåller dem. Förhandsvisningen läser och sammanfattar högst 200 000 paket. Paketens innehåll visas inte i förhandsvisningen.
