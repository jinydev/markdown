---
layout: docs
title: "8.1 Claves API de IA, LLM local y seguridad cifrada por SO"
section: "Manual de Usuario"
version: MarkSketch v1.1.1
---

# 8.1 Claves API de IA, configuración de LLM local y seguridad cifrada por SO

MarkSketch adopta un modelo **BYOK (Bring Your Own Key)** que nunca te obliga a pagar servidores intermediarios ni suscripciones mensuales adicionales de IA. En **las 5 plataformas (macOS · iPad · iPhone · Windows · Android)** tus claves API se guardan cifradas dentro de tu propio dispositivo y se comunican directamente con tu proveedor de IA o tu LLM local.

---

{% include manual_figure.html lang="es" key="settings" %}

## 1. Proveedores de IA, LLM locales y lista de modelos en vivo

{% include manual_visual.html img="/assets/img/ai/promo_ai_byok_ollama.jpg" caption="Conecta directamente tus claves de Gemini u OpenAI sin servidores intermediarios, o cambia al instante a Ollama y LM Studio 100 % sin conexión con cero envío de datos al exterior." %}

Configura tu proveedor preferido y tu clave API en Ajustes (**macOS `⌘,` → pestaña IA · LLM local** · **iPad/iPhone/Windows/Android `Ajustes`**). En macOS, iPad e iPhone puedes **obtener la lista de modelos en vivo** y cambiar de modelo directamente desde el desplegable superior del panel de IA sin abrir Ajustes.

### Google Gemini API
- **Modelo de texto predeterminado**: `gemini-3.5-flash-lite` *(con migración automática desde valores antiguos)*
- **Modelo de imagen predeterminado**: `gemini-nano-banana-3` *(imagen en la nube + respaldo automático a SVG vectorial por IA de texto si se alcanza el límite gratuito 429)*
- **Ventajas**: Streaming muy veloz y excelente rendimiento en resúmenes, edición, traducción multilingüe y diagramas.

### OpenAI API
- **Modelos de texto predeterminados**: `gpt-4o-mini` · `gpt-4.1`
- **Modelo de imagen predeterminado**: `gpt-image-1`
- **Ventajas**: Alta precisión siguiendo instrucciones complejas y excelente generación de tablas y Markdown estructurado.

### LLM local (Ollama · LM Studio) y APIs personalizadas compatibles con OpenAI
- **Modelos compatibles**: Elige libremente modelos locales como `llama3.2`, `qwen2.5`, `deepseek-r1` o `gemma3`.
- **Ventajas**: **Coste de API $0 y privacidad 100 % offline o en red interna**, manteniendo el chat IA en streaming y la generación offline de diagramas vectoriales SVG *(para conectar desde iPad/iPhone a un Ollama ejecutándose en tu Mac/PC en la misma red Wi-Fi, concede el permiso de Red Local)*.

---

{% include manual_figure.html lang="es" key="ai_drawer" %}

## 2. Almacenamiento local cifrado por plataforma

Para impedir cualquier fuga accidental de claves API hacia tus carpetas de trabajo Markdown o repositorios Git, todas las plataformas guardan las claves en **un almacenamiento cifrado exclusivo de la aplicación totalmente separado de tus carpetas de documentos**.

### macOS
- **Cifrado AES-256-GCM**: Guardado en un archivo privado de la aplicación (permisos `0600` solo para el propietario) con Nonce aleatorio y etiqueta de integridad en cada escritura.

### iPad · iPhone
- **AES-256-GCM + protección de archivos del dispositivo**: Cifrado en el almacenamiento privado dentro del sandbox de la app.

### Windows
- **Cifrado vinculado a la cuenta de usuario (Windows DPAPI)**: Solo puede descifrarse bajo tu sesión de usuario actual de Windows, permaneciendo protegido incluso si se copia a otro equipo.

### Android
- **Cifrado local AES-256-GCM**: Guardado en el área de seguridad privada de la aplicación.

> En todas las plataformas, la clave se descifra brevemente en memoria solo al enviar la solicitud API; ni tus claves API ni el contenido de tus documentos se envían jamás a los servidores del desarrollador.

---

[← Anterior: 7.3 Repositorio remoto y PAT]({{ '/es/start/git/03-remote-pat-security.html' | relative_url }}) | [Inicio del manual]({{ '/es/start/' | relative_url }}) | [Siguiente: 8.2 Chat IA en streaming, 5 roles y Confirm Diff →]({{ '/es/start/ai/02-ai-chat-confirm-diff.html' | relative_url }})
