---
layout: docs
title: "2.3 Cloud-Synchronisationsstrategien (iCloud · OneDrive · Google Drive)"
section: "Benutzerhandbuch"
version: MarkSketch v1.1.1
---

# 2.3 Cloud-Synchronisationsstrategien (iCloud · OneDrive · Google Drive)

MarkSketch speichert Ihre Inhalte nicht auf einem geschlossenen proprietären Cloud-Server, sondern verfolgt einen **Local-First-Ansatz**: Sie binden einfach die **Standard-Cloud-Ordner ein, die Sie ohnehin bereits nutzen**.
Dadurch fallen **0 € monatliche Cloud-Sync-Zusatzkosten** an, und Ihre originalen `.md`-Dateien, `.mkink`-Annotationen sowie `./img/`-Bildordner bleiben auf allen 5 Plattformen zu 100 % synchron.

---

{% include manual_figure.html lang="de" key="workbench" %}

## 1. Empfohlene Cloud je nach Gerätekombination

{% include manual_visual.html img="/assets/img/features/man_cloud_sync.jpg" caption="Nutzen Sie iCloud Drive im Apple-Ökosystem, OneDrive für gemischte Windows-Umgebungen und Google Drive oder integriertes Git für Android und Teams." %}

### 1. Apple-Ökosystem (Mac · iPad · iPhone) → **iCloud Drive**
- **Mac**: Registrieren Sie `iCloud Drive/MarkSketch` (oder einen beliebigen iCloud-Ordner) per `⇧⌘O` als Arbeitsbereich.
- **iPad & iPhone**: Verbinden Sie im Explorer über **`+` → `iCloud-Drive-Ordner verbinden`** exakt denselben Ordner.
- **Praxis-Workflow**: Schreiben Sie Ihr Vorlesungsskript bequem auf der Mac-Tastatur. Im Hörsaal öffnen Sie das iPad, finden das frisch gespeicherte Dokument sofort vor, annotieren live mit dem Apple Pencil (`.mkink`) und starten direkt die 16:9-Folienpräsentation.

### 2. Gemischte Umgebung (Windows-PC + Mac + Android) → **Microsoft OneDrive**
- **Windows**: Bei der Installation erkennt MarkSketch automatisch `%OneDrive%\MarkSketch` und bindet den Ordner per Klick ein.
- **macOS**: Fügen Sie den lokalen OneDrive-Sync-Ordner für macOS per `⇧⌘O` als Arbeitsbereich hinzu.
- **Android**: Verbinden Sie OneDrive über **`+` → `Cloud-Ordner verbinden`** im Explorer für direkten Lese- und Schreibzugriff.

### 3. Android-Fokus (Smartphones · Foldables · 14"-Tablets) → **Google Drive**
- **Android**: Registrieren Sie über die Android-Systemauswahl (SAF) Ihren Google-Drive-Ordner als Arbeitsbereich und arbeiten Sie nahtlos auf Smartphone, Galaxy Z Fold und 14"-Tablet weiter.
- **Desktop-Anbindung**: Installieren Sie Google Drive für Desktop auf Mac/Windows und binden Sie den lokalen Spiegelordner als Arbeitsbereich ein.

### 4. Entwickler & technische Dokumentation im Team → **Integriertes Git + GitHub / GitLab**
- Wenn Sie statt reiner Dateisynchronisation lückenlose Versionsgeschichte, Branches und konfliktfreie Zusammenarbeit wünschen, verwalten Sie Ihren Arbeitsbereich direkt als Git-Repository.
- Weitere Details finden Sie im [Leitfaden zur integrierten Git-Versionskontrolle]({{ '/de/git/' | relative_url }}).

---

## 2. Drei Profi-Tipps zur Vermeidung von Sync-Konflikten

### 1. Bei orangefarbenem Hinweis-Punkt sofort `Neu laden` (`⇧⌘R`) drücken
- Wenn Sie beispielsweise auf dem iPad annotiert und gespeichert haben und anschließend zum Mac wechseln, zeigt der **`Neu laden`**-Button am oberen Rand automatisch einen orangefarbenen Hinweis-Punkt an.
- Drücken Sie vor dem Weiterarbeiten **`⇧⌘R`**, um den neuesten Stand der `.md`- und `.mkink`-Dateien sauber zu laden und Dateikonflikte zuverlässig zu vermeiden.

### 2. Bildpfade immer relativ (`./img/`) belassen
- Beim Einfügen von Bildern legt MarkSketch diese automatisch im relativen Unterordner `./img/` neben dem Dokument ab.
- Da keine plattformspezifischen absoluten Pfade (`/Users/Name/...`) verwendet werden, erscheinen Bilder vom Mac auf iPad, Windows und Android ohne gebrochene Verknüpfungen.

### 3. Dokument und `.mkink`-Annotation stets im selben Ordner belassen
- `lecture.md` und `lecture.mkink` gehören als Paar in denselben Ordner.
- Wenn Sie Dateien direkt im MarkSketch-Explorer umbenennen oder verschieben, wird `.mkink` automatisch mitgeführt — führen Sie Dateiorganisation daher am besten direkt innerhalb von MarkSketch durch.

---

[← Zurück: 2.2 Multi-Tabs, Verlauf & Schnellöffnung]({{ '/de/start/workspace/02-multitab-quickopen.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 2.4 Mobiles Wischen & sicheres Verschieben →]({{ '/de/start/workspace/04-mobile-swipe-move.html' | relative_url }})
