---
layout: docs
title: "6.4 16:9-Folienpräsentation & MP4-Vorlesungsstudio"
section: "Benutzerhandbuch"
version: MarkSketch v1.1.1
---

# 6.4 Ein-Klick-16:9-Folienpräsentation (`⌥⌘P`) & MP4-Aufnahmestudio (`R` / `M`)

In MarkSketch (**macOS · iPad · iPhone · Windows**) müssen Sie Markdown-Dokumente weder manuell nach PowerPoint oder Keynote übertragen noch ein externes Bildschirmaufnahme-Programm starten. Ein einziger Druck auf **`⌥⌘P` startet die 16:9-Breitbild-Präsentation genau bei der Folie Ihres aktuellen Absatzes** — inklusive Live-Annotation, **folienweiser MP4-Vorlesungsaufnahme, gezielter Teil-Neuaufnahme und automatischer Zusammenführung zu einem fertigen MP4-Video**.

<div class="my-4 py-2">
  <svg viewBox="0 0 880 190" width="100%" role="img" aria-label="MarkSketch Präsentations- und Vorlesungsaufnahme-Workflow: 16:9-Folienstart, Live-Annotation, folienweise MP4-Aufnahme und Neuaufnahme, automatische MP4-Zusammenführung" xmlns="http://www.w3.org/2000/svg" style="display:block;height:auto;">
    <defs>
      <marker id="slideArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
    </defs>

    <rect x="12" y="24" width="194" height="140" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <text x="26" y="50" font-size="11" font-weight="700" fill="#2563eb">SCHRITT 1 · ⌥⌘P</text>
    <text x="26" y="74" font-size="13.5" font-weight="800" fill="#0f172a">Ein-Klick-Folienstart</text>
    <text x="26" y="98" font-size="11" fill="#475569">• Start am aktuellen Absatz</text>
    <text x="26" y="118" font-size="11" fill="#475569">• Auto / --- / #·## Trennung</text>
    <text x="26" y="138" font-size="11" fill="#475569">• 16:9-Breitbild-Bühne</text>

    <line x1="208" y1="94" x2="232" y2="94" stroke="#2563eb" stroke-width="2" marker-end="url(#slideArr)"/>

    <rect x="236" y="24" width="202" height="140" rx="14" fill="#0f172a"/>
    <text x="250" y="50" font-size="11" font-weight="700" fill="#fbbf24">SCHRITT 2 · LIVE INK</text>
    <text x="250" y="74" font-size="13.5" font-weight="800" fill="#ffffff">Live-Annotation &amp; Vortrag</text>
    <text x="250" y="98" font-size="11" fill="#cbd5e1">• IME-sichere Kürzel</text>
    <text x="250" y="118" font-size="11" fill="#cbd5e1">• Laser · Stift · Marker · Pfeil</text>
    <text x="250" y="138" font-size="11" fill="#93c5fd">• Pinch-Zoom &amp; Scroll-Sperre (S)</text>

    <line x1="440" y1="94" x2="464" y2="94" stroke="#2563eb" stroke-width="2" marker-end="url(#slideArr)"/>

    <rect x="468" y="24" width="194" height="140" rx="14" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5"/>
    <text x="482" y="50" font-size="11" font-weight="700" fill="#b45309">SCHRITT 3 · R / M</text>
    <text x="482" y="74" font-size="13.5" font-weight="800" fill="#78350f">Folienweise MP4-Aufnahme</text>
    <text x="482" y="98" font-size="11" fill="#78350f">• 1080p Full HD nativ</text>
    <text x="482" y="118" font-size="11" fill="#78350f">• Saubere Bühne ohne HUD</text>
    <text x="482" y="138" font-size="11" fill="#78350f">• Einzelne Folie neu aufnehmen</text>

    <line x1="664" y1="94" x2="688" y2="94" stroke="#2563eb" stroke-width="2" marker-end="url(#slideArr)"/>

    <rect x="692" y="24" width="176" height="140" rx="14" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
    <text x="706" y="50" font-size="11" font-weight="700" fill="#1d4ed8">SCHRITT 4 · MERGE</text>
    <text x="706" y="74" font-size="13.5" font-weight="800" fill="#0f172a">Einzelnes MP4 erzeugen</text>
    <text x="706" y="98" font-size="11" fill="#475569">• videos/Dokument.mp4</text>
    <text x="706" y="118" font-size="11" fill="#475569">• 16:9-Folien-PDF &amp; PPTX</text>
    <text x="706" y="138" font-size="11" fill="#475569">• 2x-PNG-Capture (⌘S)</text>
  </svg>
