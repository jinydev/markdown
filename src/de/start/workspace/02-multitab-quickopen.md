---
layout: docs
title: "2.2 Multi-Tabs, Verlauf & Schnellöffnung (⌘P)"
section: "Arbeitsbereich & Dateiverwaltung"
version: MarkSketch v1.1.1
---

# 2.2 Multi-Tabs, Verlauf & Schnellöffnung (`⌘P`)

Selbst wenn Sie gleichzeitig an 5 oder 10 Dokumenten arbeiten, müssen Sie nicht ständig den Ordnerbaum durchsuchen. Mit Multi-Tabs, frei sortierbaren Reitern, dem Dateiverlauf und der ultraschnellen Fuzzy-Schnellöffnung wechseln Sie in Sekundenbruchteilen zwischen Dokumenten.

---

{% include manual_figure.html lang="de" key="quick_open" %}

## 1. Multi-Dokument-Tab-Leiste (`⌘T` · `+` · Drag-Reihenfolge · `⌘/Ctrl+←/→`)

{% include manual_visual.html img="/assets/img/features/strength_01_local_tabs.jpg" caption="Öffnen Sie mehrere .md-Dokumente parallel als Tabs, wechseln Sie per ⌘/Ctrl+←·→ und ordnen Sie die Reihenfolge frei per Drag-and-Drop an." %}

### Mehrere Dokumente parallel lesen und bearbeiten
- Halten Sie Referenzunterlagen im linken Tab und Ihren aktuellen Entwurf oder Ihre Vorlesungsnotizen im rechten Tab geöffnet, um per Mausklick oder Tastaturkürzel verzögerungsfrei hin- und herzuspringen.
- **Unabhängiger Tab-Zustand**: Jeder Tab speichert eigenständig seinen **Rückgängig-Verlauf (Undo-Stack), seine Scroll-Position, seine Cursorposition und seinen `.mkink`-Annotationsstatus**. Beim Zurückkehren arbeiten Sie exakt an der vorherigen Stelle weiter.

### Ein-Klick-Neudokument über `+` im Lesemodus & dauerhafte Tab-Leiste (`v1.0.4`)
- **Sofort neu schreiben trotz Schreibschutz**: Auch wenn das aktuelle Dokument schreibgeschützt geöffnet ist, erzeugt ein Klick oder Tipp auf **`+`** rechts in der Tab-Leiste sofort einen **leeren, entsperrten neuen Dokument-Tab** mit aktivem Editor-Fokus.
- **Dauerhafte Tab-Leiste auf iPhone & iPad**: Selbst wenn nur ein Dokument oder ein leerer Bildschirm geöffnet ist, bleibt die `+`-Schaltfläche in der oberen Tab-Leiste stets sichtbar, damit Sie jederzeit ohne Umweg über die Seitenleiste eine neue Notiz starten können.
- **Schutz ungespeicherter Entwürfe**: Beim Öffnen eines neuen Tabs bleiben ungespeicherte Änderungen bestehender Tabs sicher erhalten; beim Schließen (`⌘W` / `Ctrl+W`) warnt MarkSketch bei ungespeicherten Änderungen.

### Tab-Reihenfolge per Drag-and-Drop & Kontextmenü (`v1.0.4`)
- **iPad & iPhone**: Halten Sie einen Tab in der oberen Leiste **gedrückt und ziehen Sie ihn nach links oder rechts**, um die Reihenfolge live neu anzuordnen.
- **Windows (WinUI 3)**: Ziehen Sie Tabs per **Maus-Drag-and-Drop** an jede gewünschte Position (einschließlich ganz ans Ende) oder öffnen Sie per **Rechtsklick** das Kontextmenü (**Nach links verschieben · Nach rechts verschieben · Alle anderen Tabs schließen**). Bei vielen Tabs scrollt die Leiste automatisch zum aktiven Tab.
- **Android**: Ordnen Sie Tabs in der oberen Leiste bequem per Gedrückthalten und Ziehen oder über das Tab-Menü.

### Zentrale Tab-Kürzel, Tastatur-Scrolling & mobile Gesten (`v1.0.4`)
- **Neuen leeren Tab öffnen**: Schaltfläche **`+`** · `⌘T` (macOS & iPad mit externer Tastatur) · `Ctrl+T` (Windows)
- **Aktuellen Tab schließen**: `⌘W` (macOS & iPad) / `Ctrl+W` (Windows)
- **Schnell zum vorherigen / nächsten Tab wechseln (`v1.0.4`)**:
  - **macOS / iPad (externe Tastatur)**: **`⌘ + ←`** (vorheriger Tab) / **`⌘ + →`** (nächster Tab)
  - **Windows / Android (externe Tastatur & DeX)**: **`Ctrl + ←`** (vorheriger Tab) / **`Ctrl + →`** (nächster Tab)
  - **iPhone · iPad · Android (Touch)**: **Mit zwei Fingern nach links/rechts wischen** (links wischen → nächster Tab, rechts wischen → vorheriger Tab) — funktioniert in Vorschau und Code ohne Konflikt mit Pinch-Zoom, vertikalem Scrollen oder horizontalem Rand-Scrolling.
