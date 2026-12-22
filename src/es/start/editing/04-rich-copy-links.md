---
layout: docs
title: "3.4 Copia enriquecida y Enlaces"
---

# 3.4 Copia enriquecida, Pegado inteligente y `⌘+Clic`

- **Copia enriquecida (`⌥⌘C`)**: Pega con formato en Word, Mail o Notion.
- **Pegado inteligente (`⇧⌥⌘V`)**: Convierte HTML web a Markdown limpio.
- **`⌘+Clic`**: Abre URLs, encabezados y archivos `.md` relativos.

{% include manual_figure.html lang="es" key="split_sync" %}

## `v1.0.4` Enlaces `.md` relativos/cloud y recuperación automática de permisos
- En modo lectura, un clic abre enlaces relativos (`./sub/doc.md`) directamente en una nueva pestaña.
- Incluye **descarga automática de iCloud (`.icloud`)**, **reautorización Android SAF con reintento automático**, **reintento de Windows OneDrive**, **coincidencia NFC/NFD** y **detección UTF-8 / UTF-16 / CP949 / EUC-KR / Shift-JIS**.
