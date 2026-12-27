## Obtenir votre historique d’écoute Spotify

Dans votre compte Spotify, ouvrez les paramètres de confidentialité et demandez le téléchargement de vos données. Les données du compte incluent l’historique de streaming récent. Choisissez l’historique de streaming étendu pour les années plus anciennes. Lorsque le téléchargement est prêt, ouvrez le ZIP ici ou sélectionnez ensemble les fichiers JSON de musique. Les noms habituels comprennent `StreamingHistory_music_0.json` et `Streaming_History_Audio_2023-2024_0.json`.

Utilisez une seule exportation à la fois. Des téléchargements couvrant les mêmes périodes peuvent compter une lecture deux fois. Les fichiers peuvent contenir des adresses IP et des informations sur les appareils. Cet outil les lit dans votre navigateur sans se connecter à votre compte.

## Explorer votre écoute année par année

Choisissez une année pour voir les totaux mensuels et jusqu’à dix artistes et dix titres classés par temps d’écoute. Sélectionnez toutes les années pour comparer les totaux annuels. Copiez un résumé de la période sélectionnée pour le conserver hors du navigateur.

Le temps provient de `msPlayed` ou `ms_played`. Écouter un titre pendant 90 secondes puis 30 secondes représente deux lectures et deux minutes. Les titres sont regroupés par artiste et par nom. Les enregistrements portant les mêmes crédits et le même titre partagent donc une entrée.

## Pourquoi les totaux peuvent différer de Spotify Wrapped

Toute lecture de durée positive compte, même si vous avez passé le titre après quelques secondes. La durée entière est attribuée au mois où la lecture s’est terminée en UTC. Un titre terminé juste après minuit le 1er janvier en UTC compte pour la nouvelle année. Wrapped peut utiliser une autre période et d’autres règles de comptage.

Le rapport exclut les épisodes de podcast, les livres audio et les entrées sans date valide, durée positive, artiste ou titre. Pour obtenir un tableau détaillé ligne par ligne, ouvrez un fichier d’historique dans le [convertisseur JSON vers CSV](../json-to-csv-converter/). Pour examiner une playlist enregistrée, utilisez le [convertisseur M3U vers CSV](../m3u-to-csv-converter/).
