---
layout: docs
title: "2.4 Modulare Dokumentaufteilung & Inline-Includes (![Titel](./datei.md))"
section: "Syntax-Handbuch"
version: MarkSketch v1.1.1
---

# 2.4 Modulare Dokumentaufteilung & Inline-Includes (`![Titel](./datei.md)`)

Teilen Sie umfangreiche Vorlesungsskripte, Handbücher oder Buchprojekte in übersichtliche einzelne `.md`-Dateien auf und betrachten, prüfen und exportieren Sie sie dennoch **nahtlos zusammengeführt innerhalb eines Master-Dokuments**.

> **Plattform-Unterstützung**:
> - **macOS**: Vollständig unterstützt (Inline-Rendering · Block auslagern `⌥⌘E` · automatisches Aufteilen nach `##` · Inline-Steuerleiste · kombiniertes `.md` exportieren `⇧⌘M`)
> - **iPad & iPhone**: Inline-Einbindung über die gemeinsame MarkSketch Engine, vereinte Gliederung und Zirkelverweis-Schutz
> - **Windows**: Inline-Einbindung von `![Titel](./sub.md)` sowie automatische Zusammenführung bei HTML-, DOCX- und GitHub-Export
> - **Android**: Derzeit noch nicht unterstützt *(für künftige Updates geplant)*

<section class="ms-doc-section" markdown="1">
## 1. Grundsyntax

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_01_local_tabs.jpg' | relative_url }}" alt="1. Grundsyntax" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Schreiben Sie in einer eigenen Zeile einen relativen Pfad auf eine `.md`-, `.markdown`- oder `.mkd`-Datei im bekannten `![]()`-Format. MarkSketch lädt den Inhalt der Zieldatei und **rendert ihn direkt an dieser Stelle inline**:

```markdown
# MarkSketch Praxiskurs

![Kapitel 1: Einstieg](./chapters/01_intro.md)

![Kapitel 2: Kernsyntax](./chapters/02_syntax.md)

![Kapitel 3: Praxisprojekt](./chapters/03_project.md)
```

- Es gibt keinen Konflikt mit regulären Bildern (`![Abb](./img/a.png)`): Nur Dateien mit Markdown-Endung (`.md`, `.markdown`, `.mkd`) werden als Dokument-Include behandelt.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Arbeitsabläufe für Aufteilen & Zusammenführen

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="2. Arbeitsabläufe für Aufteilen & Zusammenführen" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. Markierten Block in eine eigene Datei auslagern (`⌥⌘E`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="1. Markierten Block in eine eigene Datei auslagern (⌥⌘E)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. Markieren Sie im Code- oder Vorschau-Modus die gewünschten Zeilen oder Abschnitte.
2. Wählen Sie per **Rechtsklick → `Auswahl in separate Markdown-Datei auslagern und einbinden...`** (oder drücken Sie **`⌥⌘E`**).
3. MarkSketch erstellt am gewünschten Ort die neue `.md`-Datei und ersetzt die markierte Stelle automatisch durch eine einzelne Include-Zeile `![Titel](./neue-datei.md)`.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Bestehendes Unterdokument einbinden

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="2. Bestehendes Unterdokument einbinden" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Wählen Sie im Menü **Dokument aufteilen / einbinden** der Formatierungsleiste eine vorhandene `.md`-Datei aus, oder
- klicken Sie im linken Datei-Explorer mit der **rechten Maustaste auf eine `.md`-Datei → `In aktuelles Dokument einbinden`**, um den relativen Verweis sofort einzufügen.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Automatisches Aufteilen anhand von `##`-Überschriften

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_headings_format.jpg' | relative_url }}" alt="3. Automatisches Aufteilen anhand von ##-Überschriften" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Über **Format → Dokument aufteilen & kombinieren → Anhand von `##`-Überschriften automatisch aufteilen...** zerlegt MarkSketch ein langes Dokument automatisch in einzelne Kapiteldateien (`01_titel.md`, `02_titel.md`, ...) und legt im Master-Dokument die vollständige Include-Liste an.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. Inline-Steuerleiste in der Vorschau

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="4. Inline-Steuerleiste in der Vorschau" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Oberhalb jedes eingebundenen Unterdokuments stehen Ihnen in der Vorschau praktische Direktaktionen bereit:

- **`Einklappen / Ausklappen`**: Blendet lange Unterkapitel temporär zusammen.
- **`Öffnen`**: Springt direkt in die zugrunde liegende `.md`-Datei zur Bearbeitung.
- **`In Haupttext einbetten`**: Übernimmt den Inhalt dieses einzelnen Includes fest in das Master-Dokument.
- **`Neue Datei erstellen`**: Legt eine noch nicht existierende verlinkte `.md`-Datei per Mausklick an.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. Komplettes Zusammenführen & Ein-Datei-Export

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="5. Komplettes Zusammenführen & Ein-Datei-Export" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Dauerhaft im Original zusammenführen: **Format → Dokument aufteilen & kombinieren → Alle Unterdokumente in Haupttext einbetten**.
- Modulare Struktur beibehalten und eine kombinierte Kopie ausgeben: **Datei → Exportieren → Kombiniertes einzelnes Markdown (`⇧⌘M`)** *(Details siehe [5.1 7 Dokument-Exportformate]({{ '/de/start/export/01-export-formats.html' | relative_url }}))*.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Eingebaute Sicherheitsmechanismen

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="3. Eingebaute Sicherheitsmechanismen" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Zirkelverweis-Schutz**: Erkennt Schleifen wie `A.md → B.md → A.md` automatisch und bricht sicher ab.
- **Maximale Verschachtelungstiefe**: Begrenzt Includes auf maximal 5 Ebenen gegen Endlosrekursion.
- **Ausblenden doppelten Frontmatters**: YAML-Frontmatter (`--- ... ---`) aus eingebundenen Unterdateien wird automatisch unterdrückt.
- **Automatische Bildpfad-Auflösung**: Relative `./img/...`-Bilder innerhalb eines Unterordners werden auch im übergeordneten Master-Dokument fehlerfrei angezeigt.
- **Durchgängige Gliederung**: Überschriften (`#`–`######`) eingebundener Unterdokumente erscheinen automatisch im linken Gliederungsbaum (`⌃⌘2`).

---

[← Zurück: 2.3 Callout-Hervorhebungsboxen]({{ '/de/syntax/extended/03-callouts.html' | relative_url }}) | [Übersicht Erweitertes Markdown2]({{ '/de/syntax/extended/' | relative_url }}) | [Weiter: 2.5 Textmarker, MathML & Frontmatter →]({{ '/de/syntax/extended/05-highlight-math-yaml.html' | relative_url }})

</div>
</section>
