---
layout: docs
title: "2.1 Arbeitsbereiche & Datei-Explorer"
section: "Arbeitsbereich & Dateiverwaltung"
version: MarkSketch v1.1.1
---

# 2.1 Arbeitsbereiche (Workspaces) & Datei-Explorer (`⌃⌘1` / `Ctrl+Shift+1`)

MarkSketch ist eine **Local-First-Markdown-App**, die Ihre Dokumente weder in einer proprietären Datenbank noch auf einem herstellereigenen Cloud-Server einsperrt. Ähnlich wie in VS Code öffnen und verwalten Sie **reine `.md`-Dateien direkt in Ihren lokalen Ordnern oder Cloud-Sync-Ordnern**, sodass sie jederzeit zu 100 % mit anderen Editoren, Git und Backup-Werkzeugen kompatibel bleiben.

---

{% include manual_figure.html lang="de" key="workbench" %}

## 1. Lokale und Cloud-Arbeitsbereiche nach Plattform

{% include manual_visual.html img="/assets/img/features/man_cloud_sync.jpg" caption="Verbinden Sie lokale Ordner sowie iCloud, OneDrive und Google Drive auf allen 5 Plattformen direkt, um .md- und .mkink-Dateien nahtlos zu synchronisieren." %}

### macOS
- **Multi-Root-Ordnerverwaltung**: Fügen Sie per `⇧⌘O` oder Rechtsklick im Explorer beliebig viele lokale Ordner hinzu (dauerhaft gespeichert via Security-Scoped Bookmarks).
- **Automatischer Arbeitsbereich-Vorschlag beim Öffnen einzelner Dateien (`v1.1.0`)**: Wenn Sie im Finder direkt eine `.md`- oder `.pdf`-Datei aus einem noch nicht registrierten Ordner öffnen, fragt MarkSketch einmalig, ob der übergeordnete Ordner als Arbeitsbereich hinzugefügt werden soll. Nach Bestätigung lassen sich alle Geschwister- und Unterordner sofort in der Seitenleiste durchsuchen *(bereits registrierte Ordner lösen keine Rückfrage aus)*.
- **Cloud-Synchronisation**: Binden Sie Ihre lokalen Synchronisationsordner von **iCloud Drive**, OneDrive, Dropbox oder Google Drive direkt als Arbeitsbereich ein.

### Windows
- **Automatischer Standardordner**: `%USERPROFILE%\Documents\MarkSketch` steht als Standard-Arbeitsbereich bereit; `.md`-, `.markdown`-, `.mkd`- und `.pdf`-Dateien lassen sich direkt aus dem Windows-Explorer öffnen.
- **Automatischer Arbeitsbereich-Vorschlag beim Öffnen einzelner Dateien (`v1.1.0`)**: Beim Öffnen einer Datei aus einem unbekannten Ordner schlägt MarkSketch einmalig vor, den übergeordneten Ordner als Arbeitsbereich aufzunehmen.
- **Automatische OneDrive-Erkennung**: Ist `%OneDrive%\MarkSketch` vorhanden, wird der Ordner automatisch registriert. Mit `Ctrl+Shift+O` fügen Sie unbegrenzt weitere lokale oder Cloud-Ordner hinzu.

### iPad & iPhone (3 Speicherbereiche)
- **1. App-interner Standardordner**: Sofort einsatzbereit ohne zusätzliche Konfiguration.
- **2. Externer lokaler Geräteordner**: Verbinden Sie einen Ordner unter „Auf meinem iPad/iPhone“, sodass Dateien selbst bei einer Deinstallation erhalten bleiben.
- **3. iCloud Drive**: Synchronisiert `.md`-Dokumente und `.mkink`-Annotationen automatisch zwischen Mac, iPad und iPhone.

### Android (3 Speicherbereiche über SAF)
- **1. App-interner Standardordner (`MarkSketchDocs`)**: Sofortige Erstellung und Verwaltung ohne Zusatzschritte.
- **2. Lokaler Geräteordner**: Über das Android Storage Access Framework (SAF) verbinden Sie interne Speicher- oder SD-Karten-Ordner (bleiben auch nach Deinstallation erhalten).
- **3. Cloud-Speicher (Google Drive · OneDrive · Dropbox)**: Unterstützt sowohl die Einbindung ganzer Cloud-Ordner als auch das direkte Öffnen einzelner Dateien.

> **Sicherheit beim Entfernen eines Arbeitsbereichs**: Wenn Sie einen Stammordner aus der Arbeitsbereichsliste entfernen, werden die echten Dateien auf der Festplatte oder in der Cloud niemals gelöscht — es wird ausschließlich die Verknüpfung in der App aufgehoben.

---

## 2. Schnelle Dateiverwaltung, mobiles Wischen & sicheres Verschieben

{% include manual_visual.html img="/assets/img/features/man_explorer_drag.jpg" caption="Datei-Explorer Pro (v1.1.1): Unterordner anlegen, Drag-and-Drop innerhalb und zwischen Arbeitsbereichen inklusive .mkink, geschütztes Umbenennen von .md-Dateien sowie Excel-/CSV-Import per Rechtsklick." %}

