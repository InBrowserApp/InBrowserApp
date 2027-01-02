## Repérer les contacts en double dans un fichier VCF

Depuis votre application de contacts, exportez votre carnet d’adresses au format vCard. Sélectionnez ci-dessus le fichier `.vcf` encodé en UTF-8 pour le vérifier sur votre appareil. Pour comparer deux exports, réunissez-les d’abord avec l’[outil de fusion de fichiers VCF](../vcf-merger/). Désactivez la suppression des fiches identiques dans cet outil si vous souhaitez examiner chaque copie.

Chaque groupe présente un numéro de téléphone ou une adresse e-mail figurant sur au moins deux fiches distinctes. Comparez les noms, les organisations et les coordonnées. Par exemple, deux versions d’un contact peuvent avoir la même adresse e-mail, mais une seule comporte un numéro de portable. Avant d’exclure l’ancienne fiche, vérifiez qu’elle ne contient aucune information encore utile.

## Quels éléments permettent de rapprocher deux fiches ?

- La comparaison des adresses e-mail ne tient pas compte des majuscules et des minuscules. Les points et les suffixes introduits par le signe plus sont conservés.
- Les numéros de téléphone doivent comporter au moins sept chiffres. Les espaces, les parenthèses, les points et les traits d’union sont ignorés. Ainsi, `+1 (202) 555-0142` correspond à `+12025550142`. Le signe plus initial compte. Aucun indicatif de pays n’est déduit. Les numéros avec un poste ou des instructions de numérotation supplémentaires sont ignorés.
- Les adresses e-mail et numéros secondaires sont également vérifiés. Un nom identique ne suffit pas à établir une correspondance.

Une famille peut partager une ligne fixe et plusieurs collègues une boîte de réception. Dans ces cas, conservez les deux fiches. Une fiche peut figurer dans plusieurs groupes. Son numéro correspond à sa position dans le fichier d’origine et son exclusion s’applique à tous les groupes.

## Que deviennent les contacts d’origine ?

Au départ, tous les contacts sont inclus. Le fichier téléchargé contient les fiches que vous conservez dans leur ordre d’origine, y compris celles sans correspondance. Les photos et les champs personnalisés restent associés à chaque fiche. Les données des fiches exclues ne sont pas intégrées à d’autres fiches. Gardez une sauvegarde et vérifiez le nouveau fichier avant de l’importer. Si le carnet d’adresses contient encore les originaux, l’importation risque de créer de nouveaux doublons.

Pour consulter les principaux champs dans un tableur, utilisez le [convertisseur vCard et CSV](../vcard-csv-converter/).
