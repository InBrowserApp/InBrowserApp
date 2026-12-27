## Convertir les marqueurs Audacity en horodatages de chapitres

Dans Audacity, exportez une piste de marqueurs en fichier TXT standard. Ouvrez-le ici ou collez les lignes. Le convertisseur détecte le format à partir de la première ligne non vide et conserve l’ordre initial. Tout se passe dans votre navigateur.

Dans un [fichier standard de marqueurs Audacity](https://manual.audacityteam.org/man/importing_and_exporting_labels.html), des tabulations séparent les secondes de début et de fin et le texte facultatif. Un marqueur ponctuel a deux temps identiques. Une plage se termine plus tard. La plage suivante commence à 65.25 secondes.

```text
65.250000	80.500000	Conseils d’enregistrement
```

Le résultat est `01:05.25–01:20.5 Conseils d’enregistrement`. Pour obtenir `01:05 Conseils d’enregistrement` dans une description, choisissez les débuts en secondes entières. La fin est supprimée et le début arrondi à la seconde inférieure. Gardez le fichier original pour conserver la précision.

## Importer des horodatages dans Audacity

Collez une entrée par ligne, par exemple `00:00 Bienvenue` ou `1:02:03 Questions`. Pour une plage, reliez les deux temps par un trait d’union ou un tiret demi-cadratin sans espaces. Utilisez jusqu’à six décimales. Téléchargez le fichier TXT et importez-le comme marqueurs dans Audacity. Les débuts de chapitres deviennent des marqueurs ponctuels.

Utilisez de vraies tabulations entre les colonnes. Utilisez des exports standard sans lignes de fréquences. Les fichiers audio, les projets et les blocs de sous-titres SRT ne font pas partie de ce format.

## Avant de publier les chapitres

Pour les [chapitres YouTube](https://support.google.com/youtube/answer/9884579), commencez à `00:00`, indiquez au moins trois horodatages croissants et prévoyez au moins dix secondes par chapitre, y compris le dernier. Vérifiez la durée finale avec la vidéo. Pour les notes de podcast et le JSON, envoyez les débuts au [générateur de chapitres de podcast](/fr/tools/podcast-chapter-generator/).
