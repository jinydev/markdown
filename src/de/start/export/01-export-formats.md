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

## 1. Alle 7 Exportformate im Überblick

{% include manual_visual.html img="/assets/img/features/course_04_publishing.jpg" caption="Aus einer einzigen .md-Quelldatei exportieren Sie 100 % offline PowerPoint (.pptx), Word (.docx), Dokument-PDF, 16:9-Folien-PDF, eigenständiges HTML, GitHub-.md und kombiniertes .md." %}

### 1. Kombiniertes einzelnes Markdown (`.md` · `⇧⌘M`)
- **Standard-Dateiname**: `<Dokumentname>_kombiniert.md`
- **Empfohlen für**: Zusammenführen mehrerer per Include eingebundener Unterdokumente in eine einzige Markdown2-Datei für Archivierung oder Weitergabe.

### 2. GitHub-kompatibles Standard-Markdown (`.md` · alle Plattformen)
- **Standard-Dateiname**: `<Dokumentname>_github.md`
- **Empfohlen für**: Fehlerfreie Veröffentlichung in GitHub-`README.md`, Wikis, Notion oder anderen Standard-Markdown-Viewern.

### 3. Eigenständiges HTML-Dokument (`.html` · alle Plattformen / `⇧⌘E`)
- **Standard-Dateiname**: `<Dokumentname>.html`
- **Empfohlen für**: Weitergabe als sofort im Browser anzeigbare Webseite, interne Mitteilung oder Portfolio im exakt gewählten Editorial-Theme.

### 4. Dokument-PDF (`.pdf` · alle Plattformen / `⇧⌘P`)
- **Standard-Dateiname**: `<Dokumentname>.pdf`
- **Empfohlen für**: Druckfertige Handouts mit festem Layout samt Vorlesungs-Annotationen, Offline-Mermaid-Diagrammen und 8 Vektordiagramm-Typen.

### 5. 16:9-Folien-PDF (`.pdf` · ab Pro)
- **Standard-Dateiname**: `<Dokumentname>_slides.pdf`
- **Empfohlen für**: Weitergabe der 16:9-Querformatfolien aus dem Präsentationsmodus (`⌥⌘P`) als mehrseitiges Präsentations-Handout.

### 6. PowerPoint-16:9-Folien (`.pptx` · `v1.1.1` alle Plattformen, 100 % offline)
- **Standard-Dateiname**: `<Dokumentname>.pptx`
- **Empfohlen für**: Direkte Weiterbearbeitung, Team-Abstimmung oder Abgabe von Markdown-Vorträgen in Microsoft PowerPoint, Apple Keynote, Google Slides oder LibreOffice Impress.

### 7. Microsoft-Word-Dokument (`.docx` · `v1.1.1` alle Plattformen, 100 % offline)
- **Standard-Dateiname**: `<Dokumentname>.docx`
- **Empfohlen für**: Berichte, wissenschaftliche Arbeiten, Verträge oder Skripte, die als editierbares Standarddokument in Microsoft Word, Apple Pages, Google Docs oder LibreOffice Writer benötigt werden.

---

## 2. PowerPoint-16:9-Folienexport (`.pptx` · `v1.1.1`)

{% include manual_visual.html img="/assets/img/annotation/promo_annotation_pdf_pptx.jpg" caption="Erstellt ganz ohne pandoc oder LibreOffice über eine reine OpenXML-Engine echte PowerPoint-16:9-Folien mit editierbaren Tabellen, Diagrammen, Bildern und Referentennotizen." %}

Ohne externe Konverter (pandoc, LibreOffice, Python) und ohne Internetverbindung erzeugt die **native OpenXML-Engine** saubere 16:9-Breitbild-Präsentationen (`.pptx`). Sie öffnen ohne Reparaturwarnungen in PowerPoint, Keynote und Google Slides; sämtliche Texte und Formen bleiben frei bearbeitbar.

### Drei Wege zum Export
1. **Datei → Exportieren → PowerPoint 16:9-Folien (`.pptx`)**
2. In der **Befehlspalette (`⇧⌘K` / `Ctrl+Shift+P`)** nach `PowerPoint` oder `PPTX` suchen
3. Klick auf die **`PPTX`**-Schaltfläche im oberen HUD des **16:9-Präsentationsmodus (`⌥⌘P`)**

