---
layout: docs
title: "8.2 Streaming-KI-Chat, 5 Expertenrollen & Confirm Diff"
section: "Benutzerhandbuch"
version: MarkSketch v1.1.1
---

# 8.2 Streaming-KI-Chat, 5 Expertenrollen & Confirm Diff (`⌥⌘A`)

{% include manual_figure.html lang="de" key="ai_drawer" %}

## 1. KI-Studio & Kernfunktionen nach Plattform

### macOS (`⌥⌘A` rechte Seitenleiste) · iPad & iPhone (oberer KI-Button)
- **Live-Streaming & Modell-Umschalter**: Antworten erscheinen Zeichen für Zeichen in Echtzeit; über das Dropdown am oberen Rand wechseln Sie ohne Umweg über die Einstellungen zwischen Cloud- und lokalen Modellen.
- **5 Expertenrollen-Presets**: Wählen Sie passend zum Dokumenttyp zwischen **Allgemeiner Redakteur, Technischer Autor, Blog-Redakteur, Korrektor/Übersetzer und Vorlesungsdesigner**.
- **3 Kontextstufen & zusätzliche `.md`-Referenzdateien**: Nutzen Sie gezielt den markierten Block, das gesamte aktuelle Dokument oder eine freie Frage — und hängen Sie bei Bedarf **weitere `.md`-Dateien aus Ihrem Arbeitsbereich als Kontextreferenz** an.
- **3 sichere Übernahmemodi**: **Unter dem Cursor einfügen**, **Am Dokumentende anfügen** oder **Zeilenweiser Ersatz mit Confirm Diff**.

### Windows (`Ctrl+Shift+A` rechte Schublade) & Android (Mehr → KI-Studio)
- Führen Sie auf Basis des aktuellen Dokuments Presets (Zusammenfassung, Sprachschliff, Übersetzung, Vorlesungsgliederung) sowie freie Prompts aus und fügen Sie geprüfte Ergebnisse sicher ein.

---

## 2. Kontextbezogene Fragen zu einem markierten Block

1. Öffnen Sie das **KI-Studio** über das KI-Symbol oben oder per **`⌥⌘A`** (`Ctrl+Shift+A`).
2. Markieren Sie in der Vorschau oder im Code-Modus den gewünschten Absatz, eine Liste oder einen Code-Block.
3. Steht der Kontextbereich oben auf **`Ausgewählter Block`**, werden Zeichenzahl und Vorschau Ihrer Markierung automatisch verknüpft.
4. Klicken Sie auf eine Schnellaktion oder formulieren Sie unten eine freie Anweisung.

### Die 5 Schnellaktionen
- **Feinschliff**: Glättet holprige Formulierungen zu klarem, gut lesbarem Markdown
- **Zusammenfassen**: Verdichtet lange Abschnitte zu prägnanten Stichpunkten
- **Übersetzen**: Überträgt Passagen in natürlichen, fachgerechten Stil
- **Als Tabelle strukturieren**: Wandelt Aufzählungen oder Vergleiche in saubere Markdown-Tabellen (`|`) um
- **Text → Mermaid-Diagramm**: Verwandelt Prozessbeschreibungen direkt in ein offline gerendertes Mermaid-Fluss- oder Sequenzdiagramm

---

{% include manual_figure.html lang="de" key="integrated_studio" %}

## 3. Zeilenweiser Confirm-Diff-Vergleich & sichere Übernahme

{% include manual_visual.html img="/assets/img/ai/promo_ai_hero.jpg" caption="Erhalten Sie präzise Vorschläge mit 5 Expertenrollen und mehreren .md-Referenzen — und übernehmen Sie im zeilenweisen Confirm-Diff-Fenster ausschließlich geprüfte Änderungen." %}

KI-Antworten überschreiben Ihr Dokument niemals ungefragt:

1. Prüfen Sie zunächst die fertig gestreamte Antwort in der Chat-Karte.
2. Wählen Sie **`Unter dem Cursor einfügen`**, **`Am Dokumentende anfügen`** oder **`Mit Confirm Diff ersetzen`**.
3. Im **Confirm-Diff-Dialog** vergleichen Sie wegfallende Zeilen (Rot) und neue Zeilen (Grün) direkt nebeneinander und bestätigen erst danach die Übernahme.
4. Selbst nach dem Anwenden kehren Sie jederzeit über das einheitliche Rückgängig (**`⌘Z` / `Ctrl+Z`**) zum vorherigen Zustand zurück.

---

## 4. Zusammenspiel mit integriertem Git & externen KI-Agenten

- **Integriertes Git (`KI-Commit-Nachricht`)**: Im Git-Panel (`⌃⌘3`) analysiert die KI den aktuellen Diff und formuliert treffende Commit-Nachrichten ([7.2 Commits & KI-Nachrichten]({{ '/de/start/git/02-commits-snapshots-branches.html' | relative_url }})).
- **Externe KI-Coding-Agenten + `Neu laden` (`⇧⌘R`)**: Lassen Sie MarkSketch neben VS Code, Cursor oder Claude Code als Live-Vorschau-, Annotations- und Präsentationsstudio geöffnet; sobald der orangefarbene Hinweis-Punkt aufleuchtet, laden Sie Änderungen mit `⇧⌘R` sofort nach.

---

[← Zurück: 8.1 KI-API-Schlüssel & Verschlüsselung]({{ '/de/start/ai/01-api-keys-security.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 8.3 Dual-Bild-/SVG-Erzeugung & 6 Stilvorlagen →]({{ '/de/start/ai/03-image-svg-styles.html' | relative_url }})