### 1. Dateien & Ordner erstellen, verschieben, umbenennen und löschen (`v1.1.1 Explorer Pro`)
- **Neue Datei / neuer Unterordner im ausgewählten Ordner**: Klicken Sie auf einen Stamm- oder Unterordner und nutzen Sie das Kontextmenü oder die Symbole **`Neue Datei` / `Neuer Ordner`** in der Explorer-Kopfzeile, um Dateien oder verschachtelte Unterordner (z. B. `chapters/week01`) direkt an dieser Stelle anzulegen.
- **Drag-and-Drop innerhalb & zwischen Arbeitsbereichen + Verschieben-Menü (`.mkink`-Synchronisation)**: Verschieben Sie Dateien und Ordner per **Drag-and-Drop** oder Rechtsklick **`Verschieben...`** sicher in andere Ordner desselben oder eines anderen Arbeitsbereichs. Zyklisches Verschieben (einen Ordner in sich selbst) wird automatisch verhindert; zugehörige `.mkink`- bzw. `.pdf.mkink`-Dateien sowie geöffnete Tab-Pfade werden automatisch mit aktualisiert.
- **Automatischer `.md`-Endungsschutz beim Umbenennen & Duplizieren**: Beim Umbenennen einer Markdown-Datei wird `.md` im Eingabefeld ausgeblendet und beim Speichern automatisch wieder angefügt, sodass die Endung nicht versehentlich verloren geht. Beim **`Duplizieren`** per Rechtsklick wird auch die zugehörige `.mkink`-Annotation mit kopiert.
- **Schnellfilter, 4 Sortiermodi, versteckte Dateien & Pfad kopieren**: Filtern Sie Dateinamen in Echtzeit, sortieren Sie nach Name (auf-/absteigend), Änderungsdatum oder Dateityp, blenden Sie versteckte Dateien ein/aus, klappen Sie den Baum komplett auf/zu und kopieren Sie absolute oder relative Pfade.
- **Arbeitsbereich-Rechtsklick → GitHub-Repository im Browser öffnen (`v1.1.1`)**: Bei einem mit GitHub (`origin`) verbundenen Arbeitsbereich öffnen Sie das Repository per Rechtsklick auf den Stammordner → **`GitHub — Im Standardbrowser öffnen`** direkt in Ihrem Systembrowser (inkl. vorhandener Anmeldung für private Repositories).
- **Excel (`.xlsx`) / CSV per Rechtsklick als Tabelle einfügen (`v1.1.1`)**: Klicken Sie im Explorer mit der rechten Maustaste auf `.xlsx`-, `.csv`- oder `.tsv`-Dateien, um deren Inhalt direkt als Markdown-Tabelle in das geöffnete Dokument einzufügen.
- **Im OS-Dateimanager anzeigen**: Per Rechtsklick auf dem Desktop öffnen Sie den Speicherort direkt über **`Im Finder anzeigen` (macOS)** oder **`Im Windows-Explorer öffnen` (Windows)**.

### 2. Schnellnotiz per Wischgeste nach links (iPad · iPhone · Android)
Auf Mobilgeräten und Tablets halten Sie Ideen sofort fest, ohne vorab über Ordner und Dateinamen nachdenken zu müssen:
1. **Wischen Sie in der Dateiliste nach links**: Ein leeres neues Dokument öffnet sich sofort (auf 14"-Android-Tablets direkt im **Split-Modus**).
2. Schreiben oder annotieren Sie frei drauflos. Beim Verlassen (Zurück) erscheint automatisch der **Speicherdialog**.
3. Die **erste `#`-Überschrift** Ihres Textes wird automatisch als Dateiname vorgeschlagen; wählen Sie nur noch den Zielordner (App-intern, lokal oder iCloud/Google Drive/OneDrive).

---

## 3. Volltextsuche, nativer Bildbetrachter & schreibgeschützter PDF-Viewer (`v1.1.0`)

{% include manual_figure.html lang="de" key="workspace_search" %}

### Arbeitsbereich-Volltextsuche (`⇧⌘F`)
- Unter macOS durchsuchen Sie sämtliche registrierten Arbeitsbereiche in einem Durchgang nach beliebigen Begriffen und springen direkt zur passenden Zeile.

### Nativer Bildbetrachter im Hauptbereich (`10 % – 500 %`)
- Wenn Sie im macOS-Explorer auf eine Bilddatei (`png`, `jpg`, `webp`, `heic`, `svg` usw.) klicken, öffnet sich ohne Verlust des aktuellen Dokuments ein nativer Bildbetrachter mit Zoomregler, Pinch-Zoom, Schachbrett-Hintergrund und **`In Dokument einfügen`**-Schaltfläche.

### Schreibgeschützter PDF-Viewer & `.pdf.mkink`-Annotation (alle Plattformen · `v1.1.0`)
- Ein Klick auf eine `.pdf`-Datei im Dateibaum öffnet diese im schreibgeschützten Viewer, ohne das Original anzutasten — direkt bereit für mehrseitige `.pdf.mkink`-Annotationen und 16:9-PDF-Präsentationen. Details finden Sie in Kapitel [6.5 PDF-Viewer, `.pdf.mkink` & PDF-Präsentation]({{ '/de/start/annotation/05-pdf-viewer-ink.html' | relative_url }}).

---

[← Zurück: 1.3 30-Tage-Test, Pläne & Wiederherstellung]({{ '/de/start/getting-started/03-plans-restore.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 2.2 Multi-Tabs, Verlauf & Schnellöffnung →]({{ '/de/start/workspace/02-multitab-quickopen.html' | relative_url }})
