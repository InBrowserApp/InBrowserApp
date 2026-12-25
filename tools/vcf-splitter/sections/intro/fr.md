## Diviser un VCF en contacts individuels

Une application de téléphone ou de messagerie peut exporter tout un carnet d’adresses dans un fichier VCF. Si une autre application n’importe que la première personne, divisez l’export avant l’import. Choisissez le fichier, laissez **Contacts par fichier** à 1 et sélectionnez **Diviser le VCF**. Téléchargez le fichier numéroté d’un contact ou extrayez le ZIP pour tous les obtenir.

## Créer des lots plus petits pour l’import

Réglez le nombre de contacts par fichier selon la limite d’import de l’application de destination. Avec **105 contacts** et des groupes de **50**, les fichiers contiennent les contacts 1–50, 51–100 et 101–105 dans l’ordre initial. Les numéros de fichier suivent l’ordre de l’export, qui peut différer de celui de votre application de contacts.

## Que deviennent les photos et numéros ?

L’outil conserve les enregistrements vCard complets, y compris les numéros multiples, photos intégrées et champs personnalisés. Il conserve les contacts répétés. Pour supprimer les copies identiques ou réunir les fichiers, utilisez la [fusion VCF](/fr/tools/vcf-merger/). Pour examiner les coordonnées dans un tableur, utilisez le [convertisseur vCard vers CSV](/fr/tools/vcard-csv-converter/).

Le fichier doit contenir des vCards complètes de version 2.1, 3.0 ou 4.0. Chaque fiche commence par `BEGIN:VCARD` et finit par `END:VCARD`. Si l’export s’interrompt au milieu d’une fiche, exportez à nouveau le carnet. Le traitement reste dans votre navigateur. Les fichiers téléchargés contiennent des données personnelles : partagez seulement les fiches voulues.
