## Ce que fait l’optimiseur PNG

L’optimiseur PNG compresse les images PNG avec l'optimisation sans perte d'Oxipng. Il réécrit la structure PNG, les paramètres de compression, les données de palette et les informations alpha lorsque c'est possible, sans modifier les pixels visibles.

## Quand l'utiliser

Utilisez-le avant de publier des captures d'écran, des éléments d'interface, des diagrammes, des icônes ou des graphiques transparents lorsque PNG est le bon format de sortie. Il est utile quand vous avez besoin d'un fichier plus petit, mais que vous ne pouvez pas accepter de perte de qualité, de décalage des couleurs ni de conversion vers un autre format d'image.

## Comment compresser des fichiers PNG par lot

Choisissez ou déposez un ou plusieurs fichiers PNG, puis cliquez sur **Optimiser le PNG**. Le niveau de compression et les options s’appliquent à chaque image. Pour chaque fichier, les résultats indiquent la taille d’origine, la taille du résultat et le gain éventuel. Téléchargez les images séparément ou cliquez sur **Télécharger les PNG en ZIP** pour les regrouper. Si le traitement d’un fichier échoue, la raison s’affiche sur sa ligne et les autres fichiers peuvent continuer à être traités.

## Options importantes

Le niveau de compression contrôle la quantité de travail effectuée par Oxipng. Les niveaux bas rendent le résultat plus vite, tandis que les niveaux plus élevés essaient davantage de combinaisons et peuvent prendre plus de temps sur les grandes images. L'entrelacement PNG peut aider les anciens visionneurs à afficher un aperçu grossier pendant le chargement, mais il peut aussi augmenter la taille. L'optimisation alpha vaut généralement la peine de rester activée, car elle applique uniquement des améliorations sans perte aux pixels transparents.

## Confidentialité et gestion des fichiers

Les fichiers PNG et les archives ZIP sont créés localement dans votre navigateur. L’outil télécharge son moteur de traitement. Vos images restent sur votre appareil.

## Notes pratiques

Certains PNG sont déjà fortement compressés. Si l’optimisation risque d’augmenter la taille d’une image, l’outil garde le fichier intact et affiche **Fichier d’origine conservé**. Par exemple, une capture d’écran qui passe de 1,2 Mo à 800 Ko est enregistrée en PNG optimisé, tandis qu’une icône de 12 Ko qui grossirait est placée telle quelle dans l’archive ZIP. Lorsque le fichier d’origine est conservé, ses réglages, comme l’entrelacement, restent tels quels.
