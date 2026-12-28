---
layout: docs
title: "2. Erweiterte Syntax (Markdown2) Übersicht"
section: "Syntax-Handbuch"
version: MarkSketch v1.1.1
compatibility: 100 % abwärtskompatibel zu CommonMark/GFM + automatischer GitHub-Markdown-Export
---

# 2. Erweiterte Syntax (MarkSketch-spezifisch · Markdown2)

**Markdown2** erweitert Standard-Markdown gezielt um Werkzeuge für anspruchsvolle Vorlesungsskripte, technische Dokumentationen und Berichte — schlank im Quelltext und visuell klar in der Darstellung.

> **Die 3 Konstruktionsprinzipien von Markdown2**
> 1. **100 % abwärtskompatibel zum Standard**: Sämtliche Standard-Markdown-Dateien funktionieren unverändert weiter.
> 2. **Einheitliche `{...}`-Attributsyntax & intuitive Vorschau-Bearbeitung**: Bilder, Mehrspalten-Layouts und Boxen folgen derselben `{key=value shorthand}`-Logik und lassen sich unter macOS in der Vorschau per Mausklick und Ziehen direkt anpassen.
> 3. **Volle Kompatibilität beim Teilen (kein Vendor Lock-in)**: Mit einem Klick auf **GitHub-kompatibles Standard-Markdown (`.md`) exportieren** wandelt MarkSketch alle Erweiterungen automatisch in sauberes Standard-Markdown für GitHub und Notion um.

