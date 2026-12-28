---
layout: docs
title: "6.3 Vorlesungs-Praxis & annotierter PDF-Export"
section: "Benutzerhandbuch"
version: MarkSketch v1.1.1
---

# 6.3 Vorlesungs- & Präsentationspraxis sowie annotierter PDF-Export

{% include manual_figure.html lang="de" key="annotation" %}

## 1. Bewährter Live-Vorlesungs-Workflow auf Desktop & Tablet

### Desktop (macOS & Windows)
1. **Seitenleiste ausblenden (`⌥⌘S` / Explorer-Schalter)**: Geben Sie dem Dokument die gesamte Bildschirmbreite für eine ruhige, klare Darstellung.
2. **Lesbare Zoomstufe einstellen (`⌘+` / Zoom `+`)**: Vergrößern Sie die Darstellung passend zu Beamer, Bildschirmfreigabe oder Aufnahme auf 110–130 %.
3. **Live über Code und Formeln annotieren (`⌥⌘D` / `Ctrl+D`)**:
   - Markieren Sie Kernaussagen mit dem **Textmarker** und erläutern Sie Programmabläufe oder Architekturen mit **Pfeilen und Rahmen**.
   - Beim Weiterscrollen bleiben alle Annotationen präzise an den jeweiligen Absätzen haften.
4. **Nachbereitungs-PDF sofort verteilen**: Exportieren Sie unmittelbar nach der Veranstaltung das Dokument mit aktivierter Annotationsebene als PDF — Ihr fertiges Vorlesungsskript mit Tafelnotizen.

### Tablet-Unterricht mit Stift (iPad Apple Pencil · Galaxy Tab S-Pen · Surface Pen)
- Verbinden Sie Ihr Tablet mit Beamer, Zoom oder Screen-Mirroring, lassen Sie den **Schreibschutz** aktiv und schalten Sie die Stift-Annotation ein: Dank Handballenerkennung schreiben Sie flüssig ohne Fehleingaben.
- Anschließend teilen Sie das PDF direkt über das System-Teilen-Menü oder exportieren es nach Cloud-Sync am Desktop.

---

## 2. PDF mit Annotationen vs. sauberes Original-PDF

{% include manual_visual.html img="/assets/img/features/man_mkink_sidecar.jpg" caption="Exportieren Sie nach dem Unterricht mit einem Klick sowohl ein kommentiertes PDF zum Nacharbeiten als auch ein makelloses Original-PDF ohne Handschrift." %}

Der **Dokument-PDF-Export (`⇧⌘P`)** übernimmt exakt den aktuellen Sichtbarkeitszustand der **Annotationsebene (`⌥⌘H`)**:

### Kommentiertes PDF für Studierende & Teilnehmer
- Lassen Sie die Annotationsebene **eingeschaltet (`⌥⌘H` / Augen-Symbol aktiv)** und starten Sie den PDF-Export (`⇧⌘P`), sodass sämtliche Markierungen, Pfeile und Notizen mitgedruckt werden.

### Sauberes Original-PDF ohne Handschrift
- Blenden Sie die Annotationsebene **vorübergehend aus (`⌥⌘H` / Augen-Symbol inaktiv)** und exportieren Sie das PDF: Ihre `.mkink`-Daten bleiben vollständig erhalten, das erzeugte PDF enthält jedoch ausschließlich den reinen Dokumenttext.

- **Tipp für druckfreundlichen hellen Hintergrund**: Wenn Sie im Dunkelmodus (`Midnight Dark`) vorgetragen haben, schalten Sie direkt vor dem Export unten in der Statusleiste auf **`Paper Light`** oder **`GitHub Clean`** um, damit das PDF mit sauberem weißem Papierhintergrund ausgegeben wird.
- Alle Exportdetails finden Sie in Kapitel [5.1 7 Dokument-Exportformate]({{ '/de/start/export/01-export-formats.html' | relative_url }}).

---

## 3. Code-Reviews & technische Meetings im Team

- **Markdown2-Spalten + Annotation**: Stellen Sie links den bisherigen Code oder einen Screenshot und rechts die überarbeitete Version per `:::columns{divider}` nebeneinander und kennzeichnen Sie die Änderungen live mit Pfeilen und Rechtecken.
- **Keine Nachbearbeitung der Quelldatei**: Da sämtliche Meeting-Markierungen ausschließlich in `.mkink` landen, bleibt die eigentliche `.md`-Spezifikation absolut sauber.

---

[← Zurück: 6.2 Scroll-Sync & `.mkink`-Speicherung]({{ '/de/start/annotation/02-scroll-mkink.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 6.4 16:9-Folienpräsentation & MP4-Studio →]({{ '/de/start/annotation/04-slides-mp4.html' | relative_url }})
