---
layout: docs
title: "3.2 Speichern, Auto-Save, Schreibschutz & Neu laden"
section: "Benutzerhandbuch"
version: MarkSketch v1.1.1
---

# 3.2 Speichern, Auto-Save, Schreibschutz & Neu laden (`⇧⌘R`)

MarkSketch speichert jedes Dokument als **reine `.md`-Datei** direkt in Ihrem lokalen Ordner oder Cloud-Synchronisationsordner. Da es keine versteckte Datenbank gibt, stehen Änderungen unmittelbar nach dem Speichern in VS Code, Cursor, Git, iCloud und OneDrive bereit.

---

{% include manual_figure.html lang="de" key="settings" %}

<section class="ms-doc-section" markdown="1">
## 1. Standardmäßiger Schreibschutz (Lesemodus)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="1. Standardmäßiger Schreibschutz (Lesemodus)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Der standardmäßige Schreibschutz verhindert versehentliche Änderungen beim Lesen, und die automatische Nummerierung beim ersten Speichern (v1.1.1) schützt vor dem Überschreiben vorhandener Dateien.

Wer Dokumente liest, auf dem Tablet scrollt oder vorträgt, kennt das Problem versehentlich gelöschter Zeichen oder ungewollt aufpoppender Bildschirmtastaturen. Der Schreibschutz schließt diese Fehlerquelle aus.

</div>

