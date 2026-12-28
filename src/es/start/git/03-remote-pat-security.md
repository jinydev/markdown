---
layout: docs
title: "7.3 Repositorio remoto (GitHub) y autenticación segura con PAT"
section: "Manual de Usuario"
version: MarkSketch v1.1.1
---

# 7.3 Repositorio remoto (GitHub) y autenticación segura con PAT

Conectar tu espacio de trabajo a un repositorio remoto de GitHub te permite respaldar y sincronizar de forma segura tus documentos Markdown y anotaciones entre equipos **macOS y Windows** *(en iPad/iPhone el enfoque es Git local y en Android se recomienda sincronización en la nube vía SAF)*.

Incluso si es tu primera vez vinculando GitHub, siguiendo estos pasos terminarás la configuración en **menos de 2 minutos**.

---

{% include manual_figure.html lang="es" key="integrated_studio" %}

## Por qué se utiliza un token (PAT) en lugar de la contraseña de GitHub

Por política de seguridad, GitHub no permite usar la contraseña habitual de inicio de sesión en clientes Git (HTTPS Push/Pull). En su lugar se genera un **Personal Access Token (PAT)** en GitHub que actúa como llave dedicada para la aplicación y se registra en MarkSketch.

| Tipo de token | Prefijo | Alcance de permisos | Recomendado para |
| :--- | :--- | :--- | :--- |
| **Token Classic** *(recomendado para empezar)* | `ghp_...` | Todos tus repositorios de GitHub (públicos y privados) | Conectar rápidamente varios repositorios de documentación sin complicaciones |
| **Token Fine-grained** *(seguridad avanzada)* | `github_pat_...` | Solo los repositorios concretos que selecciones | Limitar el acceso al mínimo privilegio en 1 o 2 repositorios específicos |

> **¿Es tu primera vez?** Te recomendamos el **Método A (Token Classic)** por ser el más sencillo y menos propenso a errores de permisos.

---

## PASO 1. Generar un token (PAT) en GitHub

Primero abre **Ajustes (`⌘,` / icono de Ajustes) → pestaña compartida `GitHub · Git` (`v1.1.1`)**, o haz clic en el **icono de conexión remota** en la parte superior del panel izquierdo de **Git (Control de código fuente)**.

> **Pestaña global `GitHub · Git` (`v1.1.1`)**: Al registrar una sola vez tu PAT y tu autor de commit predeterminado en la pestaña `GitHub · Git` de Ajustes, todos tus espacios de trabajo podrán hacer Push y Pull de forma compartida al instante.

### Método A. Recomendado para principiantes — Token Classic en 1 minuto (`ghp_...`)

