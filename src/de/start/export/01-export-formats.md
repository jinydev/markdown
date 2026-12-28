---
layout: docs
title: "5.1 7 Dokument-Exportformate (PDF · PPTX · DOCX · HTML · MD)"
section: "Benutzerhandbuch"
version: MarkSketch v1.1.1
---

# 5.1 7 Dokument-Exportformate (Export)

**MarkSketch** exportiert Ihre Markdown-Dokumente je nach Einsatzzweck und Zielgruppe in **7 Formate: kombiniertes einzelnes `.md` · GitHub-kompatibles Standard-`.md` · eigenständiges HTML · Dokument-PDF · 16:9-Folien-PDF · PowerPoint-16:9-Präsentation (`.pptx`) · Microsoft-Word-Dokument (`.docx`)** — angetrieben durch eine **100 % offline arbeitende native Engine auf macOS, Windows, iOS und Android**.

- **4 dauerhaft kostenlose Basis-Exporte**: Dokument-PDF, eigenständiges HTML, GitHub-kompatibles `.md` und kombiniertes `.md` stehen **auch nach Ablauf der 30-tägigen Testphase oder eines Abos dauerhaft kostenlos** und ohne Einschränkung bereit.
- **Office- & Präsentationsexport (`.pptx` · `.docx` · 16:9-Folien-PDF)**: Erzeugt ohne externe Kommandozeilen-Tools (wie pandoc oder LibreOffice) und ohne Internetverbindung über eine reine OpenXML-Engine direkt bearbeitbare Dateien für Microsoft PowerPoint, Apple Keynote, Google Slides, Microsoft Word, Apple Pages und Google Docs.

> **Wo Sie den Export starten**:
> - **macOS & Windows**: Menüleiste → **Datei (Ablage) → Exportieren** oder über die **Befehlspalette (`⇧⌘K` / `Ctrl+Shift+P`)**
> - **16:9-Präsentationsmodus HUD**: Klick auf die **`PPTX`**-Schaltfläche oben im Präsentations-HUD speichert den aktuellen Foliensatz direkt als `.pptx`
> - **iPad · iPhone · Android**: Teilen-/Mehr-Menü (`⋯`) oben rechts im Editor → **Exportieren**

---

{% include manual_figure.html lang="de" key="slides" %}

<section class="ms-doc-section" markdown="1">
## 1. Alle 7 Exportformate im Überblick

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_04_publishing.jpg' | relative_url }}" alt="1. Alle 7 Exportformate im Überblick" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Aus einer einzigen .md-Quelldatei exportieren Sie 100 % offline PowerPoint (.pptx), Word (.docx), Dokument-PDF, 16:9-Folien-PDF, eigenständiges HTML, GitHub-.md und kombiniertes .md.

</div>

