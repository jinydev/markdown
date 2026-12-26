---
layout: docs
title: "7.3 GitHub Remote-Sync & PAT-Einrichtungsanleitung"
---

# 7.3 GitHub Remote-Sync & PAT-Einrichtungsanleitung

Verbinden Sie MarkSketch per verschlüsseltem HTTPS mit GitHub, um Ihre Markdown-Dokumente zwischen **macOS und Windows** zu sichern und zu synchronisieren. Auch für Einsteiger dauert die Einrichtung **unter 2 Minuten**.

---

{% include manual_figure.html lang="de" key="integrated_studio" %}

## Warum ist ein Personal Access Token (PAT) statt des Passworts nötig?

Aus Sicherheitsgründen erlaubt GitHub für Git-HTTPS-Vorgänge (Push/Pull) kein reguläres Kontopasswort. Stattdessen erstellen Sie einmalig ein App-spezifisches **Personal Access Token (PAT)** und speichern es verschlüsselt in MarkSketch.

| Token-Typ | Präfix | Berechtigung | Ideal für |
| :--- | :--- | :--- | :--- |
| **Classic PAT** *(Für Einsteiger empfohlen)* | `ghp_...` | Alle eigenen GitHub-Repositories (öffentlich & privat) | Schnelle Einrichtung für mehrere Notiz-Repositories |
| **Fine-grained PAT** *(Minimale Rechte)* | `github_pat_...` | Nur ausgewählte Repositories | Gezielte Freigabe einzelner Repositories |

---

## SCHRITT 1. PAT-Token auf GitHub erstellen

Öffnen Sie die **Git-Seitenleiste** in MarkSketch und klicken Sie oben auf **Remote- / GitHub-Anmeldeeinstellungen**.

### Option A. Empfohlen für Einsteiger — Classic PAT (`ghp_...`)

1. Klicken Sie auf **`Bei GitHub anmelden & Token erstellen (repo)`** *(Direktlink: [Classic PAT erstellen](https://github.com/settings/tokens/new?description=MarkSketch&scopes=repo))*.
2. Melden Sie sich im Browser bei GitHub an (inkl. 2FA).
3. Prüfen Sie, dass **Note** und der Bereich **`repo`** bereits vorausgewählt sind.
4. Wählen Sie unter **Expiration** die gewünschte Gültigkeitsdauer (z. B. `90 days` oder `No expiration`).
5. Klicken Sie unten auf **`Generate token`** und kopieren Sie sofort das angezeigte **`ghp_...`**-Token.

> ⚠️ **Wichtig:** GitHub zeigt das Token **nur ein einziges Mal** an. Kopieren Sie es sofort, bevor Sie die Seite schließen (bei Verlust einfach löschen und neu erstellen).

### Option B. Einzelne Repositories — Fine-grained PAT (`github_pat_...`)

1. Klicken Sie auf **`Fine-grained Token`** *(Direktlink: [Fine-grained PAT erstellen](https://github.com/settings/personal-access-tokens/new))*.
2. Vergeben Sie **Token name** und **Expiration** *(Standard ist `7 days`; `90 days` empfohlen)* und wählen Sie unter **Repository access** **`All repositories`** oder **`Only select repositories`**.
3. Klicken Sie im Bereich **Permissions** oben rechts auf **`+ Add permissions`** *(startet bei `Repositories 0`)*.
4. Haken Sie **`Contents`** an und stellen Sie die Berechtigung auf **`Read and write`** (`Metadata` wird automatisch `Read-only`).
5. Klicken Sie auf **`Generate token`** und kopieren Sie das **`github_pat_...`**-Token.

---

## SCHRITT 2. Token in MarkSketch prüfen

1. Kehren Sie zum Dialog **GitHub-Anmeldung & Remote-Repository** in MarkSketch zurück.
2. Fügen Sie das Token unter **Personal Access Token (PAT)** ein *(der Benutzername wird automatisch erkannt)*.
3. Klicken Sie auf **`Anmelden & Berechtigungen prüfen`**.
4. **GitHub-Benutzername**, **Commit-Autor (Name/E-Mail)** und Ihre **Repository-Liste** werden automatisch geladen.

---

## SCHRITT 3. Remote (`origin`) verbinden & testen

1. Wählen Sie Ihr Repository aus **Meine GitHub-Repositories** oder fügen Sie die **HTTPS-URL** ein (z. B. `https://github.com/benutzer/meine-notizen.git`).
   - *(SSH-URLs wie `git@github.com:...` lassen sich per Klick automatisch in HTTPS umwandeln.)*
2. Klicken Sie auf **`Live-Verbindung testen (HTTPS + Berechtigungen)`**.
3. Klicken Sie unten rechts auf **`Verschlüsselt speichern`**.

---

## SCHRITT 4. Pull / Push & Sicherheitsarchitektur

- **1-Klick-Synchronisation**: Nutzen Sie **Pull** und **Push** in der Git-Leiste; **`↑N` / `↓N`** zeigt ausstehende Commits.
- **Verschlüsselte Ablage außerhalb des Projekts**: Das PAT wird niemals im Klartext in `.git/config` abgelegt — **AES-256-GCM (`0600`) unter macOS** bzw. **benutzergebundene Windows-DPAPI**.

---

## Häufige Fehler (FAQ)

- **`401 Bad credentials`**: Prüfen Sie, ob ein gültiges PAT (kein Kontopasswort) ohne Leerzeichen eingefügt wurde.
- **`403 Permission denied` beim Push**: Bei Classic muss **`repo`** aktiv sein; bei Fine-grained das Repository ausgewählt und über **`+ Add permissions` → `Contents: Read and write`** hinzugefügt sein *(bei `Repositories 0` schlägt Push mit `403` fehl)*.
- **SSH-URL funktioniert nicht**: MarkSketch nutzt HTTPS + PAT (`https://github.com/user/repo.git`).

---

Weiter: [8.1 API-Schlüssel & Lokale LLM-Sicherheit →]({{ '/de/start/ai/01-api-keys-security.html' | relative_url }})