1. Haz clic en el enlace **`Iniciar sesión en navegador de GitHub y generar token (permiso repo)`** en la parte superior de la ventana de configuración de MarkSketch.
   - *(En Windows, pulsa el botón **`Abrir generación de Classic PAT`**.)*
   - Enlace directo: [Abrir página de creación de Classic Token en GitHub](https://github.com/settings/tokens/new?description=MarkSketch&scopes=repo)
2. Inicia sesión con tu cuenta de GitHub en el navegador *(introduce tu código 2FA si tienes autenticación en dos pasos)*.
3. Verás que estos campos ya aparecen **rellenados automáticamente**:
   - **Note**: `MarkSketch Mac` o `MarkSketch`
   - **Select scopes**: la casilla **`repo`** ya está marcada *(lectura/escritura incluyendo repositorios privados)*
4. Elige el período deseado en **Expiration** *(por ejemplo: `90 days`, `1 year` o `No expiration`)*.
5. Desplázate hasta abajo y pulsa el botón verde **`Generate token`**.
6. Copia la cadena larga que empieza por **`ghp_`** usando el botón de copiar al portapapeles.

> **Importante:** Por seguridad, GitHub muestra el token **una única vez justo al crearlo**. Si cierras o recargas la página no podrás volver a verlo, así que cópialo de inmediato y continúa al PASO 2 *(si cerraste la pestaña por error, simplemente elimina ese token y genera uno nuevo)*.

---

### Método B. Acceso limitado a repositorios concretos — Token Fine-grained (`github_pat_...`)

Ideal si solo deseas otorgar acceso a 1 o 2 repositorios específicos:

1. Haz clic en **`Generar token Fine-grained`** en la ventana de ajustes de MarkSketch.
   - Enlace directo: [Abrir página de creación de Fine-grained Token en GitHub](https://github.com/settings/personal-access-tokens/new)
2. Introduce un nombre reconocible en **Token name** (por ejemplo `MarkSketch`) y ajusta **Expiration** *(por defecto son `7 days`; recomendamos `90 days` o `Custom`)*.
3. En **Repository access**, elige **`All repositories`** o **`Only select repositories`** y selecciona los repositorios a sincronizar.
4. En el recuadro **Permissions**, haz clic en **`+ Add permissions`** *(por defecto está en `Repositories 0`, por lo que debes añadirlo manualmente)*.
5. Busca y marca **`Contents`**, y cambia su desplegable derecho a **`Read and write`** *(`Metadata` se añade automáticamente en modo `Read-only`)*.
6. Pulsa **`Generate token`** al final de la página y copia la cadena **`github_pat_...`**.

---

## PASO 2. Pegar el token en MarkSketch y verificar la cuenta automáticamente

{% include manual_visual.html img="/assets/img/git/promo_git_github_sync.jpg" caption="Con tu PAT cifrado en la pestaña compartida GitHub · Git realiza Push y Pull en todos tus repositorios y abre GitHub en el navegador predeterminado con un clic." %}

1. Regresa a la ventana **Inicio de sesión de GitHub y repositorio remoto** en MarkSketch.
2. Pega el token copiado (`ghp_...` o `github_pat_...`) en el campo **`Personal Access Token (PAT)`**.
   - Usa el **icono de ojo** a la derecha del campo si deseas verificar visualmente el texto pegado.
   - **Puedes dejar vacío el campo `Nombre de usuario de GitHub`**: se completará automáticamente al verificar.
3. Haz clic en **`Iniciar sesión en GitHub y verificar permisos`**.
4. En unos instantes aparecerá el indicador verde de verificación y se rellenarán automáticamente:
   - **Nombre de usuario de GitHub**
   - **Nombre y correo predeterminados del autor de commit** *(si estaban vacíos)*
   - **Estado de permisos** (confirmación de escritura `repo` o `Fine-grained`)
   - **Lista de tus repositorios de GitHub** cargada automáticamente

---

## PASO 3. Vincular el repositorio remoto (`origin`) y probar la conexión real

Si aún no tienes un repositorio en GitHub, crea primero uno (público o privado) en [github.com/new](https://github.com/new).

1. **Especificar la URL remota (`origin`)**:
   - **Forma más sencilla (selector de repositorios)**: Selecciona tu repositorio en el menú **`Mis repositorios de GitHub`** que aparece tras iniciar sesión para rellenar automáticamente la dirección HTTPS.
   - **Entrada manual**: Pega la dirección copiada desde **`<> Code` → pestaña `HTTPS`** de GitHub (por ejemplo `https://github.com/usuario/mis-notas.git`).
   - *(Consejo: si pegas una URL SSH tipo `git@github.com:...`, aparecerá el botón **`Convertir URL SSH a HTTPS`** para transformarla con un clic.)*
2. Pulsa **`Probar conexión real (HTTPS + permisos)`** para confirmar el acceso y los permisos de escritura.
3. Revisa la información del **autor de commit (`user.name` / `user.email`)** en la parte inferior y haz clic en el botón azul **`Guardar cifrado`** para completar toda la configuración.

---

## PASO 4. Sincronización diaria: Pull y Push

Una vez configurado, sincroniza con clics sin abrir la terminal:

- **Pull (traer cambios remotos)**: Pulsa **Pull** para descargar los cambios realizados desde otro equipo. Si las historias divergen y requieren revisión manual, verás una indicación clara.
- **Commit y Push (respaldar en remoto)**: Prepara los archivos cambiados (`+`), escribe el mensaje y pulsa **Commit**, y luego **Push** para subir los cambios a GitHub *(en el primer push se enlaza automáticamente la rama upstream)*.
- **Insignias de estado de sincronización**: Los contadores **`↑N`** (commits pendientes de subir) y **`↓N`** (commits pendientes de bajar) en la barra superior de rama muestran el estado al instante.
- **Abrir el repositorio de GitHub directamente en el navegador (`v1.1.1`)**: Haz clic en la dirección remota **`github.com/...`** de la barra lateral Git, o haz clic derecho sobre una raíz del explorador conectada a GitHub y elige **`GitHub — Abrir en el navegador predeterminado`** para revisar historial, issues o PR aprovechando tu sesión iniciada del navegador del sistema.

---

## Cómo se protege tu seguridad (AES-256-GCM · DPAPI)

- **Nunca se guarda en texto plano en la carpeta de trabajo ni en `.git/config`**: Tu PAT jamás se escribe en texto claro dentro de tus carpetas Markdown ni en `.git/config`, evitando cualquier filtración al compartir o publicar un repositorio.
- **macOS**: Se cifra con **AES-256-GCM** en un archivo privado exclusivo de la app (permisos `0600` solo para el propietario) y se descifra brevemente en memoria únicamente durante operaciones HTTPS Push/Pull.
- **Windows**: Se almacena con **Windows DPAPI** vinculado exclusivamente a tu cuenta de usuario de Windows e interactúa de forma segura con `git.exe`.

---

## Preguntas frecuentes y resolución de errores (FAQ)

### P1. Aparece `401 Bad credentials` o error de autenticación.
- Ocurre si introdujiste tu contraseña normal de GitHub, si el token copiado contiene espacios al inicio o al final, o si el token expiró.
- Vuelve al PASO 1, genera un token nuevo, pégalo y pulsa **`Iniciar sesión en GitHub y verificar permisos`**.

### P2. El inicio de sesión funciona, pero al hacer `Push` aparece `403 Permission denied`.
- Al token le faltan **permisos de escritura** sobre el repositorio:
  - **Token Classic**: Comprueba que marcaste la casilla **`repo`** al crearlo.
  - **Token Fine-grained**: Comprueba que **Repository access** incluya ese repositorio (o `All repositories`) y que en **Permissions → `+ Add permissions`** añadiste **`Contents`** con permiso **`Read and write`** *(con `Repositories 0` permite autenticar pero devuelve `403` al hacer Push)*.

### P3. Pegué `git@github.com:usuario/repo.git` y no conecta.
- MarkSketch emplea **HTTPS + PAT** para que cualquiera pueda conectarse sin configurar claves SSH.
- Usa el formato `https://github.com/usuario/repo.git` o haz clic en el botón **`Convertir URL SSH a HTTPS`** debajo del campo URL.

### P4. Perdí mi token o necesito configurarlo en otro PC.
- Un token ya emitido no puede volver a consultarse. Genera uno nuevo desde **Settings → Developer settings → Personal access tokens** en GitHub y revoca (`Delete` / `Revoke`) el antiguo si ya no lo usas.

---

[← Anterior: 7.2 Commits, instantáneas y ramas]({{ '/es/start/git/02-commits-snapshots-branches.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 8.1 Claves API de IA, LLM local y cifrado →]({{ '/es/start/ai/01-api-keys-security.html' | relative_url }})
