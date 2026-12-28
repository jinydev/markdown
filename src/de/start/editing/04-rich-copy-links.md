---
layout: docs
title: "3.4 Formatiert kopieren, Smart Paste & relative/Cloud-Links"
section: "Dokumentbearbeitung & Formatierung"
version: MarkSketch v1.1.1
---

# 3.4 Formatiert kopieren, Smart Paste & relative/Cloud-Dokumentlinks

Ob Sie Markdown-Inhalte sauber in E-Mails, Word oder Notion übernehmen, Webartikel bereinigt als Markdown einfügen oder Dutzende lokale und in der Cloud liegende `.md`-Dateien wie ein persönliches Wiki vernetzen möchten — diese drei Werkzeuge sparen täglich viel Handarbeit.

---

{% include manual_figure.html lang="de" key="split_sync" %}

## 1. Formatiert kopieren (`⌥⌘C` · Rich Copy)

Anstatt roher Markdown-Zeichen (`#`, `**`, `|---|---|`) legt MarkSketch die **gerenderte Formatierung (HTML + RTF + Klartext)** gleichzeitig in die Zwischenablage.

### Direkt einfügbar in
- **Apple Notizen, Apple Mail & Gmail**: Überschriftenhierarchien, Fettungen, Listen, Tabellen, Zitate, Code-Hintergründe und sogar **Offline-MathML-Formeln (`v1.0.4`)** bleiben sauber erhalten.
- **Notion, Google Docs, Microsoft Word & Pages**: Markdown-Tabellen und Formatblöcke werden direkt als native Tabellen und Formatvorlagen eingefügt.
- **Auswahl oder gesamtes Dokument**: Markieren Sie einen Textausschnitt und drücken Sie `⌥⌘C`, wird nur die Auswahl formatiert kopiert; ohne Markierung wird das gesamte Dokument formatiert kopiert.

---

## 2. Smart Paste (`⇧⌥⌘V` · Intelligentes Einfügen als Markdown)

{% include manual_visual.html img="/assets/img/features/manual_02_editing.jpg" caption="Mit Smart Paste (⇧⌥⌘V) werden Inhalte aus Webseiten, Notion oder Word automatisch in sauberes GFM-Markdown umgewandelt." %}

MarkSketch erkennt automatisch, welche Art von Inhalt sich in Ihrer Zwischenablage befindet, und fügt ihn in der saubersten Markdown-Form ein:

### 1. Webseiten, Notion & Word (HTML) → sauberes GFM-Markdown
- Kopieren Sie Artikel aus dem Browser oder Seiten aus Notion und fügen Sie sie mit `⇧⌥⌘V` ein: Überschriften (`#`), Auszeichnungen (`**`), Links, Listen, Tabellen und Code-Blöcke werden ohne Ballast in standardkonformes Markdown konvertiert.

### 2. Text markieren + URL einfügen → sofortiger `[Text](URL)`-Link
- Befindet sich eine URL wie `https://mark.jiny.app` in der Zwischenablage, markieren Sie einfach den gewünschten Begriff (z. B. `Offizielle Website`) und drücken `⇧⌥⌘V`.
- Der Text wird nicht überschrieben, sondern unmittelbar als **`[Offizielle Website](https://mark.jiny.app)`** verlinkt.

### 3. Bild-URLs & Screenshots → automatische Figure-Einbindung
- Enthält die Zwischenablage einen Screenshot oder ein Bild, wird die Datei automatisch in `./img/` gespeichert und mit sauberer Bildsyntax eingefügt.

---

## 3. Relative/Unterordner-`.md`-Links in Tabs & Cloud-Rechtewiederherstellung (`v1.0.4`)

Verknüpfen Sie Ihre Dokumente wie ein Wiki und springen Sie per Klick oder Tipp zwischen verlinkten Dateien.

### Drei unterstützte Linktypen
- **Externe Web-URLs (`https://...`)**: Öffnen sich im Standardbrowser Ihres Betriebssystems.
- **Interne Dokument-Anker (`#abschnitts-titel`)**: Scrollen sanft zur passenden `H1–H6`-Überschrift im aktuellen Dokument.
- **Relative und Unterordner-Markdown-Links (`./chapter2.md`, `./sub/01_design.md#algorithmus`)**:
  - **Schreibgeschützt**: Ein einfacher Klick (Desktop) oder Tipp (Mobilgerät) öffnet das verlinkte `.md`-Dokument direkt in einem **neuen MarkSketch-Tab**.
  - **Bearbeitungsmodus**: Auf dem Desktop öffnen **`⌘+Klick`** (macOS) bzw. **`Ctrl+Klick`** (Windows) den Link im neuen Tab, ohne Ihre Cursor-Bearbeitung zu unterbrechen.

### Automatische Cloud-Berechtigung & mehrsprachige Zeichenkodierung (`v1.0.4`)
Beim Öffnen relativer Unterordner-Links auf Cloud-Laufwerken löst MarkSketch typische Betriebssystem-Hürden automatisch:
- **iCloud Drive (iOS · iPadOS · macOS)**: Erkennt noch nicht lokal geladene `.icloud`-Platzhalterdateien, stößt den Download automatisch an und öffnet das Dokument im Tab. Falls übergeordnete Ordnerrechte benötigt werden, genügt eine einmalige Ordnerauswahl für alle künftigen Unterlinks.
- **Android SAF (Storage Access Framework)**: Fehlt bei einzeln geöffneten Dateien die Berechtigung für Geschwister- oder Unterordner, öffnet sich automatisch der Ordner-Freigabedialog und der angeklickte Link wird sofort danach erneut im neuen Tab geladen.
- **Windows OneDrive (Dateien bei Bedarf)**: Bei verzögertem Abruf von Nur-Online-Dateien sorgt ein automatischer Wiederholungsmechanismus für zuverlässiges Laden.
- **Unicode-NFC/NFD-Normalisierung**: Dateinamen mit Umlauten oder mehrsprachigen Zeichen, die zwischen macOS (NFD) und Windows/Android (NFC) synchronisiert wurden, werden zuverlässig zugeordnet.
- **Automatische Kodierungserkennung**: Neben UTF-8 dekodiert MarkSketch auch ältere Dateien in **UTF-16, CP949, EUC-KR und Shift-JIS** ohne Zeichenfehler.

> **Profi-Tipp**: Legen Sie im Projektwurzelverzeichnis eine Datei `00_Master_Index.md` an und verlinken Sie alle Kapitel per `[Kapitel 1 Überblick](./01_planung/01-overview.md)`. So entsteht im Handumdrehen Ihr pfeilschnelles, vollständig offline nutzbares persönliches Wiki auf iCloud, OneDrive oder lokalem Speicher.

---

[← Zurück: 3.3 Fokus-Tools, Code-Faltung & 4 Themes]({{ '/de/start/editing/03-focus-folding-themes.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 4.1 Befehlspalette & Volltextsuche →]({{ '/de/start/productivity/01-command-palette-search.html' | relative_url }})
