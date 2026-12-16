## Arrondir les coins d’une carte ou d’un bouton

Choisissez un préréglage, puis déplacez un curseur ou sélectionnez-le et utilisez les flèches. Déliez les coins pour les modifier séparément. L’aperçu utilise la même valeur `border-radius` que celle copiée. Collez la déclaration dans une règle CSS de votre élément. Une bordure visible est facultative.

Utilisez `24px` pour un rayon fixe. Pour un bouton en pilule, utilisez un rayon en pixels au moins égal à la moitié de sa hauteur. Si le bouton est plus large que haut, le navigateur réduit les rayons trop grands jusqu’à former des demi-cercles aux extrémités. En revanche, `50%` forme une ellipse sur un rectangle et un cercle sur un carré.

## Comment lire la notation abrégée border-radius

Les quatre valeurs suivent le sens horaire à partir du coin supérieur gauche, quel que soit le sens du texte. Le générateur abrège les valeurs répétées lorsque c’est possible.

- `border-radius: 24px;` arrondit les quatre coins de la même façon.
- `border-radius: 40px 0;` arrondit les coins supérieur gauche et inférieur droit et laisse les deux autres carrés.
- `border-radius: 8px 16px 24px;` utilise 16 pixels pour les coins supérieur droit et inférieur gauche.

## Quand utiliser une barre oblique

Séparez les rayons horizontal et vertical pour dessiner des coins elliptiques. Dans `border-radius: 30% / 15%;`, chaque courbe couvre 30 % de la largeur de la boîte et 15 % de sa hauteur. Chaque côté de la barre suit le même ordre des coins. Changer d’unité conserve les nombres mais modifie leur signification.

Si deux courbes se chevauchent sur un bord, le navigateur réduit tous les rayons selon le même facteur. Vérifiez la forme aux dimensions réelles de votre élément, surtout avec des pourcentages. Pour habiller la même carte, essayez le [générateur d’ombres CSS](/fr/tools/css-box-shadow-generator/) ou le [générateur de dégradés CSS](/fr/tools/css-gradient-generator/).
