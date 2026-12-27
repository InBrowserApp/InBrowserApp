## Comment exporter les données d’Apple Santé en CSV ?

1. Sur votre iPhone, ouvrez Santé, touchez votre photo de profil ou vos initiales et choisissez **Exporter toutes les données de santé**. Enregistrez le fichier ZIP.
2. Décompressez l’archive et ouvrez `export.xml` dans le dossier obtenu. Laissez de côté `export_cda.xml` et les fichiers d’itinéraires.
3. Consultez l’aperçu, puis téléchargez toutes les données ou un seul type, comme les pas (`StepCount`) ou la fréquence cardiaque (`HeartRate`). Pour un historique volumineux, gardez l’onglet ouvert pendant la lecture.

## Que contient chaque ligne ?

Chaque élément `Record` situé directement sous la racine produit une ligne avec le type HealthKit complet, la valeur, l’unité, les dates de début et de fin et, si disponibles, la date de création, le nom et la version de la source. Le décalage horaire d’origine est conservé. Par exemple, une entrée `HKQuantityTypeIdentifierStepCount` de valeur `240` et d’unité `count` correspond à 240 pas sur cet intervalle. Les catégories comme les phases de sommeil peuvent avoir une valeur textuelle sans unité.

Les lignes sont regroupées par type et conservent leur ordre initial dans chaque groupe. Le CSV exclut les métadonnées imbriquées, les résumés d’entraînement, les anneaux d’activité, les itinéraires, les documents cliniques et le profil personnel. Gardez le fichier téléchargé confidentiel.

## Pourquoi le total des pas peut-il différer de celui de Santé ?

Un iPhone et une Apple Watch peuvent enregistrer la même promenade. Les deux relevés sont conservés sans donner la priorité à une source. Filtrez les données par source et vérifiez les intervalles avant de faire la somme.

Le CSV en UTF-8 utilise la virgule comme séparateur. Une apostrophe protège les cellules qui ressemblent à des formules. Importez les dates comme texte pour conserver les décalages horaires. Utilisez l’[éditeur CSV](/fr/tools/csv-editor/) pour de petits extraits ou [convertissez le CSV en classeur Excel](/fr/tools/csv-to-xlsx-converter/).
