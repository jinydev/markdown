---
layout: docs
title: "1.1 Überschriften, Absätze & Textauszeichnung"
section: "Syntax-Handbuch"
version: MarkSketch v1.1.1
---

# 1.1 Überschriften, Absätze & Textauszeichnung

## 1. Überschriften (Headings) — Vollständig unterstützt

Mit 1 bis 6 `#`-Zeichen am Zeilenanfang legen Sie die Hierarchie Ihres Dokuments fest. Nach den `#`-Zeichen folgt stets ein Leerzeichen.

```markdown
# Überschrift 1 (H1)
## Überschrift 2 (H2)
### Überschrift 3 (H3)
#### Überschrift 4 (H4)
##### Überschrift 5 (H5)
###### Überschrift 6 (H6)
```

- **Tastaturkürzel**: Mit `⌘1` bis `⌘6` (Windows: `Ctrl+1` bis `Ctrl+6`) weisen Sie der aktuellen Zeile sofort die gewünschte Überschriftenebene zu.
- **Automatische Gliederung**: MarkSketch analysiert alle Überschriften in Echtzeit für den linken **Gliederungsbaum (`⌃⌘2`)** und bietet im Zeilennummern-Modus (`⌥⌘L`) neben jeder Überschrift Schaltflächen zum **Ein- und Ausklappen**.
- **Hinweis**: Unterstrichene Setext-Überschriften (`===`, `---`) werden nicht unterstützt, da `---` als horizontale Trennlinie interpretiert wird. Verwenden Sie daher immer die ATX-Syntax (`#`).

---

## 2. Absätze & Zeilenumbrüche — Vollständig unterstützt

- **Neuer Absatz**: Eine **Leerzeile** zwischen zwei Textblöcken erzeugt einen neuen Absatz (`<p>`).
- **Zeilenumbruch im Absatz**: Eine unmittelbar folgende Zeile ohne Leerzeile wird als Zeilenumbruch (`<br />`) dargestellt.
- **Vorschau-Bearbeitung**: Ein Druck auf `Enter` in der Vorschau beginnt automatisch einen neuen Absatz.

```markdown
Dies ist der erste Absatz.
Diese Zeile steht im selben Absatz nach einem Zeilenumbruch.

Nach einer Leerzeile beginnt der zweite Absatz.
```

---

## 3. Inline-Textauszeichnung — Vollständig unterstützt

Fett, Kursiv, Durchgestrichen und Inline-Code lassen sich frei innerhalb von Sätzen kombinieren:

- **Fett**: `**Fetter Text**` oder `__Fetter Text__` (`⌘B` / `Ctrl+B`) → **Fetter Text**
- **Kursiv**: `*Kursiver Text*` oder `_Kursiver Text_` (`⌘I` / `Ctrl+I`) → *Kursiver Text*
- **Fett und kursiv**: `***Fett und kursiv***` → ***Fett und kursiv***
- **Durchgestrichen (GFM)**: `~~Durchgestrichen~~` (`⇧⌘X` / Formatierungsleiste) → ~~Durchgestrichen~~
- **Inline-Code**: `` `let value = 42` `` (`⌘E` / `Ctrl+E`) → `let value = 42`

```markdown
**Fetter Text** oder __Fetter Text__
*Kursiver Text* oder _Kursiver Text_
***Fett und kursiv***
~~Durchgestrichen~~
Inline-Code wie `let value = 42` wird in Backticks gesetzt.
```

> **Darstellungsergebnis:**  
> **Fetter Text** oder __Fetter Text__ / *Kursiver Text* oder _Kursiver Text_ / ***Fett und kursiv*** / ~~Durchgestrichen~~ / `let value = 42`

> **Tipp**: Gelbe Textmarker-Hervorhebung (`==Text==`) gehört zur erweiterten Markdown2-Syntax. Mehr dazu erfahren Sie in [2.5 Textmarker, MathML-Formeln & Frontmatter]({{ '/de/syntax/extended/05-highlight-math-yaml.html' | relative_url }}).

---

## 4. Backslash-Escaping (`\`) — Vollständig unterstützt

Um ein Markdown-Steuerzeichen **buchstäblich** statt als Formatierung anzuzeigen, stellen Sie einen Backslash (`\`) voran:

```markdown
\*Sternchen wörtlich anzeigen\*
\# Raute statt Überschrift
\| Senkrechter Strich statt Tabellentrenner
```

**Darstellungsergebnis:**  
\*Sternchen wörtlich anzeigen\* / \# Raute statt Überschrift / \| Senkrechter Strich statt Tabellentrenner

- 17 unterstützte Zeichen: `` \ * _ { } [ ] ( ) # + - . ! ~ $ | = ``

---

[← Übersicht Standard-Markdown]({{ '/de/syntax/standard/' | relative_url }}) | [Syntax-Startseite]({{ '/de/syntax/' | relative_url }}) | [Weiter: 1.2 Listen, Checklisten & Zitate →]({{ '/de/syntax/standard/02-lists-quotes.html' | relative_url }})
