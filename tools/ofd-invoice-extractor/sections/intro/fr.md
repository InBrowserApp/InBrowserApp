## Comment extraire les données d’une facture OFD

Choisissez ou déposez une facture de TVA chinoise au format `.ofd`. Le navigateur lit les données structurées du fichier et affiche les informations de la facture. Cliquez sur **Copier les données** pour coller les libellés et les valeurs affichés dans une autre application. Cliquez sur **Télécharger le JSON** pour enregistrer un fichier à utiliser dans un script ou un autre système. La facture reste sur votre appareil.

## Quels champs de la facture sont disponibles ?

Le résultat peut contenir le numéro de facture et, s’il figure dans le fichier, son code. Il peut aussi afficher la date d’émission, les noms et identifiants fiscaux de l’acheteur et du vendeur, le montant hors taxe, le montant de la taxe et le total toutes taxes comprises. Seuls les champs présents dans la facture sont affichés. Le JSON stocke les valeurs sous forme de texte pour conserver les zéros initiaux des numéros de facture et les décimales des montants.

## Quelles factures OFD utiliser ?

Utilisez une facture de TVA chinoise d’origine dont le fichier OFD contient le XML de la facture ou des balises structurées qui renvoient à son texte. Les fichiers composés uniquement d’images et les documents OFD dépourvus de ces données ne permettent pas l’extraction. Certaines factures entièrement numériques sont fournies dans un fichier XML distinct. L’outil ouvre les fichiers OFD et extrait les champs d’en-tête, sans vérifier les signatures électroniques ni lire les lignes de facturation.

Utilisez la [visionneuse OFD](../ofd-viewer/) pour consulter la facture telle qu’elle apparaît sur la page, ou [convertissez l’OFD en PDF](../ofd-to-pdf-converter/) pour partager une copie à mise en page fixe.
