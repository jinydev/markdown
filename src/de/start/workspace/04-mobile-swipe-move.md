---
layout: docs
title: "2.4 Mobiles Wischen, Tab-Gesten & sicheres Verschieben"
section: "Benutzerhandbuch"
version: MarkSketch v1.1.1
---

# 2.4 Mobiles Schnellschreiben per Wischen & sicheres Verschieben

Wenn Ihnen unterwegs eine Idee kommt, geht der Gedanke oft verloren, wenn Sie zuerst Ordner und Dateinamen festlegen müssen. MarkSketch für iPad, iPhone und Android setzt deshalb auf **„Erst schreiben, später speichern“ per Links-Wischen** sowie auf ein **sicheres Verschieben von Dateien und Ordnern inklusive `.mkink`-Annotationen**.

---

{% include manual_figure.html lang="de" key="annotation" %}

## 1. Neues Dokument in 0,5 Sekunden per Wischgeste nach links

{% include manual_visual.html img="/assets/img/features/man_mobile_swipe.jpg" caption="Wischen Sie in der Dateiliste nach links, um in 0,5 Sekunden ein neues Dokument zu öffnen, und wischen Sie mit zwei Fingern seitlich zwischen offenen Tabs." %}

### So funktioniert es
1. **In der Dateiliste nach links wischen**: Streichen Sie im Explorer auf einem freien Bereich oder über die Liste von rechts nach links.
2. **Sofort startklarer Editor**: Ohne Rückfrage nach einem Dateinamen öffnet sich ein leerer, bereits entsperrter Markdown-Editor (auf 14"-Android-Tablets direkt im 1:1-Split-Modus).
3. **Gedanken sofort festhalten**: Schreiben Sie direkt Ihre Überschrift (`# Meeting-Notizen heute`) und Ihren Text.
4. **Intelligenter Speicherdialog beim Verlassen**: Tippen Sie auf Zurück (`←`) oder wechseln Sie die Datei, erscheint automatisch der Speicherdialog:
   - **Automatischer Dateinamenvorschlag aus der ersten `#`-Überschrift**: Die erste Überschrift wird direkt in das Namensfeld übernommen.
   - **Freie Wahl des Speicherorts**: Speichern Sie die Datei im App-Ordner, lokal auf dem Gerät oder in iCloud Drive / Google Drive / OneDrive — oder verwerfen Sie temporäre Notizen mit einem Tipp.

---

## 2. Tab-Wechsel mit Zwei-Finger-Wischen (`v1.0.4`)

Sind auf iPhone, iPad oder Android mehrere Dokumente als Tabs geöffnet, müssen Sie nicht gezielt die obere Tab-Leiste antippen — **wischen Sie einfach mit zwei Fingern nach links oder rechts** über das Dokument:
- **Zwei Finger nach links wischen**: Nächster geöffneter Tab (zyklisch)
- **Zwei Finger nach rechts wischen**: Vorheriger geöffneter Tab (zyklisch)
- **In Vorschau und Code verfügbar**: Mit dezentem haptischem Feedback und intelligenter Gestenerkennung, die sich weder mit **Pinch-Zoom**, **vertikalem Scrollen** noch mit dem **horizontalen Scrollen breiter Rand-Annotationen** in die Quere kommt.

---

## 3. Dateien und Ordner sicher verschieben (inkl. `.mkink`)

{% include manual_visual.html img="/assets/img/features/man_explorer_drag.jpg" caption="Beim Verschieben von Dateien oder Ordnern in MarkSketch ziehen zugehörige .mkink- und .pdf.mkink-Sidecar-Dateien automatisch mit um." %}

### Warum das Verschieben direkt in MarkSketch sinnvoll ist
Verschieben Sie eine `.md`-Datei im Dateimanager des Betriebssystems, bleibt die zugehörige Sidecar-Annotationsdatei (`.mkink`) leicht im ursprünglichen Ordner zurück. Über die Verschieben-Funktion von MarkSketch bleiben **Dokument und `.mkink`-Annotation immer als Einheit verbunden**.

### Verschieben nach Plattform
- **iPad & iPhone**: Datei oder Ordner **gedrückt halten (Kontextmenü) → `Verschieben...`** und Ziel-Arbeitsbereich sowie Zielordner antippen.
- **Android**: Eintrag **gedrückt halten oder `⋮`-Menü → `Verschieben`** und Zielordner auswählen.
- **macOS & Windows**: Per Rechtsklick oder Drag-and-Drop im Explorer verschieben; auch beim Umbenennen wird der Name der `.mkink`-Datei automatisch synchronisiert.

### Eingebaute Sicherheitsmechanismen
- **Überschreibschutz**: Existiert im Zielordner bereits eine Datei gleichen Namens, warnt MarkSketch oder vergibt automatisch eine eindeutige Nummerierung.
- **Schutz vor zyklischem Verschieben**: Das versehentliche Verschieben eines Ordners in seinen eigenen Unterordner wird automatisch blockiert.

---

## 4. Aus externen Datei-Apps „In MarkSketch öffnen“ (iPad · iPhone · Android)

- Wählen Sie in der Apple-**Dateien-App (Files)**, in einem Android-Dateimanager, Messenger oder E-Mail-Anhang eine `.md`-Datei und tippen Sie auf **Teilen → In MarkSketch öffnen**. Die App öffnet das Dokument sofort bearbeitungsbereit.
- Beim Speichern werden Änderungen mit sicherheitsgeprüften Zugriffsrechten direkt am Original-Speicherort zurückgeschrieben, ohne doppelte Kopien anzuhäufen.

---

[← Zurück: 2.3 Cloud-Synchronisationsstrategien]({{ '/de/start/workspace/03-cloud-sync.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 3.1 Vorschau-Bearbeitung, Code & 1:1-Split →]({{ '/de/start/editing/01-editing-modes.html' | relative_url }})
