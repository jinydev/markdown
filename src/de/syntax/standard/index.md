---
layout: docs
title: "1. Standard-Markdown (CommonMark / GFM) Übersicht"
section: "Syntax-Handbuch"
version: MarkSketch v1.1.1
standard: CommonMark / GFM (GitHub Flavored Markdown)
---

# 1. Standard-Markdown (CommonMark / GFM)

**Standard-Markdown** umfasst die universelle Basis-Syntax, die in nahezu allen Markdown-Tools wie GitHub, Notion, Blogs und Wikis einheitlich eingesetzt wird. MarkSketch parst und rendert Standard-Markdown auf jeder Plattform mithilfe einer eigenen nativen Engine (**macOS/iPadOS MarkSketch Engine · Windows C# Core · Android Java Core**) besonders schnell und zuverlässig.

<section class="ms-doc-section" markdown="1">
## Unterstützungsübersicht für Standard-Markdown

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="Unterstützungsübersicht für Standard-Markdown" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Vollständig unterstützt (plattformübergreifender Kern)

<div class="ms-doc-article-wide" markdown="1">

#### Überschriften, Absätze & Textauszeichnung

- **ATX-Überschriften (`#` bis `######`)**: Eindeutige Unicode-Slugs, Live-Gliederungsbaum und abschnittsweise Code-Faltung unter macOS
- **Absätze & Zeilenumbrüche**: Leerzeile für neue Absätze, einfache Zeilenumbrüche als `<br />`, neuer Absatz per `Enter` in der Vorschau
- **Fett (`**text**`, `__text__`)**: `⌘B` / `Ctrl+B` und Formatierungsleiste
- **Kursiv (`*text*`, `_text_`)**: `⌘I` / `Ctrl+I` und Formatierungsleiste
- **Durchgestrichen (`~~text~~`)**: `⇧⌘X` und Formatierungsleiste
- **Inline-Code (`` `code` ``)**: `⌘E` / `Ctrl+E`, automatisches HTML-Escaping
- **Backslash-Escaping (`\*`, `\#`, `\|`)**: Unterstützt 17 Sonderzeichen: `` \*_{}[]()#+-.!~$|= ``

#### Listen, Zitate, Code & Trennlinien

- **Aufgabenlisten (GFM `- [ ]`, `- [x]`)**: Direktes Abhaken per Klick/Tipp in der Vorschau mit zeilengenauer bidirektionaler Quelltext-Synchronisation
- **Blockzitate (`> ...`)**: Rekursive Unterstützung für Überschriften, Listen, Code, verschachtelte Zitate (`>>`) sowie **8-farbige `>`-Zitate (`v1.1.1`)**
- **Fenced Code Blocks (```` ```lang ```` / `~~~`)**: Sprach-Badge sowie Offline-Syntaxhervorhebung und Faltung unter macOS
- **Horizontale Trennlinien (`---`, `***`, `___`)**: Sofortige Umwandlung in `<hr>` in der Vorschau

#### Links, Bilder & GFM-Tabellen

- **Inline-Links (`[Text](URL)`)**: `⌘K` / `Ctrl+K`, automatischer XSS-Schutz gegen `javascript:`
- **Standard-Bilder (`![Beschreibung](Pfad)`)**: Externe URLs, relative Pfade (`./img/`), Klick-Platzhalter `![]()` unter macOS sowie **einheitliche `![]()`-Medieneinbettung (`v1.1.1`)**
- **GFM-Tabellen**: Spaltenausrichtung über `:---` / `:---:` / `---:`, Inline-Formatierung in Zellen sowie **Offline-Import aus Excel (`.xlsx`) / CSV (`v1.1.1`)**

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Teilweise unterstützt bzw. plattformabhängig

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="Teilweise unterstützt bzw. plattformabhängig" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Aufzählungen & nummerierte Listen (`-`, `*`, `+`, `1.`)**: Einstufige Listen auf allen Plattformen vollständig unterstützt (mehrfach eingerückte Unterlisten werden abgeflacht)
- **Raw HTML (`<details>`, `<kbd>`, `<u>` usw.)**: Unter **macOS, iPad & iPhone** nach Sicherheits-Sanitizing (`<script>`/`on*=` werden entfernt) gerendert *(Windows & Android escapen Raw HTML aus Sicherheitsgründen)*

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Bewusst nicht unterstützt (empfohlene Standard-Alternativen)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="Bewusst nicht unterstützt (empfohlene Standard-Alternativen)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Setext-Unterstreichungsüberschriften (`===` / `---`)**: Da `---` als horizontale Trennlinie dient, verwenden Sie bitte stets ATX-Überschriften (`#`).
- **Eingerückte Code-Blöcke (4 Leerzeichen)**: Verwenden Sie bitte besser lesbare Fenced Code Blocks (```` ``` ````).
- **Referenz- und Auto-Links (`[Home][1]`, `<https://...>`)**: Verwenden Sie bitte Inline-Links `[Text](URL)`.
- **Fußnoten (`[^1]`)**: Für zukünftige Erweiterungen vorgemerkt.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## Detailkapitel Standard-Markdown

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_hub_hero.jpg' | relative_url }}" alt="Detailkapitel Standard-Markdown" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. [1.1 Überschriften, Absätze & Textauszeichnung]({{ '/de/syntax/standard/01-headings-emphasis.html' | relative_url }})
2. [1.2 Listen, Checklisten, farbige Zitate & Trennlinien]({{ '/de/syntax/standard/02-lists-quotes.html' | relative_url }})
3. [1.3 Links, Bilder, GFM-Tabellen & Excel/CSV-Import]({{ '/de/syntax/standard/03-links-images-tables.html' | relative_url }})
4. [1.4 Codeblöcke & Raw HTML]({{ '/de/syntax/standard/04-code-html.html' | relative_url }})

---

[← Syntax-Startseite]({{ '/de/syntax/' | relative_url }}) | [Weiter: 1.1 Überschriften, Absätze & Textauszeichnung →]({{ '/de/syntax/standard/01-headings-emphasis.html' | relative_url }})

</div>
</section>
