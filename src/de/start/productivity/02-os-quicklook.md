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

<section class="ms-doc-section" markdown="1">
## 1. macOS Finder Quick Look (Sofortvorschau per `Leertaste`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_quicklook_os.jpg' | relative_url }}" alt="1. macOS Finder Quick Look (Sofortvorschau per Leertaste)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Wählen Sie im macOS Finder eine .md-Datei aus und drücken Sie die Leertaste — Markdown2, Diagramme, Mermaid und .mkink-Annotationen erscheinen sofort ohne App-Start.

Standardmäßig zeigt der macOS Finder beim Druck auf die `Leertaste` nur unformatierten Rohtext. Mit der Quick-Look-Erweiterung von MarkSketch verwandelt sich der Finder in einen vollwertigen Markdown-Betrachter.

</div>

<article class="ms-doc-article" markdown="1">
### Was direkt im Finder gerendert wird

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_finder_quicklook.jpg' | relative_url }}" alt="Was direkt im Finder gerendert wird" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Standard-Markdown + Markdown2-Erweiterungen**: Spaltenkarten (`:::columns`), Callout-Boxen, Bildgrößen/-ausrichtungen und KaTeX-Formeln erscheinen vollständig gestaltet.
- **100 % Offline-Mermaid-Diagramme**: Statt rohem Diagrammcode sehen Sie gestochen scharfe SVG-Vektorgrafiken.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Zugehörige `.mkink`-Annotationen**: Selbst Ihre Textmarker-Striche, Pfeile und handschriftlichen Notizen werden im Finder-Vorschaufenster überlagert angezeigt.
- **Automatische Hell-/Dunkel-Anpassung**: Passt sich automatisch dem macOS-Erscheinungsbild an.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Aktivierung prüfen

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_quicklook_os.jpg' | relative_url }}" alt="Aktivierung prüfen" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Nach dem ersten Start von MarkSketch registriert sich die Erweiterung automatisch im System. Falls weiterhin nur Rohtext erscheint, prüfen Sie unter **macOS Systemeinstellungen → Allgemein → Anmeldeobjekte & Erweiterungen → Übersicht (Quick Look)**, ob **MarkSketch** aktiviert ist.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Finder-Kontextmenü „Neues Markdown-Dokument“ & Standard-App

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_finder_quicklook.jpg' | relative_url }}" alt="2. Finder-Kontextmenü „Neues Markdown-Dokument“ & Standard-App" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### MarkSketch mit einem Klick als `.md`-Standard-App festlegen

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="MarkSketch mit einem Klick als .md-Standard-App festlegen" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. Öffnen Sie in MarkSketch **`⌘,` (Einstellungen) → Finder · Standard-App**.
2. Klicken Sie auf **`MarkSketch als Standard-App für .md festlegen`**. Ab sofort öffnet jeder Doppelklick auf eine `.md`-Datei im Finder direkt MarkSketch.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Neues `.md`-Dokument per Rechtsklick im Finder erstellen

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_context_menu.jpg' | relative_url }}" alt="Neues .md-Dokument per Rechtsklick im Finder erstellen" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Über die macOS-Dienste (Services) klicken Sie in jedem beliebigen Finder-Ordner mit der **rechten Maustaste → Dienste → `New Markdown Document (MarkSketch)`**: Eine neue `.md`-Datei entsteht sofort am gewählten Ort und öffnet sich direkt im Editor.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Windows-Explorer & mobile Datei-Apps

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="3. Windows-Explorer & mobile Datei-Apps" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Windows 10 / 11 (Microsoft Store & Standalone)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows 10 / 11 (Microsoft Store & Standalone)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Bei der Installation werden die Dateizuordnungen für `.md`, `.markdown` und `.mkd` automatisch registriert, sodass ein Doppelklick im Windows-Explorer direkt MarkSketch öffnet.
- Ein vorhandener `%OneDrive%\MarkSketch`-Ordner wird automatisch erkannt und lässt sich sofort einbinden.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### iPad- & iPhone-Dateien-App sowie Android-Dateimanager

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="iPad- & iPhone-Dateien-App sowie Android-Dateimanager" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Tippen Sie in der Apple-**Dateien-App (Files)** oder in einem Android-Dateimanager auf eine `.md`-Datei (bzw. wählen Sie **„In MarkSketch öffnen“**), um das Dokument direkt an seinem ursprünglichen Speicherort zu öffnen, zu bearbeiten und zu speichern.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← Zurück: 4.1 Befehlspalette & Volltextsuche]({{ '/de/start/productivity/01-command-palette-search.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 4.3 Einstellungen, 8 Sprachen & Tastaturkürzel →]({{ '/de/start/productivity/03-settings-shortcuts.html' | relative_url }})

</div>
</article>
</section>
