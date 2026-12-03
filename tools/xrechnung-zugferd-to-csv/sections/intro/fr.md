## Convertir des factures XRechnung et ZUGFeRD en un seul CSV

Sélectionnez ou déposez tous les fichiers de facture ensemble. L’aperçu affiche une ligne par facture lisible. Cliquez sur **Télécharger le CSV** pour enregistrer le lot complet, même si l’aperçu affiche uniquement les premières lignes. Ouvrez le CSV encodé en UTF-8 dans Excel, LibreOffice Calc ou Google Sheets. Si Excel place toutes les données dans une colonne, importez le fichier en UTF-8 avec la virgule comme séparateur. Importez la colonne des numéros de facture en tant que texte pour conserver les zéros initiaux.

## Quels fichiers utiliser ?

XRechnung utilise le format XML avec la syntaxe UBL ou CII. Pour ZUGFeRD 2.x et Factur-X, ouvrez le PDF qui contient le XML de la facture ou le XML extrait de ce PDF. Si vous disposez d’un PDF ordinaire ou numérisé, demandez à l’émetteur de vous transmettre la facture structurée. Les fichiers non convertis s’affichent avec leur nom et le motif de l’échec. Vous pouvez télécharger toutes les factures déjà lues.

## Lire les montants et les avoirs dans l’export

Le CSV contient le nom du fichier source, le numéro et la date de facturation, le fournisseur, le type de document, la devise, le total HT, la TVA, le total TTC et le solde à payer. Chaque montant provient du champ correspondant dans la facture. Si un montant est absent, la cellule reste vide. Le solde à payer peut différer du total TTC, par exemple en raison d’acomptes ou d’arrondis. L’export conserve la devise et le signe des montants déclarés, y compris pour les avoirs. Filtrez par devise avant d’additionner les montants et utilisez le type de document pour rapprocher les avoirs.

Les fichiers sont traités dans votre navigateur. Conservez les factures d’origine dans vos archives. Ouvrez la [Visionneuse de factures électroniques](/fr/tools/e-invoice-viewer/) pour consulter les lignes et les informations de paiement d’une facture.
