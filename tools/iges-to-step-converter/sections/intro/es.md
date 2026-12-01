## Convertir un modelo IGES a STEP

Abre un archivo `.igs` o `.iges`, o selecciona **Probar un ejemplo de IGES**. El conversor carga el motor CAD Open CASCADE al comenzar la conversión y genera un archivo `.step`, también conocido como STP. Pulsa **Descargar STEP** para importarlo en un programa CAD o enviárselo a alguien que trabaje con STEP. Tu modelo permanece en tu dispositivo.

IGES y STEP son formatos neutros de intercambio CAD que permiten compartir modelos entre aplicaciones. STEP guarda las curvas, superficies, envolventes y sólidos que se pueden transferir como geometría CAD. La exportación se centra en la geometría y la topología. El historial de operaciones del CAD original y las anotaciones de dibujo IGES se quedan en el archivo de origen.

## Conservar las dimensiones reales

El conversor lee la unidad de longitud que indica el archivo IGES y escribe las coordenadas STEP en milímetros. Una pieza de 2 pulgadas de ancho conserva su tamaño y mide 50,8 mm de ancho en el archivo exportado. Las superficies abiertas de un archivo IGES se pueden exportar como superficies. Los cuerpos sólidos que se transfieren correctamente siguen siendo sólidos.

## Revisar el STEP convertido

Abre el archivo descargado con el [Visor de STEP](../step-viewer/) para comprobar la forma y las dimensiones totales. Usa el [Visor de IGES](../iges-viewer/) para revisar el archivo de origen antes de convertirlo. Si necesitas un modelo ligero para mostrarlo en la web, el [Conversor de STEP a GLB](../step-to-glb-converter/) puede convertir el STEP en una malla. [Documentación de Open CASCADE sobre intercambio de datos](https://dev.opencascade.org/doc/overview/html/occt_user_guides__de.html)
