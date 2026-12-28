---
layout: docs
title: "1.2 Listen, Checklisten, farbige Zitate & Trennlinien"
section: "Syntax-Handbuch"
version: MarkSketch v1.1.1
---

# 1.2 Listen, Checklisten, mehrfarbige Zitate & horizontale Trennlinien

<section class="ms-doc-section" markdown="1">
## 1. Aufzählungslisten (`-`, `*`, `+`) — Einstufig vollständig unterstützt

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="1. Aufzählungslisten (-, , +) — Einstufig vollständig unterstützt" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Setzen Sie `-`, `*` oder `+` gefolgt von einem Leerzeichen vor jeden Listenpunkt:

```markdown
- Apfel
- Banane
- Kirsche
```

- Apfel
- Banane
- Kirsche

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Nummerierte Listen (`1.`, `2.`, ...) — Einstufig vollständig unterstützt

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="2. Nummerierte Listen (1., 2., ...) — Einstufig vollständig unterstützt" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Schreiben Sie eine Zahl gefolgt von einem Punkt (`.`) oder einer schließenden Klammer (`)`). Ändern Sie die erste Ziffer, startet die Nummerierung (`start`) bei genau diesem Wert.

```markdown
1. Anforderungen definieren
2. Entwurf und Umsetzung
3. Test und Veröffentlichung
```

1. Anforderungen definieren
2. Entwurf und Umsetzung
3. Test und Veröffentlichung

> **Hinweis (Teilunterstützung)**: Die MarkSketch-Engine rendert Listen derzeit einstufig; mehrfach per Leerzeichen eingerückte Unterlisten werden auf derselben Ebene abgeflacht dargestellt.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Aufgabenlisten / Checklisten (GFM Task List) — Bidirektional anklickbar

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="3. Aufgabenlisten / Checklisten (GFM Task List) — Bidirektional anklickbar" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Mit `- [ ]` (offen) und `- [x]` (erledigt) erstellen Sie interaktive Checklisten.  
**Klicken oder tippen Sie in der MarkSketch-Vorschau auf eine Checkbox, wird `[ ]` ↔ `[x]` automatisch an exakt der zugehörigen Quelltextzeile aktualisiert.**

```markdown
- [x] Standard-Markdown zusammenfassen
- [x] Funktionsumfang in MarkSketch prüfen
- [ ] Erweiterte Markdown2-Syntax kennenlernen
```

- [x] Standard-Markdown zusammenfassen
- [x] Funktionsumfang in MarkSketch prüfen
- [ ] Erweiterte Markdown2-Syntax kennenlernen

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Blockzitate (Blockquotes) — Vollständig unterstützt

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="4. Blockzitate (Blockquotes) — Vollständig unterstützt" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Stellen Sie `>` an den Zeilenanfang, um ein Zitat auszuzeichnen. Innerhalb von Zitaten werden Überschriften, Listen, Code-Blöcke sowie **verschachtelte Zitate (`>>`)** rekursiv unterstützt.

```markdown
> Gute Dokumentation sollte genauso klar lesbar sein wie guter Quellcode.
>
> > Auch verschachtelte Zitate werden rekursiv unterstützt.
```

> Gute Dokumentation sollte genauso klar lesbar sein wie guter Quellcode.
>
> > Auch verschachtelte Zitate werden rekursiv unterstützt.

> **Tipp**: Für farbig abgesetzte Hinweise mit mehreren Farben direkt hintereinander nutzen Sie die neuen **mehrfarbigen `>`-Zitate (`v1.1.1`)** unten. Informationen zur abwärtskompatiblen `:::callout`-Syntax finden Sie unter [2.3 Callout-Boxen]({{ '/de/syntax/extended/03-callouts.html' | relative_url }}).

</div>

<article class="ms-doc-article" markdown="1">
### 4.1 Mehrfarbige `>`-Zitate (8 semantische Farben nahtlos mischbar · `v1.1.1`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="4.1 Mehrfarbige >-Zitate (8 semantische Farben nahtlos mischbar · v1.1.1)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Setzen Sie direkt nach `>` ein `[!Farbe]`-Tag, um **8 semantische Farben (`primary`, `secondary`, `info`, `success`, `warning`, `danger`, `tip`, `note`)** sogar ohne Leerzeile dazwischen direkt nacheinander zu verwenden. Jedes neue `[!Farbe]`-Tag trennt den Block automatisch in eine eigene farbige Zitatbox.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

```markdown
> Reguläres Standard-Blockzitat.
> [!primary] Kernziel in Blau (Primary) hervorgehoben.
> [!secondary] Ergänzender Nebengedanke (Secondary).
> [!info] Wichtiger Hinweis (Info).
> [!success] Alle Prüfungen erfolgreich bestanden (Success).
> [!warning]
> Erster Warnhinweis
> Zweiter Warnhinweis (mehrzeilige Fortsetzung unterstützt)
> [!danger] Kritischer Risikohinweis (Danger).
> [!tip] Praktischer Anwendungstipp (Tip).
> [!note] Weiterführende Notiz (Note).
```

- **Farb-Dropdown in der Formatierungsleiste**: Klicken Sie in der Symbolleiste auf das Zitat-Symbol (`❝`), um entweder ein Standard-`>` oder direkt eine der 8 Farben einzufügen bzw. die Farbe eines bestehenden Zitats sofort zu wechseln.
- **Aliase (Groß-/Kleinschreibung egal)**: `[!warn]` → `warning`, `[!caution]` / `[!error]` → `danger`, `[!important]` → `note`.
- **Plattformübergreifend konsistent**: Funktioniert auf macOS, Windows, iOS und Android in Vorschau, Code-Hervorhebung, 16:9-Folienpräsentation, Quick Look und HTML-/PDF-/PPTX-/DOCX-Export — automatisch abgestimmt auf helle und dunkle Themes.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 5. Horizontale Trennlinien (Horizontal Rules) — Vollständig unterstützt

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_headings_format.jpg' | relative_url }}" alt="5. Horizontale Trennlinien (Horizontal Rules) — Vollständig unterstützt" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Drei oder mehr `-`, `*` oder `_` in einer eigenen Zeile erzeugen eine horizontale Trennlinie (`<hr>`).

```markdown
---
***
___
```

- **Sofortige Umwandlung in der Vorschau**: Tippen Sie in der Vorschau in eine leere Zeile `---` und drücken Sie `Enter`, erscheint sofort eine Trennlinie.

---

[← Zurück: 1.1 Überschriften, Absätze & Textauszeichnung]({{ '/de/syntax/standard/01-headings-emphasis.html' | relative_url }}) | [Übersicht Standard-Markdown]({{ '/de/syntax/standard/' | relative_url }}) | [Weiter: 1.3 Links, Bilder & Tabellen →]({{ '/de/syntax/standard/03-links-images-tables.html' | relative_url }})

</div>
</section>