- **Dokument-Scrolling mit Hardware-Tastatur (`v1.0.4`)**:
  - **Schreibgeschützt & Annotationsmodus**: `↑` / `↓` / `←` / `→`, `PageUp` / `PageDown`, `Home` / `End`, `Space` / `Shift+Space` scrollen flüssig in Vorschau und Code *(das `Space+Ziehen`-Verschieben im macOS-Annotationsmodus bleibt erhalten)*.
  - **Während der Bearbeitung (Vorschau · Code · Split)**: **`Ctrl + ↑` / `↓`** (Windows & Android) bzw. **`⌘ + ↑` / `↓`** oder **`⌥⌘ + ↑` / `↓`** (macOS & iPad-Tastatur) scrollen das Dokument vertikal, ohne die aktuelle Schreibposition zu verlieren.
- **Aus dem Explorer öffnen**: Ein Klick auf eine `.md`-Datei im Explorer springt bei bereits geöffnetem Tab direkt dorthin und öffnet andernfalls einen neuen Tab.

---

## 2. Verlauf zuletzt geöffneter Dateien (`⌃⌘4`) & Anheften

Bei mehreren Arbeitsbereichen müssen Sie nie wieder überlegen, in welchem Ordner das Dokument von gestern Abend lag.

### Chronologische Liste vs. Gruppierung nach Ordnern
- Klicken Sie in der linken Mini-Leiste auf das **Verlaufssymbol (`⌃⌘4`)**, um zuletzt geöffnete Dokumente nach Aktualität sortiert zu sehen.
- Über den Umschalter oben wechseln Sie zwischen **chronologischer Ansicht** und **Gruppierung nach Arbeitsbereichsordnern**.

### Wichtige Dokumente ganz oben anheften (Pin)
- Heften Sie täglich genutzte Dateien wie `TODO.md`, Ihr Hauptskript oder Projekt-Indizes über das **Pin-Symbol** dauerhaft am oberen Rand der Liste an.
- Auch nach dem Umbenennen oder Verschieben eines Dokuments verfolgt der Verlauf automatisch den neuen Pfad.

---

## 3. Ultraschnelle Fuzzy-Schnellöffnung (`⌘P`)

Wenn Sie VS Code oder professionelle IDEs gewohnt sind, wird diese Funktion sofort Ihr Favorit: Öffnen Sie jedes Dokument in all Ihren Arbeitsbereichen in 0,1 Sekunden, ohne die Hände von der Tastatur zu nehmen.

### Treffsichere Fuzzy-Suche schon nach wenigen Zeichen
- Drücken Sie `⌘P` und tippen Sie beliebige Wortteile des Dateinamens ein — zum Beispiel `folien mp4` oder `04 aufnahme`, um `04-slides-mp4.md` ganz nach oben zu filtern.
- Wählen Sie mit `↑` / `↓` und öffnen Sie den Tab direkt per `Enter`.

### `#`-Überschriftensprung & `>`-Befehlspalette im selben Feld
Ein einziges Vorzeichen am Anfang der `⌘P`-Zeile schaltet den Modus um:
- **`#` eingeben (Gliederungssprung im aktuellen Dokument)**: Geben Sie nach `#` ein Stichwort ein, um in langen Dokumenten direkt zu einer bestimmten `H1–H6`-Überschrift zu springen.
- **`>` eingeben (Befehlspalette)**: Schaltet sofort in die **Befehlspalette (`⇧⌘K`)**, um Themes zu wechseln, die Folienpräsentation zu starten, Mermaid einzufügen oder Exporte auszulösen.

> **Empfohlene Gewohnheit**: Drücken Sie künftig zuerst **`⌘P`**, bevor Sie im Ordnerbaum blättern. Nach wenigen Tagen verdoppelt sich Ihr Navigationstempo spürbar.

---

[← Zurück: 2.1 Arbeitsbereiche & Datei-Explorer]({{ '/de/start/workspace/01-workspace-explorer.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 2.3 Cloud-Synchronisationsstrategien →]({{ '/de/start/workspace/03-cloud-sync.html' | relative_url }})
