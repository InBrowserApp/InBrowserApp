## Vérifiez votre flux Google Shopping avant l’importation

Ouvrez un fichier produit Google Merchant Center ou collez son contenu. L’outil lit le texte délimité par des tabulations et le XML RSS ou Atom de Google. Vous pouvez aussi vérifier des données CSV avant de les enregistrer dans un fichier délimité par des tabulations pour Merchant Center. Sélectionnez **Essayer l’exemple** pour voir comment apparaissent les attributs manquants et les liens incorrects. Votre fichier est traité dans votre navigateur.

## Corrigez les champs, les prix, la disponibilité et les liens

Chaque produit doit avoir son propre `id` et des attributs de base, dont un titre, une description, un lien produit, un lien image, un prix et une disponibilité. Utilisez les noms d’attributs en anglais et des traits de soulignement dans les noms comme `image_link`. Le rapport indique la ligne du tableur ou l’article XML et affiche l’ID produit lorsqu’il est présent.

Écrivez les prix comme `19.99 USD`, avec un point décimal et un code de devise à trois lettres. Pour la disponibilité, utilisez `in_stock`, `out_of_stock`, `preorder` ou `backorder`. Ajoutez `availability_date` aux articles en précommande ou en attente de réapprovisionnement. Utilisez des liens HTTP ou HTTPS complets et encodez les espaces des URL en `%20`.

## Vérifiez à nouveau votre flux corrigé

Modifiez le fichier d’origine, puis rouvrez-le ou collez les données mises à jour et sélectionnez **Vérifier le flux**. Dans les fichiers texte, la ligne 1 est l’en-tête. Dans le XML, les articles sont numérotés selon leur ordre dans le fichier.

Ces vérifications portent sur le contenu du flux et la syntaxe des liens. Merchant Center compare aussi le flux aux pages produit et applique les règles propres à votre marché, votre catégorie et votre compte. Consultez les [spécifications Google des données produit](https://support.google.com/merchants/answer/7052112?hl=en) pour connaître ces exigences et les autres attributs.
