---
layout: docs
title: "7.3 Sincronización con GitHub y guía para crear tu token PAT"
---

# 7.3 Sincronización con GitHub y guía para crear tu token PAT

Conecta MarkSketch con GitHub para respaldar y sincronizar tus documentos Markdown entre **macOS y Windows** por HTTPS cifrado. Aunque sea tu primera vez configurando GitHub, completarás los pasos en **menos de 2 minutos**.

---

{% include manual_figure.html lang="es" key="integrated_studio" %}

## ¿Por qué necesito un Personal Access Token (PAT) en lugar de mi contraseña?

Por seguridad, GitHub no permite usar tu contraseña normal de cuenta para operaciones Git por HTTPS (Push/Pull). En su lugar, generas un **Personal Access Token (PAT)** exclusivo para la app y lo guardas cifrado en MarkSketch.

| Tipo de token | Prefijo | Alcance | Recomendado para |
| :--- | :--- | :--- | :--- |
| **Classic PAT** *(Recomendado para principiantes)* | `ghp_...` | Todos tus repositorios (públicos y privados) | Configurar rápido varios repositorios de notas |
| **Fine-grained PAT** *(Permiso mínimo)* | `github_pat_...` | Solo los repositorios que selecciones | Restringir el acceso a 1 o 2 repositorios concretos |

---

## PASO 1. Generar un token PAT en GitHub

Abre el **panel Git** en el lado izquierdo de MarkSketch y haz clic en **Ajustes de remoto / Inicio de sesión en GitHub**.

### Opción A. Recomendada para principiantes — Classic PAT (`ghp_...`)

1. Haz clic en **`Iniciar sesión en GitHub y crear token (repo)`** *(enlace directo: [Crear Classic PAT](https://github.com/settings/tokens/new?description=MarkSketch&scopes=repo))*.
2. Inicia sesión en GitHub en tu navegador (incluyendo 2FA si está activo).
3. Comprueba que **Note** y la casilla **`repo`** ya aparecen marcadas automáticamente.
4. Elige una duración en **Expiration** (por ejemplo, `90 days` o `No expiration`).
5. Haz clic en el botón verde **`Generate token`** al final y copia de inmediato el token **`ghp_...`**.

> ⚠️ **Importante:** GitHub muestra el token **una sola vez**. Cópialo antes de cerrar la página (si lo pierdes, borra el anterior y genera uno nuevo).

### Opción B. Solo repositorios elegidos — Fine-grained PAT (`github_pat_...`)

1. Haz clic en **`Token granular`** *(enlace directo: [Crear Fine-grained PAT](https://github.com/settings/personal-access-tokens/new))*.
2. Escribe un **Token name**, elige **Expiration** *(por defecto `7 days`; se recomienda `90 days`)* y selecciona **`All repositories`** u **`Only select repositories`** en **Repository access**.
3. En el cuadro **Permissions**, haz clic en **`+ Add permissions`** arriba a la derecha *(empieza en `Repositories 0`)*.
4. Marca **`Contents`** y cambia su acceso a **`Read and write`** (`Metadata` pasa automáticamente a `Read-only`).
5. Haz clic en **`Generate token`** y copia el token **`github_pat_...`**.

---

## PASO 2. Pegar el token y verificar en MarkSketch

1. Vuelve a la ventana **Inicio de sesión en GitHub y repositorio remoto** en MarkSketch.
2. Pega el token en **Personal Access Token (PAT)** *(deja vacío el usuario: se completará automáticamente)*.
3. Haz clic en **`Iniciar sesión y verificar permisos`**.
4. MarkSketch completará automáticamente tu **usuario de GitHub**, el **autor de commit (nombre/email)** y cargará la **lista de tus repositorios**.

---

## PASO 3. Conectar el remoto (`origin`) y probar la conexión

1. Elige tu repositorio en el menú **Mis repositorios de GitHub**, o pega la URL **HTTPS** (ej. `https://github.com/usuario/mis-notas.git`).
   - *(Si pegas una URL SSH `git@github.com:...`, haz clic en el botón automático para convertirla a HTTPS.)*
2. Haz clic en **`Probar conexión real (HTTPS + permisos)`**.
3. Pulsa **`Guardar cifrado`** para finalizar.

---

## PASO 4. Sincronización diaria y seguridad

- **Pull / Push**: Sincroniza en un clic desde la barra superior de Git y consulta el estado con los indicadores **`↑N` / `↓N`**.
- **Cifrado fuera del proyecto**: El PAT nunca se guarda en texto plano en tu carpeta ni en `.git/config`: se cifra con **AES-256-GCM (`0600`) en macOS** y **DPAPI de Windows**.

---

## Solución de problemas frecuentes (FAQ)

- **`401 Bad credentials`**: Verifica que pegaste un PAT (no tu contraseña), sin espacios extra, y que no ha caducado.
- **`403 Permission denied` al hacer Push**: En Classic verifica **`repo`**; en Fine-grained verifica la selección de repositorio y añade **`+ Add permissions` → `Contents: Read and write`** *(si aparece `Repositories 0`, el Push falla con `403`)*.
- **URL SSH no conecta**: MarkSketch usa HTTPS + PAT (`https://github.com/user/repo.git`).

---

Siguiente: [8.1 Claves API y seguridad LLM local →]({{ '/es/start/ai/01-api-keys-security.html' | relative_url }})