### Erhaltene Markdown-Elemente
- **Folientrennung & Theme-Farbpalette**: Übernimmt die Trennregeln (`---` / `#` / `##` / Auto) sowie die Farbpalette Ihres gewählten Themes.
- **GFM-Tabellen & Code-Blöcke**: Werden als native PowerPoint-Tabellenformen und gestaltete Code-Boxen angelegt.
- **8-farbige `>`-Zitate & `:::collapse`-Klappblöcke**: Bleiben als farblich abgesetzte Hervorhebungskarten und strukturierte Inhaltsblöcke erhalten.
- **Offline-Diagramme (` ```chart `) & lokale Bilder**: Übernimmt Diagramm-Datenzusammenfassungen und bettet lokale Bilder sauber in `ppt/media/` ein.
- **Referentennotizen (`<!-- notes: ... -->`)**: Werden direkt in die nativen PowerPoint-Foliennotizen (`notesSlides`) geschrieben.

---

## 3. Microsoft-Word-Export (`.docx` · `v1.1.1`)

Ebenfalls vollständig offline erstellt die **native OpenXML-Engine** ein standardkonformes `.docx`-Paket, das sich in Microsoft Word, Apple Pages, Google Docs und LibreOffice Writer mit nativen Formatvorlagen öffnen und weiterbearbeiten lässt.

### Zwei Wege zum Export
1. **Datei → Exportieren → Microsoft Word-Dokument (`.docx`)**
2. In der **Befehlspalette (`⇧⌘K` / `Ctrl+Shift+P`)** nach `Word` oder `DOCX` suchen

### Erhaltene Markdown-Elemente
- **Native Word-Überschriften (`Heading1`–`Heading6`)**: Mappt H1–H6 auf echte Word-Überschriftenformate, sodass Navigationsbereich und automatisches Inhaltsverzeichnis sofort funktionieren.
- **Inline-Formatierungen & klickbare Hyperlinks**: Fett, Kursiv, Durchgestrichen, Textmarker, Inline-Code, Formeln sowie echte klickbare Links (`https://`, `mailto:`).
- **GFM-Tabellen & Listen/Checklisten**: Native `<w:tbl>`-Tabellen mit schattierter Kopfzeile und Spaltenausrichtung, echte Word-Aufzählungen/Nummerierungen sowie `☑`/`☐`-Checklisten.
- **8-farbige `>`-Zitate, Mehrspalten (`:::columns`) & Klappblöcke (`:::collapse`)**: Farblich gerahmte und hinterlegte Boxen, saubere Mehrspalten-Tabellen und gegliederte Abschnitte.
- **Offline-Diagramme (` ```chart `) als Datentabelle**: Wandelt Diagrammdaten automatisch in übersichtliche native Word-Datentabellen um.
- **Originale Bildproportionen & automatische Unterdokument-Einbindung**: Bettet lokale Bilder im echten Pixel-Seitenverhältnis unter `word/media/` ein und löst `![Titel](./sub.md)`-Includes automatisch inline auf.

---

## 4. Kombiniertes einzelnes Markdown exportieren (`⇧⌘M`)

Führt modular aufgeteilte Markdown-Dokumente (`![Titel](./sections/01_einleitung.md)`) in eine einzige `.md`-Datei zusammen:

- Löst alle `![Titel](./pfad.md)`-Verweise rekursiv auf und fügt sie nahtlos in den Haupttext ein.
- Bereinigt doppeltes YAML-Frontmatter (`--- ... ---`) aus eingebundenen Unterdateien und verhindert Zirkelverweise (`A → B → A`) sicher.
- Beispieltexte innerhalb von Code-Blöcken bleiben unberührt; Markdown2-Erweiterungen werden unverändert übernommen.
- Originaldokument und Unterdateien werden niemals verändert — es entsteht immer eine neue Zieldatei.

---

{% include manual_figure.html lang="de" key="annotation" %}

## 5. GitHub-kompatibles Standard-Markdown exportieren

Wandelt Dokumente mit **Markdown2-Erweiterungen** und **eingebundenen Unterdokumenten** automatisch in reines Standard-Markdown + kompatibles HTML um, das auf GitHub, in Notion und in jedem Standard-Viewer fehlerfrei dargestellt wird.

### Automatische Umwandlungsregeln
- **Unterdokument-Includes (`![Titel](./sub.md)`)** → Rekursive Zusammenführung in ein Einzeldokument
- **Klappblöcke (`:::collapse` / `:::details`)** → GitHub-Standard `<details><summary>Titel</summary> ... </details>`
- **Spaltenlayouts (`:::columns` + `|||`)** → Standard-HTML-2-/3-Spalten-Tabellenlayout
- **Callout-Boxen (`:::callout{tip}` / Kurzform `:::tip`)** → Offizielle GitHub-Alerts (`> [!TIP]`, `> [!NOTE]`, `> [!WARNING]` usw.)
- **YouTube- & `![]()`-Medieneinbettungen** → Direkt anklickbare Vorschaubild-/Medienlinks für GitHub
- **Erweiterte Bilder (`{w=60% center caption="Abb. 1"}`)** → Standardkonforme `<p align="center"><img ...></p>`-Auszeichnung
- **Syntaxbeispiele in Code-Blöcken** → Bleiben exakt im Original erhalten

---

## 6. Eigenständiges HTML (`⇧⌘E`), Dokument-PDF (`⇧⌘P`) & 16:9-Folien-PDF

### Eigenständiges HTML-Dokument (`⇧⌘E`)
- Erzeugt eine vollständige HTML5-Datei inklusive CSS Ihres aktuellen Editorial-Themes (`Paper Light`, `Midnight Dark`, `Warm Sepia`, `GitHub Clean`) sowie eingebetteter Offline-Mermaid- und Diagramm-SVGs.
- Editor-Elemente wie Cursor, Anfasser oder Zeilennummern werden für eine makellose Webansicht automatisch entfernt.

### Dokument-PDF (`⇧⌘P`)
- Exportiert Theme, Markdown2-Spalten und Klappblöcke, 8-farbige `>`-Zitate, Offline-Mermaid, 8 Vektordiagramme, MathML-Formeln und Tabellen als hochauflösendes Vektor-PDF.
- **Mit oder ohne `.mkink`-Annotationen**: Ist die Annotationsebene sichtbar (`⌥⌘H` aktiv), erscheinen Ihre Markierungen, Pfeile und Notizen im PDF; ist sie ausgeblendet, entsteht ein sauberes Original-PDF ohne Handschrift.

### 16:9-Folien-PDF (ab Pro · im 30-Tage-Test enthalten)
- Exportiert den anhand von `---` und Überschriften gegliederten 16:9-Foliensatz als mehrseitiges Präsentations-PDF — direkt aus dem Präsentationsmodus (`⌥⌘P`) sogar inklusive Live-Annotationen.

---

## 7. Häufig gestellte Fragen (FAQ)

### F1. Verändert ein Export meine originale `.md`-Datei?
Nein. Alle 7 Exportformate erzeugen stets eine neue Datei am gewählten Zielort und lassen die originale `.md`- und `.mkink`-Datei vollständig unangetastet.

### F2. Benötige ich Microsoft Office oder pandoc für `.pptx` oder `.docx`?
Nein. MarkSketch bringt eine eigene native OpenXML-Engine mit und erzeugt `.pptx`- sowie `.docx`-Dateien zu 100 % offline ohne Office, pandoc oder LibreOffice.

### F3. Kann ich meine Dokumente auch nach Ablauf von Test oder Abo exportieren?
Ja. MarkSketch sperrt lokale Dateien niemals ein. Die 4 Basis-Exportformate (Dokument-PDF, eigenständiges HTML, GitHub-`.md`, kombiniertes `.md`) bleiben dauerhaft kostenlos ohne jede Einschränkung nutzbar.

---

[← Zurück: 4.3 Einstellungen, 8 Sprachen & Tastaturkürzel]({{ '/de/start/productivity/03-settings-shortcuts.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 6.1 Annotationsstart & 8 Vektorwerkzeuge →]({{ '/de/start/annotation/01-tools-8types.html' | relative_url }})
