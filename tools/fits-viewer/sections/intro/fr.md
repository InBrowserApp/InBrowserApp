## Ouvrir une image FITS

Choisissez **Ouvrir un fichier FITS** ou déposez un fichier `.fits`, `.fit` ou `.fts` sur la visionneuse. FITS est un format standard de stockage des observations astronomiques. Un fichier peut contenir plusieurs unités d’en-tête et de données (HDU), par exemple une image scientifique, une image d’incertitude ou un tableau. Choisissez **Essayer un exemple** pour ouvrir une observation du télescope spatial Hubble. Votre propre fichier reste dans votre navigateur. [Exemple Hubble NICMOS de la NASA](https://fits.gsfc.nasa.gov/fits_samples.html)

## Ajuster la plage de gris

**Plage automatique** estime les points noir et blanc à partir des 1er et 99e centiles des pixels affichés. Pour une plage plus large, choisissez **Plage complète**. Saisissez vos propres valeurs de **Point noir** et **Point blanc** pour faire ressortir les détails d’une plage plus étroite. Ces valeurs utilisent l’échelle des pixels définie par `BSCALE` et `BZERO`, lorsqu’ils sont présents. Avec **Linéaire**, des variations égales des valeurs de pixels produisent des variations égales de luminosité. **Asinh** donne plus de place aux structures faibles tout en comprimant les valeurs plus lumineuses.

## Examiner un en-tête FITS ou un cube d’images

Choisissez une **HDU** pour passer des données primaires aux extensions. Ouvrez **En-tête FITS** pour rechercher des détails d’observation et des métadonnées comme `OBJECT`, `EXPTIME`, `BUNIT` ou des mots-clés WCS. Utilisez **Plan de l’image** pour parcourir un cube tridimensionnel. L’aperçu prend en charge les données d’image FITS non compressées à deux ou trois dimensions. Les grandes images sont échantillonnées pour l’aperçu. Les tableaux et les HDU compressées par tuiles peuvent être examinés à travers leurs en-têtes. [Norme du format FITS](https://fits.gsfc.nasa.gov/fits_standard.html)
