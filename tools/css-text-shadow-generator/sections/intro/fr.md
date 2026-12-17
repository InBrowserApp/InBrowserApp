## Comment ajouter une ombre au texte

Choisissez une ombre douce, une lueur ou un effet empilé. Saisissez un titre et réglez les couleurs du texte et de l’arrière-plan selon votre page. L’aperçu utilise ces couleurs, mais **Copier le CSS** ne copie que la déclaration `text-shadow`. Collez-la dans la règle CSS de votre titre.

Par exemple, `text-shadow: 0 3px 6px rgb(0 0 0 / 30%);` place une ombre noire 3 pixels sous les lettres, avec un rayon de flou de 6 pixels et une opacité de 30 %. Le premier décalage déplace l’ombre vers la droite et le second vers le bas. Les valeurs négatives la déplacent vers la gauche ou le haut. Un rayon de flou nul donne un bord net.

## Superposer les ombres pour une lueur ou un bord plein

Ajoutez jusqu’à quatre calques et sélectionnez-en un pour le modifier. La première ombre de la liste séparée par des virgules apparaît devant les autres, derrière le texte. Avancez un calque pour le rapprocher des lettres dans l’ordre de dessin.

Pour une lueur, réglez les deux décalages sur zéro et combinez une ombre étroite et lumineuse avec une ombre plus large et douce. Pour un effet empilé, utilisez un flou nul et augmentez les deux décalages à chaque calque. Vérifiez que les lettres restent lisibles à la taille prévue.

## Ombre de texte ou ombre de boîte ?

La propriété `text-shadow` suit les lettres et ne possède ni rayon d’étalement ni option d’ombre interne. Pour ombrer le panneau rectangulaire derrière le texte, utilisez le [Générateur d’ombre de boîte CSS](/fr/tools/css-box-shadow-generator/).
