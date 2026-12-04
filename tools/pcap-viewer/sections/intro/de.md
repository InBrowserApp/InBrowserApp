## Eine PCAP- oder PCAPNG-Aufzeichnung öffnen

Wähle **Aufzeichnung öffnen** oder lege eine `.pcap`- oder `.pcapng`-Datei im Viewer ab. Verwende eine vorhandene Aufzeichnung aus Wireshark, tcpdump oder einem anderen Tool zur Paketerfassung. Das Beispiel zeigt UDP- und TCP-Kommunikationsverbindungen. Dateien werden auf deinem Gerät in einem Browser-Worker gelesen.

## Paketzeiten, Adressen und Längen lesen

Unter **Pakete** werden alle Frames in der Reihenfolge der Aufzeichnung aufgeführt. Die Zeit wird in Sekunden ab dem ersten Zeitstempel über der Tabelle gemessen. Die Paketlängen sind die ursprünglich in der Aufzeichnung erfassten Längen. Je nach Erfassungseinstellungen wurden möglicherweise weniger Bytes gespeichert. Filtere nach Protokoll, IP-Adresse oder Port, um Datenverkehr schnell zu finden.

## Kommunikationsverbindungen vergleichen und unterstützte Formate prüfen

Unter **Verbindungen** wird der Datenverkehr zwischen zwei Endpunkten in beiden Richtungen gruppiert; Paketanzahl und ursprüngliche Bytes werden summiert. Der Viewer erkennt Ethernet-, Raw-IP-, Loopback- und Linux-Cooked-Aufzeichnungen und liest Header von IPv4, IPv6, TCP, UDP, ICMP und ARP. Bei anderen Verbindungstypen werden Paketzeiten und -längen weiterhin angezeigt, sofern die Datei sie enthält. Die Vorschau liest höchstens 200.000 Pakete und fasst diese zusammen. Paketinhalte werden in der Vorschau nicht angezeigt.
