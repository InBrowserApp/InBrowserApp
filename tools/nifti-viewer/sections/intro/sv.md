## Öppna en NIfTI-volym

Välj **Öppna NIfTI-fil** eller släpp en `.nii`- eller `.nii.gz`-fil på visaren. Den läser enskilda tredimensionella NIfTI-1- och NIfTI-2-volymer lokalt i webbläsaren. Välj **Prova hjärnexemplet** för att utforska en MNI152-hjärnmall med reducerad upplösning. [Källa till MNI152-exemplet](https://github.com/niivue/niivue-demo-images)

## Bläddra bland snitt i tre riktningar

Använd **Snittvy** för att visa alla tre planen eller fokusera på ett. **Axial** visar snitt nedifrån och upp, **Koronal** bakifrån och framåt och **Sagittal** från vänster till höger. Dra ett skjutreglage eller klicka på bilden för att flytta hårkorset. Du kan också fokusera ett skjutreglage och använda piltangenterna. Om filen saknar anatomisk orientering visar visaren numrerade axlar.

## Läs av dimensioner och voxelavstånd

**Dimensioner** anger antalet voxlar längs varje axel i filens ordning. **Voxelavstånd** anger avståndet mellan mittpunkterna i intilliggande voxlar längs samma axlar, i den enhet som anges i filhuvudet. Avståndet kan skilja sig mellan axlarna. De visade anatomiska planen använder filens rumsliga transformation, så deras antal snitt kan följa en annan axelordning. [Referens för NIfTI-filhuvudet](https://nifti.nimh.nih.gov/nifti-1/documentation/nifti1fields/nifti1fields_pages/pixdim.html/view.html)
