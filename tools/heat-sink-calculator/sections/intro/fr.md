## Quel dissipateur thermique choisir ?

Utilisez la résistance thermique maximale pour présélectionner des dissipateurs adaptés à un seul composant de puissance à charge constante. Plus la valeur en °C/W est faible, moins la température augmente à flux thermique égal. La valeur numérique est identique en K/W. Comparez les caractéristiques pour le débit d’air et l’orientation de montage prévus dans le coffret.

Saisissez la **puissance dissipée sous forme de chaleur**. Veillez à la distinguer de la puissance fournie à la charge. Par exemple, un régulateur linéaire présentant une chute de tension de 5 V sous 2 A dissipe environ 10 W si l’on néglige sa consommation propre. Pour une charge résistive, le [calculateur de loi d’Ohm](../ohms-law-calculator/) permet de déterminer la puissance.

Retenez la température de l’air la plus élevée prévue près du dissipateur. Fixez une limite de conception inférieure à la température maximale absolue de jonction du composant. Relevez **RθJC** pour la face du boîtier en contact avec le dissipateur. Utilisez **RθCS** pour le tampon ou la pâte thermique et le contact de montage. La résistance jonction-air ambiant ne remplace aucune de ces deux valeurs.

## Comment calculer la résistance thermique du dissipateur ?

La résistance maximale admissible entre le dissipateur et l’air ambiant est `RθSA = (Tlimit − Ta) / P − RθJC − RθCS`. Pour 10 W, un air ambiant à 40 °C, une limite de jonction de 100 °C, une résistance jonction-boîtier de 1,5 °C/W et une résistance d’interface de 0,5 °C/W, il faut un dissipateur de **4 °C/W ou moins**. Si nécessaire, le maximum affiché est arrondi par défaut.

Saisissez 3 °C/W pour vérifier les températures avec ce dissipateur. À partir de 40 °C, ajoutez 30 °C pour le dissipateur, 5 °C pour l’interface et 15 °C à l’intérieur du composant. La base du dissipateur atteint 70 °C, le boîtier 75 °C et la jonction 90 °C. Il reste une marge de 10 °C.

## Quand cette estimation est-elle valable ?

Ce modèle en série suppose que la quasi-totalité de la chaleur traverse le boîtier et le dissipateur. Il ne tient pas compte d’un transfert thermique important par le circuit imprimé, des dissipateurs partagés ni des impulsions brèves. Le débit d’air, la pression de contact et les pertes de puissance peuvent varier en fonctionnement. Vérifiez les températures dans les conditions les plus défavorables avant de vous fier à cette estimation.
