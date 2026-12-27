## Extraire les polices d’un PDF

Choisissez un PDF pour trouver les programmes de police incorporés aux ressources des pages et aux formulaires imbriqués. Téléchargez un fichier ou regroupez plusieurs fichiers dans un ZIP. L’outil lit le PDF localement sans installer ni afficher ses polices. Extrayez ou réutilisez une police uniquement si sa licence et vos autorisations le permettent.

Par exemple, deux pages peuvent faire référence à la même police incorporée : vous obtenez un fichier pour ce flux partagé. Des flux distincts portant le même nom reçoivent des noms numérotés différents afin de ne pas s’écraser dans le ZIP.

## Que signifie un préfixe de sous-ensemble ?

Un nom comme `ABCDEF+ExampleSans` suggère un sous-ensemble. L’exportateur peut n’avoir enregistré que les glyphes nécessaires à l’affichage du document. L’extraction ne restaure ni les lettres manquantes ni le mappage d’origine des caractères. Un fichier sans préfixe peut lui aussi être incomplet.

- Les fichiers **TrueType et OpenType** utilisent `.ttf` ou `.otf`. Un PDF peut omettre des tables nécessaires aux applications de bureau. Examinez un fichier de confiance avec le [visualiseur de fichiers de police](../font-file-viewer/).
- Les programmes **CFF et Type 1** sont enregistrés sous forme de données brutes `.cff` et `.type1` pour des outils spécialisés. Ils ne sont ni convertis en OpenType ni reconditionnés en fichiers PFB.

## Pourquoi certaines polices manquent-elles ?

Un PDF peut faire référence aux polices de l’appareil du lecteur, dessiner les lettres sous forme de tracés ou contenir une numérisation. Les polices Type 3 définissent les glyphes avec des commandes de dessin PDF et ne possèdent pas de fichier distinct. Vérifiez les références des pages et l’incorporation avec le [vérificateur de polices PDF](../pdf-font-checker/). Pour copier les mots, utilisez plutôt l’[extracteur de texte PDF](../pdf-text-extractor/).

L’extracteur prend en charge les flux de police non compressés et compressés avec Flate. Il ignore les encodages non pris en charge et n’ouvre pas les PDF chiffrés. Les limites sont de 32 Mio par PDF, 2 000 pages, 200 flux de police distincts et 64 Mio de données de police décodées au total.
