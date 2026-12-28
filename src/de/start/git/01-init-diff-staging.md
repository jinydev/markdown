---
layout: docs
title: "7.1 Repository initialisieren, Diff & Änderungsverwaltung"
section: "Benutzerhandbuch"
version: MarkSketch v1.1.1
---

# 7.1 Repository initialisieren, Diff & Änderungsverwaltung

{% include manual_figure.html lang="de" key="git_sidebar" %}

<section class="ms-doc-section" markdown="1">
## 1. Git-Panel öffnen (`⌃⌘3` / `Ctrl+Shift+3`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_git_studio.jpg' | relative_url }}" alt="1. Git-Panel öffnen (⌃⌘3 / Ctrl+Shift+3)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **macOS (`⌃⌘3`) & Windows (`Ctrl+Shift+3`)**: Klicken Sie in der linken Mini-Leiste auf das **Branch-Symbol**, um die integrierte Git-Versionskontrolle zu öffnen.
- **iPad & iPhone**: Öffnen Sie die integrierte Git-Ansicht über das Git-Menü im Explorer oder in der Symbolleiste. *(Android fokussiert auf Cloud-SAF-Synchronisation.)*
- Bei mehreren registrierten Arbeitsbereichen sehen Sie in Echtzeit den Repository-Status und die Anzahl geänderter Dateien des aktiven Arbeitsbereichs.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Neues Git-Repository initialisieren (`git init` — macOS · iPad · iPhone)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_hero.jpg' | relative_url }}" alt="2. Neues Git-Repository initialisieren (git init — macOS · iPad · iPhone)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Wählen Sie einen Arbeitsbereichsordner aus, der noch kein Git-Repository enthält, erscheint automatisch die Karte **`Git-Repository initialisieren`** *(Windows erkennt bestehende Git-Ordner automatisch)*.
- **Klick auf `Git-Repository initialisieren`**: Erzeugt ein Repository mit Standard-Branch `main` und legt automatisch eine `.gitignore` für unnötige Systemdateien (`.DS_Store`, `._*`, `Thumbs.db`) an.
- **Option zur Verfolgung von `.mkink`-Dateien**:
  - **Deaktiviert (ausschließen)**: Fügt `*.mkink` zu `.gitignore` hinzu, sodass nur reine `.md`-Texte im Team-Repository versioniert werden.
  - **Aktiviert (verfolgen)**: Versioniert Ihre `.mkink`-Vorlesungsannotationen direkt mit.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Status-Badges & Inline-Diff-Viewer

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_git_diff_pat.jpg' | relative_url }}" alt="3. Status-Badges & Inline-Diff-Viewer" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Farbige M-, A-, U- und D-Badges sowie der Inline-Diff-Viewer zeigen hinzugefügte und entfernte Zeilen klar an und erlauben dateiweises Staging oder Zurücksetzen.

- **Status-Badges**: Im Datei-Explorer und im Git-Panel kennzeichnen farbige Kürzel den Zustand jeder Datei:
  - **`M` (Modified / Geändert)**: Bestehende verfolgte Datei wurde bearbeitet
  - **`A` (Added / Hinzugefügt)**: Neue Datei befindet sich in der Staging-Area
  - **`U` (Untracked / Nicht verfolgt)**: Neue, noch nicht in Git erfasste Datei
  - **`D` (Deleted / Gelöscht)**: Verfolgte Datei wurde entfernt
- **Inline-Diff-Viewer (macOS · iPad · iPhone)**: Ein Klick auf eine geänderte Datei zeigt hinzugefügte Zeilen (**`+` Grün**) und entfernte Zeilen (**`-` Rot**) übersichtlich Zeile für Zeile.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Staging, Unstaging & Änderungen verwerfen

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_05_git_export.jpg' | relative_url }}" alt="4. Staging, Unstaging & Änderungen verwerfen" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Staging (`+`)**: Unter macOS, iPad und iPhone stagen Sie gezielt einzelne Dateien oder alle Änderungen gemeinsam; unter Windows fasst **`Stagen & Committen`** alle Änderungen bequem in einem Schritt zusammen.
- **Unstaging (`-`)**: Nimmt gestagte Dateien zurück in den Arbeitsbaum.
- **Änderungen verwerfen (macOS)**: Setzt geänderte Dateien auf den Stand des letzten Commits zurück (nicht verfolgte neue Dateien werden nach Bestätigung sicher in den Papierkorb verschoben).

---

[← Zurück: 6.5 PDF-Viewer, `.pdf.mkink` & PDF-Präsentation]({{ '/de/start/annotation/05-pdf-viewer-ink.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 7.2 Commits, Snapshots & Branches →]({{ '/de/start/git/02-commits-snapshots-branches.html' | relative_url }})

</div>
</section>
