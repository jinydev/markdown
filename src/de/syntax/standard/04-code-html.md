---
layout: docs
title: "1.4 Codeblöcke & Raw HTML"
section: "Syntax-Handbuch"
version: MarkSketch v1.1.1
---

# 1.4 Codeblöcke & Raw HTML

## 1. Fenced Code Blocks — Vollständig unterstützt

Umschließen Sie Code-Abschnitte mit drei Backticks (```` ``` ````) oder drei Tilden (`~~~`). Geben Sie direkt hinter der öffnenden Zeile den Sprachnamen an (`swift`, `python`, `javascript`, `typescript`, `bash`, `json`, `html`, `css`, `sql` usw.), aktiviert MarkSketch **Offline-Syntaxhervorhebung** und ein Sprach-Badge.

````markdown
```swift
struct Greeting {
    let message = "Hello, MarkSketch!"
}
```
````

**Darstellungsergebnis:**

```swift
struct Greeting {
    let message = "Hello, MarkSketch!"
}
```

- **Tastaturkürzel**: `⌥⌘K` (Codeblock-Symbol in der Formatierungsleiste)
- **Codeblöcke einklappen**: Im Zeilennummern-Modus (`⌥⌘L`) lassen sich lange Codeblöcke links über `-`/`+` gezielt einklappen.
- **Hinweis**: Eingerückte Codeblöcke (4 Leerzeichen) werden nicht unterstützt — verwenden Sie stets Fenced Code Blocks (```` ``` ````).

---

## 2. Raw HTML (Inline & Block) — Vollständig unterstützt mit XSS-Schutz

Für Elemente, die reines Markdown nicht abdeckt — wie `<kbd>`, `<u>`, `<sup>`, `<sub>`, `<details>` und `<summary>` — können Sie HTML direkt im Dokument verwenden.

Vor dem Rendern entfernt MarkSketch automatisch `<script>`-Tags, Event-Handler wie `onclick=`/`onerror=` sowie `javascript:`-URLs (Sanitizing), um sichere Darstellung zu gewährleisten.

```markdown
Zum Speichern drücken Sie <kbd>⌘</kbd> + <kbd>S</kbd>. Wasser ist H<sub>2</sub>O, und 2<sup>10</sup> = 1024.

<details>
<summary>Aufklappen für zusätzliche Hinweise</summary>
HTML-details-Blöcke funktionieren sowohl in der Vorschau als auch beim HTML- und PDF-Export.
</details>
```

**Darstellungsergebnis:**

Zum Speichern drücken Sie <kbd>⌘</kbd> + <kbd>S</kbd>. Wasser ist H<sub>2</sub>O, und 2<sup>10</sup> = 1024.

<details>
<summary>Aufklappen für zusätzliche Hinweise</summary>
HTML-details-Blöcke funktionieren sowohl in der Vorschau als auch beim HTML- und PDF-Export.
</details>

---

## Nächster Schritt: Erweiterte Syntax (Markdown2)

Wie Sie die Grenzen von Standard-Markdown überwinden — mit Bildgröße und Ausrichtung, Mehrspalten-Layouts, modularen Dokument-Includes, Offline-MathML, Mermaid, 8 Offline-Vektordiagrammen und Klappblöcken — erfahren Sie im Abschnitt **[2. Erweitertes Markdown2]({{ '/de/syntax/extended/' | relative_url }})**.

---

[← Zurück: 1.3 Links, Bilder & Tabellen]({{ '/de/syntax/standard/03-links-images-tables.html' | relative_url }}) | [Syntax-Startseite]({{ '/de/syntax/' | relative_url }}) | [Weiter: 2. Erweitertes Markdown2 Übersicht →]({{ '/de/syntax/extended/' | relative_url }})