<section class="ms-doc-section" markdown="1">
## 1. Die zentralen Markdown2-Erweiterungen im Überblick

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="1. Die zentralen Markdown2-Erweiterungen im Überblick" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. Bildgröße, Ausrichtung, Seitenverhältnis & Bildunterschriften (`![Alt](./img/a.png){w=60% center}`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="1. Bildgröße, Ausrichtung, Seitenverhältnis & Bildunterschriften (![Alt](./img/a.png){w=60% center})" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Steuert Breite, Ausrichtung, Schatten, runde Ecken und Bildunterschrift kompakt hinter dem Bild; beim GitHub-Export erfolgt automatische Umwandlung in `<p align="center"><img ...></p>`.
- Zwei Bilder nebeneinander (`{w=48%}`) sowie Obsidian-Größenangaben (`![Alt|480x320](./a.png)`, Apple-Engine) werden ebenfalls unterstützt.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Mehrspalten-Layout (`:::columns{ratio=4:6 divider}` + `|||`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="2. Mehrspalten-Layout (:::columns{ratio=4:6 divider} + |||)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Erstellt 2- bis 4-spaltige Layouts und Kartenansichten ohne rohes HTML; beim GitHub-Export automatisch in Standard-HTML-`<table>` konvertiert.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Callout-Hervorhebungsboxen (`:::callout{tip title="Tipp"}`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="3. Callout-Hervorhebungsboxen (:::callout{tip title=&quot;Tipp&quot;})" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Stellt `note`, `info`, `tip`, `warning` und `danger` dar (für neue Dokumente empfehlen wir ab `v1.1.1` die 8-farbigen `> [!Farbe]`-Zitate); GitHub-Export erzeugt offizielle `> [!TIP]`-Alerts.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. Modulare Dokument-Includes (`![Kapitel 1](./ch1.md)`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_01_local_tabs.jpg' | relative_url }}" alt="4. Modulare Dokument-Includes (![Kapitel 1](./ch1.md))" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Bindet aufgeteilte `.md`-Kapitel inline in ein Master-Dokument ein und führt sie per Export (`⇧⌘M`) zu einer einzelnen `.md`-Datei zusammen.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. Textmarker, Offline-LaTeX→MathML & YAML-Frontmatter

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="5. Textmarker, Offline-LaTeX→MathML & YAML-Frontmatter" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Gelber Textmarker (`==Wichtig==`), 100 % offline gerenderte Formeln (`$E=mc^2$`, `$$ ... $$`) und dezente graue Metadatenkarten (`--- ... ---`).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 6. 6 Offline-Mermaid-Diagrammtypen & einheitliche `![]()`-Medieneinbettung (YouTube · MP4 · MP3)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_markdown2_mermaid.jpg' | relative_url }}" alt="6. 6 Offline-Mermaid-Diagrammtypen & einheitliche ![]()-Medieneinbettung (YouTube · MP4 · MP3)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Rendert `flowchart`, `sequenceDiagram`, `stateDiagram-v2`, `mindmap`, `pie` und `erDiagram` zu 100 % offline als Vektor-SVG und spielt über ein einziges `![]()`-Format Bilder, YouTube-Videos sowie lokale/externe Videos (`.mp4`, `.webm`, `.mov`, `.m4v`, `.ogv`) und Audios (`.mp3`, `.wav`, `.m4a`, `.ogg`, `.aac`, `.flac`, `.opus`) per nativem HTML5-Player und Byte-Range-Streaming ab.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 7. 8 Offline-Vektordiagramme (` ```chart ` / ` ```graph `) & Klappblöcke (`:::collapse`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="7. 8 Offline-Vektordiagramme ( chart / graph ) & Klappblöcke (:::collapse)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Zeichnet Balken (`bar`), horizontale Balken (`hbar`), Linien (`line`), Flächen (`area`), Kreis (`pie`), Ring (`donut`), Netz (`radar`) und Streudiagramme (`scatter`) 100 % offline als Vektor-SVG samt Chart-Menü und Inline-Editor (Edit/Apply).
- `:::collapse Titel`, `:::collapse{title="Titel" open}` und `:::details` bieten Klick-Umschaltung in der Vorschau, verlustfreies Round-Trip-Editing und automatische Umwandlung in `<details><summary>` beim GitHub-Export.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Plattform-Unterstützung im Vergleich

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/start-ecosystem.jpg' | relative_url }}" alt="2. Plattform-Unterstützung im Vergleich" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### macOS · iPad · iPhone (gemeinsame MarkSketch Engine)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="macOS · iPad · iPhone (gemeinsame MarkSketch Engine)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Vollständiges Markdown2**, **Dokument-Includes (`![Titel](./sub.md)`)**, **Obsidian `|WxH`-Bildsyntax** und **dauerhaft kostenloser GitHub-Export**.
- Auf macOS zusätzlich: **Drag-Resize in der Vorschau, schwebende Spalten-Leiste, Block auslagern (`⌥⌘E`), automatisches Aufteilen und kombiniertes `.md` exportieren (`⇧⌘M`)**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Windows (`MarkSketch.Core` C#)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows (MarkSketch.Core C#)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Kern-Markdown2** (`w=`, `center`, `shadow`, `rounded`, `caption=`, `:::columns`, `:::callout`, `==`, `$$`, Frontmatter), **Dokument-Includes (`![Titel](./sub.md)`)** sowie **dauerhaft kostenloser GitHub-Export**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Android (`com.markquill.app.core` reines Java)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="Android (com.markquill.app.core reines Java)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Kern-Markdown2** (`w=`, `center`, `right`, `shadow`, `border`, `round/radius`, `caption=`, `:::columns`, `:::callout`, `==`, `$$`, Frontmatter) sowie **dauerhaft kostenloser GitHub-Export**.
- *(Dokument-Includes `![Titel](./sub.md)` folgen in künftigen Updates.)*

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Detailkapitel Erweitertes Markdown2

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="3. Detailkapitel Erweitertes Markdown2" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. [2.1 Bildgröße, Ausrichtung, Seitenverhältnis & Bildunterschriften (`{...}`)]({{ '/de/syntax/extended/01-image-layout.html' | relative_url }})
2. [2.2 Mehrspalten-Layout (`:::columns` + `|||`)]({{ '/de/syntax/extended/02-columns.html' | relative_url }})
3. [2.3 Callout-Hervorhebungsboxen (`:::callout`)]({{ '/de/syntax/extended/03-callouts.html' | relative_url }})
4. [2.4 Modulare Dokumentaufteilung & Inline-Includes (`![Titel](./datei.md)`)]({{ '/de/syntax/extended/04-includes.html' | relative_url }})
5. [2.5 Textmarker, Offline-MathML, Frontmatter & GitHub-Export]({{ '/de/syntax/extended/05-highlight-math-yaml.html' | relative_url }})
6. [2.6 6 Offline-Mermaid-Diagramme & einheitliche `![]()`-Medieneinbettung]({{ '/de/syntax/extended/06-mermaid-youtube.html' | relative_url }})
7. [2.7 8 Offline-Vektordiagramme (`chart`/`graph`) & Klappblöcke (`:::collapse`)]({{ '/de/syntax/extended/07-charts-collapse.html' | relative_url }})

---

[← Syntax-Startseite]({{ '/de/syntax/' | relative_url }}) | [Standard-Markdown ansehen]({{ '/de/syntax/standard/' | relative_url }}) | [Weiter: 2.1 Bildgröße & Ausrichtung →]({{ '/de/syntax/extended/01-image-layout.html' | relative_url }})

</div>
</section>