</div>

---

{% include manual_figure.html lang="de" key="slides" %}

## 1. Ein-Klick-Start der 16:9-Folienpräsentation (`⌥⌘P`)

### Start an der aktuellen Textstelle & 3 Trennregeln
- Starten Sie die Präsentation über die Schaltfläche **Präsentieren**, über **Ansicht → Folienpräsentation (`⌥⌘P` / `Ctrl+Alt+P`)** oder über die Befehlspalette (`⇧⌘K`): Die 16:9-Ansicht springt **sofort auf die Folie, zu der Ihr aktuell gelesener Absatz gehört**.
- Im oberen Trennmenü wählen Sie das passende Aufteilungsprinzip:
  - **Automatisch (Standard)**: Trennt bei `---`-Trennlinien, sofern vorhanden, andernfalls automatisch bei `#`- und `##`-Überschriften.
  - **`---`-Trennlinie**: Jede horizontale Linie (`---`) beginnt eine neue Folie.
  - **`# · ##`-Überschriften**: Teilt Vorlesungskapitel sauber an Haupt- und Unterüberschriften.

### Getrennte Pfeiltasten & natürliche Trackpad-/Touch-Gesten
- **Folien wechseln**: `←` / `→`, `Space` / `⇧Space`, `PageDown` / `PageUp`, `Home` / `End` (auf iPad/iPhone seitliches Wischen).
- **Lange Folien scrollen**: `↑` / `↓` scrollt innerhalb der Folie (`⇧↑` / `⇧↓` 3-fach schneller, `⌥↑` / `⌥↓` an Anfang/Ende). Zwei-Finger-Scrollen, Pinch-Zoom und Smart-Zoom funktionieren in jedem Werkzeugmodus weiter.
- **Nur-Stift-Modus für iPad Apple Pencil & Galaxy Tab S-Pen (`v1.0.4`)**: Über den Umschalter **Nur Pencil / Finger+Pencil** im iPad-HUD bzw. **`Nur S-Pen` / `Finger+Stift`** auf Android trennen Sie Stift und Finger sauber: Der Stift zeichnet selbst im Zeigermodus unmittelbar (inkl. Handballenerkennung, S-Pen-Hover-Cursor und Seitentasten-Radierer), während Finger ungehindert scrollen, Folien blättern, zoomen und YouTube-Videos bedienen.
- **Scroll-Sperre (`S`)**: Verhindert mit einem Druck auf `S` unbeabsichtigtes Scrollen beim detailreichen Zeichnen.

---

## 2. Tastaturlayout-sichere Kürzel & Live-Annotationswerkzeuge

Alle Präsentationskürzel orientieren sich an der physischen Tastenposition und funktionieren zuverlässig unabhängig vom aktiven Eingabemodus (IME). Fahren Sie mit der Maus über eine HUD-Schaltfläche, erscheint verzögerungsfrei ein Tooltip mit dem passenden Kürzel.

### Werkzeuge umschalten
- **`V`**: Standardzeiger (Textauswahl · YouTube-Steuerung · Scrollen)
- **`L`**: Laserpointer (leuchtend rote, sanft verblassende Spur)
- **`P`**: Freihandstift (Vektor-Annotation für die aktuelle Folie)
- **`H`**: Halbtransparenter Textmarker
- **`A`**: Pfeil (gezieltes Zeigen auf Kernaussagen)
- **`E`**: Radierer (strichweises Entfernen)