<article class="ms-doc-article" markdown="1">
### 1. Kombiniertes einzelnes Markdown (`.md` · `⇧⌘M`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_01_local_tabs.jpg' | relative_url }}" alt="1. Kombiniertes einzelnes Markdown (.md · ⇧⌘M)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Standard-Dateiname**: `<Dokumentname>_kombiniert.md`
- **Empfohlen für**: Zusammenführen mehrerer per Include eingebundener Unterdokumente in eine einzige Markdown2-Datei für Archivierung oder Weitergabe.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. GitHub-kompatibles Standard-Markdown (`.md` · alle Plattformen)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="2. GitHub-kompatibles Standard-Markdown (.md · alle Plattformen)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Standard-Dateiname**: `<Dokumentname>_github.md`
- **Empfohlen für**: Fehlerfreie Veröffentlichung in GitHub-`README.md`, Wikis, Notion oder anderen Standard-Markdown-Viewern.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Eigenständiges HTML-Dokument (`.html` · alle Plattformen / `⇧⌘E`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="3. Eigenständiges HTML-Dokument (.html · alle Plattformen / ⇧⌘E)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Standard-Dateiname**: `<Dokumentname>.html`
- **Empfohlen für**: Weitergabe als sofort im Browser anzeigbare Webseite, interne Mitteilung oder Portfolio im exakt gewählten Editorial-Theme.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. Dokument-PDF (`.pdf` · alle Plattformen / `⇧⌘P`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt="4. Dokument-PDF (.pdf · alle Plattformen / ⇧⌘P)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Standard-Dateiname**: `<Dokumentname>.pdf`
- **Empfohlen für**: Druckfertige Handouts mit festem Layout samt Vorlesungs-Annotationen, Offline-Mermaid-Diagrammen und 8 Vektordiagramm-Typen.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. 16:9-Folien-PDF (`.pdf` · ab Pro)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_slides_studio.jpg' | relative_url }}" alt="5. 16:9-Folien-PDF (.pdf · ab Pro)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Standard-Dateiname**: `<Dokumentname>_slides.pdf`
- **Empfohlen für**: Weitergabe der 16:9-Querformatfolien aus dem Präsentationsmodus (`⌥⌘P`) als mehrseitiges Präsentations-Handout.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 6. PowerPoint-16:9-Folien (`.pptx` · `v1.1.1` alle Plattformen, 100 % offline)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/annotation/promo_annotation_pdf_pptx.jpg' | relative_url }}" alt="6. PowerPoint-16:9-Folien (.pptx · v1.1.1 alle Plattformen, 100 % offline)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Standard-Dateiname**: `<Dokumentname>.pptx`
- **Empfohlen für**: Direkte Weiterbearbeitung, Team-Abstimmung oder Abgabe von Markdown-Vorträgen in Microsoft PowerPoint, Apple Keynote, Google Slides oder LibreOffice Impress.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 7. Microsoft-Word-Dokument (`.docx` · `v1.1.1` alle Plattformen, 100 % offline)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_office_export.jpg' | relative_url }}" alt="7. Microsoft-Word-Dokument (.docx · v1.1.1 alle Plattformen, 100 % offline)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Standard-Dateiname**: `<Dokumentname>.docx`
- **Empfohlen für**: Berichte, wissenschaftliche Arbeiten, Verträge oder Skripte, die als editierbares Standarddokument in Microsoft Word, Apple Pages, Google Docs oder LibreOffice Writer benötigt werden.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. PowerPoint-16:9-Folienexport (`.pptx` · `v1.1.1`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/annotation/promo_annotation_pdf_pptx.jpg' | relative_url }}" alt="2. PowerPoint-16:9-Folienexport (.pptx · v1.1.1)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Erstellt ganz ohne pandoc oder LibreOffice über eine reine OpenXML-Engine echte PowerPoint-16:9-Folien mit editierbaren Tabellen, Diagrammen, Bildern und Referentennotizen.

Ohne externe Konverter (pandoc, LibreOffice, Python) und ohne Internetverbindung erzeugt die **native OpenXML-Engine** saubere 16:9-Breitbild-Präsentationen (`.pptx`). Sie öffnen ohne Reparaturwarnungen in PowerPoint, Keynote und Google Slides; sämtliche Texte und Formen bleiben frei bearbeitbar.

</div>

<article class="ms-doc-article" markdown="1">
### Drei Wege zum Export

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="Drei Wege zum Export" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **Datei → Exportieren → PowerPoint 16:9-Folien (`.pptx`)**
2. In der **Befehlspalette (`⇧⌘K` / `Ctrl+Shift+P`)** nach `PowerPoint` oder `PPTX` suchen
3. Klick auf die **`PPTX`**-Schaltfläche im oberen HUD des **16:9-Präsentationsmodus (`⌥⌘P`)**

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Erhaltene Markdown-Elemente

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="Erhaltene Markdown-Elemente" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Folientrennung & Theme-Farbpalette**: Übernimmt die Trennregeln (`---` / `#` / `##` / Auto) sowie die Farbpalette Ihres gewählten Themes.
- **GFM-Tabellen & Code-Blöcke**: Werden als native PowerPoint-Tabellenformen und gestaltete Code-Boxen angelegt.
- **8-farbige `>`-Zitate & `:::collapse`-Klappblöcke**: Bleiben als farblich abgesetzte Hervorhebungskarten und strukturierte Inhaltsblöcke erhalten.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Offline-Diagramme (` ```chart `) & lokale Bilder**: Übernimmt Diagramm-Datenzusammenfassungen und bettet lokale Bilder sauber in `ppt/media/` ein.
- **Referentennotizen (`<!-- notes: ... -->`)**: Werden direkt in die nativen PowerPoint-Foliennotizen (`notesSlides`) geschrieben.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Microsoft-Word-Export (`.docx` · `v1.1.1`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_office_export.jpg' | relative_url }}" alt="3. Microsoft-Word-Export (.docx · v1.1.1)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Ebenfalls vollständig offline erstellt die **native OpenXML-Engine** ein standardkonformes `.docx`-Paket, das sich in Microsoft Word, Apple Pages, Google Docs und LibreOffice Writer mit nativen Formatvorlagen öffnen und weiterbearbeiten lässt.

</div>

<article class="ms-doc-article" markdown="1">
### Zwei Wege zum Export

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_office_export.jpg' | relative_url }}" alt="Zwei Wege zum Export" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **Datei → Exportieren → Microsoft Word-Dokument (`.docx`)**
2. In der **Befehlspalette (`⇧⌘K` / `Ctrl+Shift+P`)** nach `Word` oder `DOCX` suchen

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Erhaltene Markdown-Elemente

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="Erhaltene Markdown-Elemente" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Native Word-Überschriften (`Heading1`–`Heading6`)**: Mappt H1–H6 auf echte Word-Überschriftenformate, sodass Navigationsbereich und automatisches Inhaltsverzeichnis sofort funktionieren.
- **Inline-Formatierungen & klickbare Hyperlinks**: Fett, Kursiv, Durchgestrichen, Textmarker, Inline-Code, Formeln sowie echte klickbare Links (`https://`, `mailto:`).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **GFM-Tabellen & Listen/Checklisten**: Native `<w:tbl>`-Tabellen mit schattierter Kopfzeile und Spaltenausrichtung, echte Word-Aufzählungen/Nummerierungen sowie `☑`/`☐`-Checklisten.
- **8-farbige `>`-Zitate, Mehrspalten (`:::columns`) & Klappblöcke (`:::collapse`)**: Farblich gerahmte und hinterlegte Boxen, saubere Mehrspalten-Tabellen und gegliederte Abschnitte.
- **Offline-Diagramme (` ```chart `) als Datentabelle**: Wandelt Diagrammdaten automatisch in übersichtliche native Word-Datentabellen um.
- **Originale Bildproportionen & automatische Unterdokument-Einbindung**: Bettet lokale Bilder im echten Pixel-Seitenverhältnis unter `word/media/` ein und löst `![Titel](./sub.md)`-Includes automatisch inline auf.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Kombiniertes einzelnes Markdown exportieren (`⇧⌘M`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_05_git_export.jpg' | relative_url }}" alt="4. Kombiniertes einzelnes Markdown exportieren (⇧⌘M)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Führt modular aufgeteilte Markdown-Dokumente (`![Titel](./sections/01_einleitung.md)`) in eine einzige `.md`-Datei zusammen:

- Löst alle `![Titel](./pfad.md)`-Verweise rekursiv auf und fügt sie nahtlos in den Haupttext ein.
- Bereinigt doppeltes YAML-Frontmatter (`--- ... ---`) aus eingebundenen Unterdateien und verhindert Zirkelverweise (`A → B → A`) sicher.
- Beispieltexte innerhalb von Code-Blöcken bleiben unberührt; Markdown2-Erweiterungen werden unverändert übernommen.
- Originaldokument und Unterdateien werden niemals verändert — es entsteht immer eine neue Zieldatei.

---

{% include manual_figure.html lang="de" key="annotation" %}

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 5. GitHub-kompatibles Standard-Markdown exportieren

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="5. GitHub-kompatibles Standard-Markdown exportieren" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Wandelt Dokumente mit **Markdown2-Erweiterungen** und **eingebundenen Unterdokumenten** automatisch in reines Standard-Markdown + kompatibles HTML um, das auf GitHub, in Notion und in jedem Standard-Viewer fehlerfrei dargestellt wird.

</div>

<article class="ms-doc-article" markdown="1">
### Automatische Umwandlungsregeln

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="Automatische Umwandlungsregeln" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Unterdokument-Includes (`![Titel](./sub.md)`)** → Rekursive Zusammenführung in ein Einzeldokument
- **Klappblöcke (`:::collapse` / `:::details`)** → GitHub-Standard `<details><summary>Titel</summary> ... </details>`
- **Spaltenlayouts (`:::columns` + `|||`)** → Standard-HTML-2-/3-Spalten-Tabellenlayout

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Callout-Boxen (`:::callout{tip}` / Kurzform `:::tip`)** → Offizielle GitHub-Alerts (`> [!TIP]`, `> [!NOTE]`, `> [!WARNING]` usw.)
- **YouTube- & `![]()`-Medieneinbettungen** → Direkt anklickbare Vorschaubild-/Medienlinks für GitHub
- **Erweiterte Bilder (`{w=60% center caption="Abb. 1"}`)** → Standardkonforme `<p align="center"><img ...></p>`-Auszeichnung
- **Syntaxbeispiele in Code-Blöcken** → Bleiben exakt im Original erhalten

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 6. Eigenständiges HTML (`⇧⌘E`), Dokument-PDF (`⇧⌘P`) & 16:9-Folien-PDF

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="6. Eigenständiges HTML (⇧⌘E), Dokument-PDF (⇧⌘P) & 16:9-Folien-PDF" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Eigenständiges HTML-Dokument (`⇧⌘E`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_04_publishing.jpg' | relative_url }}" alt="Eigenständiges HTML-Dokument (⇧⌘E)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Erzeugt eine vollständige HTML5-Datei inklusive CSS Ihres aktuellen Editorial-Themes (`Paper Light`, `Midnight Dark`, `Warm Sepia`, `GitHub Clean`) sowie eingebetteter Offline-Mermaid- und Diagramm-SVGs.
- Editor-Elemente wie Cursor, Anfasser oder Zeilennummern werden für eine makellose Webansicht automatisch entfernt.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Dokument-PDF (`⇧⌘P`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="Dokument-PDF (⇧⌘P)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Exportiert Theme, Markdown2-Spalten und Klappblöcke, 8-farbige `>`-Zitate, Offline-Mermaid, 8 Vektordiagramme, MathML-Formeln und Tabellen als hochauflösendes Vektor-PDF.
- **Mit oder ohne `.mkink`-Annotationen**: Ist die Annotationsebene sichtbar (`⌥⌘H` aktiv), erscheinen Ihre Markierungen, Pfeile und Notizen im PDF; ist sie ausgeblendet, entsteht ein sauberes Original-PDF ohne Handschrift.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 16:9-Folien-PDF (ab Pro · im 30-Tage-Test enthalten)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_03_ink_slides.jpg' | relative_url }}" alt="16:9-Folien-PDF (ab Pro · im 30-Tage-Test enthalten)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Exportiert den anhand von `---` und Überschriften gegliederten 16:9-Foliensatz als mehrseitiges Präsentations-PDF — direkt aus dem Präsentationsmodus (`⌥⌘P`) sogar inklusive Live-Annotationen.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 7. Häufig gestellte Fragen (FAQ)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/pricing_trial_ownership.jpg' | relative_url }}" alt="7. Häufig gestellte Fragen (FAQ)" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### F1. Verändert ein Export meine originale `.md`-Datei?

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="F1. Verändert ein Export meine originale .md-Datei?" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Nein. Alle 7 Exportformate erzeugen stets eine neue Datei am gewählten Zielort und lassen die originale `.md`- und `.mkink`-Datei vollständig unangetastet.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### F2. Benötige ich Microsoft Office oder pandoc für `.pptx` oder `.docx`?

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="F2. Benötige ich Microsoft Office oder pandoc für .pptx oder .docx?" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Nein. MarkSketch bringt eine eigene native OpenXML-Engine mit und erzeugt `.pptx`- sowie `.docx`-Dateien zu 100 % offline ohne Office, pandoc oder LibreOffice.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### F3. Kann ich meine Dokumente auch nach Ablauf von Test oder Abo exportieren?

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/pricing_trial_ownership.jpg' | relative_url }}" alt="F3. Kann ich meine Dokumente auch nach Ablauf von Test oder Abo exportieren?" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Ja. MarkSketch sperrt lokale Dateien niemals ein. Die 4 Basis-Exportformate (Dokument-PDF, eigenständiges HTML, GitHub-`.md`, kombiniertes `.md`) bleiben dauerhaft kostenlos ohne jede Einschränkung nutzbar.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← Zurück: 4.3 Einstellungen, 8 Sprachen & Tastaturkürzel]({{ '/de/start/productivity/03-settings-shortcuts.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 6.1 Annotationsstart & 8 Vektorwerkzeuge →]({{ '/de/start/annotation/01-tools-8types.html' | relative_url }})

</div>
</article>
</section>
