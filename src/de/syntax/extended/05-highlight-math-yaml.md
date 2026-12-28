---
layout: docs
title: "2.5 Textmarker, Offline-MathML, Frontmatter & GitHub-Export"
section: "Syntax-Handbuch"
version: MarkSketch v1.1.1
---

# 2.5 Textmarker, Offline-LaTeX→MathML, Frontmatter & GitHub-Export

<section class="ms-doc-section" markdown="1">
## 1. Textmarker-Hervorhebung (`==Text==`) — Vollständig unterstützt

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_headings_format.jpg' | relative_url }}" alt="1. Textmarker-Hervorhebung (==Text==) — Vollständig unterstützt" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Um Schlüsselbegriffe oder Merksätze wie mit einem gelben Textmarker (`<mark>`) hervorzuheben, umschließen Sie den Text auf beiden Seiten mit `==`:

```markdown
MarkSketch verbindet ==Vorschau-Direktbearbeitung== mit ==Markdown2-Erweiterungen==.
```

**Darstellungsergebnis:**  
MarkSketch verbindet <mark>Vorschau-Direktbearbeitung</mark> mit <mark>Markdown2-Erweiterungen</mark>.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Zero-CDN: 100 % Offline-LaTeX → natives MathML Core (`v1.0.4`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="2. Zero-CDN: 100 % Offline-LaTeX → natives MathML Core (v1.0.4)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Seit MarkSketch `v1.0.4` verzichtet die Formeldarstellung vollständig auf externe CDNs (KaTeX/MathJax) oder Internetzugriff: Auf **allen 4 Plattformfamilien (macOS · iPad/iPhone · Windows · Android)** übersetzt eine eingebaute Engine LaTeX direkt und **100 % offline in natives W3C MathML Core**.

</div>

<article class="ms-doc-article" markdown="1">
### Vorteile von Zero-CDN MathML Core

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="Vorteile von Zero-CDN MathML Core" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Sofortige Darstellung ohne Internet**: Im Flugzeug, in abgesicherten Firmennetzen oder Offline-Hörsälen setzen WebKit, WebView2 und Chromium Formeln in Millisekunden gestochen scharf.
- **Bleibt bei Kopieren & Export erhalten**: Beim formatierten Kopieren (`⌥⌘C`) sowie beim Export als eigenständiges HTML, Dokument-PDF oder in der 16:9-Folienpräsentation bleibt echtes MathML ohne externe Skripte erhalten.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Kein Konflikt zwischen Unterstrich (`_`) und Kursivschrift**: Mehrfache Indizes wie `y_{real,j}` oder `z_{\text{ling}}^{(t)}` werden im Parser sicher geschützt und niemals versehentlich als Markdown-Kursivschrift (`_..._`) fehlinterpretiert.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Grundsyntax (`$...$` inline · `$$...$$` als Block)

<div class="ms-doc-article-wide" markdown="1">

```markdown
Einsteins Masse-Energie-Äquivalenz lautet $E = mc^2$, und ein Dozenten-Profil
wird als $\mathcal{P}_{\text{inst}}^{(t)} = (z_{\text{ling}}^{(t)}, z_{\text{pros}}^{(t)})$ definiert.

$$
\int_{0}^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}, \qquad
\hat{\sigma}_{F_0}^{(u)} = \sqrt{\frac{1}{N} \sum_{i=1}^{N} (x_i - \bar{x})^2}
$$
```

**Darstellungsergebnis:**

Einsteins Masse-Energie-Äquivalenz lautet \(E = mc^2\).

$$
\int_{0}^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Unterstützte LaTeX-Befehle der Offline-MathML-Engine (`v1.0.4`)

<div class="ms-doc-article-wide" markdown="1">

| Kategorie | Beispielbefehle | Beschreibung |
| :--- | :--- | :--- |
| **Brüche & Wurzeln** | `\frac{a}{b}`, `\dfrac{a}{b}`, `\sqrt{x}`, `\sqrt[n]{x}` | Verschachtelte Brüche und n-te Wurzeln |
| **Hoch-/Tiefstellung** | `x^2`, `x_i`, `z_{\text{ling}}^{(t)}`, `A_{i,j}^{k}` | Mehrfache und gleichzeitige Indizes (`msubsup`) |
| **Große Operatoren** | `\sum_{i=1}^{n}`, `\prod`, `\int_{a}^{b}`, `\lim_{x \to 0}` | Ober- und Untergrenzen (`munderover`) in Blockformeln |
| **Griechisch & Symbole** | `\alpha`–`\omega`, `\Gamma`–`\Omega`, `\infty`, `\pm`, `\le`, `\ge`, `\neq`, `\approx`, `\in`, `\subset`, `\to`, `\Rightarrow`, `\forall`, `\exists` | Vollständiger wissenschaftlicher und technischer Zeichensatz |
| **Schriften & Text** | `\mathbb{R}`, `\mathcal{D}`, `\mathrm{d}`, `\mathbf{x}`, `\text{Text}` | Mengensymbole, Kalligrafie, aufrechte Schrift und mehrsprachiger Text |
| **Akzente** | `\hat{\sigma}`, `\bar{x}`, `\vec{v}`, `\tilde{y}`, `\dot{x}` | Präzise ausgerichtete Formelakzente (`mover`) |
| **Matrizen & Klammern** | `\begin{pmatrix}...\end{pmatrix}`, `bmatrix`, `vmatrix`, `cases`, `\left( ... \right)` | Matrizen, Fallunterscheidungen und mitwachsende Klammern |

> **Praxistipp**: Für normale Währungsangaben wie `\$10` oder `\$20` im Fließtext maskieren Sie das Dollarzeichen mit `\$` oder lassen ein Leerzeichen danach. Innerhalb von Codeblöcken (```` ``` ````) bleiben `$`-Zeichen automatisch unverändert.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. YAML-Frontmatter (`--- ... ---`) — Vollständig unterstützt

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="3. YAML-Frontmatter (--- ... ---) — Vollständig unterstützt" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Ein YAML-Metadatenblock ganz am Anfang eines Dokuments (eingeschlossen von `---`) wird in der Vorschau als **dezente graue Metadatenkarte** dargestellt und lässt sich im Zeilennummern-Modus (`⌥⌘L`) über `-`/`+` ein- und ausklappen.

```markdown
---
title: MarkSketch Dokumentation
author: MarkSketch
tags: [markdown2, macos]
---
```

- Bei Dokument-Includes (`![Titel](./sub.md)`) und beim kombinierten Export (`⇧⌘M`) wird doppeltes Frontmatter aus Unterdateien automatisch ausgeblendet.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Automatischer Export als GitHub-kompatibles Standard-Markdown (dauerhaft kostenlos)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="4. Automatischer Export als GitHub-kompatibles Standard-Markdown (dauerhaft kostenlos)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Wenn Sie Dokumente mit Markdown2-Erweiterungen auf GitHub (`README.md`, Wiki) oder in Notion veröffentlichen möchten, nutzen Sie **Exportieren → GitHub-kompatibles Standard-Markdown (`.md`)** — dauerhaft kostenlos auf **macOS, Windows, iPad, iPhone und Android**.

</div>

<article class="ms-doc-article" markdown="1">
### Automatische Umwandlungsregeln

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="Automatische Umwandlungsregeln" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Erweiterte Bilder** `![Alt](./a.png){w=60% center caption="Abb. 1"}` → `<p align="center"><img src="./a.png" alt="Alt" width="60%" /><br /><em>Abb. 1</em></p>`
- **Mehrspalten-Layouts** `:::columns{ratio=4:6 middle}` + `|||` → `<table width="100%"><tr><td width="40%" valign="middle">...</td><td width="60%" valign="middle">...</td></tr></table>`

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Callout-Boxen** `:::callout{tip title="Tipp"}` / `:::tip` → Offizielle GitHub-Alerts (`> [!TIP]`)
- **Klappblöcke** `:::collapse` / `:::details` → Standard-HTML `<details><summary>...</summary>...</details>`
- **YouTube- & Medien-Einbettungen** `![](YouTube URL)` / `![Titel](URL)` → Anklickbare Vorschaubild-Links (`[![Titel](Vorschaubild)](URL)`)
- **Unterdokument-Includes** `![Kapitel 1](./ch1.md)` *(macOS · iPadOS · Windows)* → Rekursive Zusammenführung in ein Einzeldokument
- Syntaxbeispiele innerhalb von Fenced Code Blocks (```` ``` ````) bleiben stets unverändert.
- Alle Exportformate im Überblick finden Sie in Kapitel [5.1 7 Dokument-Exportformate]({{ '/de/start/export/01-export-formats.html' | relative_url }}).

[← Zurück: 2.4 Modulare Dokument-Includes]({{ '/de/syntax/extended/04-includes.html' | relative_url }}) | [Übersicht Erweitertes Markdown2]({{ '/de/syntax/extended/' | relative_url }}) | [Weiter: 2.6 Mermaid & einheitliche `![]()`-Medien →]({{ '/de/syntax/extended/06-mermaid-youtube.html' | relative_url }})

</div>
</article>
</section>
