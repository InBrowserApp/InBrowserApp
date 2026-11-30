## Convertir un fichier RAR en ZIP

Choisissez ou déposez un fichier `.rar`. Sélectionnez **Convertir en ZIP**, puis téléchargez la nouvelle archive. Par exemple, `project.rar` devient `project.zip`. Le format ZIP est pratique pour partager une archive avec une personne dont l’appareil peut ouvrir les fichiers ZIP. La conversion se fait dans votre navigateur et le fichier d’origine reste sur votre appareil.

## Conserver les fichiers dans leurs dossiers

Le convertisseur lit l’archive d’origine et écrit les fichiers ordinaires et les dossiers dans un nouveau ZIP. Les sous-dossiers, les dossiers vides et les noms de fichiers en Unicode sont conservés. Le résultat indique si des liens symboliques ou d’autres entrées spéciales ont été omis.

La taille du ZIP peut être supérieure ou inférieure à celle de l’archive d’origine, car ZIP utilise un autre format de compression. Les fichiers contenus dans l’archive restent intacts.

## Quelles archives peut-on convertir ?

Utilisez une archive RAR complète, non chiffrée et stockée dans un seul fichier. Le dernier bloc d’un fichier RAR doit être un enregistrement de fin d’archive intact. Une archive protégée par un mot de passe ou répartie sur plusieurs volumes doit d’abord être extraite. Si le convertisseur ne peut pas lire un fichier nécessaire ou conserver son chemin en toute sécurité, il interrompt la conversion avant le téléchargement.

Pour un fichier `.7z`, utilisez [Convertir 7z en ZIP](/fr/tools/7z-to-zip-converter/). Utilisez la [Visionneuse d'archives](/fr/tools/archive-viewer/) pour parcourir une archive et télécharger des fichiers individuellement. Pour créer un ZIP à partir de fichiers et de dossiers sur votre appareil, utilisez le [Créateur de ZIP](/fr/tools/zip-creator/).
