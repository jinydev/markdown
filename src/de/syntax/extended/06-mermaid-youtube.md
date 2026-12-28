---
layout: docs
title: "2.6 6 Offline-Mermaid-Diagramme & einheitliche ![]()-Medien"
section: "Syntax-Handbuch"
version: MarkSketch v1.1.1
---

# 2.6 6 Offline-Mermaid-Diagramme & einheitliche `![]()`-Medieneinbettung (YouTube · MP4 · MP3)

Technische Dokumentationen und Vorlesungsskripte leben von klaren Diagrammen sowie eingebetteten Video- und Audiobeispielen. MarkSketch integriert eine **100 % offline arbeitende native Mermaid-Vektor-Engine ohne externe CDNs** sowie die **vereinheitlichte `![]()`-Medieneinbettung**, die Bilder, YouTube, Videos (MP4) und Audio (MP3) direkt im Dokument abspielt.

---

## 1. 6 Offline-Mermaid-Vektordiagramme (Pure Native Engine)

Schreiben Sie einfach einen ` ```mermaid `-Codeblock — ohne Internetverbindung und ohne JavaScript-CDN erzeugt MarkSketch sofort ein gestochen scharfes Vektor-SVG.

### Die 6 unterstützten Diagrammtypen

#### 1. Flussdiagramm (`flowchart TD` / `flowchart LR`)
Visualisiert Prozesse, Verzweigungen und System-Pipelines mit Knoten und Pfeilen.

````markdown
```mermaid
flowchart TD
    A[Markdown schreiben] --> B{Vortrag halten?}
    B -->|Ja| C[16:9-Folienpräsentation ⌥⌘P]
    B -->|Nein| D[PDF · HTML · PPTX exportieren]
    C --> E[Folienweise MP4-Aufnahme & Merge]
```
````

#### 2. Sequenzdiagramm (`sequenceDiagram`)
Stellt Anfrage- und Antwortabläufe zwischen Client, App und Speicher auf der Zeitachse dar.

````markdown
```mermaid
sequenceDiagram
    participant User as Autor
    participant App as MarkSketch
    participant Disk as Lokaler Ordner
    User->>App: Direktbearbeitung in der Vorschau
    App->>Disk: Reines .md automatisch speichern
    User->>App: Live-Annotation (⌥⌘D)
    App->>Disk: Zerstörungsfreies .mkink speichern
```
````

#### 3. Zustandsdiagramm (`stateDiagram-v2`)
Beschreibt Zustandsübergänge von Dokumenten, Aufgaben oder Workflows.

````markdown
```mermaid
stateDiagram-v2
    [*] --> Entwurf
    Entwurf --> Pruefung
    Pruefung --> Veroeffentlicht
    Pruefung --> Entwurf
    Veroeffentlicht --> [*]
```
````

#### 4. Mindmap (`mindmap`)
Gliedert Lehrpläne, Konzepte und Brainstorming-Ideen hierarchisch in Zweige.

````markdown
```mermaid
mindmap
  root((MarkSketch))
    Bearbeitung
      Vorschau-Direktbearbeitung
      Multi-Tabs
    Vorlesung
      Scroll-Sync-Annotation
      16:9-Folienpräsentation
      MP4-Aufnahmestudio
    Visualisierung
      Offline-Mermaid
      Einheitliche Medien
```
````

#### 5. Kreisdiagramm (`pie`)
Zeigt prozentuale Anteile übersichtlich in einem Kreisdiagramm.

````markdown
```mermaid
pie title Aufteilung der Vorlesungszeit
    "Kernkonzepte" : 45
    "Praxisbeispiele" : 35
    "Fragen und Zusammenfassung" : 20
