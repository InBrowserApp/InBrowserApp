## Comment recaler des sous-titres qui se décalent

1. Choisissez un fichier SRT ou WebVTT autonome. L’outil renseigne deux horodatages actuels à partir du début et de la fin du fichier. Vous pouvez les modifier pour utiliser deux répliques que vous reconnaissez.
2. Pour chaque point de synchronisation, repérez le moment correspondant dans la vidéo et saisissez-le dans **Temps correct dans la vidéo**. Choisissez deux instants éloignés dans la même version de la vidéo.
3. Comparez les temps dans l’aperçu, puis téléchargez les sous-titres corrigés dans leur format d’origine. Votre fichier reste sur votre appareil.

## Exemple de correction d’un décalage progressif

Supposons que le sous-titre à 00:00:10.000 doive apparaître à 00:00:11.000 dans la vidéo et que celui à 00:01:50.000 doive apparaître à 00:01:53.000. Saisissez ces deux paires. Un sous-titre situé à 00:01:00.000 passera à 00:01:02.000. Le même calcul s’applique au début et à la fin de chaque sous-titre. Si toutes les répliques présentent le même décalage, saisissez cette même différence aux deux points de synchronisation.

## Ce que conserve le fichier corrigé

Le fichier de sortie conserve le texte d’origine. Les réglages des sous-titres WebVTT, les styles et les régions sont conservés. Les horodatages intégrés au texte sont ajustés avec le sous-titre correspondant. Les parties qui se trouveraient avant 00:00 sont coupées. Deux points de synchronisation corrigent un décalage qui varie régulièrement dans la même version de la vidéo. Pour ouvrir d’abord les sous-titres dans un autre format ou un autre encodage, utilisez **Convertisseur de sous-titres**. L’outil lit les fichiers UTF-8 et les fichiers UTF-16 avec une marque d’ordre des octets (BOM) et écrit en UTF-8.
