## Vérifier les fichiers d’assemblage du circuit avant la commande

Ouvrez la nomenclature d’un circuit imprimé (BOM) et la liste de placement des composants (CPL) correspondante, aussi appelée fichier pick-and-place ou fichier de centroïdes. L’outil compare les repères de composants comme `R1`, `C12` et `U3`. Il indique les repères présents dans un seul fichier, signale les doublons et vérifie que les lignes de placement contiennent des coordonnées X et Y numériques.

Utilisez des exports de la même révision du circuit et du même ensemble de composants à monter. Le navigateur lit les fichiers localement.

## Interpréter la comparaison

- **Absent de la CPL** indique qu’un composant de la nomenclature n’a pas de ligne de placement. Vérifiez si son empreinte a été exclue de l’export des positions ou si son repère a changé.
- **Absent de la BOM** indique qu’un placement n’a pas d’entrée correspondante dans la nomenclature. Vérifiez que les deux fichiers correspondent à la même révision du circuit et à la même variante d’assemblage.
- **Repère en double** indique qu’un repère apparaît plusieurs fois dans le même fichier. Retrouvez l’entrée répétée à l’aide des numéros de ligne, y compris quand le doublon se trouve dans une même ligne de nomenclature groupée.
- **X/Y manquantes ou non valides** indique qu’une coordonnée est vide ou illisible dans une ligne de placement. Les coordonnées nulles ou négatives sont valides si elles suivent l’origine de placement du circuit.

Un point de test, un repère fiduciel ou un composant marqué DNP (à ne pas monter) peut figurer volontairement dans un seul fichier. Le rapport vous aide à déterminer les écarts à corriger. Vérifiez la rotation, la face du circuit et les références de pièces dans votre éditeur de PCB ou auprès du service d’assemblage.

## Préparer l’export de la nomenclature et des positions

Choisissez des fichiers CSV, TSV ou XLSX. Pour la CPL, vous pouvez aussi utiliser un fichier texte de positions KiCad. Les en-têtes courants sont `Designator`, `Reference` et `Ref` pour les repères, et `Mid X` / `Mid Y` ou `PosX` / `PosY` pour les coordonnées. Pour un fichier XLSX, l’outil utilise la première feuille contenant les colonnes requises.

Une cellule de la BOM contenant `R1, R2, R3` compte pour trois repères. Utilisez un seul repère par ligne dans le fichier de placement. Essayez les fichiers d’exemple pour voir comment le rapport présente une nomenclature groupée, un placement en double et une coordonnée incomplète.

[Exigences de JLCPCB pour le fichier pick-and-place](https://jlcpcb.com/help/article/pick-place-file-for-pcb-assembly) · [Documentation d’export de l’éditeur de PCB de KiCad](https://docs.kicad.org/9.0/en/pcbnew/pcbnew.html)
