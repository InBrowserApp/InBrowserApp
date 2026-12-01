## Comparar los permisos de dos archivos APK

Elige la compilación anterior en **APK anterior** y la posterior en **APK posterior**. La herramienta lee AndroidManifest.xml en ambos APK y muestra sus nombres de paquete y versiones. Revisa los permisos añadidos y eliminados, los cambios en declaraciones existentes y la cantidad sin cambios. Usa **Intercambiar APK** para invertir la comparación y **Copiar diferencias** para guardar un resumen de texto.

## Interpretar cambios en las declaraciones de permisos de Android

El informe compara los permisos solicitados mediante `<uses-permission>` y sus variantes específicas de API. Un permiso como `android.permission.CAMERA` aparece como añadido cuando solo lo solicita el APK posterior. Un permiso puede conservar su nombre y cambiar su declaración, por ejemplo al modificar el límite `maxSdkVersion` o establecer `usesPermissionFlags` en `neverForLocation`. La declaración específica `<uses-permission-sdk-23>` se aplica desde el nivel de API 23 de Android.

## Revisar una actualización de Android con la comparación

Usa APK de la misma aplicación para revisar una actualización. Los nombres de paquete y las versiones ayudan a confirmar la selección. El informe muestra lo declarado en los manifiestos de los APK. Android determina las concesiones reales según la versión del dispositivo, la política del sistema y las decisiones del usuario. Los archivos se leen en el navegador sin instalar ninguna aplicación.