### Farben, Stärke, Rückgängig & Löschen
- **Farbdirektwahl (`1` – `6`) / Durchschalten (`X` · `⇧X`)**: Wechselt die Farbe sofort; waren Zeiger oder Radierer aktiv, springt MarkSketch automatisch auf den Stift, damit Sie ohne Umweg loszeichnen können.
- **Strichstärke (`[` / `]`)**: Passt die Breite stufenlos zwischen `2pt` und `12pt` an.
- **Rückgängig & Bereinigen**: `⌫` / `Z` / `⌘Z` rückgängig, `⇧Z` / `⇧⌘Z` wiederherstellen, `C` / `⇧⌫` aktuelle Folie leeren, `⇧C` / `⌘⌫` alle Folien-Annotationen leeren.

### Präsentationshilfen & intelligentes `ESC`
- **`G`**: Folienübersichts-Raster zum Direktsprung auf jede Folie
- **`N` & `T`**: Referentennotizen (`<!-- notes: ... -->`) und Vortragstimer
- **`B`**: Bildschirm abdunkeln (Fokus auf den Vortragenden)
- **`K` (Integrierter Tafelmodus · `v1.0.4`)**: Blendet mitten im Vortrag sofort eine **Tafel-, Whiteboard- oder Karopapier-Ansicht** mit mehreren Seiten (`◀ 1/N ▶`, `+ Seite`, `←`/`→` oder Wischen) direkt innerhalb der 16:9-Bühne ein. Dadurch werden **Tafelzeichnungen nahtlos in der MP4-Aufnahme (`R`) und bei 2x-PNG-Captures (`⌘S`) mitgeschnitten**; mit `K` oder `ESC` kehren Sie unmittelbar zur laufenden Folie zurück.
- **`F`**: Vollbild umschalten
- **`?`**: Tastaturkürzel-Übersicht einblenden
- **Kaskadierendes `ESC`**: Schließt zunächst offene Overlays (Notizen, Übersicht, Hilfe), setzt danach aktive Zeichenwerkzeuge auf den Zeiger zurück und beendet erst beim nächsten Druck die Präsentation.

---

## 3. 2x-PNG-Capture, 16:9-Folien-PDF & PowerPoint-Export (`.pptx`)

{% include manual_visual.html img="/assets/img/annotation/promo_annotation_pdf_pptx.jpg" caption="Ein Klick auf die PPTX-Schaltfläche im Präsentations-HUD erzeugt vollständig offline eine editierbare 16:9-PowerPoint-Datei mit Tabellen, Diagrammen und Referentennotizen." %}

### Hochauflösender Schnappschuss der aktuellen Folie (`⌘S`)
- Ein Druck auf `⌘S` während des Vortrags speichert die aktuelle Folie inklusive Live-Annotation als gestochen scharfes **2x-PNG**.

### PowerPoint-16:9-Export (`PPTX`-Button · `v1.1.1`)
- Ein Klick auf **`PPTX`** im oberen Präsentations-HUD (oder **Datei → Exportieren → PowerPoint 16:9-Folien (`.pptx`)**) generiert 100 % offline per nativer OpenXML-Engine eine sofort in PowerPoint, Keynote und Google Slides editierbare Datei.
- Tabellen, 8-farbige `>`-Zitate, Offline-Diagramme, `:::collapse`-Blöcke, lokale Bilder und Referentennotizen (`<!-- notes: ... -->`) bleiben vollständig erhalten.

### Mehrseitiges 16:9-Folien-PDF (ab Pro · im 30-Tage-Test enthalten)
- Über das Präsentations-HUD oder **Datei → Exportieren → 16:9-Folien-PDF** entsteht ein kompaktes Handout-PDF aller 16:9-Folien.

