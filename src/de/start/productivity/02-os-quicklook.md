---
layout: docs
title: "4.2 Finder Quick Look, Rechtsklick-Neudokument & OS-Integration"
section: "Benutzerhandbuch"
version: MarkSketch v1.1.1
---

# 4.2 Finder Quick Look, Rechtsklick-Neudokument & OS-Integration

MarkSketch ist eine tief ins jeweilige Betriebssystem integrierte native Anwendung. Selbst ohne die App vorab zu starten, betrachten, erstellen und öffnen Sie Markdown-Dokumente direkt aus dem **macOS Finder, dem Windows-Explorer und den mobilen Datei-Apps**.

---

{% include manual_figure.html lang="de" key="workbench" %}

## 1. macOS Finder Quick Look (Sofortvorschau per `Leertaste`)

{% include manual_visual.html img="/assets/img/features/man_quicklook_os.jpg" caption="Wählen Sie im macOS Finder eine .md-Datei aus und drücken Sie die Leertaste — Markdown2, Diagramme, Mermaid und .mkink-Annotationen erscheinen sofort ohne App-Start." %}

Standardmäßig zeigt der macOS Finder beim Druck auf die `Leertaste` nur unformatierten Rohtext. Mit der Quick-Look-Erweiterung von MarkSketch verwandelt sich der Finder in einen vollwertigen Markdown-Betrachter.

### Was direkt im Finder gerendert wird
- **Standard-Markdown + Markdown2-Erweiterungen**: Spaltenkarten (`:::columns`), Callout-Boxen, Bildgrößen/-ausrichtungen und KaTeX-Formeln erscheinen vollständig gestaltet.
- **100 % Offline-Mermaid-Diagramme**: Statt rohem Diagrammcode sehen Sie gestochen scharfe SVG-Vektorgrafiken.
- **Zugehörige `.mkink`-Annotationen**: Selbst Ihre Textmarker-Striche, Pfeile und handschriftlichen Notizen werden im Finder-Vorschaufenster überlagert angezeigt.
- **Automatische Hell-/Dunkel-Anpassung**: Passt sich automatisch dem macOS-Erscheinungsbild an.

### Aktivierung prüfen
- Nach dem ersten Start von MarkSketch registriert sich die Erweiterung automatisch im System. Falls weiterhin nur Rohtext erscheint, prüfen Sie unter **macOS Systemeinstellungen → Allgemein → Anmeldeobjekte & Erweiterungen → Übersicht (Quick Look)**, ob **MarkSketch** aktiviert ist.

---

## 2. Finder-Kontextmenü „Neues Markdown-Dokument“ & Standard-App

### MarkSketch mit einem Klick als `.md`-Standard-App festlegen
1. Öffnen Sie in MarkSketch **`⌘,` (Einstellungen) → Finder · Standard-App**.
2. Klicken Sie auf **`MarkSketch als Standard-App für .md festlegen`**. Ab sofort öffnet jeder Doppelklick auf eine `.md`-Datei im Finder direkt MarkSketch.

### Neues `.md`-Dokument per Rechtsklick im Finder erstellen
- Über die macOS-Dienste (Services) klicken Sie in jedem beliebigen Finder-Ordner mit der **rechten Maustaste → Dienste → `New Markdown Document (MarkSketch)`**: Eine neue `.md`-Datei entsteht sofort am gewählten Ort und öffnet sich direkt im Editor.

---

## 3. Windows-Explorer & mobile Datei-Apps

### Windows 10 / 11 (Microsoft Store & Standalone)
- Bei der Installation werden die Dateizuordnungen für `.md`, `.markdown` und `.mkd` automatisch registriert, sodass ein Doppelklick im Windows-Explorer direkt MarkSketch öffnet.
- Ein vorhandener `%OneDrive%\MarkSketch`-Ordner wird automatisch erkannt und lässt sich sofort einbinden.

### iPad- & iPhone-Dateien-App sowie Android-Dateimanager
- Tippen Sie in der Apple-**Dateien-App (Files)** oder in einem Android-Dateimanager auf eine `.md`-Datei (bzw. wählen Sie **„In MarkSketch öffnen“**), um das Dokument direkt an seinem ursprünglichen Speicherort zu öffnen, zu bearbeiten und zu speichern.

---

[← Zurück: 4.1 Befehlspalette & Volltextsuche]({{ '/de/start/productivity/01-command-palette-search.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 4.3 Einstellungen, 8 Sprachen & Tastaturkürzel →]({{ '/de/start/productivity/03-settings-shortcuts.html' | relative_url }})
