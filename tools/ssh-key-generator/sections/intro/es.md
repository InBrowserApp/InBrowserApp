## ¿Qué es un par de claves SSH?

Un par de claves SSH es una clave pública y una clave privada que se usan para autenticarse en servidores, hosts Git, sistemas de despliegue y otros servicios basados en SSH. La clave pública se puede compartir. La clave privada debe mantenerse en secreto.

Este generador crea claves Ed25519, RSA, ECDSA y ML-DSA-44 + Ed25519 con formato OpenSSH completamente en tu navegador. También muestra la huella SHA-256, que es el valor compacto que OpenSSH suele mostrar cuando verificas una clave.

## Cuándo usar esta herramienta

- Crea una clave de desarrollo para un servidor de prueba, remoto Git, contenedor o entorno de laboratorio temporal.
- Genera una clave Ed25519 cuando necesites un valor predeterminado moderno y compacto para un nuevo acceso SSH.
- Genera una clave RSA cuando un servicio antiguo no admita Ed25519.
- Copia una clave pública en `authorized_keys` manteniendo la clave privada en tu dispositivo.

## Cómo elegir un algoritmo

Ed25519 es el mejor valor predeterminado para la mayoría de las claves SSH nuevas porque es pequeña, rápida y ampliamente compatible con las versiones actuales de OpenSSH. RSA es útil para la compatibilidad con dispositivos antiguos, servidores Git heredados o requisitos de política que aún esperan claves RSA.

Para RSA, 4096 bits es un valor predeterminado conservador. Las claves más pequeñas de 2048 bits son más rápidas y siguen siendo habituales, pero muchos equipos ahora prefieren 3072 o 4096 bits para claves nuevas de larga duración.

ECDSA permite elegir entre P-256, P-384 y P-521. Elige la curva que admita el sistema al que te vas a conectar.

ML-DSA-44 + Ed25519 es un algoritmo de firma híbrido poscuántico para la autenticación por SSH. La clave `ssh-mldsa44-ed25519` generada usa el formato habilitado de forma predeterminada en [OpenSSH 10.6](https://www.openssh.org/txt/release-10.6). Comprueba que tu cliente y tu servidor admitan este formato. Ambos negocian el intercambio de claves poscuántico, como `mlkem768x25519-sha256`, de forma independiente de la clave que usas para autenticarte.

Para generar una clave FIDO2, conecta tu llave de seguridad y ejecuta `ssh-keygen -t ed25519-sk` en tu equipo. Si tu autenticador requiere ECDSA, usa `ssh-keygen -t ecdsa-sk`. Necesitarás el autenticador para iniciar sesión.

## Qué debes tener en cuenta

- El cifrado de la clave privada está activado de forma predeterminada. Usa una frase de contraseña larga y única para una clave personal. Puedes desactivar el cifrado para automatizar tareas o usar la clave temporalmente.
- Guarda la clave privada con permisos restrictivos, como `chmod 600 <key-file>`.
- No pegues claves privadas en tickets, chats, registros ni páginas web desconocidas.
- Rota las claves cuando pueda haberse expuesto un portátil, un secreto de CI o una copia de seguridad que contenga la clave privada.
