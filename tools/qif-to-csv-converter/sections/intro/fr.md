## Comment ouvrir un fichier QIF dans Excel ?

Sélectionnez un relevé au format Quicken Interchange Format ou essayez le fichier exemple. Vérifiez les dates, les bénéficiaires et les montants, puis téléchargez le CSV. La conversion se déroule dans votre navigateur, sans connexion à votre banque.

Dans Excel, choisissez **Données → À partir d’un fichier texte/CSV**, puis UTF-8 et la virgule comme séparateur. Importez les dates ambiguës au format texte. Par exemple, `03/04/2025` peut désigner le 4 mars ou le 3 avril. Pour les montants, reprenez les séparateurs de décimales et de milliers du relevé. Une ouverture directe du CSV peut modifier ces valeurs.

## Comment les opérations ventilées sont-elles traitées ?

Le caractère `^` termine un enregistrement QIF. La ligne D donne la date, P le bénéficiaire et T le montant total. Un achat de **−45,00** réparti entre −30,00 de courses et −15,00 de produits ménagers occupe une seule ligne. Les catégories, notes et sous-montants figurent dans une même cellule. La somme de la colonne Montant ne compte donc l’achat qu’une fois.

## Comptes et limites

Le convertisseur accepte les comptes bancaires, les espèces, les cartes de crédit, les actifs et les passifs. Il conserve les noms de comptes présents et ignore les listes de catégories. Exportez les placements séparément. Gardez le fichier original, car le tableau ne sauvegarde pas tous les réglages de Quicken.

La limite est de 8 Mio et 50 000 opérations. UTF-8 est pris en charge avec ou sans marque d’ordre des octets (BOM), UTF-16 avec BOM. Si le décodage UTF-8 échoue, vérifiez les accents dans l’aperçu Windows-1252. Une apostrophe peut précéder les textes ressemblant à une formule. Pour d’autres relevés, utilisez le [convertisseur OFX et QFX vers Excel](../ofx-to-excel/). Modifiez les colonnes dans l’[éditeur CSV](../csv-editor/).
