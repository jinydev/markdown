---
layout: docs
title: "6.5 PDF-Viewer, .pdf.mkink-Annotation & 16:9-PDF-Präsentation"
section: "Benutzerhandbuch"
version: MarkSketch v1.1.1
---

# 6.5 Schreibgeschützter PDF-Viewer, `.pdf.mkink`-Annotation & 16:9-PDF-Präsentation (`v1.1.0`)

Seit MarkSketch **v1.1.0** (auf allen vier Plattformfamilien: macOS, Windows, iPadOS/iOS und Android) öffnen Sie **Fachartikel, Lehrbücher und Präsentations-PDFs** in Ihren Projektordnern direkt in der App — inklusive **zerstörungsfreier, mehrseitiger `.pdf.mkink`-Annotationen** und **16:9-PDF-Präsentationsmodus**, ohne das Programm wechseln zu müssen.

> **Designprinzip (Schreibgeschützt & Originalschutz)**: MarkSketch ist ein Markdown-Studio. Deshalb bietet die App bewusst keine destruktive PDF-Bearbeitung (wie Textlöschen oder Seiten-Umbau), sondern **schützt jede originale `.pdf`-Datei streng schreibgeschützt**. Sämtliche Unterstreichungen, Markierungen und Notizen landen als Vektordaten in einer eigenen Sidecar-Datei (`.pdf.mkink`).

---

## 1. PDF-Dateien öffnen & schreibgeschützter Viewer

### Vier Wege zum Öffnen einer PDF-Datei
1. **Arbeitsbereich-Explorer**: Klicken Sie links im Dateibaum auf eine `.pdf`-Datei (mit rotem PDF-Symbol).
2. **Relative Links in Markdown-Dokumenten**: Klicken Sie in Ihren Notizen auf Links wie `[Forschungsartikel](./papers/paper01.pdf)`.
3. **Öffnen-Kürzel (`⌘O` / `Ctrl+O`)**: Wählen Sie eine `.pdf`-Datei im Dateidialog.
4. **Betriebssystem-Dateimanager**: Öffnen Sie PDFs über macOS Finder, Windows-Explorer, iOS/iPadOS Dateien oder Android-Dateimanager mit MarkSketch *(beim direkten Öffnen einer einzelnen PDF auf dem Desktop schlägt MarkSketch einmalig vor, den zugehörigen Ordner als Arbeitsbereich zu registrieren)*.

### PDF-Kontrollleiste (Echtzeit-Unterstützung in 8 Sprachen)
- **Schreibschutz-Badge (`Schreibgeschützt`)**: In PDF-Tabs werden Markdown-Formatierungsleiste sowie `Code`-/`Split`-Ansicht automatisch ausgeblendet.
- **Seitennavigation (`◀ Aktuell / Gesamt ▶`)**: Fließendes Scrollen oder direkter Sprung per Schaltfläche.
- **Inhaltsverzeichnis (`Gliederung` · macOS · iPad/iPhone · Android)**: Öffnet eingebettete PDF-Lesezeichen als Popover für direkte Kapitelsprünge.
- **Volltextsuche (`⌘F` · macOS · iPad/iPhone)**: Durchsucht den PDF-Text und springt sofort zur Trefferstelle.
- **Zoom-Steuerung (`-` · `%` · `+` · `Anpassen`)**: Präzises Vergrößern/Verkleinern und Anpassen an die Fensterbreite.
- **Annotierte PDF-Kopie exportieren (`⇪`)**: Speichert eine separate Kopie (`<Dateiname>_annotated.pdf`) samt eingebrannten `.pdf.mkink`-Annotationen, ohne das Original anzutasten.
- **In externer App öffnen (`↗`)**: Übergibt die Datei bei Bedarf sofort an den System-PDF-Viewer (Vorschau, Edge, Acrobat usw.).

---

## 2. Zerstörungsfreie mehrseitige `.pdf.mkink`-Annotationen (v2)

{% include manual_visual.html img="/assets/img/features/man_mkink_sidecar.jpg" caption="Das Original-PDF bleibt unversehrt — seitenbezogene Vektor-Annotationen werden in einer .pdf.mkink-Sidecar-Datei gespeichert und auf allen Plattformen exakt synchron angezeigt." %}

