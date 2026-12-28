---
layout: docs
title: "8.1 KI-API-Schlüssel, lokale LLMs & OS-Verschlüsselung"
section: "Benutzerhandbuch"
version: MarkSketch v1.1.1
---

# 8.1 KI-API-Schlüssel, lokale LLMs & plattformspezifische Verschlüsselung

MarkSketch folgt konsequent dem **BYOK-Prinzip (Bring Your Own Key)** — ganz ohne Zwischenserver und ohne aufgezwungenes KI-Zusatzabonnement. Auf **allen 5 Plattformen (macOS · iPad · iPhone · Windows · Android)** bleiben Ihre API-Schlüssel lokal verschlüsselt auf dem Gerät und kommunizieren direkt mit Ihrem KI-Anbieter oder Ihrem lokalen LLM.

---

{% include manual_figure.html lang="de" key="settings" %}

## 1. Unterstützte KI-Anbieter, lokale LLMs & Live-Modelllisten

{% include manual_visual.html img="/assets/img/ai/promo_ai_byok_ollama.jpg" caption="Verbinden Sie Gemini- oder OpenAI-API-Schlüssel direkt ohne Proxy-Server oder wechseln Sie sofort auf 100 % lokal laufende Modelle wie Ollama und LM Studio mit null Datenabfluss." %}

Hinterlegen Sie Ihren bevorzugten Anbieter in den Einstellungen (**macOS `⌘,` → KI · Lokale LLMs** · **iPad/iPhone/Windows/Android: Einstellungen**). Auf macOS, iPad und iPhone ruft MarkSketch die **aktuelle Modellliste live vom Anbieter ab**, und Sie können das Modell jederzeit direkt über das Dropdown im KI-Studio wechseln, ohne die Einstellungen erneut zu öffnen.

### Google Gemini API
- **Standard-Textmodell**: `gemini-3.5-flash-lite` *(automatische Migration älterer Standardwerte)*
- **Standard-Bildmodell**: `gemini-nano-banana-3` *(Cloud-Bild + automatischer Fallback auf Vektor-SVG per Text-KI bei HTTP-429-Free-Tier-Limit)*
- **Stärken**: Hohe Streaming-Geschwindigkeit, hervorragend für Zusammenfassungen, Strukturierung, Übersetzungen und Diagramme.

### OpenAI API
- **Standard-Textmodelle**: `gpt-4o-mini` · `gpt-4.1`
- **Standard-Bildmodell**: `gpt-image-1`
- **Stärken**: Sehr hohe Instruktionstreue, ideal für präzises Markdown und strukturierte Tabellen.

### Lokale LLMs (Ollama · LM Studio) & OpenAI-kompatible Endpunkte
- **Unterstützte Modelle**: Freie Wahl lokaler Servermodelle wie `llama3.2`, `qwen2.5`, `deepseek-r1`, `gemma3` u. v. m.
- **Stärken**: **0 € API-Kosten und 100 % Offline-/Intranet-Datenschutz** inklusive Streaming-KI-Chat und Offline-SVG-Diagrammerzeugung *(für den Zugriff von iPad/iPhone auf Ollama auf Ihrem Mac/PC im selben WLAN bitte die Berechtigung „Lokales Netzwerk“ zulassen)*.

---

{% include manual_figure.html lang="de" key="ai_drawer" %}

## 2. Plattformspezifische lokale Verschlüsselung

Damit API-Schlüssel niemals versehentlich in Ihrem Markdown-Arbeitsbereich oder in einem Git-Repository landen, speichert MarkSketch sie auf jeder Plattform strikt getrennt im app-eigenen verschlüsselten Speicher:

### macOS
- **AES-256-GCM-Verschlüsselung**: Gespeichert in einer app-privaten verschlüsselten Datei (Dateirechte `0600` ausschließlich für den Eigentümer) mit zufälliger Nonce und Integritäts-Tag bei jedem Speichervorgang.

### iPad & iPhone
- **AES-256-GCM + iOS-Dateischutz**: Verschlüsselt im privaten App-Sandbox-Speicher.

### Windows
- **Benutzergebundene Windows-DPAPI-Verschlüsselung**: Ausschließlich unter dem aktuellen Windows-Benutzerkonto entschlüsselbar — selbst kopierte Dateien sind auf fremden PCs unlesbar.

### Android
- **Lokale AES-256-GCM-Verschlüsselung**: Gesichert im privaten geschützten App-Speicher.

> Auf allen Plattformen wird ein API-Schlüssel erst im Moment der Anfrage kurzzeitig im Arbeitsspeicher entschlüsselt. Weder Schlüssel noch Dokumentinhalte werden jemals an Server des App-Entwicklers übertragen.

---

[← Zurück: 7.3 Remote-Sync & PAT-Sicherheit]({{ '/de/start/git/03-remote-pat-security.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 8.2 Streaming-KI-Chat & Confirm Diff →]({{ '/de/start/ai/02-ai-chat-confirm-diff.html' | relative_url }})
