---
layout: docs
title: "1.3 Links, Bilder, GFM-Tabellen & Excel/CSV-Import"
section: "Syntax-Handbuch"
version: MarkSketch v1.1.1
---

# 1.3 Links, Bilder, GFM-Tabellen & Excel-/CSV-Import

<section class="ms-doc-section" markdown="1">
## 1. Inline-Links (`[Text](URL)`) — Vollständig unterstützt

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="1. Inline-Links ([Text](URL)) — Vollständig unterstützt" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

In den eckigen Klammern steht der sichtbare Linktext, in den runden Klammern die Ziel-URL oder ein relativer Dateipfad:

```markdown
[MarkSketch GitHub-Repository](https://github.com/jinydev/markquill_for_mac)
```

[MarkSketch GitHub-Repository](https://github.com/jinydev/markquill_for_mac)

- **Tastaturkürzel**: `⌘K` / `Ctrl+K` (Link-Symbol in der Formatierungsleiste)
- **Sicherheit (XSS-Schutz)**: Unsichere Schemata wie `javascript:` und `vbscript:` werden beim Rendern automatisch entschärft (`#`).
- **Hinweis**: Referenz-Links (`[Link][id]`) und spitze Auto-Links (`<https://...>`) werden aktuell nicht unterstützt — nutzen Sie bitte Inline-Links.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Standard-Bilder (`![Alternativtext](Pfad)`) — Vollständig unterstützt

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="2. Standard-Bilder (![Alternativtext](Pfad)) — Vollständig unterstützt" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Ein vorangestelltes Ausrufezeichen (`!`) bindet Bilder ein:

```markdown
![Alternativtext](./img/sample.png)
![Externes Bild](https://example.com/logo.png)
![]()
```

- **Kürzel & Einfügen aus der Zwischenablage**: Mit `⇧⌘I` wählen Sie eine Bilddatei aus; fügen Sie ein Bild per **`⌘V` / `Ctrl+V`** ein, speichert MarkSketch es automatisch im Unterordner `./img/` neben dem Dokument und setzt den relativen Pfad ein.
- **Leerer Bild-Platzhalter**: Ein leeres `![]()` erscheint in der Vorschau als anklickbare Platzhalter-Karte zur sofortigen Bildauswahl.
- **Sicheres lokales Laden**: Relative `./img/...`-Pfade werden über ein geschütztes internes Schema sicher geladen.
- **Größe, Ausrichtung & Bildunterschriften**: Wie Sie Breite, Zentrierung, Seitenverhältnis (`16:9`), Rahmen, Schatten und Bildunterschriften steuern, zeigt Kapitel [2.1 Bildgröße, Ausrichtung, Seitenverhältnis & Bildunterschriften]({{ '/de/syntax/extended/01-image-layout.html' | relative_url }}).
- **Einheitliche `![]()`-Medieneinbettung (`v1.1.1`)**: Dieselbe `![]()`-Syntax bettet auch YouTube-URLs, lokale/externe Videos (`.mp4`, `.webm`, `.mov`, `.m4v`, `.ogv`) und Audiodateien (`.mp3`, `.wav`, `.m4a`, `.ogg`, `.aac`, `.flac`, `.opus`) mit nativem HTML5-Player und lokalem Byte-Range-Streaming ein. Details siehe [2.6 Mermaid & einheitliche `![]()`-Medien]({{ '/de/syntax/extended/06-mermaid-youtube.html' | relative_url }}).

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. GFM-Tabellen — Vollständig unterstützt

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_tables_excel.jpg' | relative_url }}" alt="3. GFM-Tabellen — Vollständig unterstützt" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Erstellen Sie Tabellen mit senkrechten Strichen (`|`) und Bindestrichen (`-`). Die Position des Doppelpunkts (`:`) in der Trennzeile steuert die Spaltenausrichtung:

- **`:---` (oder `---`)**: Linksbündig (Standard)
- **`:---:`**: Zentriert
- **`---:`**: Rechtsbündig

```markdown
| Funktion | Kürzel | Beispiel |
|:---|:---:|---:|
| Speichern | `⌘S` | 100 % |
| Rückgängig | `⌘Z` | 150 Schritte |
| Neu laden | `⇧⌘R` | Live-Erkennung |
```

**Darstellungsergebnis:**

| Funktion | Kürzel | Beispiel |
|:---|:---:|---:|
| Speichern | `⌘S` | 100 % |
| Rückgängig | `⌘Z` | 150 Schritte |
| Neu laden | `⇧⌘R` | Live-Erkennung |

- Innerhalb von Tabellenzellen lassen sich **Fett**, *Kursiv*, `Inline-Code` und Links frei verwenden.

</div>

<article class="ms-doc-article" markdown="1">
### 3.1 Offline-Import von Excel (`.xlsx`), CSV & TSV als Markdown-Tabelle (`v1.1.1`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_tables_excel.jpg' | relative_url }}" alt="3.1 Offline-Import von Excel (.xlsx), CSV & TSV als Markdown-Tabelle (v1.1.1)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Statt Tabellen manuell mit `|` abzutippen, wandeln Sie vorhandene Excel- oder CSV-Dateien zu 100 % offline direkt in GFM-Tabellen um *(macOS · Windows · iOS · Android)*:

1. Klicken Sie in der Formatierungsleiste auf das **Tabellen-Symbol (`⊞`) → `Tabelle aus Excel (.xlsx) / CSV einfügen...`** *(oder klicken Sie im Datei-Explorer mit der rechten Maustaste direkt auf eine `.xlsx`-, `.csv`- oder `.tsv`-Datei)*.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

2. Wählen Sie in der Live-Vorschau das gewünschte **Arbeitsblatt** (Multi-Sheet-`.xlsx` unterstützt), **Erste Zeile als Kopfzeile**, **Zahlenspalten automatisch rechtsbündig (`---:`)** sowie die **maximale Zeilenanzahl**.
3. Ein Klick auf **`Tabelle einfügen`** fügt eine sauber maskierte GFM-Tabelle (`|` → `\|`, Zeilenumbrüche → `<br>`) exakt an der Cursorposition ein.
   - Sowohl **UTF-8-BOM-CSV** als auch ältere **CP949-/EUC-KR-CSVs** aus Windows Excel werden zeichenfehlerfrei erkannt.
{: start="2"}

[← Zurück: 1.2 Listen, Checklisten & Zitate]({{ '/de/syntax/standard/02-lists-quotes.html' | relative_url }}) | [Übersicht Standard-Markdown]({{ '/de/syntax/standard/' | relative_url }}) | [Weiter: 1.4 Codeblöcke & Raw HTML →]({{ '/de/syntax/standard/04-code-html.html' | relative_url }})

</div>
</article>
</section>
