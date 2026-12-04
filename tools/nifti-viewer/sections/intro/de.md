## Ein NIfTI-Volumen öffnen

Wähle **NIfTI-Datei öffnen** oder ziehe eine `.nii`- oder `.nii.gz`-Datei auf den Betrachter. Er liest einzelne dreidimensionale NIfTI-1- und NIfTI-2-Volumen lokal in deinem Browser. Wähle **Gehirnbeispiel ausprobieren**, um eine MNI152-Gehirnvorlage mit reduzierter Auflösung zu erkunden. [Quelle des MNI152-Beispiels](https://github.com/niivue/niivue-demo-images)

## Schichten in drei Richtungen betrachten

Mit **Schichtansicht** kannst du alle drei Ebenen oder nur eine anzeigen. **Axial** zeigt Querschnitte von unten nach oben, **Koronal** von hinten nach vorne und **Sagittal** von links nach rechts. Ziehe einen Schieberegler oder klicke auf das Bild, um das Fadenkreuz zu bewegen. Du kannst auch einen Schieberegler auswählen und die Pfeiltasten verwenden. Wenn die anatomische Orientierung in der Datei nicht angegeben ist, zeigt der Betrachter nummerierte Achsen an.

## Dimensionen und Voxelabstand ablesen

**Dimensionen** zeigt die Anzahl der Voxel entlang jeder Achse in der Reihenfolge der Datei. **Voxelabstand** zeigt den Abstand zwischen den Mittelpunkten benachbarter Voxel auf denselben Achsen in der im Header angegebenen Einheit. Der Abstand kann sich zwischen den Achsen unterscheiden. Die angezeigten anatomischen Ebenen verwenden die räumliche Transformation der Datei; ihre Schichtzahlen können daher einer anderen Achsenreihenfolge folgen. [Referenz zum NIfTI-Header](https://nifti.nimh.nih.gov/nifti-1/documentation/nifti1fields/nifti1fields_pages/pixdim.html/view.html)
