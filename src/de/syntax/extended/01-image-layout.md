---
layout: docs
title: "2.1 Bildgröße, Ausrichtung, Seitenverhältnis & Bildunterschriften"
section: "Syntax-Handbuch"
version: MarkSketch v1.1.1
---

# 2.1 Bildgröße, Ausrichtung, Seitenverhältnis & Bildunterschriften (`![alt](url){...}`)

Im Standard-Markdown lassen sich weder Bildbreite noch Ausrichtung oder Bildunterschriften festlegen. MarkSketch ergänzt die vertraute Bildsyntax einfach um einen **`{...}`-Attributblock** direkt danach — und bietet zusätzlich **Drag-Resize und eine schwebende Werkzeugleiste in der Vorschau**.

---

> **Plattformübergreifende Kernattribute**: `w=<N%|Npx>`, `center`, `right`, `shadow` und `caption="..."` werden auf **allen 4 Plattformen (macOS · Windows · iPad/iPhone · Android)** gerendert. `ratio=`, `fit=`, `float=`, Obsidian `|WxH` sowie das Drag-Resize in Abschnitt 3 sind Erweiterungen der **macOS-Engine (MarkSketch Engine)** *(abgerundete Ecken: macOS/iPadOS/Android `round`/`radius=`, Windows `rounded`)*.

<section class="ms-doc-section" markdown="1">
## 1. Alle unterstützten Attribute

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="1. Alle unterstützten Attribute" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Größe & Ausrichtung (alle 4 Plattformen)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="Größe & Ausrichtung (alle 4 Plattformen)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`width=<Wert>` / `w=<Wert>`**: Legt die Breite fest (`w=60%`, `w=480`, `w=480px`). Ohne Höhenangabe bleibt das Seitenverhältnis automatisch erhalten.
- **`align=<Richtung>` / `left`, `center`, `right`**: Horizontale Ausrichtung von Blockbildern (Standard: `left`).
- **`caption="..."`**: Zeigt unterhalb des Bildes eine semantische `<figcaption>`-Bildunterschrift an (z. B. `caption="Abb. 1: Systemarchitektur"`).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Visuelle Gestaltung

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="Visuelle Gestaltung" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`shadow`**: Verleiht dem Bild einen dezenten Schatten (alle Plattformen).
- **`border`**: Fügt einen feinen 1px-Rahmen hinzu — ideal für Screenshots mit weißem Hintergrund (macOS · iPad/iPhone · Android).
- **`radius=<px>` / `round` / `rounded`**: Abgerundete Ecken (`round`/`radius=` auf macOS, iPadOS, Android; `rounded` auf Windows).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Erweiterte Proportionen & Umfluss (macOS · iPad/iPhone)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="Erweiterte Proportionen & Umfluss (macOS · iPad/iPhone)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`height=<Wert>` / `h=<Wert>`**: Legt die Höhe fest (`h=300`, `h=300px`, `h=50vh`).
- **`ratio=<Verhältnis>` / `aspect=<Verhältnis>`**: Erzwingt ein CSS-Seitenverhältnis (`16:9`, `4:3`, `1:1`, `3:2`, `21:9`, `auto`, `free`).
- **`fit=<Modus>`**: Füllverhalten bei festem Seitenverhältnis (`contain` Standard, `cover`, `fill`).
- **`float=<Richtung>`**: Lässt Fließtext seitlich am Bild vorbeilaufen (`float=left`, `float=right`).

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Praxisbeispiele

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_columns_layout.jpg' | relative_url }}" alt="2. Praxisbeispiele" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

```markdown
<!-- 1. 60 % Breite + zentriert + Schatten -->
![Architektur](./img/arch.png){w=60% center shadow}

<!-- 2. 16:9-Zuschnitt + runde Ecken + Rahmen + Bildunterschrift -->
![Vorlesungs-Cover](./img/cover.jpg){w=80% center ratio=16:9 fit=cover border radius=12 caption="Abb. 1: MarkSketch-Oberfläche"}

<!-- 3. Zwei Bilder nebeneinander in einer Zeile (ideal für Vorher/Nachher-Vergleiche) -->
![Vorher](./img/before.png){w=48% border} ![Nachher](./img/after.png){w=48% border}

<!-- 4. Kleines Inline-Symbol mitten im Satz -->
Klicken Sie auf das Speichern-Symbol ![Symbol](./img/save.png){h=18} in der Leiste.

<!-- 5. Obsidian-Pipe-Größenangabe (Lesekompatibilität) -->
![Screenshot|480x320](./img/shot.png)
```

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Direkt per Maus in der Vorschau bearbeiten (macOS WYSIWYG)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="3. Direkt per Maus in der Vorschau bearbeiten (macOS WYSIWYG)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Sie müssen die Attributsyntax nicht auswendig lernen. **Per Zwischenablage, Dateiauswahl oder Drag-and-Drop eingefügte Bilder werden sofort als `figure`-Block angelegt**, sodass Sie Ausrichtung, Größe und Bildunterschrift per Mausklick steuern können:

- **Anfasser unten rechts**: Ziehen Sie das Bild live auf die gewünschte Größe (`Shift` beim Ziehen erlaubt freie Proportionen).
- **Randbewusste Mini-Werkzeugleiste**: Positioniert sich automatisch mit sauberem 10px-Abstand außerhalb von Seitenleiste und Scrollbalken:
  - **Ausrichtung**: `[Links]` `[Mitte]` `[Rechts]`
  - **Breiten-Presets**: `[25%]` `[50%]` `[75%]` `[100%]` `[Original]`
  - **Seitenverhältnis & Füllung**: `[Original]` `[16:9]` `[4:3]` `[1:1]` + `[Einpassen / Ausfüllen]`
  - **Stil**: `[Rahmen]` `[Schatten]` `[Rund]` `[Bildunterschrift]`
- **Automatische Bereinigung**: Werden alle Optionen auf den Standard zurückgesetzt, entfernt MarkSketch den `{...}`-Block automatisch wieder, sodass reines Standard-Markdown zurückbleibt.
- **Rückgängig-Integration**: Jede Größen- oder Stiländerung lässt sich über `⌘Z` / `⇧⌘Z` sofort rückgängig machen.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Schutz vor Verwechslungen & Sicherheit

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="4. Schutz vor Verwechslungen & Sicherheit" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Keine Kollision mit normalem Text in geschweiften Klammern**: Stehen hinter einem Bild normale Textklammern wie `![Bild](./a.png) {normaler Erläuterungstext}`, werden sie nicht als Attribute fehlinterpretiert, sondern unverändert beibehalten.
- **Schutz vor CSS-Injection**: Alle Längen-, Verhältnis- und Ausrichtungswerte werden über strenge Whitelists validiert.
- **GitHub-kompatibler Export**: Über **Datei → Exportieren → GitHub-kompatibles Standard-Markdown (`.md`)** erfolgt automatisch die Umwandlung in standardkonformes `<p align="center"><img ...></p>`.

---

[← Übersicht Erweitertes Markdown2]({{ '/de/syntax/extended/' | relative_url }}) | [Syntax-Startseite]({{ '/de/syntax/' | relative_url }}) | [Weiter: 2.2 Mehrspalten-Layout (`:::columns`) →]({{ '/de/syntax/extended/02-columns.html' | relative_url }})

</div>
</section>
