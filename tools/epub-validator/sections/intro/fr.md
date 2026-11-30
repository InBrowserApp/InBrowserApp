## Vérifier un EPUB avant de le partager ou de le publier

Choisissez ou déposez un fichier `.epub` pour vérifier sa structure et son contenu dans votre navigateur. Le validateur prend en charge EPUB 2 et EPUB 3. Il vérifie le conteneur ZIP, les métadonnées du paquet, l’ordre de lecture, la navigation et les références aux ressources, comme les images. Vous pouvez ainsi vérifier un manuscrit inédit sans envoyer le livre.

## Lire le rapport de validation

Traitez d’abord les erreurs fatales et les autres erreurs, puis examinez les avertissements. Chaque message comporte un code et une description, ainsi que le fichier, la ligne et la colonne lorsque le validateur peut les déterminer. Les détails du diagnostic sont en anglais. Par exemple, si un message signale une référence à une image dans `chapter.xhtml`, ouvrez ce chapitre et vérifiez le chemin vers l’image.

Téléchargez le rapport JSON complet pour le transmettre à l’équipe éditoriale ou garder une trace de vos vérifications. Une fois les corrections apportées dans votre éditeur de livres numériques, utilisez **Vérifier un autre EPUB** pour contrôler la version révisée.

## Préparer un EPUB pour sa diffusion

Un rapport sans erreur ni avertissement constitue un premier contrôle utile. Cet outil s’appuie sur EPUBCheck-TS, une implémentation qui s’exécute dans le navigateur. Pour un contrôle formel de conformité, lancez l’[outil EPUBCheck officiel du W3C](https://www.w3.org/publishing/epubcheck/) et consultez les exigences de votre distributeur. La validation porte sur le format EPUB. Ouvrez le livre dans le [Lecteur EPUB](/fr/tools/epub-reader/) pour vérifier la mise en page et l’ordre de lecture. Contrôlez l’accessibilité séparément.
