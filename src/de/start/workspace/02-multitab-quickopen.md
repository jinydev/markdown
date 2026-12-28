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

<section class="ms-doc-section" markdown="1">
## 1. Multi-Dokument-Tab-Leiste (`⌘T` · `+` · Drag-Reihenfolge · `⌘/Ctrl+←/→`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_tab_reorder.jpg' | relative_url }}" alt="Ordnen Sie Tabs per Drag & Drop neu an, öffnen Sie mit + rechts selbst im Lesemodus sofort einen neuen Entwurf und wechseln Sie per ⌘/Ctrl+←/→ oder Zwei-Finger-Wisch." loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Ordnen Sie Tabs per Drag & Drop neu an, öffnen Sie mit + rechts selbst im Lesemodus sofort einen neuen Entwurf und wechseln Sie per ⌘/Ctrl+←/→ oder Zwei-Finger-Wisch.

</div>

<article class="ms-doc-article" markdown="1">
### Mehrere Dokumente parallel lesen und bearbeiten

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_01_local_tabs.jpg' | relative_url }}" alt="Jeder Tab merkt sich eigenständig Undo-Verlauf, Scrollposition, Cursor und .mkink-Ebene." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Jeder Tab merkt sich eigenständig Undo-Verlauf, Scrollposition, Cursor und .mkink-Ebene.

