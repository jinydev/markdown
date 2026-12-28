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

<section class="ms-doc-section" markdown="1">
## 1. Empfohlene Cloud je nach Gerätekombination

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="1. Empfohlene Cloud je nach Gerätekombination" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Nutzen Sie iCloud Drive im Apple-Ökosystem, OneDrive für gemischte Windows-Umgebungen und Google Drive oder integriertes Git für Android und Teams.

</div>

<article class="ms-doc-article" markdown="1">
### 1. Apple-Ökosystem (Mac · iPad · iPhone) → **iCloud Drive**

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="1. Apple-Ökosystem (Mac · iPad · iPhone) → iCloud Drive" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Mac**: Registrieren Sie `iCloud Drive/MarkSketch` (oder einen beliebigen iCloud-Ordner) per `⇧⌘O` als Arbeitsbereich.
- **iPad & iPhone**: Verbinden Sie im Explorer über **`+` → `iCloud-Drive-Ordner verbinden`** exakt denselben Ordner.
- **Praxis-Workflow**: Schreiben Sie Ihr Vorlesungsskript bequem auf der Mac-Tastatur. Im Hörsaal öffnen Sie das iPad, finden das frisch gespeicherte Dokument sofort vor, annotieren live mit dem Apple Pencil (`.mkink`) und starten direkt die 16:9-Folienpräsentation.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Gemischte Umgebung (Windows-PC + Mac + Android) → **Microsoft OneDrive**

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="2. Gemischte Umgebung (Windows-PC + Mac + Android) → Microsoft OneDrive" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Windows**: Bei der Installation erkennt MarkSketch automatisch `%OneDrive%\MarkSketch` und bindet den Ordner per Klick ein.
- **macOS**: Fügen Sie den lokalen OneDrive-Sync-Ordner für macOS per `⇧⌘O` als Arbeitsbereich hinzu.
- **Android**: Verbinden Sie OneDrive über **`+` → `Cloud-Ordner verbinden`** im Explorer für direkten Lese- und Schreibzugriff.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Android-Fokus (Smartphones · Foldables · 14"-Tablets) → **Google Drive**

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="3. Android-Fokus (Smartphones · Foldables · 14&quot;-Tablets) → Google Drive" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Android**: Registrieren Sie über die Android-Systemauswahl (SAF) Ihren Google-Drive-Ordner als Arbeitsbereich und arbeiten Sie nahtlos auf Smartphone, Galaxy Z Fold und 14"-Tablet weiter.
- **Desktop-Anbindung**: Installieren Sie Google Drive für Desktop auf Mac/Windows und binden Sie den lokalen Spiegelordner als Arbeitsbereich ein.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. Entwickler & technische Dokumentation im Team → **Integriertes Git + GitHub / GitLab**

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="4. Entwickler & technische Dokumentation im Team → Integriertes Git + GitHub / GitLab" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Wenn Sie statt reiner Dateisynchronisation lückenlose Versionsgeschichte, Branches und konfliktfreie Zusammenarbeit wünschen, verwalten Sie Ihren Arbeitsbereich direkt als Git-Repository.
- Weitere Details finden Sie im [Leitfaden zur integrierten Git-Versionskontrolle]({{ '/de/git/' | relative_url }}).

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Drei Profi-Tipps zur Vermeidung von Sync-Konflikten

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="2. Drei Profi-Tipps zur Vermeidung von Sync-Konflikten" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### 1. Bei orangefarbenem Hinweis-Punkt sofort `Neu laden` (`⇧⌘R`) drücken

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="1. Bei orangefarbenem Hinweis-Punkt sofort Neu laden (⇧⌘R) drücken" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Wenn Sie beispielsweise auf dem iPad annotiert und gespeichert haben und anschließend zum Mac wechseln, zeigt der **`Neu laden`**-Button am oberen Rand automatisch einen orangefarbenen Hinweis-Punkt an.
- Drücken Sie vor dem Weiterarbeiten **`⇧⌘R`**, um den neuesten Stand der `.md`- und `.mkink`-Dateien sauber zu laden und Dateikonflikte zuverlässig zu vermeiden.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Bildpfade immer relativ (`./img/`) belassen

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="2. Bildpfade immer relativ (./img/) belassen" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Beim Einfügen von Bildern legt MarkSketch diese automatisch im relativen Unterordner `./img/` neben dem Dokument ab.
- Da keine plattformspezifischen absoluten Pfade (`/Users/Name/...`) verwendet werden, erscheinen Bilder vom Mac auf iPad, Windows und Android ohne gebrochene Verknüpfungen.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Dokument und `.mkink`-Annotation stets im selben Ordner belassen

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="3. Dokument und .mkink-Annotation stets im selben Ordner belassen" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- `lecture.md` und `lecture.mkink` gehören als Paar in denselben Ordner.
- Wenn Sie Dateien direkt im MarkSketch-Explorer umbenennen oder verschieben, wird `.mkink` automatisch mitgeführt — führen Sie Dateiorganisation daher am besten direkt innerhalb von MarkSketch durch.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← Zurück: 2.2 Multi-Tabs, Verlauf & Schnellöffnung]({{ '/de/start/workspace/02-multitab-quickopen.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 2.4 Mobiles Wischen & sicheres Verschieben →]({{ '/de/start/workspace/04-mobile-swipe-move.html' | relative_url }})

</div>
</article>
</section>
