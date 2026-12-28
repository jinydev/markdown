---
layout: docs
title: "3.1 Vorschau-Direktbearbeitung, Code & 1:1-Split"
section: "Benutzerhandbuch"
version: MarkSketch v1.1.1
---

# 3.1 Vorschau-Direktbearbeitung, Code & 1:1-Split-Synchronisation

MarkSketch bietet **3 nahtlos integrierte Bearbeitungsmodi** und eine **bidirektionale 1:1-Echtzeitsynchronisation**, damit sich Markdown-Einsteiger in einer Minute zurechtfinden und erfahrene Entwickler gleichzeitig volle Zeichen-für-Zeichen-Kontrolle behalten.

---

{% include manual_figure.html lang="de" key="split_sync" %}

<section class="ms-doc-section" markdown="1">
## 1. Die 3 Ansichts- und Bearbeitungsmodi

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="1. Die 3 Ansichts- und Bearbeitungsmodi" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. Vorschau-Direktbearbeitung (Standard) — `⌥⌘1` / `Ctrl+Alt+1`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="1. Vorschau-Direktbearbeitung (Standard) — ⌥⌘1 / Ctrl+Alt+1" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Sehen Sie Ihr Dokument im fertigen Editorial-Layout und **klicken Sie direkt in Absätze, Überschriften, Listen, Checklisten oder Tabellen**, um Texte unmittelbar zu bearbeiten.
- Checklisten (`- [ ]`) lassen sich in der Vorschau per Mausklick abhaken — im Quelltext wird `[ ]` ↔ `[x]` automatisch umgeschaltet.
- Live-Annotationen (`.mkink`) zeichnen Sie direkt über der Vorschau (oder im Vorschau-Bereich des Split-Modus).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Code-Quelltextmodus — `⌥⌘2` / `Ctrl+Alt+2`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="2. Code-Quelltextmodus — ⌥⌘2 / Ctrl+Alt+2" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Ideal für die exakte Steuerung von reinem Markdown und Markdown2-Erweiterungen (`:::columns`, `:::tip`, `{w=70% center}`, `$$Formeln$$`).
- Auf Smartphones und Tablets blendet der Code-Modus am unteren Rand eine praktische Schnell-Symbolleiste für häufige Markdown-Zeichen (`#`, `**`, `` ` ``, `- [ ]`, `>`) ein.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. 1:1-Split-Modus (Code + Vorschau) — `⌥⌘3` / `Ctrl+Alt+3`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="3. 1:1-Split-Modus (Code + Vorschau) — ⌥⌘3 / Ctrl+Alt+3" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Links bearbeiten Sie den Markdown-Quelltext, rechts sehen Sie die gerenderte Vorschau in Echtzeit.
- **Bidirektionale Zeilen-Scroll-Synchronisation (macOS)**: Egal ob Sie links im Code oder rechts in der Vorschau scrollen — die Gegenseite folgt präzise anhand der Quellzeilennummern.
- **Gespeichertes Teilungsverhältnis**: Ziehen Sie die Trennlinie nach Bedarf zurecht; MarkSketch merkt sich Ihre bevorzugte Breite auch nach einem Neustart.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

> **Meistgenutztes Kürzel**: Mit **`⌘/` (macOS)** oder **`Ctrl+/` (Windows)** wechseln Sie blitzschnell zwischen Vorschau und Code.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Einheitliches Rückgängig (`⌘Z`) & Wiederherstellen (`⇧⌘Z`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="2. Einheitliches Rückgängig (⌘Z) & Wiederherstellen (⇧⌘Z)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- Selbst wenn Sie zunächst in der Vorschau schreiben und danach im Code-Modus weiterarbeiten, laufen alle Schritte über **eine gemeinsame Verlaufshistorie** (macOS bis zu 150 Schritte, iPad/iPhone 80 Schritte, Android 100 Schritte).
- **Automatische Umschaltung im Annotationsmodus**: Ist der Annotationsmodus (`⌥⌘D`) aktiv, macht `⌘Z` nicht Textänderungen, sondern **den zuletzt gezeichneten Strich** rückgängig.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Empfohlene Modus-Kombinationen für den Alltag

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="3. Empfohlene Modus-Kombinationen für den Alltag" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Nutzen Sie die Vorschau-Direktbearbeitung für Entwürfe, den 1:1-Split-Modus (⌥⌘3) für exakte Syntaxkontrolle und den Code-Modus für lange technische Dokumente.

</div>

<article class="ms-doc-article" markdown="1">
### Erste Entwürfe & Ideen strukturieren

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_01_beginner.jpg' | relative_url }}" alt="Erste Entwürfe & Ideen strukturieren" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Vorschau (`⌥⌘1`) + Fokusmodus (`⌥⌘F`)**: Schreiben Sie flüssig ohne visuelle Ablenkung durch Markdown-Steuerzeichen.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Spaltenlayouts, Mermaid-Diagramme & mathematische Formeln

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_markdown2_mermaid.jpg' | relative_url }}" alt="Spaltenlayouts, Mermaid-Diagramme & mathematische Formeln" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **1:1-Split-Modus (`⌥⌘3`)**: Passen Sie links Mermaid-Code oder `:::columns`-Blöcke an und kontrollieren Sie rechts in Echtzeit das Ergebnis.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Vorlesungen, Präsentationen & Lesen

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_02_educator.jpg' | relative_url }}" alt="Vorlesungen, Präsentationen & Lesen" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Vorschau + Schreibschutz**: Blättern und annotieren Sie (`⌥⌘D`) ohne Risiko versehentlicher Tippfehler oder wechseln Sie mit **`⌥⌘P`** direkt in die 16:9-Folienpräsentation.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Kostenloses OS-Sprachdiktat (`⌥⌘M` / `Ctrl+Alt+M` · `v1.0.4`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_voice_dictation.jpg' | relative_url }}" alt="4. Kostenloses OS-Sprachdiktat (⌥⌘M / Ctrl+Alt+M · v1.0.4)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Diktieren Sie Markdown-Texte direkt über die **kostenlos im jeweiligen Betriebssystem integrierte Spracherkennung** — ganz ohne externen KI-Dienst oder kostenpflichtigen API-Schlüssel.

- **Starten des Diktats**:
  - **Windows**: Schaltfläche **`Diktat`** in der oberen Symbolleiste, Menü **Bearbeiten → Sprachdiktat** oder **`Ctrl+Alt+M`** *(auf PCs ohne installiertes Windows-Sprachpaket startet der **`Win+H`**-Button in der schwebenden Leiste direkt die Windows-System-Spracheingabe)*.
  - **macOS**: **Mikrofon-Symbol** in der Symbolleiste, Menü **Bearbeiten → Sprachdiktat** oder **`⌥⌘M`** (bevorzugt Apples lokale On-Device-Spracherkennung).
  - **iPad & iPhone**: **Mikrofon-Symbol** in der oberen Editor-Leiste, `⋯`-Menü oder Befehlspalette.
  - **Android**: **`Diktat`**-Schaltfläche in der Formatierungsleiste, oberes Mehr-Menü oder **`Ctrl+Alt+M`** auf externen Tastaturen.
- **Sicheres Einfügen am Cursor & Sprachwechsel**:
  - Während Sie sprechen, erscheint der erkannte Text live in einer **schwebenden Untertitelleiste** am unteren Rand und wird beim Abschluss oder über **`Stopp`** sicher an der aktuellen Cursorposition in Vorschau oder Code eingefügt.
  - Über die schwebende Leiste schalten Sie die Erkennungssprache direkt um (z. B. Deutsch, Englisch, Koreanisch, Japanisch) und diktieren auch längere Absätze ohne Unterbrechung.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 5. Markdown-Dokumentlinks & automatisches Öffnen in neuen Tabs (`v1.0.4`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="5. Markdown-Dokumentlinks & automatisches Öffnen in neuen Tabs (v1.0.4)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Enthält ein geöffnetes Markdown-Dokument Links zu anderen `.md`-Dateien (`[Anleitung](./guide.md)`, `[Übersicht](../index.md)`, `[Abschnitt](./guide.md#installation)`), navigieren Sie per Klick nahtlos zwischen den Dateien.

- **Unterschied zwischen Lese- und Bearbeitungsmodus**:
  - **Schreibgeschützter Lesemodus**: Ein **einfacher Klick oder Tipp** öffnet den Link sofort (Umschaltung per `Ctrl+L` unter Windows/Android bzw. `⌘L` unter macOS).
  - **Bearbeitungsmodus**: Ein normaler Klick setzt den Cursor zum Bearbeiten des Linktexts; mit **`Ctrl + Klick`** (Windows/Android) bzw. **`⌘ + Klick`** (macOS/iPadOS) folgen Sie dem Link.
- **Neuer Tab & Duplikatschutz**:
  - Ist die verlinkte `.md`-Datei noch nicht geöffnet, öffnet MarkSketch sie in einem **neuen Tab**, sodass Ihr Ausgangsdokument erhalten bleibt.
  - Ist das Zieldokument bereits in einem Tab offen, wechselt MarkSketch direkt dorthin, statt ein Duplikat zu erzeugen.

---

[← Zurück: 2.4 Mobiles Wischen & sicheres Verschieben]({{ '/de/start/workspace/04-mobile-swipe-move.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 3.2 Speichern, Auto-Save, Sperre & Neu laden →]({{ '/de/start/editing/02-save-lock-reload.html' | relative_url }})

</div>
</section>
