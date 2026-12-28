---
layout: docs
title: "6.1 Annotationsstart, 8 Vektorwerkzeuge & Stift-/Touch-Eingabe"
section: "Benutzerhandbuch"
version: MarkSketch v1.1.1
---

# 6.1 Annotationsstart & 8 Vektorwerkzeuge

{% include manual_figure.html lang="de" key="annotation" %}

## 1. Annotationsmodus ein- und ausschalten (`⌥⌘D` / `Ctrl+D` / Stift-Symbol)
- **macOS**: Stift-Symbol rechts in der Formatierungsleiste oder Kürzel **`⌥⌘D`**
- **Windows**: Stift-Symbol rechts in der Formatierungsleiste oder Kürzel **`Ctrl+D`**
- **iPad · iPhone · Android**: **Stift-Symbol** in der oberen Editor-Leiste (mit externer Tastatur `Ctrl+D` / `⌥⌘D`)
- Wenn Sie den Annotationsmodus aus dem reinen Code-Modus heraus aktivieren, wechselt MarkSketch **automatisch in die Vorschau**, sodass Sie ohne Wartezeit sofort schreiben und zeichnen können.

---

## 2. Stift-, Touch-Eingabe & Handballenerkennung nach Plattform

{% include manual_visual.html img="/assets/img/annotation/promo_8tools_palm_rejection.jpg" caption="Hardware-Handballenerkennung für Apple Pencil, Surface Pen und S-Pen kombiniert mit 8 präzisen Vektorwerkzeugen für entspanntes Schreiben auf dem Display." %}

- **iPad (Apple Pencil)**: Aktivieren Sie in der Annotationsleiste **Nur Apple Pencil**, damit Ihre aufgelegte Handfläche ignoriert wird (Handballenerkennung), Sie mit dem Finger entspannt scrollen und ausschließlich mit dem Stift zeichnen.
- **iPhone (Touch-Optimierung)**: **1 Finger zeichnet sofort, 2 Finger scrollen das Dokument**; versehentliche Zurück-Wischgesten werden während des Zeichnens automatisch unterbunden. Zum einhändigen Scrollen nutzen Sie den **`Verschieben`-Umschalter**.
- **Android (S-Pen & Touch)**: In den Einstellungen lässt sich die **S-Pen- / Stylus-Handballenerkennung** aktivieren (optimiert für Galaxy Note & Galaxy Tab). Bei regulärem Touch gelten 1-Finger-Zeichnen, 2-Finger-Scrollen und der **`Scrollen`-Schalter**.
- **Windows (Surface Pen & Maus)**: Aktivieren Sie in den Einstellungen **Nur Stylus-Annotation** für Touch-Handballenerkennung; über den **`Scrollen`-Schalter** in der Leiste wechseln Sie jederzeit zurück zum Scrollen mit Maus oder Finger.

---

## 3. Die 8 präzisen Vektor-Annotationswerkzeuge

Jeder Strich wird als **hochaufgelöste Vektorgrafik im Dokumentkoordinatensystem (`.mkink`)** gespeichert und bleibt selbst auf 4K-Monitoren, beim starken Hineinzoomen und im PDF-Druck gestochen scharf (macOS, Windows, iPad und iPhone unterstützen alle 8 Werkzeuge, Android 6 Werkzeuge).

### Freihand & Hervorhebung
- **Stift (Pen)**: Freihandnotizen, Rechenwege, Unterstreichungen und Einkreisungen
- **Textmarker (Highlighter)**: Halbtransparente Markierung, die wichtige Sätze oder Code-Zeilen hervorhebt, ohne den Text zu verdecken

### Formen & Zeigewerkzeuge
- **Linie (Line)**: Exakte Unterstreichungen, Trennlinien und Achsen
- **Pfeil (Arrow)**: Code-Abläufe, Datenpipelines und Zusammenhänge klar zeigen
- **Rechteck (Rectangle)**: Code-Blöcke, Kernformeln und UI-Bereiche einrahmen
- **Kreis / Ellipse (Ellipse)**: Schlüsselbegriffe, Variablennamen und Diagrammpunkte betonen

### Textnotiz & Korrektur
- **Textnotiz (Text)**: An beliebiger Stelle klicken und saubere Erläuterungen per Tastatur tippen
- **Vektor-Radierer (Eraser)**: Entfernt berührte Striche oder Formen sauber objektweise

---

## 4. Tipps für präzises Zeichnen

- **`Shift`-Einrasten für Winkel & Proportionen**:
  - Halten Sie beim Zeichnen von **Linien oder Pfeilen** `Shift` gedrückt, rasten diese exakt bei 0°, 45° und 90° ein.
  - Bei **Rechtecken und Ellipsen** erzeugt `Shift` perfekte Quadrate und Kreise.
- **6-Farben-Palette & 4 Strichstärken**: Rot, Blau, Grün, Orange, Violett und Schwarz sowie 4 Linienstärken sind per Klick sofort umschaltbar.
- **Eigenes Rückgängig für Annotationen (`⌘Z` / `⇧⌘Z`)**: Solange der Annotationsmodus aktiv ist, beziehen sich `⌘Z` und `⇧⌘Z` automatisch auf **einzelne Annotationsstriche**; nach dem Beenden gelten sie wieder für den Dokumenttext.
- **Alles löschen**: Über die Schaltfläche zum Leeren in der Werkzeugleiste entfernen Sie auf Wunsch alle Annotationen des aktuellen Dokuments in einem Schritt.

---

## 5. Eigenständige Tafel-, Whiteboard- & Karopapier-Ansicht (`v1.0.4`)

Zusätzlich zur direkten Annotation über dem Dokument (`.mkink`) können Sie jederzeit eine **eigenständige Tafelansicht** für ausführliche Herleitungen, Formeln oder Architekturskizzen öffnen:

- **Öffnen**:
  - **Windows / macOS**: Schaltfläche **Tafel** in der oberen Formatierungsleiste, Befehlspalette oder Tastaturkürzel (**macOS `⌥⌘B`**, **Android-Tastatur `Ctrl+Alt+B`**).
  - **iPad · iPhone · Android**: Schaltfläche **`Tafel`** in der oberen Leiste, im Mehr-Menü oder in der Annotationsleiste.
- **3 Hintergründe & mehrere Seiten**:
  - Wechseln Sie per Klick zwischen **Tafel (Tiefgrün)**, **Whiteboard** und **Karopapier (Raster)** — Standard-Kreide- und Markerfarben passen sich automatisch an.
  - Mit **`◀ 1 / N ▶`** und **`+ Seite`** legen Sie beliebig viele Tafelseiten an; beim Schließen und erneuten Öffnen bleiben die Seiten der laufenden Sitzung erhalten.
- **7 Werkzeuge & direkter PNG-Import ins Dokument**:
  - Stift, Textmarker, Linie, Pfeil, Rechteck, Ellipse und Radierer, 6 Farben, Stärkenwahl, Rückgängig/Wiederherstellen sowie **Nur Apple Pencil** (iPad) und **Nur S-Pen inkl. Seitentasten-Radierer** (Galaxy Tab).
  - Ein Klick auf **`In Dokument einfügen`** speichert die aktuelle Tafel hochauflösend unter `./img/chalkboard_YYYYMMDD_HHmmss.png` und bindet sie sofort als `![Tafelbild](./img/...)` in Ihr Markdown-Dokument ein.

---

[← Zurück: 5.1 7 Exportformate]({{ '/de/start/export/01-export-formats.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 6.2 Scroll-Sync & `.mkink`-Speicherung →]({{ '/de/start/annotation/02-scroll-mkink.html' | relative_url }})