---

## 4. Folienweise MP4-Vorlesungsaufnahme, Teil-Neuaufnahme & Zusammenführung (`R` / `M` · Premium)

{% include manual_visual.html img="/assets/img/annotation/promo_rerecord_merge_workflow.jpg" caption="Nehmen Sie jede Folie als eigenen MP4-Clip auf, wiederholen Sie bei Versprechern gezielt nur diese eine Folie mit R und fügen Sie alles per M zu einem 1080p-HD-Vorlesungsvideo zusammen." %}

Bei einem Versprecher mitten in einer langen Aufnahme müssen Sie nie wieder ganz von vorn beginnen. MarkSketch nimmt **jede Folie als eigenständigen Clip** auf, erlaubt die **punktuelle Neuaufnahme einzelner Folien** und führt alle Clips automatisch zu einem nahtlosen MP4-Video zusammen.

### Saubere native 16:9-Aufnahme
- Drücken Sie während der Präsentation **`R`** (oder den Aufnahme-Button), um sofort zu starten.
- **Aufgezeichnet wird ausschließlich die reine 16:9-Bühne ohne HUD und Hinweise** — samt Live-Annotationen, Laserpointer, Scrollen, Pinch-Zoom und Mikrofonspur in H.264 / AAC (`.mp4`).
- **Automatisches Speichern beim Folienwechsel**: Sobald Sie zur nächsten Folie weiterblättern, wird der Clip der abgeschlossenen Folie automatisch gesichert.

### Audio-, Mikrofon- und Auflösungsoptionen
- **3 Audioquellen**: Nur Mikrofon / Mikrofon + Folien-Audio (z. B. YouTube-Ton) / Stummaufnahme
- **Mikrofonwahl**: Internes Mikrofon, USB-Kondensatormikrofon oder AirPods direkt im Studio auswählbar
- **Auflösung**: `1080p Full HD` oder `720p HD`

### Aufnahmestudio (`M`) — Prüfen, gezielt neu aufnehmen & zusammenführen
- Mit **`M`** öffnen Sie das Aufnahmestudio mit einer Übersicht aller Folien samt Aufnahmestatus und Clip-Länge.
- **Inline-Wiedergabe & Teil-Neuaufnahme**: Spielen Sie einzelne Clips direkt im Studio ab, nehmen Sie fehlerhafte Folien gezielt neu auf oder exportieren bzw. löschen Sie einzelne Segmente.
- **Automatische Einzel-MP4-Zusammenführung**: Verbindet alle fertigen Folien-Clips bild- und tonsynchron zu einem vollständigen Vorlesungsvideo.

### Automatische Ordnerstruktur & sitzungsübergreifende Speicherung
Alle Clips und das zusammengeführte Endergebnis landen automatisch im Ordner `videos/` neben Ihrem Markdown-Dokument. Selbst wenn Sie die App schließen und am nächsten Tag weiterarbeiten, stehen alle bisherigen Folien-Clips sofort wieder bereit.

```text
Mein_Vorlesungsordner/
├── woche01-architektur.md
├── woche01-architektur.mkink
└── videos/
    ├── woche01-architektur/
    │   ├── slide_001.mp4
    │   ├── slide_002.mp4
    │   └── slide_003.mp4
    └── woche01-architektur.mp4   ← Fertig zusammengeführtes Vorlesungsvideo
```

> Beim allerersten Aufnahmestart bittet das Betriebssystem um die Freigabe für **Bildschirmaufnahme (macOS)** und **Mikrofon**. Nach einmaliger Zustimmung startet jede weitere Aufnahme sofort.

---

[← Zurück: 6.3 Vorlesungs-Praxis & PDF-Export]({{ '/de/start/annotation/03-lecture-pdf.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 6.5 PDF-Viewer, `.pdf.mkink` & PDF-Präsentation →]({{ '/de/start/annotation/05-pdf-viewer-ink.html' | relative_url }})
