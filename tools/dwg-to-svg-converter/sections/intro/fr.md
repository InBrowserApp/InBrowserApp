## Convertir un dessin DWG en SVG

Cliquez sur **Ouvrir un fichier DWG** ou déposez un dessin `.dwg`. Cliquez sur **Essayer un exemple** pour ouvrir un support avec son profil, ses perçages, ses traits d’axe et ses annotations. Examinez l’aperçu, puis cliquez sur **Télécharger le SVG** pour enregistrer un fichier vectoriel à utiliser dans une page web, un document ou un éditeur de dessin vectoriel. Le dessin source est traité sur votre appareil.

## Choisir les calques à conserver

Utilisez **Calques** pour inclure uniquement les parties dont vous avez besoin. Pour une illustration, gardez par exemple le profil et les perçages. Pour un dessin annoté, ajoutez les traits d’axe et les annotations. Le fichier SVG contient un groupe vectoriel distinct et nommé pour chaque calque sélectionné.

## Conserver l’échelle du dessin

Si le DWG indique une unité de longueur, comme le millimètre ou le pouce, le SVG exprime les dimensions physiques en millimètres. Pour un dessin sans unité, la `viewBox` du SVG utilise les coordonnées du dessin. L’aperçu cadre le dessin dans l’espace disponible à l’écran, et le SVG comprend une petite marge autour de la géométrie sélectionnée.

## Quelle partie d’un DWG cet outil peut-il exporter ?

Le convertisseur lit les éléments 2D courants de l’espace objet, notamment les lignes, les polylignes, les arcs, les cercles, les blocs et les textes pris en charge. Les textes compatibles sont convertis en contours vectoriels à l’aide des polices disponibles. Leur apparence peut donc différer de l’original. Pour une présentation dans l’espace papier, exportez ou déplacez d’abord la géométrie voulue dans l’espace objet avec votre logiciel de CAO. Incorporez les dessins en référence externe au DWG avant la conversion. Si le DWG est composé de solides 3D, exportez d’abord un dessin 2D.
