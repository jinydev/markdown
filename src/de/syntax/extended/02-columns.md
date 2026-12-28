---
layout: docs
title: "2.2 Mehrspalten-Layout (:::columns)"
section: "Syntax-Handbuch"
version: MarkSketch v1.1.1
---

# 2.2 Mehrspalten-Layout (`:::columns{...}` + `|||`)

Überwinden Sie das streng vertikale Layout von Standard-Markdown und erstellen Sie **2- bis 4-spaltige Layouts** ganz ohne unübersichtliche HTML-`<div>`-Tags. Ideal für **Bild oder Code links + Erklärung rechts**, **2-Spalten-Vergleiche** oder **3-Spalten-Zusammenfassungen**.

---

## 1. Grundstruktur & Kurzsyntax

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

## 2. Unterstützte Attribute

### Plattformübergreifende Kernattribute
- **`ratio=<Verhältnis>` (kurz `r=<Verhältnis>`)**: Legt das relative Breitenverhältnis der Spalten fest (z. B. `ratio=4:6`, `ratio=3:7`, `ratio=1:2:1`; ohne Angabe gleichmäßig verteilt).
- **`card`**: Stellt jede Spalte dezent hinterlegt und klar gerahmt dar.

### Stil-, Abstands- & Responsive-Attribute
- **`divider`** *(macOS · iPad/iPhone · Android)*: Zeichnet eine feine 1px-Trennlinie zwischen den Spalten.
- **`gap=<px>`** *(macOS · iPad/iPhone · Windows)*: Bestimmt den Spaltenabstand (z. B. `gap=16`, `gap=28`, Standard: `24px`).
- **`valign=<Ausrichtung>` (`top`, `middle`, `bottom`)** *(macOS · iPad/iPhone)*: Richtet die Spalten vertikal zueinander aus (Standard: `top`).
- **`stack=<px>`** *(macOS · iPad/iPhone)*: Schwellenbreite, ab der schmale Fenster oder Mobilgeräte automatisch in eine einzelne Spalte umbrechen (Standard: `560px`).

---

## 3. Praxisbeispiele

### Beispiel A: 2-Spalten-Vergleich (`ratio=5:5 divider`)

```markdown
:::columns{ratio=5:5 divider}
#### Bisheriger Weg (Raw HTML)
Aufwendige `<div>`-Tags und Inline-Styles sind fehleranfällig und werden auf GitHub entfernt.
|||
#### MarkSketch Markdown2
`:::columns` und `|||` gliedern sauber im Klartext und werden beim GitHub-Export automatisch umgewandelt.
:::
```

### Beispiel B: Bild links + Beschreibung rechts (`ratio=4:6 middle gap=28`)

```markdown
:::columns{ratio=4:6 middle gap=28}
![Systemarchitektur](./img/arch.png){w=100% round shadow}
|||
### Architektur auf einen Blick
- Links steht das Diagramm oder ein Screenshot.
- Mit `middle` wird der Text rechts vertikal mittig zum Bild ausgerichtet.
:::
```

### Beispiel C: 3-Spalten-Übersicht (`card gap=16`)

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

---

## 4. Direktes Einfügen & schwebende Leiste in der Vorschau (macOS)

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
