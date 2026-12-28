---
layout: docs
title: "1.1 Installation & Bildschirmaufbau"
section: "Erste Schritte & Einrichtung"
version: MarkSketch v1.1.1
---

# 1.1 Installation & Bildschirmaufbau

MarkSketch bietet Ihnen je nach Betriebssystem und bevorzugter Bezahlmethode zwei Installationswege: **1. über die offiziellen App Stores** oder **2. als eigenständige Version per Direktkauf (Standalone · Einmalkauf über Polar)**. **Der Funktionsumfang der App ist bei beiden Varianten zu 100 % identisch** — lediglich die Lizenzaktivierung und der Update-Mechanismus unterscheiden sich.

## Vergleich der beiden Installations- und Kaufwege

| Merkmal | Methode 1 · Offizielle App Stores | Methode 2 · Direktkauf (Windows Standalone) |
| :--- | :--- | :--- |
| **Vertriebskanal** | **Apple App Store · Microsoft Store · Google Play** | **Direkter Download** als macOS `.dmg` oder Windows `.exe` über die offizielle Website (`mark.jiny.app`) |
| **Funktionsumfang** | **100 % identisch** (Editor · Rand-Annotation · Tafel · 16:9-Präsentation · MP4-Aufnahme · Diktat · Git · KI) | **100 % identisch** |
| **Bezahlung & Lizenz** | Store-In-App-Kauf (**Abo Basic/Pro/Premium** sowie Einmalkauf Lifetime wählbar) | **Kein Abo · Ausschließlich Einmalkauf-Dauerlizenz (`$79.99`, Polar.sh MoR)** → Aktivierung per Seriennummer *(inkl. Offline-Schlüssel `MSK1-...`)* |
| **Updates** | Automatische Hintergrund-Updates über den jeweiligen App Store | Beim Ausführen eines neuen Installers wird eine bestehende Installation automatisch erkannt (Update oder Deinstallation wählbar) |
| **Empfohlen für** | Nutzer, die automatische Updates und ein zentrales Store-Konto bevorzugen | Nutzer, die eine abofreie Dauerlizenz wünschen oder Windows-PCs bzw. Institutionen ohne Store-Zugang |

### Methode 1 · Offizielle App Stores (direkter Wechsel zur jeweiligen Store-Seite)
{% include store_badges.html local_anchor=true %}

### <a id="install-direct"></a>Methode 2 · Direkter Download &amp; Polar-Einmallizenz (Windows Standalone)
{% include standalone_download.html %}

---

### Anleitung für Windows Standalone: Direktkauf & Polar-Seriennummer

1. **Installationsdatei herunterladen & Installationsassistent starten**
   - Laden Sie oben den passenden Installer für Ihre PC-Architektur herunter und führen Sie ihn aus:
     - Reguläre Intel-/AMD-64-Bit-Windows-PCs: [`MarkSketch_Setup_1.1.1_x64.exe`]({{ '/downloads/windows/MarkSketch_Setup_1.1.1_x64.exe' | relative_url }}) (`51.6 MB`)
     - ARM64-Windows-PCs (Surface Pro 11 · Snapdragon X · Parallels): [`MarkSketch_Setup_1.1.1_ARM64.exe`]({{ '/downloads/windows/MarkSketch_Setup_1.1.1_ARM64.exe' | relative_url }}) (`47.4 MB`)
   - Der Installationsassistent unterstützt **8 Sprachen**, installiert MarkSketch unter `JinyDev\MarkSketch` und registriert automatisch die Dateizuordnung für `.md`/`.markdown` sowie den Eintrag in der Systemsteuerung. Wenn Sie den Installer auf einem bereits eingerichteten PC erneut ausführen, können Sie zwischen **Aktualisieren/Reparieren** und **Deinstallieren** wählen.
   - *(Hinweis zu Windows SmartScreen)* Falls beim ersten Start der direkt heruntergeladenen `.exe`-Datei der Windows-Schutzhinweis erscheint, klicken Sie auf **`Weitere Informationen → Trotzdem ausführen`**.
2. **30 Tage kostenloser Vollfunktionstest**
   - Unmittelbar nach der Installation testen Sie 30 Tage lang alle Premium-Funktionen kostenlos — ohne Hinterlegung einer Zahlungskarte.
