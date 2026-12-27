## Comment trouver le module d’une roue dentée droite

Comptez les dents de la roue 1 et sélectionnez **Diamètre extérieur** en mm ou en pouces. Mesurez entre les sommets opposés avec un pied à coulisse. Avec un nombre impair de dents, aucun sommet n’est directement opposé et la mesure peut être trop faible. L’usure des sommets réduit aussi la mesure. Comparez l’estimation aux dimensions du catalogue et confirmez l’angle de pression avant de commander une pièce de rechange.

Pour une roue standard de z dents et de diamètre extérieur D en millimètres, le module est `m = D / (z + 2)`. Une roue de 20 dents mesurant 44 mm au sommet a un module de **2 mm**. Si vous connaissez déjà le module ou le pas diamétral, saisissez-le directement. Le pas diamétral compte les dents par pouce de diamètre primitif, donc `DP = 25.4 / m`.

## Diamètre primitif et entraxe

Les cercles primitifs de deux roues standard se touchent à l’entraxe nominal. Le diamètre primitif est `d = m × z`. Avec un module de 2 et 20 et 40 dents, les diamètres sont de 40 et 80 mm. Placez les axes à **60 mm**, soit la moitié de la somme des diamètres primitifs. Laissez la roue 2 vide pour calculer une seule roue. Utilisez le [calculateur de rapport d’engrenage](../gear-ratio-calculator/) pour vérifier la vitesse et le sens de rotation en sortie.

Le pas circulaire est la distance sur le cercle primitif entre les points correspondants de dents voisines, `π × m`. La développante commence sur un cercle de base de diamètre `d × cos(20°)`. Pour une dent de hauteur complète avec un creux de 1,25 module, le diamètre de pied est `d − 2.5 × m`.

## Les roues vont-elles engrener ?

Les deux roues doivent avoir le même module et le même angle de pression. Ces dimensions nominales supposent des roues droites à denture extérieure sans déport de profil. L’outil peut entailler les dents des petites roues et affaiblir leur pied. Vérifiez séparément les interférences, le jeu et la résistance. Les dentures hélicoïdales et les roues à profil déporté nécessitent d’autres calculs.
