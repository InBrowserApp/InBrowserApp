## Ouvrir une capture PCAP ou PCAPNG

Choisissez **Ouvrir une capture** ou déposez un fichier `.pcap` ou `.pcapng` dans la visionneuse. Utilisez une capture existante provenant de Wireshark, de tcpdump ou d’un autre outil de capture de paquets. L’exemple présente des conversations UDP et TCP. Les fichiers sont lus sur votre appareil dans un worker du navigateur.

## Consulter les temps, adresses et longueurs des paquets

**Paquets** répertorie chaque trame dans l’ordre de capture. Le temps est mesuré en secondes à partir du premier horodatage affiché au-dessus du tableau. Les longueurs correspondent aux longueurs d’origine enregistrées dans la capture. Selon les paramètres de capture, moins d’octets peuvent avoir été enregistrés. Filtrez par protocole, adresse IP ou port pour trouver rapidement le trafic recherché.

## Comparer les conversations et vérifier les formats pris en charge

**Conversations** regroupe le trafic entre deux extrémités dans les deux sens et totalise les paquets et les octets d’origine. La visionneuse reconnaît les captures Ethernet, IP brut, loopback et Linux cooked, et lit les en-têtes IPv4, IPv6, TCP, UDP, ICMP et ARP. Pour les autres types de liaison, les temps et les longueurs des paquets restent affichés lorsque le fichier les contient. L’aperçu lit et récapitule jusqu’à 200 000 paquets. Le contenu des paquets n’est pas affiché dans l’aperçu.