3. **Einmalige Dauerlizenz über Polar.sh (MoR) erwerben**
   - Klicken Sie oben auf **`Lifetime-Lizenz über Polar kaufen`** (oder in der App auf **`Über Polar kaufen`**), um die Checkout-Seite von **Polar.sh** zu öffnen.
   - Polar fungiert als offizieller **Merchant of Record (MoR)** und wickelt internationale Kartenzahlungen sowie steuerkonforme Rechnungen (MwSt./VAT/GST) sicher ab. Direkt nach dem Kauf wird Ihre persönliche **Seriennummer automatisch per E-Mail zugestellt**.
4. **Seriennummer in der App aktivieren & auf einen neuen PC übertragen**
   - Klicken Sie rechts oben in MarkSketch auf das Test-Badge (oder öffnen Sie **`Einstellungen → Seriennummer eingeben / kaufen`**), fügen Sie Ihre **Polar-Seriennummer** ein und klicken Sie auf **`Seriennummer aktivieren`**, um alle Premium-Funktionen dauerhaft freizuschalten.
   - *(Beta-Tester / Partner / Institutionen)* Vom Entwickler ausgestellte Offline-Signaturschlüssel (`MSK1-...`) lassen sich im selben Feld sofort und ohne Internetverbindung aktivieren.
   - Beim Umzug auf einen neuen PC deaktivieren Sie die bestehende Maschine unter **`Einstellungen → Lizenzinformationen / Freigeben → Lizenz auf diesem PC deaktivieren`** (oder im **Polar-Kundenportal**) und geben die Seriennummer anschließend auf dem neuen PC ein.

---

{% include manual_figure.html lang="de" key="workbench" %}

## 1. Systemanforderungen nach Plattform

### macOS
- **Unterstütztes OS**: macOS 14.0 (Sonoma) oder neuer (Apple Silicon & Intel)
- **Besonderheiten**: Reine native macOS-App · integrierte Git-Versionskontrolle · Finder Quick Look · 8 Sprachen
- **Vertriebskanal**: **Apple App Store** (einheitliches Abo für Mac, iPad & iPhone) sowie direkter DMG-Download

### Windows
- **Unterstütztes OS**: Windows 10 (Build 19041+) / Windows 11 (`x64` & `ARM64` nativ)
- **Nativer Stack**: WinUI 3 + Windows App SDK 1.6 + integriertes Edge WebView2 (Mica UI)
- **Vertriebskanal**: Offizielles MSIX-Paket im **Microsoft Store** sowie **Standalone-`.exe` zum Direktdownload mit Polar-Einmalkauf**

### iPad & iPhone
- **Unterstütztes OS**: iPadOS 17.0 oder neuer · iOS 17.0 oder neuer (Universal-App)
- **Besonderheiten**: Reine native iPadOS-/iOS-App · Apple Pencil Handballenerkennung · integriertes Git · 8 Sprachen
- **Vertriebskanal**: **Apple App Store** (ein gemeinsamer Kauf mit macOS)

### Android
- **Unterstütztes OS**: Android 8.0 (API 26) oder neuer — Smartphones, Foldables und 14"-Tablets
- **Nativer Stack**: 100 % reines Java 17 + AndroidX + Material 3 + WebView
- **Vertriebskanal**: **Google Play** (einheitlich für alle Formfaktoren)

> **30 Tage kostenloser Premium-Volltest ab dem ersten Start**: Auf allen Plattformen testen Sie sofort nach der Installation 30 Tage lang alle Funktionen ohne Angabe von Zahlungsdaten. Auch nach Ablauf der Testphase bleiben das Lesen lokaler `.md`-Dateien (schreibgeschützt) sowie die 4 Basis-Exportformate (PDF · HTML · GitHub-`.md` · kombiniertes `.md`) dauerhaft kostenlos.

---

## 2. Detaillierte Installationsanleitung nach Plattform

{% include manual_visual.html img="/assets/img/features/platform_02_windows.jpg" caption="Installieren Sie MarkSketch per Mausklick über die offiziellen App Stores oder direkt als Windows-.exe bzw. Apple-notarisierte macOS-.dmg mit 30-tägigem Premium-Test." %}

### <a id="install-apple"></a>1. Apple App Store — macOS · iPad · iPhone

MarkSketch wird im **Mac App Store** sowie im **iOS/iPadOS App Store** als einheitliche Universal-App bereitgestellt.

