---
layout: docs
title: "6.2 Scroll-/Zoom-Sync & zerstörungsfreie .mkink-Speicherung"
section: "Benutzerhandbuch"
version: MarkSketch v1.1.1
---

# 6.2 Scroll-/Zoom-Sync & zerstörungsfreie `.mkink`-Speicherung

{% include manual_figure.html lang="de" key="annotation" %}

<section class="ms-doc-section" markdown="1">
## 1. 1:1-Scroll- und Zoom-Synchronisation im Dokumentkoordinatensystem

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_ink_annotation.jpg' | relative_url }}" alt="1. 1:1-Scroll- und Zoom-Synchronisation im Dokumentkoordinatensystem" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Herkömmliche Bildschirm-Zeichentools legen lediglich eine starre transparente Ebene über den Monitor — sobald Sie scrollen oder zoomen, verrutscht jede Markierung weg vom Text.

Die Annotationsebene von MarkSketch ist dagegen **fest im internen Koordinatensystem des gerenderten Markdown-Dokuments verankert**:
- **Scroll-Synchronisation**: Scrollen Sie frei auf und ab — Unterstreichungen, Pfeile und Textnotizen bewegen sich exakt mit den zugehörigen Absätzen und Code-Blöcken mit.
- **Zoom-Synchronisation**: Vergrößern oder verkleinern Sie die Schrift während eines Vortrags (`⌘+`/`⌘-`/`⌘0` unter macOS, Zoom-Buttons/`Ctrl+0` unter Windows, Pinch-Zoom mobil), skalieren alle Annotationen gestochen scharf und positionsgenau mit.
- **Erweiterte Rand-Annotation & breite Vorschau (`v1.0.4` → `v1.1.0`)**:
  - Auf breiten Monitoren und im Vollbildmodus bietet die Vorschau eine großzügige Lesebreite (`1020px`), und **sowohl die linke als auch die rechte Randfläche außerhalb des Textblocks stehen automatisch als Zeichenfläche zur Verfügung**. Auf Desktops (Windows · macOS), **iPad**, **Galaxy Tab** und **aufgeklappten Galaxy Z Folds** notieren Sie Randbemerkungen, Pfeile und Herleitungen frei neben dem Text.
  - Alle Koordinaten werden relativ zum Ursprung `(0, 0)` oben links am Textblock gespeichert (linker Rand mit negativem `x`, rechter Rand über der Textbreite). So bleibt die 1:1-Ausrichtung auch bei Fenstergrößenänderungen und Gerätewechseln erhalten.
  - Öffnen Sie ein Dokument mit Randnotizen auf einem **schmalen Fenster, iPhone, Smartphone oder geschlossenen Z Fold**, wird automatisch **horizontales Scrollen** freigeschaltet, damit nichts abgeschnitten wird. Bei Dokumenten ohne Randnotizen entsteht kein unnötiger horizontaler Scrollbalken.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Zerstörungsfreie `.mkink`-Sidecar-Dateien

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="2. Zerstörungsfreie .mkink-Sidecar-Dateien" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Ihre originale .md-Datei bleibt Zeichen für Zeichen unberührt — nur die transparente Vektor-Annotationsebene wird separat in einer .mkink-Sidecar-Datei gespeichert.

MarkSketch mischt niemals Annotationsdaten in Ihre `.md`-Quelldatei.

```text
Mein_Vorlesungsprojekt/
├── 01_Architektur.md          ← Reines Standard-Markdown (niemals durch Tinte verunreinigt)
├── 01_Architektur.mkink       ← Markdown-Vektor-Annotationen (v1)
├── 01_Architektur.pdf         ← Original-PDF (schreibgeschützt · v1.1.0)
├── 01_Architektur.pdf.mkink   ← Mehrseitige PDF-Vektor-Annotationen (v2 · konfliktfrei)
└── img/
    └── diagram.png
```

- **Automatisches Speichern & Laden**: Jede Änderung wird sofort in `<Dokumentname>.mkink` im selben Ordner gesichert und beim nächsten Öffnen exakt wiederhergestellt.
- **Automatische Bereinigung**: Löschen Sie alle Annotationen eines Dokuments, entfernt MarkSketch die nun leere `.mkink`-Datei automatisch.
- **Mitgeführtes Verschieben, Umbenennen & Löschen**:
  - Auf allen Plattformen ziehen zugehörige `.mkink`-Dateien beim Verschieben oder Umbenennen automatisch mit und werden beim Löschen eines Dokuments sauber mitbereinigt.
- **Nahtloses Weiterarbeiten über alle 5 Plattformen**: Liegen `.md` und `.mkink` gemeinsam in iCloud Drive, OneDrive, Google Drive oder Git, können Sie **auf dem iPad (Apple Pencil) oder Galaxy Tab (S-Pen) annotieren und das Ergebnis auf Mac oder Windows direkt präsentieren oder als PDF exportieren**.
- **Sicherer Fallback-Speicher**: Selbst beim schreibgeschützten Öffnen einzelner Dateien ohne Ordner-Schreibrechte sichert MarkSketch Annotationen zuverlässig im geschützten App-Speicher.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Annotationsebene ein- und ausblenden (`⌥⌘H`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/annotation/promo_annotation_hero.jpg' | relative_url }}" alt="3. Annotationsebene ein- und ausblenden (⌥⌘H)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- Blenden Sie vorhandene Markierungen vorübergehend aus, ohne sie zu löschen, und schalten Sie sie bei Bedarf jederzeit wieder ein.
- **Tastaturkürzel**: **`⌥⌘H`** (oder Augen-Symbol in der Annotationsleiste bzw. **Ansicht → Annotationsebene anzeigen**).
- Perfekt, um eine Vorlesung auf einer sauberen Seite zu beginnen oder zur Wiederholung frühere Herleitungen wieder einzublenden.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Zusammenarbeit von `.mkink` und integriertem Git

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_hero.jpg' | relative_url }}" alt="4. Zusammenarbeit von .mkink und integriertem Git" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Beim Initialisieren eines neuen Repositories im integrierten Git-Panel (`⌃⌘3`) entscheiden Sie selbst, ob **`.mkink`-Dateien über `.gitignore` ausgeschlossen** werden sollen:
- **Für persönliche Notizen (Ausschluss empfohlen)**: `*.mkink` in `.gitignore` aufnehmen, sodass im Team-Repository ausschließlich reine `.md`-Texte landen.
- **Für Vorlesungsskripte & geteilte Materialien (Verfolgung empfohlen)**: `.mkink` mitversionieren, um den gesamten Verlauf Ihrer Annotationen zu sichern und geräteübergreifend zu synchronisieren.

---

[← Zurück: 6.1 Annotationsstart & 8 Vektorwerkzeuge]({{ '/de/start/annotation/01-tools-8types.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 6.3 Vorlesungs-Workflow & PDF-Export →]({{ '/de/start/annotation/03-lecture-pdf.html' | relative_url }})

</div>
</section>
