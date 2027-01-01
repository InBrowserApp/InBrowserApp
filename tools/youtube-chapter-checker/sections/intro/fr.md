## Pourquoi mes chapitres ne s’affichent-ils pas sur YouTube ?

Les [règles de YouTube pour les chapitres manuels](https://support.google.com/youtube/answer/9884579?hl=fr) imposent au moins trois codes temporels par ordre chronologique, dont le premier à `00:00`. Chaque chapitre doit durer au moins 10 secondes et chaque code doit être suivi d’un titre. Même si le minutage est correct, votre chaîne peut avoir besoin d’un accès aux fonctionnalités avancées.

Collez uniquement la liste des chapitres. Sélectionnez un numéro de ligne dans le rapport pour modifier la ligne correspondante. L’outil conserve l’ordre initial pour que vous puissiez repérer un code mal placé. Une fois la liste validée, copiez les lignes mises en forme dans la description de la vidéo dans YouTube Studio et enregistrez les modifications. Les chapitres manuels remplacent les chapitres automatiques.

## Vérifier le dernier chapitre

Cette liste convient à une vidéo de `01:00`.

- `00:00 Introduction`
- `00:15 Réglages de la caméra`
- `00:50 Plan final`

Le dernier chapitre dure exactement 10 secondes. S’il commençait à `00:51`, il ne durerait que neuf secondes. Indiquez la **durée finale de la vidéo** pour vérifier cet intervalle. Sans cette information, l’outil peut uniquement comparer les codes temporels consécutifs.

## Ajuster les codes temporels après le montage

Si vous allongez l’introduction de cinq secondes, saisissez `+5`. Le premier chapitre commence toujours à `00:00` et les suivants passent à `00:20` et `00:55`. Saisissez `01:05` comme nouvelle durée. Si vous [coupez un passage](/fr/tools/video-trimmer/) au milieu de la vidéo, modifiez uniquement les lignes concernées.

Utilisez des secondes entières. Par exemple, `1:02:03` correspond à une heure, deux minutes et trois secondes. L’outil traite le texte sur votre appareil. Il ne peut ni analyser la vidéo ni vérifier les droits d’accès de la chaîne. Pour obtenir un fichier JSON au format Podcasting 2.0, utilisez le [générateur de chapitres de podcast](/fr/tools/podcast-chapter-generator/).
