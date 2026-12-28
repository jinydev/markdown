---
layout: docs
title: "2.2 Mehrspalten-Layout (:::columns)"
section: "Syntax-Handbuch"
version: MarkSketch v1.1.1
---

# 2.2 Mehrspalten-Layout (`:::columns{...}` + `|||`)

Überwinden Sie das streng vertikale Layout von Standard-Markdown und erstellen Sie **2- bis 4-spaltige Layouts** ganz ohne unübersichtliche HTML-`<div>`-Tags. Ideal für **Bild oder Code links + Erklärung rechts**, **2-Spalten-Vergleiche** oder **3-Spalten-Zusammenfassungen**.

<section class="ms-doc-section" markdown="1">
## 1. Grundstruktur & Kurzsyntax

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="1. Grundstruktur & Kurzsyntax" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Umschließen Sie den gesamten Block mit `:::columns` und `:::` und trennen Sie einzelne Spalten durch eine eigene Zeile `|||`. Neben geschweiften Klammern `{...}` wird unter macOS auch die **Kurzsyntax ohne Klammern (`:::columns ratio=4:6 divider`)** unterstützt.

```markdown
:::columns{Attribute}
Inhalt der ersten Spalte (Überschriften, Absätze, Bilder, Listen und Code möglich)
|||
Inhalt der zweiten Spalte
:::

<!-- Kurzsyntax ohne geschweifte Klammern (macOS) -->
:::columns ratio=4:6 divider
Linke Spalte
|||
Rechte Spalte
:::
```

---

> **Plattform-Hinweis**: `:::columns` + `|||` sowie `ratio=` und `card` funktionieren auf **allen 4 Plattformen** (`divider` auf macOS, iPad/iPhone & Android; `gap=` auf macOS, iPad/iPhone & Windows). Die schwebende Bearbeitungsleiste in Abschnitt 4 sowie `valign` und `stack` sind Funktionen der **macOS-Engine (MarkSketch Engine)**.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Unterstützte Attribute

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="2. Unterstützte Attribute" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Plattformübergreifende Kernattribute

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="Plattformübergreifende Kernattribute" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`ratio=<Verhältnis>` (kurz `r=<Verhältnis>`)**: Legt das relative Breitenverhältnis der Spalten fest (z. B. `ratio=4:6`, `ratio=3:7`, `ratio=1:2:1`; ohne Angabe gleichmäßig verteilt).
- **`card`**: Stellt jede Spalte dezent hinterlegt und klar gerahmt dar.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Stil-, Abstands- & Responsive-Attribute

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_themes_four.jpg' | relative_url }}" alt="Stil-, Abstands- & Responsive-Attribute" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`divider`** *(macOS · iPad/iPhone · Android)*: Zeichnet eine feine 1px-Trennlinie zwischen den Spalten.
- **`gap=<px>`** *(macOS · iPad/iPhone · Windows)*: Bestimmt den Spaltenabstand (z. B. `gap=16`, `gap=28`, Standard: `24px`).
- **`valign=<Ausrichtung>` (`top`, `middle`, `bottom`)** *(macOS · iPad/iPhone)*: Richtet die Spalten vertikal zueinander aus (Standard: `top`).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **`stack=<px>`** *(macOS · iPad/iPhone)*: Schwellenbreite, ab der schmale Fenster oder Mobilgeräte automatisch in eine einzelne Spalte umbrechen (Standard: `560px`).

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Praxisbeispiele

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="3. Praxisbeispiele" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Beispiel A: 2-Spalten-Vergleich (`ratio=5:5 divider`)

<div class="ms-doc-article-wide" markdown="1">

```markdown
:::columns{ratio=5:5 divider}
#### Bisheriger Weg (Raw HTML)
Aufwendige `<div>`-Tags und Inline-Styles sind fehleranfällig und werden auf GitHub entfernt.
|||
#### MarkSketch Markdown2
`:::columns` und `|||` gliedern sauber im Klartext und werden beim GitHub-Export automatisch umgewandelt.
:::
```

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Beispiel B: Bild links + Beschreibung rechts (`ratio=4:6 middle gap=28`)

<div class="ms-doc-article-wide" markdown="1">

```markdown
:::columns{ratio=4:6 middle gap=28}
![Systemarchitektur](./img/arch.png){w=100% round shadow}
|||
### Architektur auf einen Blick
- Links steht das Diagramm oder ein Screenshot.
- Mit `middle` wird der Text rechts vertikal mittig zum Bild ausgerichtet.
:::
```

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Beispiel C: 3-Spalten-Übersicht (`card gap=16`)

<div class="ms-doc-article-wide" markdown="1">

```markdown
:::columns{card gap=16}
#### 1. Schreiben
Direkt in der Vorschau tippen und Spalten per Symbolleiste einfügen.
|||
#### 2. Modularisieren
Lange Dokumente mit `![Kapitel](./ch1.md)` sauber aufteilen.
|||
#### 3. Versionieren
Im integrierten Git (`⌃⌘3`) Diffs prüfen und Snapshots wiederherstellen.
:::
```

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Direktes Einfügen & schwebende Leiste in der Vorschau (macOS)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="4. Direktes Einfügen & schwebende Leiste in der Vorschau (macOS)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Ein-Klick-Einfügung**: Über das **Spalten-Symbol** in der Formatierungsleiste oder **Format → Markdown2 Mehrspalten-Layout** wird sofort eine Vorlage am aktuellen Cursor eingefügt.
- **Schwebende Bearbeitungsleiste**: Ein Klick in einen Spaltenblock blendet oben die direkte Steuerung ein:
  - Verhältnis: `[1:1]` `[4:6]` `[6:4]` `[3:7]`
  - Vertikale Ausrichtung: `[Oben]` `[Mitte]` `[Unten]`
  - Stil: `[Trennlinie]` `[Karten]`
  - Struktur: `[+ Spalte]` `[- Spalte]` `[Spalten auflösen]`
- **Schutz von `|||` in Codeblöcken**: Steht `|||` innerhalb eines Fenced Code Blocks (```` ``` ````), wird es niemals fälschlich als Spaltentrenner interpretiert.
- **Automatische Gliederung**: Überschriften (`###`, `####`) innerhalb von Spalten erscheinen automatisch im linken Gliederungsbaum (`⌃⌘2`).

---

[← Zurück: 2.1 Bildgröße & Ausrichtung]({{ '/de/syntax/extended/01-image-layout.html' | relative_url }}) | [Übersicht Erweitertes Markdown2]({{ '/de/syntax/extended/' | relative_url }}) | [Weiter: 2.3 Callout-Hervorhebungsboxen (`:::callout`) →]({{ '/de/syntax/extended/03-callouts.html' | relative_url }})

</div>
</section>