```
````

#### 6. ER-Diagramm (`erDiagram`)
Modelliert Datenbanktabellen und Entitätsbeziehungen.

````markdown
```mermaid
erDiagram
    WORKSPACE ||--o{ DOCUMENT : contains
    DOCUMENT ||--o| MKINK : annotates
    DOCUMENT ||--o{ SLIDE_CLIP : records
```
````

### Inline-Bearbeitung in der Vorschau & Offline-Export
- **Direkt bearbeiten**: Fahren Sie in der Vorschau über ein gerendertes Diagramm, erscheint rechts oben die Schaltfläche **Bearbeiten**, mit der Sie den Mermaid-Code direkt anpassen und live aktualisieren können.
- **Verlustfreier Offline-Export**: Beim Export als eigenständiges HTML (`⇧⌘E`), Dokument-PDF (`⇧⌘P`) und 16:9-Folien-PDF bleiben alle Diagramme vollständig offline als Vektor-SVG erhalten.

---

## 2. Einheitliche `![]()`-Medieneinbettung — YouTube · Video (MP4) · Audio (MP3) (`v1.1.1`)

Ab `v1.1.1` benötigen Sie keine Sondersyntax mehr: Mit dem **regulären Markdown-Bildformat `![]()`** betten Sie **Bilder, YouTube-Links, lokale/externe Videos und lokale/externe Audiodateien** einheitlich ein *(macOS · Windows · iOS · Android)*.

### Alle 4 Medientypen mit einer Syntax

```markdown
<!-- 1. Standard-Bild -->
![Architekturdiagramm](./img/architecture.png)

<!-- 2. YouTube-Video (16:9-Vorschaukarte -> Inline-Wiedergabe) -->
![](https://youtu.be/dQw4w9WgXcQ)
![Systemarchitektur Live-Demo](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)

<!-- 3. Lokales / externes Video (nativer HTML5 <video>-Player + Byte-Range-Streaming) -->
![Vorlesungs-Demo](./videos/demo.mp4)
![Vortragsaufzeichnung](https://example.com/lecture.webm)

<!-- 4. Lokales / externes Audio (nativer HTML5 <audio>-Player + Byte-Range-Streaming) -->
![Aussprachebeispiel](./audio/pronunciation.mp3)
![Seminar-Tonspur](./audio/session01.m4a)
```

### Unterstützte Formate & lokales Byte-Range-Streaming
- **Video (`<video controls>`)**: `.mp4`, `.webm`, `.mov`, `.m4v`, `.ogv` (sowohl `https://`-URLs als auch relative Pfade wie `./videos/...`)
- **Audio (`<audio controls>`)**: `.mp3`, `.wav`, `.m4a`, `.ogg`, `.aac`, `.flac`, `.opus` (externe URLs und lokale relative Pfade wie `./audio/...`)
- **Lokales Byte-Range-Streaming**: Lokale Video- und Audiodateien werden über HTTP `206 Partial Content` ausgeliefert — so funktionieren **sofortiges Abspielen und flüssiges Spulen (Seeking) selbst bei großen MP4- und MP3-Dateien ohne Ruckler**.
- **Direkte Wiedergabe in Vorschau & 16:9-Präsentation**: Spielen Sie Clips direkt im Dokument oder auf der 16:9-Folie ab, ohne in einen externen Player wechseln zu müssen.

### Schnelleinfügung für YouTube (`▶`-Button · `Format → YouTube-Video einfügen...`)
1. Starten Sie den Dialog über das **`▶`-Symbol** in der Formatierungsleiste, **Format → YouTube-Video einfügen...** oder die Befehlspalette (`⇧⌘K`).
2. Liegt bereits ein YouTube-Link in der Zwischenablage, wird das URL-Feld **automatisch vorausgefüllt**.
3. Optional ergänzen Sie einen Titel sowie eine **Startzeit (`?t=90`, `1m30s` usw.)** für eine saubere 16:9-Vorschaukarte.

### Abwärtskompatible ältere Schreibweisen
```markdown
@[youtube](https://youtu.be/dQw4w9WgXcQ)
@[youtube: Systemarchitektur Live-Demo](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)
@youtube(https://youtu.be/dQw4w9WgXcQ)
```
```html
<iframe src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ" title="YouTube video"></iframe>
```

### Datenschutzfreundliche Wiedergabe & GitHub-Export
- **Inline-Wiedergabe über `youtube-nocookie.com`**: Ein Klick auf die 16:9-Karte startet das Video direkt im Dokument oder in der Präsentation über die datenschutzfreundliche YouTube-Domain.
- **Automatischer GitHub-Export**: Beim Export als GitHub-kompatibles Standard-Markdown (`.md`) werden YouTube-Einbettungen als anklickbare Vorschaubilder und Video-/Audio-Einbettungen als kompatible Links ausgegeben:

```markdown
[![Systemarchitektur Live-Demo](https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg)](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)
```

---

[← Zurück: 2.5 Textmarker, MathML & Frontmatter]({{ '/de/syntax/extended/05-highlight-math-yaml.html' | relative_url }}) | [Übersicht Erweitertes Markdown2]({{ '/de/syntax/extended/' | relative_url }}) | [Weiter: 2.7 8 Offline-Vektordiagramme & Klappblöcke →]({{ '/de/syntax/extended/07-charts-collapse.html' | relative_url }})
