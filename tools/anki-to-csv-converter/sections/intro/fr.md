## Ouvrir un paquet Anki dans un tableur

Choisissez un **paquet Anki (.apkg)** pour afficher un aperçu de ses notes. Téléchargez le fichier CSV et importez-le dans Excel, Google Sheets ou LibreOffice Calc en choisissant l’encodage UTF-8 et la virgule comme séparateur. À l’importation, sélectionnez le format texte pour les colonnes afin de conserver les zéros en début de valeur et d’éviter la conversion automatique en dates.

Par défaut, le convertisseur extrait le texte du HTML. Ainsi, `<b>Paris</b>` devient **Paris**. Sélectionnez **Conserver le HTML d’origine** pour garder le balisage enregistré. Aucun des deux modes n’ouvre de liens externes ni ne télécharge d’images.

## Pourquoi peut-il y avoir moins de lignes que de cartes ?

Anki stocke les informations dans des notes et crée des cartes à partir de modèles. Une note contenant **Paris** et **France** peut donner deux cartes pour réviser dans les deux sens. Une fois exportée, elle n’occupe qu’une ligne.

Le CSV reprend les champs dans leur ordre d’enregistrement sous les en-têtes `Field 1`, `Field 2`, etc., suivis de la colonne `Tags`. Les deux premiers champs correspondent souvent au recto et au verso, mais les types de notes personnalisés peuvent comporter d’autres champs. Des cellules vides complètent les lignes les plus courtes. Les étiquettes sont séparées par des espaces. Les marqueurs de texte à trous sont conservés. Une apostrophe est ajoutée au début des cellules que le tableur risquerait d’interpréter comme des formules.

## Que contient le CSV ?

Le convertisseur lit les formats actuels et anciens des paquets Anki. Il exclut les fichiers multimédias, les modèles de cartes, la répartition des cartes entre les paquets et l’historique des révisions. Les champs peuvent conserver des références aux médias, comme des noms de fichiers audio. Gardez le paquet d’origine comme sauvegarde.

Le fichier est limité à 200 Mio, la base de données décompressée à 32 Mio et le nombre de notes à 50 000. Une note très volumineuse ou un tableau comportant beaucoup de colonnes peut aussi dépasser les limites. Si nécessaire, exportez de plus petits paquets un par un, sans les fichiers multimédias.

Utilisez l’[éditeur CSV](../csv-editor/) pour renommer les colonnes ou [convertissez le CSV en paquet Anki](../csv-to-anki-converter/) pour créer un nouveau paquet de cartes recto verso.
