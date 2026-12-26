## Découper des sous-titres pour un extrait vidéo

Lorsque vous découpez un court extrait d’un enregistrement plus long, le fichier de sous-titres d’origine utilise toujours la chronologie de l’enregistrement complet. Choisissez le fichier SRT ou WebVTT, puis saisissez les mêmes temps de début et de fin que dans votre éditeur vidéo. Pour la fin, utilisez la position sur la chronologie d’origine, et non la durée de l’extrait. Laissez la fin vide pour tout conserver après le début.

Vérifiez les nouveaux horodatages et téléchargez le fichier. Pour les lecteurs qui trouvent les sous-titres par leur nom, placez les fichiers vidéo et sous-titres dans le même dossier avec des noms correspondants, par exemple `demo.mp4` et `demo.srt`.

## Que se passe-t-il aux points de coupe ?

Pour un extrait de **01:30 à 02:00**, un sous-titre de 01:32–01:35 apparaît à 00:02–00:05. Les deux secondes sans sous-titres au début sont conservées. Les temps acceptent aussi les secondes et jusqu’à trois décimales : 90.5 et 01:30.500 désignent le même instant.

Un sous-titre de 01:29 à 01:31 est conservé de 00:00 à 00:01. Les sous-titres qui se terminent exactement à 01:30 ou commencent exactement à 02:00 sont exclus. Le texte intégral d’un sous-titre chevauchant une coupe est conservé. Vérifiez ces mots par rapport à l’audio.

## Formats de fichier et minutage

Le fichier téléchargé utilise UTF-8 et le format de sous-titres d’origine. Les entrées SRT sont renumérotées à partir de 1. Les fichiers WebVTT autonomes conservent les identifiants et le positionnement des sous-titres. Les segments de streaming avec X-TIMESTAMP-MAP nécessitent d’abord une chronologie autonome.

Utilisez l’outil [Découper une vidéo](/fr/tools/video-trimmer/) pour découper la vidéo elle-même. Si les sous-titres se désynchronisent progressivement pendant la lecture, utilisez [Synchroniser les sous-titres](/fr/tools/subtitle-drift-fixer/) pour corriger le décalage.
