## Otwórz wolumin NIfTI

Wybierz **Otwórz plik NIfTI** lub upuść plik `.nii` albo `.nii.gz` na przeglądarkę. Przeglądarka odczytuje lokalnie pojedyncze trójwymiarowe woluminy NIfTI-1 i NIfTI-2. Wybierz **Wypróbuj przykład mózgu**, aby obejrzeć szablon mózgu MNI152 o obniżonej rozdzielczości. [Źródło przykładu MNI152](https://github.com/niivue/niivue-demo-images)

## Przeglądaj przekroje w trzech kierunkach

Opcja **Widok przekrojów** pozwala wyświetlić wszystkie trzy płaszczyzny lub skupić się na jednej. **Osiowy** pokazuje przekroje od dołu do góry, **Czołowy** od tyłu do przodu, a **Strzałkowy** od lewej do prawej. Przeciągnij suwak lub kliknij obraz, aby przesunąć krzyżyk. Możesz też zaznaczyć suwak i użyć klawiszy strzałek. Jeśli plik nie określa orientacji anatomicznej, przeglądarka wyświetla ponumerowane osie.

## Odczytaj wymiary i odstępy między wokselami

**Wymiary** podają liczbę wokseli wzdłuż każdej osi, w kolejności zapisanej w pliku. **Odstępy między wokselami** podają odległość między środkami sąsiednich wokseli na tych samych osiach, w jednostce określonej w nagłówku. Odstępy mogą się różnić między osiami. Wyświetlane płaszczyzny anatomiczne korzystają z transformacji przestrzennej pliku, więc liczby ich przekrojów mogą odpowiadać innej kolejności osi. [Dokumentacja nagłówka NIfTI](https://nifti.nimh.nih.gov/nifti-1/documentation/nifti1fields/nifti1fields_pages/pixdim.html/view.html)
