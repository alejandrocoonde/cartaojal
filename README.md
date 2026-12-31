# Biblioteca Municipal de Cartaojal

Sitio estático para GitHub Pages. No requiere instalación ni compilación. La vista previa independiente que acompaña al ZIP es una copia de demostración. La web real carga posts/index.json por HTTP y no funcionará por completo haciendo doble clic en index.html.

## 1. Publicar por primera vez

1. Confirma la autorización para usar el nombre municipal y publicar los datos. Revisa los ejemplos, los derechos de las imágenes y el aviso legal con el Ayuntamiento antes del lanzamiento. No subas datos privados ni fotos de menores sin las autorizaciones pertinentes. El historial del repositorio es público.
2. Crea una cuenta en https://github.com y activa la verificación en dos pasos. Descomprime el ZIP en tu equipo.
3. En index.html, robots.txt y sitemap.xml sustituye todas las apariciones de USUARIO por tu nombre de usuario de GitHub. Puedes hacerlo con el Bloc de notas y Ctrl + H. Si eliges otro nombre de repositorio, cambia también /cartaojal/ en esas direcciones. Guarda los archivos con su extensión original en UTF-8.
4. Abre https://github.com/new, escribe cartaojal, elige Public y crea el repositorio vacío.
5. Pulsa uploading an existing file o Add file → Upload files. Arrastra el contenido descomprimido, incluidas las carpetas. Comprueba que index.html está en la raíz y admin/index.html en admin. Pulsa Commit changes en main.
6. En el repositorio abre Settings → Pages → Build and deployment → Source → Deploy from a branch. Selecciona main y / (root). Pulsa Save.
7. Espera al despliegue. En Actions puedes ver su progreso. En Settings → Pages pulsa Visit site. La URL será https://USUARIO.github.io/cartaojal/. Comprueba que salen las tres entradas. Si aparece un 404, verifica la rama y que no hayas subido la carpeta contenedora o el ZIP.
8. En un dominio github.io compartido por varios repositorios, robots.txt solo se aplica en la raíz del dominio. Si administras esa raíz, incluye allí la referencia al sitemap. También puedes registrar el sitemap directamente en Search Console. Las entradas son diálogos dentro de la portada y comparten su URL y metadatos.

## 2. Activar el panel sin contraseñas en el código

El panel utiliza Decap CMS con DecapBridge Classic. El bloque inicial apunta a un dominio inválido a propósito hasta que vincules tu cuenta. Configura primero el repositorio y comprueba la URL pública. Verifica los límites vigentes del plan gratuito en https://decapbridge.com/.

1. Como propietario, abre https://github.com/settings/personal-access-tokens/new. En Fine-grained personal access token pon un nombre reconocible y una caducidad que puedas recordar. En Repository access elige Only select repositories y marca solo cartaojal. En Repository permissions concede Contents → Read and write. Deja Metadata en lectura. No se usa flujo editorial ni hacen falta permisos de administración.
2. Genera el token. Trátalo como una contraseña. Solo debe introducirse en el campo privado Git access token de DecapBridge. Nunca lo pongas en un archivo, en el chat ni en una captura. Programa su renovación antes de caducar. Si se filtra, revócalo inmediatamente.
3. Regístrate en https://decapbridge.com/ y crea un sitio con GitHub como proveedor. Escribe USUARIO/cartaojal en Git repository, pega el token en el campo privado e indica https://USUARIO.github.io/cartaojal/admin/index.html como URL de acceso. Usa tu usuario real. Elige Classic y pulsa Create site.
4. En la plantilla pública que te entrega DecapBridge copia únicamente el bloque backend completo, desde backend: hasta la siguiente clave sin sangría. Conserva todos los campos interiores generados y asegúrate de que branch sea main. Los identificadores públicos del sitio son necesarios. No copies el token.
5. En GitHub entra en admin/config.yml y pulsa el lápiz. Reemplaza el bloque backend inicial hasta antes de locale con ese bloque. Conserva desde locale hasta el final, incluidas las colecciones. Respeta los espacios y no uses tabulaciones. Pulsa Commit changes en main. Espera a que termine el despliegue.
6. En DecapBridge invita como colaboradora a la dirección de correo de la bibliotecaria. Debe aceptar la invitación y crear su propia contraseña. No necesita una cuenta de GitHub. Invita únicamente a personas de confianza con permiso de edición. Retira el acceso cuando dejen de colaborar.
7. Abre el candado del pie de página o entra en /cartaojal/admin/index.html. Inicia sesión con el correo invitado. Si el panel no se carga, comprueba la consola, la URL de acceso, los permisos del token, la rama y la sangría del YAML. Si la rama exige revisión antes de escribir, la publicación directa requerirá adaptar ese flujo.
8. Haz una prueba con una entrada y una foto autorizada. Comprueba en GitHub que se actualiza posts/index.json, que la foto está en uploads y que Actions termina correctamente. Verifica el resultado en una ventana privada. Elimina la prueba y publica otra vez.

