## Vérifier un dessin de découpe laser avant de l’envoyer

Ouvrez un SVG ou un DXF ASCII pour inspecter les contours vectoriels à découper. L’aperçu signale les extrémités libres et les segments droits en double, affiche la largeur et la hauteur du dessin et estime la longueur totale de découpe. Essayez le support d’exemple pour voir les marqueurs avant de vérifier votre propre dessin.

## Comprendre les marqueurs et la longueur de découpe

- **Extrémités libres** indique les points d’extrémité qui ne rejoignent aucun autre segment. Vérifiez que les contours à découper, y compris ceux des trous et des fentes, sont fermés. Un tracé de gravure peut rester ouvert volontairement.
- **Segments en double** indique les segments droits dont les extrémités coïncident, quel que soit leur sens. Le logiciel de découpe peut effectuer plusieurs passages sur ce bord. Vérifiez dans votre éditeur les segments qui se chevauchent partiellement.
- **Longueur de découpe estimée** additionne les segments vectoriels du dessin, y compris les doublons et les tracés ouverts. Les courbes sont mesurées à partir d’une approximation. Les déplacements de la machine, les amorces et la compensation de la largeur de coupe dépendent des réglages de découpe.

Le texte, les images matricielles, les remplissages et d’autres objets non pris en charge peuvent être ignorés. Convertissez le texte en contours s’il doit faire partie de la découpe. Pour limiter le rapport aux découpes, exportez leurs contours séparément des calques de gravure ou de construction.

## Confirmer l’échelle du dessin et les dimensions de la plaque

La largeur et la hauteur sont calculées à partir de la géométrie du dessin. Un cadre ou un trait isolé peut donner des dimensions supérieures à celles de la pièce voulue. Utilisez **Comparer aux dimensions de la plaque** si vous connaissez les dimensions disponibles dans l’orientation du dessin.

Le vérificateur lit les unités du DXF lorsqu’elles sont renseignées. Si le DXF est sans unité, sélectionnez les unités utilisées dans votre logiciel de CAO. Les longueurs SVG suivent les unités standard de ce format, dont l’équivalence de 96 pixels par pouce. Avant d’envoyer le fichier, comparez la longueur d’un bord connu aux mesures affichées.

[Consignes de préparation des fichiers de SendCutSend](https://sendcutsend.com/guidelines/)