#### Installation auf macOS
1. Öffnen Sie auf Ihrem Mac die **App Store**-App und suchen Sie nach **`MarkSketch`**.
2. Klicken Sie auf **`Laden`**. Die App wird nach Apple-Signaturprüfung automatisch im Ordner `Programme (Applications)` installiert.
3. Nach dem ersten Start klicken Sie links im Explorer auf **`Ordner zum Arbeitsbereich hinzufügen` (`⇧⌘O`)**, um einen bestehenden lokalen Markdown-Ordner oder Ihren **iCloud Drive**-Ordner direkt einzubinden.
4. *(Bei Nutzung der direkten DMG-Version)* Öffnen Sie für Apple Silicon `MarkSketch-1.1.1-Standalone-arm64.dmg` bzw. für Intel-Macs `MarkSketch-1.1.1-Standalone-x86_64.dmg` (offiziell von Apple notarisiert) und ziehen Sie `MarkSketch.app` in den Ordner `Applications`.

#### Installation auf iPad & iPhone
1. Suchen Sie im **App Store** auf Ihrem iPad oder iPhone nach **`MarkSketch`** und tippen Sie auf **`Laden`**.
2. Nach dem Öffnen stehen sofort der Standard-Dokumentenordner und die Willkommensanleitung bereit. Sie können frei zwischen drei Speicherorten wählen: **1. App-interner Ordner, 2. Lokaler Geräteordner, 3. iCloud Drive**.
3. Wenn Sie bereits ein Apple-Abo oder eine Lifetime-Lizenz auf dem Mac nutzen, reicht unter **`Einstellungen → Käufe wiederherstellen`** ein einziger Tipp, um die Lizenz ohne Zusatzkosten auf iPad und iPhone zu übernehmen.

---

### <a id="install-windows"></a>2. Microsoft Store — Windows 10 / 11 (`x64` & `ARM64`)

Die Windows-Store-Version wird als offizielles **MSIX-Paket** verteilt und lässt sich ohne manuelle Laufzeitumgebungen sauber installieren, aktualisieren und deinstallieren.

1. Öffnen Sie im Windows-Startmenü den **Microsoft Store** und suchen Sie nach **`MarkSketch`**.
2. Klicken Sie auf **`Herunterladen / Installieren`**. Das zur PC-Architektur (`x64` Intel/AMD oder `ARM64` Snapdragon X) passende native Paket wird automatisch installiert.
3. Nach Abschluss werden folgende Integrationen automatisch eingerichtet:
   - **Windows-Explorer-Dateizuordnung**: Ein Doppelklick auf `.md`-, `.markdown`- oder `.mkd`-Dateien öffnet diese direkt in MarkSketch.
   - **Standardordner & automatische OneDrive-Erkennung**: `Dokumente\MarkSketch` wird vorbereitet; ist `%OneDrive%\MarkSketch` vorhanden, wird dieser Ordner automatisch im Arbeitsbereich registriert.
   - **Integriertes Edge WebView2**: MarkSketch nutzt das in Windows 11 bereits vorhandene Edge WebView2 samt Mica-Oberfläche für schnelle, gestochen scharfe Darstellung.

---

### <a id="install-android"></a>3. Google Play — Android Smartphones · Foldables · 14"-Tablets

Die Android-Version wurde ohne Kotlin- oder Flutter-Overhead in **100 % reinem Java 17 nativ** entwickelt und läuft flüssig von älteren Smartphones (Android 8.0 / Galaxy-Note-8-Klasse) bis zu aktuellen Foldables (Galaxy Z Fold) und 14-Zoll-Tablets.

1. Öffnen Sie den **Google Play Store** auf Ihrem Smartphone oder Tablet und suchen Sie nach **`MarkSketch`**.
2. Tippen Sie auf **`Installieren`** und starten Sie die App. Das Layout passt sich automatisch an Ihre Bildschirmgröße an:
   - **Smartphones**: Einspaltiger Explorer für Einhandbedienung + obere Symbolleiste + Wischgeste nach links für neue Dokumente
   - **Foldables**: Verlustfreier Übergang zwischen geschlossen (einspaltig) und aufgeklappt (zweispaltiger Explorer + Split-Ansicht)
   - **14"-Tablets / Samsung DeX**: Desktop-ähnlicher zweispaltiger Explorer + 1:1-Split-Bearbeitung + Tastaturkürzel für externe Tastaturen
3. Verbinden Sie über die unteren Explorer-Aktionen einen **lokalen Geräteordner** oder **Google Drive / OneDrive** über den offiziellen Android-Dateiauswahldialog (SAF), um Ihre `.md`-Dateien samt `.mkink`-Annotationen direkt zu verwalten.

---

## 3. Desktop-Bildschirmaufbau (6 Hauptbereiche unter macOS & Windows)

![MarkSketch Desktop-Bildschirmaufbau mit 6 Hauptbereichen]({{ '/assets/img/screenshots/de/main-preview.png' | relative_url }})

