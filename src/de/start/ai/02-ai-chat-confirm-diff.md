---
layout: docs
title: "8.2 Streaming-KI-Chat, 5 Expertenrollen & Confirm Diff"
section: "Benutzerhandbuch"
version: MarkSketch v1.1.1
---

# 8.2 Streaming-KI-Chat, 5 Expertenrollen & Confirm Diff (`⌥⌘A`)

{% include manual_figure.html lang="de" key="ai_drawer" %}

<section class="ms-doc-section" markdown="1">
## 1. KI-Studio & Kernfunktionen nach Plattform

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_byok_ai_studio.jpg' | relative_url }}" alt="1. KI-Studio & Kernfunktionen nach Plattform" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### macOS (`⌥⌘A` rechte Seitenleiste) · iPad & iPhone (oberer KI-Button)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="macOS (⌥⌘A rechte Seitenleiste) · iPad & iPhone (oberer KI-Button)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Live-Streaming & Modell-Umschalter**: Antworten erscheinen Zeichen für Zeichen in Echtzeit; über das Dropdown am oberen Rand wechseln Sie ohne Umweg über die Einstellungen zwischen Cloud- und lokalen Modellen.
- **5 Expertenrollen-Presets**: Wählen Sie passend zum Dokumenttyp zwischen **Allgemeiner Redakteur, Technischer Autor, Blog-Redakteur, Korrektor/Übersetzer und Vorlesungsdesigner**.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **3 Kontextstufen & zusätzliche `.md`-Referenzdateien**: Nutzen Sie gezielt den markierten Block, das gesamte aktuelle Dokument oder eine freie Frage — und hängen Sie bei Bedarf **weitere `.md`-Dateien aus Ihrem Arbeitsbereich als Kontextreferenz** an.
- **3 sichere Übernahmemodi**: **Unter dem Cursor einfügen**, **Am Dokumentende anfügen** oder **Zeilenweiser Ersatz mit Confirm Diff**.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Windows (`Ctrl+Shift+A` rechte Schublade) & Android (Mehr → KI-Studio)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows (Ctrl+Shift+A rechte Schublade) & Android (Mehr → KI-Studio)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Führen Sie auf Basis des aktuellen Dokuments Presets (Zusammenfassung, Sprachschliff, Übersetzung, Vorlesungsgliederung) sowie freie Prompts aus und fügen Sie geprüfte Ergebnisse sicher ein.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Kontextbezogene Fragen zu einem markierten Block

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/ai/promo_ai_hero.jpg' | relative_url }}" alt="2. Kontextbezogene Fragen zu einem markierten Block" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. Öffnen Sie das **KI-Studio** über das KI-Symbol oben oder per **`⌥⌘A`** (`Ctrl+Shift+A`).
2. Markieren Sie in der Vorschau oder im Code-Modus den gewünschten Absatz, eine Liste oder einen Code-Block.
3. Steht der Kontextbereich oben auf **`Ausgewählter Block`**, werden Zeichenzahl und Vorschau Ihrer Markierung automatisch verknüpft.
4. Klicken Sie auf eine Schnellaktion oder formulieren Sie unten eine freie Anweisung.

</div>

<article class="ms-doc-article" markdown="1">
### Die 5 Schnellaktionen

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_chat_diff.jpg' | relative_url }}" alt="Die 5 Schnellaktionen" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Feinschliff**: Glättet holprige Formulierungen zu klarem, gut lesbarem Markdown
- **Zusammenfassen**: Verdichtet lange Abschnitte zu prägnanten Stichpunkten
- **Übersetzen**: Überträgt Passagen in natürlichen, fachgerechten Stil

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Als Tabelle strukturieren**: Wandelt Aufzählungen oder Vergleiche in saubere Markdown-Tabellen (`|`) um
- **Text → Mermaid-Diagramm**: Verwandelt Prozessbeschreibungen direkt in ein offline gerendertes Mermaid-Fluss- oder Sequenzdiagramm

{% include manual_figure.html lang="de" key="integrated_studio" %}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Zeilenweiser Confirm-Diff-Vergleich & sichere Übernahme

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_chat_diff.jpg' | relative_url }}" alt="3. Zeilenweiser Confirm-Diff-Vergleich & sichere Übernahme" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Erhalten Sie präzise Vorschläge mit 5 Expertenrollen und mehreren .md-Referenzen — und übernehmen Sie im zeilenweisen Confirm-Diff-Fenster ausschließlich geprüfte Änderungen.

KI-Antworten überschreiben Ihr Dokument niemals ungefragt:

1. Prüfen Sie zunächst die fertig gestreamte Antwort in der Chat-Karte.
2. Wählen Sie **`Unter dem Cursor einfügen`**, **`Am Dokumentende anfügen`** oder **`Mit Confirm Diff ersetzen`**.
3. Im **Confirm-Diff-Dialog** vergleichen Sie wegfallende Zeilen (Rot) und neue Zeilen (Grün) direkt nebeneinander und bestätigen erst danach die Übernahme.
4. Selbst nach dem Anwenden kehren Sie jederzeit über das einheitliche Rückgängig (**`⌘Z` / `Ctrl+Z`**) zum vorherigen Zustand zurück.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Zusammenspiel mit integriertem Git & externen KI-Agenten

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_hero.jpg' | relative_url }}" alt="4. Zusammenspiel mit integriertem Git & externen KI-Agenten" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Integriertes Git (`KI-Commit-Nachricht`)**: Im Git-Panel (`⌃⌘3`) analysiert die KI den aktuellen Diff und formuliert treffende Commit-Nachrichten ([7.2 Commits & KI-Nachrichten]({{ '/de/start/git/02-commits-snapshots-branches.html' | relative_url }})).
- **Externe KI-Coding-Agenten + `Neu laden` (`⇧⌘R`)**: Lassen Sie MarkSketch neben VS Code, Cursor oder Claude Code als Live-Vorschau-, Annotations- und Präsentationsstudio geöffnet; sobald der orangefarbene Hinweis-Punkt aufleuchtet, laden Sie Änderungen mit `⇧⌘R` sofort nach.

---

[← Zurück: 8.1 KI-API-Schlüssel & Verschlüsselung]({{ '/de/start/ai/01-api-keys-security.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 8.3 Dual-Bild-/SVG-Erzeugung & 6 Stilvorlagen →]({{ '/de/start/ai/03-image-svg-styles.html' | relative_url }})

</div>
</section>
