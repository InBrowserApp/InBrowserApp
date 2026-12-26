## Créer un panneau en verre dépoli avec CSS

Choisissez une teinte claire ou sombre, puis réglez le flou et l’opacité sur l’image d’exemple ou une photo de votre appareil. Pour une carte sur une photo riche en détails, essayez un flou de 16 px et une opacité de teinte de 60 %. Une opacité plus élevée masque davantage l’arrière-plan. À 100 %, le panneau est opaque et le réglage du flou ne produit aucun effet visible.

Copiez le CSS dans votre feuille de style et ajoutez `class="glass-panel"` à une carte ou une barre de navigation. Définissez les marges intérieures et la disposition dans vos propres styles. Placez une photo ou un [dégradé CSS](/fr/tools/css-gradient-generator/) derrière le panneau. L’image d’aperçu reste dans votre navigateur et ne fait pas partie du CSS copié.

## Pourquoi le texte est-il net et l’arrière-plan flou ?

La propriété `backdrop-filter` modifie les pixels derrière le panneau. Un fond translucide les laisse apparaître, tandis que le texte et les icônes du panneau restent nets. Appliquer `opacity` à tout l’élément atténuerait aussi son contenu. Pour flouter l’image elle-même, utilisez le [générateur de filtres CSS](/fr/tools/css-filter-generator/).

Une couleur uniforme ne contient aucun détail à flouter. Si l’effet manque, vérifiez que le panneau recouvre l’arrière-plan et qu’un parent ayant sa propre opacité ou son propre filtre ne limite pas la zone d’arrière-plan. Le flou est un effet visuel et ne permet pas de masquer des informations sensibles en toute sécurité.

## Vérifier le fond de remplacement et le contraste du texte

La règle commence par un fond uni. Les navigateurs compatibles avec les filtres d’arrière-plan appliquent l’effet de verre, sauf si une préférence de transparence réduite prise en charge demande un panneau opaque. Activez l’aperçu du fond uni pour comparer les deux versions sans modifier le code.

Vérifiez la lisibilité sur les zones les plus claires et les plus sombres, surtout si le panneau se déplace lors du défilement. Pour un texte normal, visez un rapport de contraste d’au moins 4,5 pour 1. Prélevez la couleur du fond affiché derrière le texte et vérifiez-la avec le [vérificateur de contraste des couleurs](/fr/tools/color-contrast-checker/).
