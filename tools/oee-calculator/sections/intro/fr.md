## Comment calculer le TRS d’un poste ?

Le taux de rendement synthétique (TRS ou OEE) mesure la part du temps de production planifié consacrée à fabriquer des pièces conformes à la cadence idéale. Limitez le calcul à une machine ou une ligne et à un produit dont le temps de cycle idéal reste constant.

Partez de la [durée du poste](../work-hours-calculator/). Déduisez les pauses sans production prévue. Sur le temps restant, relevez les arrêts, y compris les pannes et les changements de série. Indiquez le temps de cycle le plus court que vous pouvez maintenir, en secondes par pièce. Si un cycle de 60 secondes produit deux pièces, saisissez **30 secondes par pièce**.

## Que représentent la disponibilité, la performance et la qualité ?

- La **disponibilité** est le rapport entre le temps de fonctionnement et le temps de production planifié. Pour obtenir le temps de fonctionnement, retranchez les arrêts du temps planifié.
- Pour la **performance**, divisez le temps idéal pour toutes les pièces par le temps de fonctionnement réel, dans la même unité. Au-delà de 100 %, vérifiez les durées et les quantités.
- Pour la **qualité**, divisez le nombre de pièces conformes du premier coup par le total produit. Comptez chaque pièce une fois dans le total, y compris les rebuts et les pièces à retoucher.

Multipliez les trois taux avant arrondi pour obtenir le TRS. Vous pouvez aussi diviser le temps idéal des pièces conformes par le temps de production planifié. Sans production, ce calcul donne zéro même si le taux de qualité est indéfini.

## Comment se répartissent les minutes planifiées ?

Sur **450 minutes** planifiées, 30 minutes d’arrêt laissent 420 minutes de fonctionnement. À 30 secondes par pièce, les 720 pièces demanderaient 360 minutes à cadence idéale. L’écart de 60 minutes correspond à la perte de cadence. Les 36 pièces non conformes représentent 18 minutes de plus à cadence idéale.

Il reste 684 pièces conformes et **342 minutes de temps utile**, soit **76 % de TRS**. Les pertes de 30, 60 et 18 minutes totalisent 108 minutes. Elles sont exprimées en temps équivalent sur la période planifiée. Toute réparation ultérieure se compte à part. Pour plusieurs postes, additionnez séparément les temps utiles et les temps planifiés avant de les diviser, ou calculez une [moyenne pondérée](../weighted-average-calculator/) par les minutes planifiées.
