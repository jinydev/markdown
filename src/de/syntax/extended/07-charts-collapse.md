---
layout: docs
title: "2.7 8 Offline-Vektordiagramme (chart/graph) & Klappblöcke (:::collapse)"
section: "Syntax-Handbuch"
version: MarkSketch v1.1.1
---

# 2.7 8 Offline-Vektordiagramme (`chart`/`graph`) & Klappblöcke (`:::collapse`)

Seit `v1.1.1` stehen auf **allen 4 Plattformen (macOS · Windows · iOS · Android)** **8 vollständig offline gerenderte Vektor-SVG-Diagrammtypen** (ohne Internet und ohne JavaScript-CDN) sowie **Markdown2-Klappblöcke (`:::collapse`)** für ausführliche Herleitungen, Musterlösungen, Code-Beispiele und FAQs nativ zur Verfügung.

---

## 1. 8 Offline-Vektordiagramme (` ```chart ` / ` ```graph `)

Notieren Sie Ihre Daten einfach in kompakter Schlüssel-Wert-Form in einem ` ```chart `- oder ` ```graph `-Codeblock — die native Diagramm-Engine von MarkSketch zeichnet daraus **100 % offline ein gestochen scharfes Vektor-SVG**.

- **Eigenes Chart-Menü in der Symbolleiste**: Über das **Diagramm-Dropdown** in der Formatierungsleiste fügen Sie Vorlagen für alle 8 Typen per Mausklick ein.
- **Inline-Bearbeitung in der Vorschau (Edit / Apply)**: Ein Klick auf **Bearbeiten** oben rechts am Diagramm erlaubt direkte Datenänderungen samt sofortiger Übernahme (**Anwenden**), ohne in den Code-Modus wechseln zu müssen.
- **Theme- & Export-Integration**: Passt Farben automatisch an alle 4 Hell-/Dunkel-Themes an und bleibt in **HTML, Dokument-PDF, 16:9-Folienpräsentation, PowerPoint (`.pptx`) und Microsoft Word (`.docx`, als Datentabelle)** sauber erhalten.

### Die 8 unterstützten Diagrammtypen

#### 1. Vertikales Balkendiagramm (`type: bar`) — Einzel- & Mehrfachserien
````markdown
```chart
type: bar
title: Quarterly Performance
xLabel: Quarter
yLabel: Score
labels: Q1, Q2, Q3, Q4
series:
  - Actual: 68, 82, 91, 108
  - Target: 65, 78, 88, 100
```
````

#### 2. Horizontales Balkendiagramm (`type: hbar`) — Benchmarks & Ranglisten
````markdown
```chart
type: hbar
title: Model Benchmark Comparison
xLabel: Accuracy (%)
data:
  Model A: 94.2
  Model B: 89.6
  Model C: 84.1
  Baseline: 76.5
```
````

#### 3. Liniendiagramm (`type: line`) — Zeitreihen & Trends
````markdown
```chart
type: line
title: Monthly Active Users
xLabel: Month
yLabel: Users (K)
labels: Jan, Feb, Mar, Apr, May, Jun
series:
  - macOS: 12, 18, 25, 34, 46, 58
  - Windows: 9, 14, 21, 29, 38, 49
```
````

#### 4. Flächendiagramm (`type: area`) — Kumulative Entwicklungen & Volumen
````markdown
```chart
type: area
title: Cumulative Documents Created
xLabel: Week
yLabel: Documents
labels: W1, W2, W3, W4, W5, W6
series:
  - Notes: 15, 32, 54, 80, 112, 148
  - Slides: 5, 14, 26, 40, 58, 79
```
````

#### 5. Kreisdiagramm (`type: pie`) — Prozentanteile mit Legende
````markdown
```chart
type: pie
title: Platform Share
data:
  macOS: 42
  Windows: 28
  iPadOS: 18
  Android: 12
```
````

#### 6. Ringdiagramm (`type: donut`) — Gesamtsumme im Zentrum + Legende
````markdown
```chart
type: donut
title: Research Time Breakdown
data:
  Writing: 40
  Experiments: 30
  Reading: 20
  Presentation: 10
```
````

#### 7. Netzdiagramm (`type: radar`) — Mehrdimensionale Profilvergleiche
````markdown
```chart
type: radar
title: System Evaluation
labels: Speed, Accuracy, Usability, Offline, Security
series:
  - v1.1: 92, 95, 90, 100, 96
  - v1.0: 78, 84, 80, 90, 85
```
````

#### 8. Streudiagramm (`type: scatter`) — `(x, y)`-Verteilungen & Korrelationen
````markdown
```chart
type: scatter
title: Latency vs Quality
xLabel: Latency (ms)
yLabel: MOS Score
series:
  - Fast Model: (18, 4.1), (25, 4.3), (34, 4.5), (42, 4.6)
  - Large Model: (55, 4.7), (70, 4.8), (85, 4.85)
```
````

---

## 2. Markdown2-Klappblöcke / Akkordeon (`:::collapse` / `:::details`)

Halten Sie Dokumente übersichtlich, indem Sie ausführliche Erklärungen, Musterlösungen, lange Logs oder FAQs einklappen und erst per Klick öffnen.

### Die 3 unterstützten Schreibweisen

```markdown
<!-- 1. Kompakte Kurzsyntax (standardmäßig eingeklappt) -->
:::collapse Musterlösung anzeigen
Die Antwort lautet **42**. Im Inneren funktionieren Listen, Tabellen, Formeln und Codeblöcke uneingeschränkt.
:::

<!-- 2. Attributsyntax (mit open standardmäßig aufgeklappt) -->
:::collapse{title="Detaillierte Architekturbeschreibung" open}
- Mit dem Attribut `open` startet der Block beim Öffnen des Dokuments aufgeklappt.
- In der Vorschau klappen Sie den Abschnitt jederzeit per Klick auf die Kopfzeile auf und zu.
:::

<!-- 3. Alias-Syntax :::details -->
:::details Quellen und weiterführende Literatur
Für Nutzer, die an HTML `<details>` gewöhnt sind, funktioniert `:::details` vollkommen identisch.
:::
```

### WYSIWYG-Bearbeitung, verlustfreier Round-Trip & Export
- **Klick-Umschaltung & direkte Bearbeitung**: Klicken Sie in der Vorschau auf die Kopfzeile zum Auf-/Zuklappen; bei entsperrtem Dokument bearbeiten Sie Titel und Inhalt direkt im WYSIWYG-Modus.
- **Verlustfreier Round-Trip**: Änderungen in der Vorschau erhalten die ursprüngliche Schreibweise (`:::collapse`, `:::collapse{title="..." open}` oder `:::details`) samt `open`-Zustand vollständig.
- **GitHub-kompatibler Export**: Beim Export als GitHub-Standard-Markdown (`.md`) wird automatisch Standard-HTML `<details><summary>Titel</summary> ... </details>` erzeugt.
- **PowerPoint (`.pptx`), Word (`.docx`), PDF & HTML**: Titel und Inhalt bleiben auch in allen Office- und Dokumentexporten klar gegliedert erhalten.

---

[← Zurück: 2.6 Mermaid & einheitliche `![]()`-Medien]({{ '/de/syntax/extended/06-mermaid-youtube.html' | relative_url }}) | [Übersicht Erweitertes Markdown2]({{ '/de/syntax/extended/' | relative_url }}) | [Weiter: Live-Annotationen (`.mkink`) →]({{ '/de/annotation/' | relative_url }})
