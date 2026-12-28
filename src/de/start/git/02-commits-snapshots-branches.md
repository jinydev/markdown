---
layout: docs
title: "7.2 Commits, KI-Commit-Nachrichten, Snapshots & Branches"
section: "Benutzerhandbuch"
version: MarkSketch v1.1.1
---

# 7.2 Commits, KI-Commit-Nachrichten, Snapshot-Wiederherstellung & Branches

{% include manual_figure.html lang="de" key="git_sidebar" %}

## 1. Commits erstellen & KI-Commit-Nachricht generieren
1. Geben Sie im Textfeld oben im Git-Panel eine kurze Zusammenfassung Ihrer Änderungen ein (**macOS · Windows · iPad · iPhone**).
2. **Automatische KI-Commit-Nachricht (macOS · iPad · iPhone · Premium)**: Klicken Sie auf **`KI-Nachricht generieren`**, damit die KI den aktuellen Diff (Staging oder Arbeitsbaum) analysiert und eine präzise Commit-Nachricht vorschlägt *(erfordert einen in den Einstellungen hinterlegten KI-API-Schlüssel oder ein lokales LLM)*.
3. Klicken Sie auf **`Committen`** (Windows: **`Stagen & Committen`**), um den neuen Snapshot dauerhaft festzuhalten.
4. **Automatische Autorenangaben**: macOS und iPadOS nutzen die in den Git-/Remote-Einstellungen hinterlegten Autorendaten (oder den Standard `MarkSketch User`), Windows übernimmt lokal `git config user.name/email`.

---

## 2. Vergangene Commit-Snapshots ansehen & per Klick wiederherstellen (macOS)

{% include manual_visual.html img="/assets/img/git/promo_git_snapshot_time.jpg" caption="Klicken Sie auf einen früheren Eintrag in der Commit-Chronik, prüfen Sie den damaligen Quelltext sofort und stellen Sie den gewünschten Snapshot mit einem Klick sicher wieder her." %}

Wenn Sie nach größeren Überarbeitungen einen früheren Absatz oder den kompletten Altstand benötigen, reisen Sie wie mit einer Zeitmaschine zurück *(iPad und iPhone unterstützen das Einsehen der jüngsten Commit-Chronik)*:

1. Klicken Sie unten im Git-Panel in der **Commit-Chronik** auf den gewünschten früheren Commit.
2. Im **Snapshot-Betrachter** sehen Sie alle damals geänderten Dateien sowie den vollständigen Markdown-Quelltext jenes Zeitpunkts.
3. Klicken Sie auf **Wiederherstellen**, um das Dokument sicher zurückzusetzen — der Zustand unmittelbar vor der Wiederherstellung bleibt zusätzlich über Rückgängig (**`⌘Z`**) geschützt.

---

## 3. Branch-Verwaltung (Wechseln & neuen Branch erstellen — macOS)
Für neue Buchauflagen, größere Umstrukturierungen oder experimentelle Entwürfe arbeiten Sie auf einem eigenen Branch, ohne den Hauptstand (`main`) anzutasten *(Windows, iPad und iPhone zeigen den aktuell aktiven Branch an)*:

- **Branch wechseln**: Wählen Sie im Branch-Auswahlmenü oben im Git-Panel einfach einen anderen lokalen Branch.
- **Neuen Branch erstellen**: Klicken Sie im Branch-Menü auf **`Neuen Branch erstellen...`**, geben Sie einen Namen ein (z. B. `draft/kapitel2`) und starten Sie sofort auf dem neuen Branch ab dem aktuellen Commit.
- Bei ungespeicherten Änderungen mit potenziellem Konflikt weist MarkSketch rechtzeitig darauf hin, damit keine Daten verloren gehen.

---

[← Zurück: 7.1 Repository initialisieren, Diff & Staging]({{ '/de/start/git/01-init-diff-staging.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 7.3 Remote-Sync & PAT-Sicherheit →]({{ '/de/start/git/03-remote-pat-security.html' | relative_url }})