- Halten Sie Referenzunterlagen im linken Tab und Ihren aktuellen Entwurf oder Ihre Vorlesungsnotizen im rechten Tab geöffnet, um per Mausklick oder Tastaturkürzel verzögerungsfrei hin- und herzuspringen.
- **Unabhängiger Tab-Zustand**: Jeder Tab speichert eigenständig seinen **Rückgängig-Verlauf (Undo-Stack), seine Scroll-Position, seine Cursorposition und seinen `.mkink`-Annotationsstatus**. Beim Zurückkehren arbeiten Sie exakt an der vorherigen Stelle weiter.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Ein-Klick-Neudokument über `+` im Lesemodus & dauerhafte Tab-Leiste (`v1.0.4`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_plus_unlock.jpg' | relative_url }}" alt="Selbst im Schreibschutz öffnet ein Klick auf + sofort einen neuen, entsperrten Entwurfs-Tab." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Selbst im Schreibschutz öffnet ein Klick auf + sofort einen neuen, entsperrten Entwurfs-Tab.

- **Sofort neu schreiben trotz Schreibschutz**: Auch wenn das aktuelle Dokument schreibgeschützt geöffnet ist, erzeugt ein Klick oder Tipp auf **`+`** rechts in der Tab-Leiste sofort einen **leeren, entsperrten neuen Dokument-Tab** mit aktivem Editor-Fokus.
- **Dauerhafte Tab-Leiste auf iPhone & iPad**: Selbst wenn nur ein Dokument oder ein leerer Bildschirm geöffnet ist, bleibt die `+`-Schaltfläche in der oberen Tab-Leiste stets sichtbar, damit Sie jederzeit ohne Umweg über die Seitenleiste eine neue Notiz starten können.
- **Schutz ungespeicherter Entwürfe**: Beim Öffnen eines neuen Tabs bleiben ungespeicherte Änderungen bestehender Tabs sicher erhalten; beim Schließen (`⌘W` / `Ctrl+W`) warnt MarkSketch bei ungespeicherten Änderungen.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Tab-Reihenfolge per Drag-and-Drop & Kontextmenü (`v1.0.4`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_context_menu.jpg' | relative_url }}" alt="Sortieren Sie Tabs per Drag & Drop oder per Rechtsklick (Nach links/rechts, Andere schließen)." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Sortieren Sie Tabs per Drag & Drop oder per Rechtsklick (Nach links/rechts, Andere schließen).

- **iPad & iPhone**: Halten Sie einen Tab in der oberen Leiste **gedrückt und ziehen Sie ihn nach links oder rechts**, um die Reihenfolge live neu anzuordnen.
- **Windows (WinUI 3)**: Ziehen Sie Tabs per **Maus-Drag-and-Drop** an jede gewünschte Position (einschließlich ganz ans Ende) oder öffnen Sie per **Rechtsklick** das Kontextmenü (**Nach links verschieben · Nach rechts verschieben · Alle anderen Tabs schließen**). Bei vielen Tabs scrollt die Leiste automatisch zum aktiven Tab.
- **Android**: Ordnen Sie Tabs in der oberen Leiste bequem per Gedrückthalten und Ziehen oder über das Tab-Menü.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Tabs per Kurzbefehl öffnen, schließen & wechseln (`v1.0.4`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_shortcuts.jpg' | relative_url }}" alt="Öffnen, schließen und wechseln Sie Tabs blitzschnell direkt über die Tastatur ohne Griff zur Maus." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Öffnen, schließen und wechseln Sie Tabs blitzschnell direkt über die Tastatur ohne Griff zur Maus.

- **Neuen leeren Tab öffnen**: Schaltfläche **`+`** · `⌘T` (macOS & iPad-Tastatur) · `Ctrl+T` (Windows)
- **Aktuellen Tab schließen**: `⌘W` (macOS & iPad) / `Ctrl+W` (Windows)
- **Vorheriger / nächster Tab**: **`⌘ + ← / →`** unter macOS & iPad-Tastatur, **`Ctrl + ← / →`** unter Windows, Android-Tastatur & DeX
- **Explorer-Synchronisation**: Ein Klick auf eine `.md`-Datei springt bei bereits geöffnetem Tab direkt dorthin oder öffnet sie sonst in einem neuen Tab.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Zwei-Finger-Wischgeste für mobile Tabs (`v1.0.4`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_two_finger_swipe.jpg' | relative_url }}" alt="Wischen Sie auf iPhone, iPad und Android mit zwei Fingern horizontal, um flüssig zwischen offenen Tabs zu wechseln." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Wischen Sie auf iPhone, iPad und Android mit zwei Fingern horizontal, um flüssig zwischen offenen Tabs zu wechseln.

- **Intuitive Richtung**: Mit zwei Fingern **nach links wischen → nächster Tab**, **nach rechts wischen → vorheriger Tab**.
- **Konfliktfreie Erkennung**: Funktioniert in Vorschau und Code ohne Störung von Pinch-Zoom, vertikalem Scrollen oder horizontalem Rand-Scrolling.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Dokument-Scrolling mit Hardware-Tastatur (`v1.0.4`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_kbd_scroll.jpg' | relative_url }}" alt="Scrollen Sie lange Dokumente per Tastatur im Lese-, Annotations- und Bearbeitungsmodus ohne Cursorverlust." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Scrollen Sie lange Dokumente per Tastatur im Lese-, Annotations- und Bearbeitungsmodus ohne Cursorverlust.

- **Schreibgeschützt & Annotationsmodus**: `↑`/`↓`/`←`/`→`, `PageUp`/`PageDown`, `Home`/`End` und `Space`/`Shift+Space` scrollen flüssig in Vorschau und Code *(das `Space+Ziehen`-Verschieben auf macOS bleibt erhalten)*.
- **Während der Bearbeitung (Vorschau · Code · Split)**: **`Ctrl + ↑ / ↓`** (Windows & Android) bzw. **`⌘ + ↑ / ↓`** · **`⌥⌘ + ↑ / ↓`** (macOS & iPad-Tastatur) scrollen vertikal, ohne Ihre Schreibposition zu verlieren.

</div>
</div>
</article>

</section>

<section class="ms-doc-section" markdown="1">
## 2. Verlauf zuletzt geöffneter Dateien (`⌃⌘4`) & Anheften

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_recent_pin.jpg' | relative_url }}" alt="Wechseln Sie im Verlauf (⌃⌘4) zwischen Zeit- und Ordneransicht und pinnen Sie wichtige Dokumente dauerhaft ganz oben an." loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Wechseln Sie im Verlauf (⌃⌘4) zwischen Zeit- und Ordneransicht und pinnen Sie wichtige Dokumente dauerhaft ganz oben an.

Bei mehreren Arbeitsbereichen müssen Sie nie wieder überlegen, in welchem Ordner das Dokument von gestern Abend lag.

</div>

<article class="ms-doc-article" markdown="1">
### Chronologische Liste vs. Gruppierung nach Ordnern

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_recent_view_toggle.jpg' | relative_url }}" alt="Wechseln Sie mit einem Klick zwischen chronologischer Zeitliste und Ordner-Gruppierung." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Wechseln Sie mit einem Klick zwischen chronologischer Zeitliste und Ordner-Gruppierung.

- Klicken Sie in der linken Mini-Leiste auf das **Verlaufssymbol (`⌃⌘4`)**, um zuletzt geöffnete Dokumente nach Aktualität sortiert zu sehen.
- Über den Umschalter oben wechseln Sie zwischen **chronologischer Ansicht** und **Gruppierung nach Arbeitsbereichsordnern**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Wichtige Dokumente ganz oben anheften (Pin)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_recent_pin.jpg' | relative_url }}" alt="Heften Sie wichtige Dokumente per Pin-Symbol dauerhaft ganz oben in der Verlaufsliste an." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Heften Sie wichtige Dokumente per Pin-Symbol dauerhaft ganz oben in der Verlaufsliste an.

- Heften Sie täglich genutzte Dateien wie `TODO.md`, Ihr Hauptskript oder Projekt-Indizes über das **Pin-Symbol** dauerhaft am oberen Rand der Liste an.
- Auch nach dem Umbenennen oder Verschieben eines Dokuments verfolgt der Verlauf automatisch den neuen Pfad.

</div>
</div>
</article>

</section>

<section class="ms-doc-section" markdown="1">
## 3. Ultraschnelle Fuzzy-Schnellöffnung (`⌘P`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_quickopen_modes.jpg' | relative_url }}" alt="Ein einziges ⌘P-Suchfeld vereint 3 Sofortmodi: unscharfe Dateisuche, # Überschriften-Sprung und > Befehlspalette." loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Ein einziges ⌘P-Suchfeld vereint 3 Sofortmodi: unscharfe Dateisuche, # Überschriften-Sprung und > Befehlspalette.

Wenn Sie VS Code oder professionelle IDEs gewohnt sind, wird diese Funktion sofort Ihr Favorit: Öffnen Sie jedes Dokument in all Ihren Arbeitsbereichen in 0,1 Sekunden, ohne die Hände von der Tastatur zu nehmen.

</div>

<article class="ms-doc-article" markdown="1">
### Treffsichere Fuzzy-Suche schon nach wenigen Zeichen

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_quickopen_modes.jpg' | relative_url }}" alt="Drücken Sie ⌘P und tippen Sie einzelne Wortteile für sekundenschnelle Fuzzy-Dateisuche." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Drücken Sie ⌘P und tippen Sie einzelne Wortteile für sekundenschnelle Fuzzy-Dateisuche.

- Drücken Sie `⌘P` und tippen Sie beliebige Wortteile des Dateinamens ein — zum Beispiel `folien mp4` oder `04 aufnahme`, um `04-slides-mp4.md` ganz nach oben zu filtern.
- Wählen Sie mit `↑` / `↓` und öffnen Sie den Tab direkt per `Enter`.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### `#`-Überschriftensprung & `>`-Befehlspalette im selben Feld

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_shortcuts_hero.jpg' | relative_url }}" alt="Tippen Sie # in ⌘P für Überschriften-Sprung oder > für die vollständige Befehlspalette." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Tippen Sie # in ⌘P für Überschriften-Sprung oder > für die vollständige Befehlspalette.

Ein einziges Vorzeichen am Anfang der `⌘P`-Zeile schaltet den Modus um:
- **`#` eingeben (Gliederungssprung im aktuellen Dokument)**: Geben Sie nach `#` ein Stichwort ein, um in langen Dokumenten direkt zu einer bestimmten `H1–H6`-Überschrift zu springen.
- **`>` eingeben (Befehlspalette)**: Schaltet sofort in die **Befehlspalette (`⇧⌘K`)**, um Themes zu wechseln, die Folienpräsentation zu starten, Mermaid einzufügen oder Exporte auszulösen.

> **Empfohlene Gewohnheit**: Drücken Sie künftig zuerst **`⌘P`**, bevor Sie im Ordnerbaum blättern. Nach wenigen Tagen verdoppelt sich Ihr Navigationstempo spürbar.

</div>
</div>
</article>

</section>

---

[← Zurück: 2.1 Arbeitsbereiche & Datei-Explorer]({{ '/de/start/workspace/01-workspace-explorer.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 2.3 Cloud-Synchronisationsstrategien →]({{ '/de/start/workspace/03-cloud-sync.html' | relative_url }})
