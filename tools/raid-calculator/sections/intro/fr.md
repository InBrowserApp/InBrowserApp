## Quelle capacité pour mon NAS ?

Indiquez le nombre de disques actifs et la capacité inscrite sur chacun. Par exemple, quatre disques de 8 TB offrent **32 TB** de capacité brute. En RAID 5, **24 TB** sont utilisables (environ **21,83 TiB**) et une panne de disque est tolérée. RAID 6 et RAID 10 offrent tous deux **16 TB**, mais des deux, seul le RAID 6 tolère la panne de deux disques quelconques.

## Comment les niveaux RAID utilisent la capacité

Pour **N** disques identiques de capacité **S**, l’efficacité du stockage est la capacité utilisable divisée par la capacité brute **N × S**.

- **RAID 0** répartit les données sur les disques. Les **N × S** sont entièrement utilisables, mais la perte d’un disque peut détruire la grappe.
- **RAID 1** conserve les mêmes données sur chaque disque. Ce calculateur suppose un miroir multiple : vous disposez de **S** et pouvez perdre jusqu’à **N − 1** disques. Certains contrôleurs ne prennent en charge que les miroirs à deux disques.
- **RAID 5** utilise une parité répartie équivalente à un disque, laissant **(N − 1) × S**. **RAID 6** utilise une double parité et laisse **(N − 2) × S**.
- **RAID 10** répartit les données entre des paires en miroir, laissant **N × S ÷ 2**. La perte des deux disques d’une paire peut détruire la grappe.

## Pourquoi mon système affiche-t-il moins d’espace ?

Les fabricants comptent **1 TB** comme mille milliards d’octets. Un **TiB** contient **1 099 511 627 776 octets**. Une même capacité s’exprime donc par un nombre plus petit en TiB. Les métadonnées du système de fichiers, les partitions système et les instantanés peuvent réduire davantage l’espace disponible.

Avant l’achat, vérifiez les configurations prises en charge par votre appareil. Des disques de tailles différentes et les grappes hybrides propres aux fabricants peuvent donner d’autres résultats. Le RAID ne remplace pas une sauvegarde séparée contre les suppressions ou les rançongiciels. Le [calculateur de temps de transfert](/tools/download-time-calculator/) permet d’estimer la durée d’une sauvegarde réseau.