<article class="ms-doc-article" markdown="1">
### Sicher lesen, mit einem Klick bearbeiten

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="Sicher lesen, mit einem Klick bearbeiten" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Standard beim Öffnen (`Schreibgeschützt`)**: Bestehende Dokumente öffnen geschützt, sodass Sie sorglos scrollen, suchen, Gliederungspunkte anspringen und präsentieren können.
- **Sofort entsperren (`Bearbeitung aktiv`)**: Klicken Sie auf den **Sperr-Schalter** in der Statusleiste, das **Schloss-Symbol** oben/links oder drücken Sie **`Ctrl+L`** (Windows & Android-Tastatur), um sofort in den Bearbeitungsmodus zu wechseln.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Automatisches Speichern beim erneuten Sperren**: Wenn Sie den Schreibschutz nach dem Bearbeiten wieder aktivieren, werden noch nicht gespeicherte Änderungen automatisch auf die Festplatte geschrieben.
- *(Neu über `+` oder Links-Wischen angelegte Dokumente starten direkt entsperrt, damit Sie ohne Umweg loslegen können.)*

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Inline-Umbenennung, manuelles Speichern & Auto-Save

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_editing_focus.jpg' | relative_url }}" alt="2. Inline-Umbenennung, manuelles Speichern & Auto-Save" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Inline-Umbenennung in der Titelleiste (`.md`-Schutz · `v1.1.1`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_context_menu.jpg' | relative_url }}" alt="Inline-Umbenennung in der Titelleiste (.md-Schutz · v1.1.1)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Klicken Sie auf dem Desktop oben links auf das **Dateinamen-Badge**, um das Dokument direkt ohne separaten Dialog umzubenennen.
- Bei `.md`-Dateien wird die Endung im Eingabefeld automatisch ausgeblendet und beim Bestätigen wieder ergänzt, damit sie nicht versehentlich gelöscht wird.
- Eine zugehörige **`.mkink`-Annotationsdatei** im selben Ordner wird automatisch mit umbenannt.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Automatische Nummerierung bei Namenskollisionen — Überschreibschutz (`v1.1.1`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_plus_unlock.jpg' | relative_url }}" alt="Automatische Nummerierung bei Namenskollisionen — Überschreibschutz (v1.1.1)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Wenn Sie ein neues Dokument zum ersten Mal speichern (`⌘S` / `Ctrl+S`, Namenseingabe in der Titelleiste oder neue Datei im Explorer) und bereits eine gleichnamige Datei im Zielordner existiert, **überschreibt MarkSketch die vorhandene Datei niemals**, sondern vergibt automatisch **`Dateiname 2.md`, `Dateiname 3.md`** usw.
- Namen mit Jahreszahl wie `Bericht 2026.md` werden dabei intelligent zu `Bericht 2026 2.md` fortgeführt; sind `Protokoll.md` und `Protokoll 2.md` bereits vorhanden, folgt automatisch `Protokoll 3.md`.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Manuelles Speichern & automatisches Speichern (Auto-Save)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_local_first_ecosystem.jpg' | relative_url }}" alt="Manuelles Speichern & automatisches Speichern (Auto-Save)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Manuell speichern**: `⌘S` / `Ctrl+S` (Speichern unter: `⇧⌘S` / `Ctrl+Shift+S`).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Auto-Save nach Plattform** (Ein/Aus und Intervall unter `⌘,` / Einstellungen):
  - **macOS**: Periodisches Speichern alle 3–60 Sekunden (Standard: 5 Sekunden) mit Zeitstempel in der Statusleiste.
  - **Windows**: Automatisches Speichern 0,9 Sekunden nach Eingabepause (Debounce).
  - **iPad & iPhone**: Automatisches Speichern 1,2 Sekunden nach Eingabepause sowie beim Verlassen der Ansicht.
  - **Android**: Automatisches Speichern 1,5 Sekunden nach Eingabepause sowie beim Verlassen der Ansicht.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. `Neu laden` (`⇧⌘R` / `Ctrl+Shift+R`) bei externen Änderungen & Cloud-Sync

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="3. Neu laden (⇧⌘R / Ctrl+Shift+R) bei externen Änderungen & Cloud-Sync" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Wenn eine geöffnete Datei extern durch VS Code, Cursor, einen Git-Pull im Terminal oder über iCloud Drive / OneDrive von einem anderen Gerät aktualisiert wurde, übernehmen Sie den neuen Stand sicher per **`Neu laden`**.

</div>

<article class="ms-doc-article" markdown="1">
### Automatische Änderungserkennung

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="Automatische Änderungserkennung" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Orangefarbener Hinweis-Punkt**: Ändert sich die Datei auf der Festplatte, leuchtet oben am **`Neu laden`**-Button automatisch ein orangefarbener Punkt auf.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **`Neu laden` ausführen (`⇧⌘R` / `Ctrl+Shift+R`)**:
  - Liegen keine ungespeicherten lokalen Änderungen vor, werden der aktuelle `.md`-Inhalt, die `.mkink`-Annotationen und die Bilder sofort aktualisiert.
  - Gibt es ungespeicherte lokale Änderungen, erscheint zunächst ein Bestätigungsdialog, um versehentliches Überschreiben zu verhindern.
  - Unter macOS bleibt der Zustand direkt vor dem Neuladen sogar im Rückgängig-Verlauf erhalten und lässt sich bei Bedarf per **`⌘Z`** zurückholen.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Automatisches Speichern von Screenshots & Bildern (`./img/`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="4. Automatisches Speichern von Screenshots & Bildern (./img/)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- Fügen Sie einen Screenshot oder ein Bild aus der Zwischenablage per **`⌘V`** (bzw. `Ctrl+V`) ein oder wählen Sie ein Bild über die Symbolleiste (`⇧⌘I`), speichert MarkSketch die Datei automatisch im Unterordner **`./img/`** neben Ihrem Dokument und fügt den relativen Pfad `![Beschreibung](./img/dateiname.png)` ein.
- Ordnername und Pfadregeln passen Sie bei Bedarf unter `⌘,` in den Einstellungen an Ihre Projektkonvention an.
- Tippen Sie `![]()` in den Text, zeigt die Vorschau eine interaktive Platzhalter-Karte, über die Sie per Klick sofort eine Bilddatei auswählen können.

---

[← Zurück: 3.1 Vorschau-Bearbeitung, Code & 1:1-Split]({{ '/de/start/editing/01-editing-modes.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 3.3 Fokus-Tools, Code-Faltung & 4 Themes →]({{ '/de/start/editing/03-focus-folding-themes.html' | relative_url }})

</div>
</section>
