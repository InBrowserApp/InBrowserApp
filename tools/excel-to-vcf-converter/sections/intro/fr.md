## Transformer une liste Excel en contacts téléphoniques

Ouvrez un classeur XLSX ou XLS et choisissez une feuille. Utilisez une ligne par personne. Le convertisseur lit les lignes non vides de la feuille visible sélectionnée, y compris les lignes filtrées ou masquées. Supprimez les lignes à exclure avant d’ouvrir le fichier. Le traitement reste dans votre navigateur.

Si la première ligne contient des libellés, laissez l’option d’en-tête activée. Vérifiez les colonnes proposées et associez les en-têtes personnalisés. Les lettres des colonnes distinguent les libellés répétés. Pour une liste sans en-têtes, désactivez l’option afin d’inclure le premier contact.

## Vérifier les noms et les numéros

Par exemple, associez la colonne `Client` au nom complet et `Mobile` au téléphone. Une ligne contenant `Alex Rivera` et `+1 202 555 0142` devient un contact. Si le nom complet est vide, le convertisseur utilise le prénom et le nom ensemble, puis à défaut l’entreprise, le téléphone ou l’e-mail, dans cet ordre. Les lignes sans identifiant sont comptées comme ignorées.

Enregistrez les numéros en texte pour conserver les indicatifs et les zéros initiaux. Le convertisseur peut conserver les zéros d’un format d’affichage enregistré, mais ne peut pas récupérer les chiffres déjà supprimés ou arrondis par Excel. Recalculez les formules et enregistrez le classeur avant la conversion.

## Importer le fichier VCF

Téléchargez un fichier vCard 3.0 en UTF-8 pour la feuille sélectionnée. Ouvrez le VCF dans votre application de contacts ou sélectionnez-le sous « Importer » dans Google Contacts. Le convertisseur exporte un numéro de téléphone et une adresse e-mail par contact. Importer deux fois la même liste peut créer des doublons.

Pour une liste CSV, utilisez le [convertisseur vCard et CSV](../vcard-csv-converter/). Pour séparer les cartes en fichiers individuels, utilisez le [séparateur VCF](../vcf-splitter/).