macOS und Windows teilen dieselben **6 klar gegliederten Arbeitsbereiche**, damit Sie sich ohne Ablenkung auf lokale Markdown-Verwaltung und konzentriertes Schreiben fokussieren können.

### 1. Obere Titelleiste (Fensterkopf)
- Inline-Umbenennung per Klick auf den Dateinamen, **`Speichern`** (`⌘S` / `Ctrl+S`), **`Neu laden`** bei externen Änderungen (`⇧⌘R` / `Ctrl+Shift+R`), Dokumentensuche (`⌘F` / `Ctrl+F`), KI-Panel (`⌥⌘A` / `Ctrl+Shift+A`) und Einstellungen (`⌘,`) in einer kompakten Zeile.

### 2. Formatierungsleiste (unter der Titelleiste)
- Rückgängig (`⌘Z` / `Ctrl+Z`) und Wiederherstellen, Überschriften H1–H3, Textauszeichnung, Listen, Links, Bilder, **Markdown2-Spalten und Callouts**, Tabellen, Code und Formeln.
- Ganz rechts befinden sich Direktumschalter für Zoom, Zeilennummern-Spalte und den Annotationsmodus (`⌥⌘D` / `Ctrl+D`).

### 3. Linke Mini-Leiste (Fensterrand links)
- Fest verankerte Symbole für Arbeitsbereich (`⌃⌘1` / `Ctrl+Shift+1`), Gliederungsbaum (`⌃⌘2` / `Ctrl+Shift+2`), Git-Versionskontrolle (`⌃⌘3` / `Ctrl+Shift+3`), Bearbeitungssperre, Annotation und Einstellungen.

### 4. Animierte Overlay-Schublade (neben der Mini-Leiste)
- Arbeitsbereich-Explorer, hierarchische Gliederung (H1–H6) und Git-Panel gleiten sanft über den Rand ein und aus, sodass Layout-Flackern im Vorschautext minimiert wird.

### 5. Hauptdokumentbereich (Mitte)
- Wechseln Sie nahtlos zwischen **direkter Vorschau-Bearbeitung (mit standardmäßigem Schreibschutz)**, **Code-Quelltext** und **1:1-Split-Modus**.

### 6. Untere Statusleiste (Fensterfuß)
- **Schreibschutz-Schalter (`Schreibgeschützt` ↔ `Bearbeitung aktiv`)**, Wort-, Zeichen- und Zeilenzahl sowie geschätzte Lesezeit, Auto-Save-Status, Ansichtsmodus (`Vorschau / Code / Split`), Fokus- und Schreibmaschinenmodus sowie 4 Editorial-Themes.

---

## 4. Adaptives Layout für Tablets, Foldables und Smartphones (iPad · iPhone · Android)

{% include manual_visual.html img="/assets/img/features/man_mobile_swipe.jpg" caption="Reine native Oberfläche, die sich automatisch an iPad, iPhone, Android-Smartphones, Foldables und 14-Zoll-Tablets anpasst." %}

![MarkSketch Tablet-Split-Bearbeitung und Live-Annotation]({{ '/assets/img/screenshots/android-tablet-split.png' | relative_url }})

### iPad & 14"-Android-Tablets (inkl. DeX)
- **Explorer**: **Zweispaltiger Explorer** mit Dateibaum links und Live-Vorschau rechts.
- **Editor**: Dateiname in der Kopfleiste, **Vorschau / Code / 1:1-Split**, Apple-Pencil- bzw. S-Pen-Handballenerkennung sowie Tastaturkürzel für Magic Keyboard und externe Tastaturen.

### Foldable-Smartphones (z. B. Galaxy Z Fold)
- **Nahtlose Kontinuität**: Auf dem Außendisplay erscheint der einspaltige Explorer; beim Aufklappen wechselt die App ohne Verlust des Arbeitszustands in **zweispaltigen Explorer + Split-Bearbeitung**.

### iPhone & klassische Smartphones
- **Optimiert für Einhandbedienung**: Übersichtliche einspaltige Liste mit oberen Aktionssymbolen (Einstellungen, neuer Ordner, `+`), **Wischen nach links für ein neues Dokument**, einblendbare Gliederung links, standardmäßiger Schreibschutz mit Ein-Tipp-Freigabe unten sowie Ein-Finger-Zeichnen / Zwei-Finger-Scrollen.

---

[← Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 1.2 Menüs & 6 Arbeitsbereiche →]({{ '/de/start/getting-started/02-layout.html' | relative_url }})
