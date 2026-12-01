## Vérifier la lecture et l’enregistrement dans ce navigateur

Ouvrez **Vidéo** ou **Audio** pour comparer les formats multimédias courants. Chaque ligne montre le type MIME exact soumis aux vérifications. **Lecture** demande au lecteur multimédia HTML du navigateur s’il peut lire cette combinaison. **Enregistrement** demande à MediaRecorder s’il prend en charge la même combinaison comme format de sortie. Le test interroge le navigateur sur cet appareil sans charger de vidéo, ouvrir de fichier ni demander l’accès à la caméra ou au microphone.

Par exemple, un navigateur peut lire du son en MP3 et enregistrer en WebM avec Opus. Pour choisir le format d’une fonction d’enregistrement sur le Web, comparez la colonne **Enregistrement** dans les navigateurs que vous devez prendre en charge. Pour diagnostiquer un fichier qui ne s’ouvre pas, commencez par **Lecture**.

## Vérifier un conteneur et un codec précis

Un conteneur comme MP4 ou WebM peut contenir différentes pistes audio et vidéo. Le paramètre facultatif `codecs` décrit ces pistes avec plus de précision que l’extension du fichier. Pour vérifier un WebM avec une piste vidéo VP9 et une piste audio Opus, saisissez `video/webm; codecs="vp9,opus"` dans **Vérifier un type MIME** et sélectionnez **Vérifier**. Pour identifier les pistes d’un fichier existant, utilisez la [Visionneuse d’informations multimédias](../media-info-viewer/).

## Interpréter les résultats

- **Probable** signifie que le navigateur s’attend à pouvoir lire le type indiqué. **Incertain** signifie qu’il lui faudrait plus d’informations, souvent sur les pistes ou le profil du codec.
- **Compatible** dans la colonne **Enregistrement** signifie que MediaRecorder indique pouvoir produire ce format. **Indisponible** signifie que le navigateur ne donne pas accès à la vérification pour l’enregistrement.
- **Incompatible** signifie que le navigateur indique ne pas prendre en charge le type MIME demandé dans cette colonne. Vérifiez la saisie et la liste des codecs si vous utilisez un type personnalisé.

La réponse du navigateur concerne le type affiché. La vérification de l’enregistrement peut reconnaître un codec sans contrôler tous les détails de son profil ou de son niveau. Le profil exact du codec, la résolution, la profondeur de bits, le système d’exploitation et le matériel disponible peuvent avoir une incidence sur un fichier ou un enregistrement réel. Si un fichier de type compatible pose problème, examinez ses pistes et essayez de le lire dans le navigateur et sur l’appareil cibles.