Während Markdown-Dokumente eine durchgehende Seite bilden und `<Dateiname>.mkink` (v1) nutzen, bestehen PDFs aus mehreren Seiten und können im selben Ordner denselben Basisnamen wie eine `.md`-Datei tragen. Das **`.pdf.mkink`-v2-Format** trennt beide sauber und konfliktfrei:

```text
Forschungsseminar/
├── 01_Paper_Zusammenfassung.md         ← Markdown-Notizen
├── 01_Paper_Zusammenfassung.mkink      ← Markdown-Annotationen (v1)
├── 01_Paper_Zusammenfassung.pdf        ← Original-PDF (wird niemals verändert)
└── 01_Paper_Zusammenfassung.pdf.mkink  ← Mehrseitige PDF-Annotationen (v2 · konfliktfrei)
```

### Zentrale Eigenschaften von `.pdf.mkink` v2
- **Seitenbezogene normalisierte Koordinaten (`0.0 – 1.0`)**: Jeder Vektorstrich wird je Seite (`"0"`, `"1"`, `"2"` ...) proportional zur Seitenfläche abgelegt. Unabhängig von Display-Auflösung, Zoomstufe oder Plattformwechsel zwischen **macOS, Windows, iPad, iPhone und Android sitzen Unterstreichungen und Markierungen auf den Pixel genau**.
- **Nur-Stift-Modus & alle 8 Vektorwerkzeuge**: Unterstützt iPad **Apple Pencil**, Galaxy Tab **S-Pen** und Windows **Surface Pen** sowie die komplette Werkzeugleiste (Stift, Multiply-Textmarker, Linie, Pfeil, Rechteck, Ellipse, Textnotiz, Radierer, `Shift`-Einrasten, Rückgängig/Wiederherstellen/Leeren).
- **Automatisches Speichern & Dateiverwaltung**: Änderungen landen sofort in `.pdf.mkink`. Beim Umbenennen, Verschieben oder Löschen im Arbeitsbereich folgt `.pdf.mkink` automatisch; leere Dateien werden selbstständig aufgeräumt.

---

## 3. 16:9-PDF-Präsentationsmodus (`⌥⌘P` / `Präsentieren`)

{% include manual_visual.html img="/assets/img/annotation/promo_annotation_pdf_pptx.jpg" caption="Im PDF-Präsentationsmodus werden Hochformat-Seiten automatisch gestochen scharf auf volle Breite vergrößert — inklusive flüssigem Scrollen und Live-Annotation." %}

Für Paper-Seminare, Lehrbuch-Vorlesungen und Folien-PDFs steht Ihnen dasselbe **16:9-Präsentationsstudio** wie für Markdown zur Verfügung:

### 1 Seite = 1 Folie & intelligentes Breiten-Zoom-Scrolling
- **Hochformat-Dokumente (A4-Paper · zweispaltige Fachartikel · Skripte)**: Werden in der 16:9-Ansicht automatisch **auf 100 % Seitenbreite vergrößert**, damit selbst kleiner Text perfekt lesbar bleibt, und lassen sich per Trackpad, Mausrad oder `↑`/`↓` **sanft vertikal durchscrollen**.
- **Querformat-Folien-PDFs (16:9-Decks)**: Füllen die Bühne zentriert und randgenau aus.
- **Vorbereitete `.pdf.mkink`-Notizen + Live-Ebene**: Vorab erstellte `.pdf.mkink`-Markierungen scrollen als Hintergrundebene mit, während spontane Laserpointer-, Stift-, Marker- und Pfeil-Zeichnungen während des Vortrags 1:1 mitbewegt werden.
- **Gemeinsame Studio-Werkzeuge**:
  - **`←` / `→` · `Space`**: Vorherige/nächste Seite (startet direkt auf der gerade gelesenen PDF-Seite)
  - **`G`**: Miniaturansichts-Raster aller PDF-Seiten für sofortige Sprünge
  - **`K`**: Eigenständiger **Tafel-, Whiteboard- & Karopapier-Modus**
  - **`R` / `M` (macOS)**: Zeichnet den gesamten PDF-Vortrag samt Scrollen, Live-Annotationen und Tafel als **1080p/4K-MP4-Vorlesungsvideo** auf und führt die Clips zusammen

---

[← Zurück: 6.4 16:9-Folienpräsentation & MP4-Studio]({{ '/de/start/annotation/04-slides-mp4.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 7.1 Git-Repository initialisieren, Diff & Staging →]({{ '/de/start/git/01-init-diff-staging.html' | relative_url }})