## 3. Guía para la bibliotecaria

1. Abre el candado e inicia sesión. En Biblioteca selecciona Novedades. Se abre la lista completa.
2. Pulsa Añadir entrada. Rellena título, fecha, categoría y texto. El primer párrafo aparece en la portada. Separa párrafos con una línea vacía. La fecha solo ordena, no programa publicaciones.
3. Para añadir una foto usa el campo Foto y súbela desde el equipo. Elige una imagen JPG, PNG, WebP o AVIF de menos de 1 MB si es posible, con nombre sencillo como taller-lectura.jpg. Escribe una descripción para quienes utilizan lectores de pantalla. Evita fotos con datos de ubicación incrustados.
4. Pulsa Publicar y confirma. Si el panel está en inglés, busca Publish. Espera al despliegue y actualiza la web. Para corregir una entrada, vuelve a desplegar su título en la lista, modifica el texto y publica.
5. No editéis la lista desde dos cuentas al mismo tiempo. Todo se guarda en un único archivo. Ante un error puedes recuperar una versión anterior desde el historial de posts/index.json en GitHub. Cierra sesión al terminar.

## 4. Mantenimiento

- En config.js están el horario, las excepciones de cierre y los tres libros de la estantería. Escribe los intervalos en formato HH:MM de 24 horas. Ejemplo de cierre con dos fechas: export const cierres = ["2027-01-01","2027-01-06"]. El indicador usa el reloj del dispositivo y la zona Europe/Madrid. No detecta festivos automáticamente.
- Cada libro tiene título, autor, resumen y disponibilidad manual. No hay sincronización con el catálogo regional. El enlace regional no garantiza existencias en Cartaojal.
- Las tres entradas son propuestas de ejemplo, no convocatorias confirmadas. Sustitúyelas antes del lanzamiento. La ilustración es artística, no una reproducción exacta de Cartaojal. Horario, teléfono y correo proceden del cartel del blog y deben confirmarse, al igual que las condiciones de préstamo. Si cambian, actualiza también el contacto del aviso en app.js y los datos estructurados de index.html.
- La portada usa una política CSP restrictiva y texto plano. El panel tiene su propio documento y carga Decap desde unpkg con versión fija e integridad SHA-384. Al actualizar la versión hay que actualizar la firma. La instalación básica incluye manifest e icono. No hay caché sin conexión.
- Para probar localmente con Python instalado, abre una terminal en la carpeta y ejecuta python -m http.server 8000 --bind 127.0.0.1. Abre http://127.0.0.1:8000/. Detén el servidor con Ctrl+C.

## Referencias

- https://telecentrodecartaojal.blogspot.com/p/horarios.html
- https://telecentrodecartaojal.blogspot.com/p/telefonos-de-interes.html
- https://telecentrodecartaojal.blogspot.com/p/recomendaciones-literarias.html
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://decapbridge.com/docs/getting-started
- https://decapcms.org/docs/configuration-options/
