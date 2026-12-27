## Quelle longueur d’évent pour un caisson de basses ?

Pour **50 L** nets accordés à **35 Hz** avec un évent circulaire de **10 cm de diamètre intérieur**, comptez **31,15 cm (12,26 po)**. Un bout affleure la façade, l’autre débouche librement dans le caisson. Comptez l’épaisseur du panneau si le perçage fait partie de l’évent.

Entrez le volume net, le diamètre intérieur et le nombre d’évents identiques. La longueur indiquée vaut pour **chaque évent**. Pour vérifier un caisson existant, choisissez **Fréquence d’accord** et saisissez la longueur mesurée d’un tube.

## Volume net et section des évents

Calculez le [volume à vide](../volume-calculator/) avec les dimensions intérieures. Déduisez le haut-parleur, les renforts et la partie des tubes dans le caisson, air des tubes compris. Si la longueur obtenue modifie le volume occupé, corrigez le volume net et recommencez.

Deux évents de même diamètre doublent la section. À volume net et accord constants, les tubes doivent être plus longs. Vérifiez leur encombrement et laissez l’air circuler aux sorties intérieures.

## Formule et correction d’extrémité

Pour un caisson bass-reflex, une approximation du modèle de Helmholtz donne `L = 23562.5 × N × D² / (V × f²) − k × D`. `L` et `D` sont la longueur physique et le diamètre intérieur en cm, `V` le volume net en litres, `f` la fréquence d’accord en Hz et `N` le nombre d’évents. La section totale vaut `N × π × D² / 4`.

L’air devant les ouvertures oscille aussi. La correction `k × D` tient compte de cette longueur acoustique supplémentaire. Prenez `k = 0.732` pour une extrémité affleurant un grand panneau plat et une libre, `0.614` pour deux libres et `0.850` pour deux sur panneau. Le panneau entoure l’ouverture et se distingue d’un évasement arrondi.

Le calcul ignore les évents à fente, les grands évasements, les parois proches et la vitesse de l’air. Mesurez l’accord avant la fixation définitive. Pour le câblage, utilisez le [calculateur d’impédance des subwoofers](../subwoofer-wiring-calculator/).
