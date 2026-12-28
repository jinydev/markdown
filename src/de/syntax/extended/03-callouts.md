---
layout: docs
title: "2.3 Callout-Hervorhebungsboxen (:::callout)"
section: "Syntax-Handbuch"
version: MarkSketch v1.1.1
---

# 2.3 Callout-Hervorhebungsboxen (`:::callout{...}`) *(Abwärtskompatibel · ab `v1.1.1` empfehlen wir `> [!Farbe]`)*

> **Änderungshinweis zu `v1.1.1`**: Da `:::callout` nicht zum Standard-Markdown gehört und sich funktional mit Blockzitaten überschneidet, wurde der Eintrag aus Formatierungsleiste und Menü entfernt. Für neue Dokumente empfehlen wir die mit GitHub und Obsidian kompatiblen **[1.2 Mehrfarbigen `>`-Zitate (`> [!primary]` bis `> [!note]`)]({{ '/de/syntax/standard/02-lists-quotes.html' | relative_url }})**. Bestehende Dokumente mit `:::callout` werden aus Gründen der Abwärtskompatibilität weiterhin unverändert sauber gerendert.

Mit dieser Erweiterung lassen sich Tipps, Hinweise, Warnungen und wichtige Sicherheitsmeldungen als farblich abgehobene Boxen mit eigenem Titel darstellen.

<section class="ms-doc-section" markdown="1">
## 1. Grundstruktur, Kurzsyntax & 5 Typen

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="1. Grundstruktur, Kurzsyntax & 5 Typen" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Neben der vollständigen Schreibweise `:::callout{Typ title="Titel"}` unterstützt macOS auch die **Kurzsyntax ohne geschweifte Klammern (`:::tip Titel`, `:::warning Achtung`, `:::caution`, `:::info`, `:::note`)**.

```markdown
:::callout{Typ title="Eigener Titel"}
Hervorgehobener Inhalt (Listen, Code, Links und weitere Markdown-Elemente möglich).
:::

<!-- Kurzsyntax (macOS) -->
:::tip Schneller Schreibtipp
Ohne geschweifte Klammern direkt als `:::tip`, `:::warning`, `:::caution`, `:::info` oder `:::note` schreiben.
:::
```

</div>

<article class="ms-doc-article" markdown="1">
### Die 5 unterstützten Callout-Typen

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="Die 5 unterstützten Callout-Typen" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`note` (Standardtitel: Hinweis)** — Ergänzungen, Hintergrundinfos → GitHub-Export `> [!NOTE]`
- **`info` (Standardtitel: Info)** — Wichtige Informationen und Leitfäden → GitHub-Export `> [!NOTE]` *(macOS · iPad/iPhone · Windows)*
- **`tip` (Standardtitel: Tipp)** — Praxistipps und Tastaturkürzel → GitHub-Export `> [!TIP]`

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **`warning` (Standardtitel: Warnung)** — Typische Stolpersteine und Hinweise → GitHub-Export `> [!WARNING]`
- **`danger` (Standardtitel: Gefahr)** — Kritische Hinweise zu Datenverlust oder Sicherheit → GitHub-Export `> [!CAUTION]` *(Android unterstützt zusätzlich `important` und `caution`)*
- Ohne `title="..."` wird automatisch der lokalisierte Standardtitel des jeweiligen Typs angezeigt.
- **4-Plattform-Kompatibilität**: `note`, `tip`, `warning` und `danger` werden auf **macOS, Windows, iPad/iPhone und Android** einheitlich dargestellt und beim GitHub-Export auf allen Plattformen automatisch in GitHub-Alerts übersetzt.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Praxisbeispiele

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="2. Praxisbeispiele" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

```markdown
:::callout{tip title="Praxistipp"}
Über die Befehlspalette (`⇧⌘K`) rufen Sie Export-, Präsentations- und Layoutfunktionen sofort per Tastatur auf.
:::

:::callout{warning title="Hinweis bei externer Bearbeitung"}
Wurde eine Datei extern in VS Code bearbeitet, übernehmen Sie den neuesten Stand per **Neu laden (`⇧⌘R`)**.
:::

:::callout{danger title="Sicherheitshinweis"}
Schreiben Sie API-Schlüssel oder Personal Access Tokens (PAT) niemals direkt in Markdown-Dateien — nutzen Sie stets den verschlüsselten Speicher in den **Einstellungen (`⌘,`)**.
:::
```

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Bearbeitung in der Vorschau & Export

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="3. Bearbeitung in der Vorschau & Export" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Direktbearbeitung**: In der Vorschau klicken Sie einfach in eine bestehende Callout-Box, um den Text unmittelbar anzupassen.
- **Automatischer GitHub-Export**: Über **Datei → Exportieren → GitHub-kompatibles Standard-Markdown (`.md`)** werden alle Boxen in offizielle GitHub-Alerts (`> [!TIP]`, `> [!WARNING]`, `> [!CAUTION]`) umgewandelt.
- **Schlanke 8-farbige `>`-Zitate (`v1.1.1`)**: Wenn Sie mehrere Farben nahtlos in Standard-`>`-Zitaten kombinieren möchten (`primary`, `secondary`, `info`, `success`, `warning`, `danger`, `tip`, `note`), nutzen Sie die neuen [1.2 Mehrfarbigen `>`-Zitate]({{ '/de/syntax/standard/02-lists-quotes.html' | relative_url }}).

---

[← Zurück: 2.2 Mehrspalten-Layout]({{ '/de/syntax/extended/02-columns.html' | relative_url }}) | [Übersicht Erweitertes Markdown2]({{ '/de/syntax/extended/' | relative_url }}) | [Weiter: 2.4 Modulare Dokument-Includes →]({{ '/de/syntax/extended/04-includes.html' | relative_url }})

</div>
</section>
