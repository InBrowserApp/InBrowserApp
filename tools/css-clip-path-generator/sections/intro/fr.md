## Comment créer un tracé de découpe CSS

Choisissez une forme de départ et déplacez ses points numérotés. Sélectionnez un point pour régler ses coordonnées X et Y avec les curseurs, ou sélectionnez-le et appuyez sur une flèche pour le déplacer d’un point de pourcentage. Choisissez à nouveau la même forme pour la réinitialiser.

**Ajouter un point** insère un point à mi-chemin du suivant, y compris sur le bord de fermeture entre le dernier et le premier point. Déplacez-le pour créer une encoche ou un nouveau coin. **Supprimer le point** supprime le point sélectionné jusqu’à ce qu’il en reste trois. Utilisez le sélecteur de points pour atteindre les points superposés.

## Comment fonctionnent les coordonnées du polygone

Copiez la déclaration dans une règle CSS pour une image, une bannière ou un autre élément. Par exemple, ce triangle a une pointe au centre du bord supérieur et une base le long du bord inférieur :

```css
clip-path: polygon(50% 0%, 100% 100%, 0% 100%);
```

Chaque paire indique la distance horizontale depuis la gauche et la distance verticale depuis le haut. Le navigateur relie les points dans l’ordre et ferme le polygone. Si les bords se croisent, replacez les points dans l’ordre du contour. Les pourcentages s’adaptent à la largeur et à la hauteur de l’élément : un aperçu carré s’étire donc sur une bannière large.

La découpe masque la zone extérieure au polygone, y compris tout texte qui s’y trouve. La boîte rectangulaire d’origine occupe toujours de l’espace dans la mise en page. Pour des coins arrondis, essayez le [générateur CSS de coins arrondis](/fr/tools/css-border-radius-generator/). Pour remplir la forme d’un dégradé, utilisez le [générateur de dégradés CSS](/fr/tools/css-gradient-generator/).
