---
layout: docs
title: "7.3 Remote-Repository (GitHub) & sichere PAT-Authentifizierung"
section: "Benutzerhandbuch"
version: MarkSketch v1.1.1
---

# 7.3 Remote-Repository (GitHub) & sichere PAT-Authentifizierung

Durch die Verbindung mit einem GitHub-Remote-Repository sichern und synchronisieren Sie Markdown-Dokumente samt Annotationen zuverlässig zwischen **macOS und Windows** *(iPad/iPhone setzen auf lokale Git-Versionskontrolle, Android auf Cloud-SAF-Synchronisation)*.

Auch wenn Sie GitHub zum ersten Mal anbinden, ist die Einrichtung in **weniger als 2 Minuten** abgeschlossen.

---

{% include manual_figure.html lang="de" key="integrated_studio" %}

<section class="ms-doc-section" markdown="1">
## Warum wird statt des GitHub-Passworts ein Token (PAT) verwendet?

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_git_diff_pat.jpg' | relative_url }}" alt="Warum wird statt des GitHub-Passworts ein Token (PAT) verwendet?" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Aus Sicherheitsgründen verbietet GitHub die direkte Verwendung Ihres normalen Anmeldepassworts für Git-Programme (HTTPS Push/Pull). Stattdessen erstellen Sie bei GitHub einen app-spezifischen Schlüssel — ein **Personal Access Token (PAT)** — und hinterlegen diesen verschlüsselt in MarkSketch.

| Token-Typ | Präfix | Berechtigungsumfang | Empfohlen für |
| :--- | :--- | :--- | :--- |
| **Classic Token** *(Empfohlen für Einsteiger)* | `ghp_...` | Alle Ihre GitHub-Repositories (öffentlich & privat) | Schnelle, unkomplizierte Verbindung mehrerer Dokument-Repositories |
| **Fine-grained Token** *(Erweiterte Sicherheit)* | `github_pat_...` | Nur gezielt ausgewählte Repositories | Strenge Rechtebegrenzung auf 1–2 bestimmte Projekt-Repositories |

> **Neu bei GitHub-Tokens?** Wir empfehlen die einfachste und fehlerunanfälligste **Methode A (Classic Token)**.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## SCHRITT 1. Personal Access Token (PAT) auf GitHub erstellen

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="SCHRITT 1. Personal Access Token (PAT) auf GitHub erstellen" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Öffnen Sie zunächst **Einstellungen (`⌘,`) → globales Tab `GitHub · Git` (`v1.1.1`)** oder klicken Sie im linken **Git-Panel** oben auf das **Remote-Verbindungssymbol**.

> **Globales `GitHub · Git`-Einstellungs-Tab (`v1.1.1`)**: Wenn Sie Ihren PAT und Ihre Standard-Commit-Autorendaten einmalig im Tab `GitHub · Git` hinterlegen, stehen Push und Pull automatisch in sämtlichen registrierten Arbeitsbereichen zur Verfügung.

</div>

<article class="ms-doc-article" markdown="1">
### Methode A. Empfohlen für Einsteiger — Classic Token in 1 Minute (`ghp_...`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="Methode A. Empfohlen für Einsteiger — Classic Token in 1 Minute (ghp_...)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. Klicken Sie im MarkSketch-Einstellungsfenster auf **`Im Browser bei GitHub anmelden & Token erstellen (repo-Recht)`** *(unter Windows: **`Classic-PAT-Seite öffnen`**)*.
   - Direktlink: [GitHub Classic-Token-Seite öffnen](https://github.com/settings/tokens/new?description=MarkSketch&scopes=repo)
2. Melden Sie sich im Browser bei Ihrem GitHub-Konto an *(inklusive Zwei-Faktor-Code, falls aktiviert)*.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

3. Folgende Felder sind bereits **automatisch vorausgefüllt**:
   - **Note (Beschreibung)**: `MarkSketch Mac` oder `MarkSketch`
   - **Select scopes (Berechtigungen)**: **`repo`** ist bereits angehakt *(Lese-/Schreibzugriff inkl. privater Repositories)*
4. Wählen Sie unter **Expiration (Ablaufzeit)** den gewünschten Zeitraum *(z. B. `90 days`, `1 year` oder `No expiration`)*.
5. Scrollen Sie ganz nach unten und klicken Sie auf den grünen Button **`Generate token`**.
6. Kopieren Sie die erzeugte Zeichenkette beginnend mit **`ghp_`** sofort über das Kopiersymbol in die Zwischenablage.
{: start="3"}

> **Wichtiger Hinweis**: Aus Sicherheitsgründen zeigt GitHub das Token **nur dieses eine Mal** an. Sobald Sie die Seite schließen oder neu laden, ist es nicht mehr einsehbar — kopieren Sie es daher sofort und fahren Sie direkt mit Schritt 2 fort *(falls Sie das Fenster versehentlich geschlossen haben, löschen Sie das alte Token und erstellen ein neues)*.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Methode B. Nur bestimmte Repositories — Fine-grained Token (`github_pat_...`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_git_diff_pat.jpg' | relative_url }}" alt="Methode B. Nur bestimmte Repositories — Fine-grained Token (github_pat_...)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Ideal, wenn Sie Zugriff ausschließlich auf 1–2 ausgewählte Repositories gewähren möchten:

1. Klicken Sie im Einstellungsfenster auf **`Fine-grained Token erstellen`**.
   - Direktlink: [GitHub Fine-grained-Token-Seite öffnen](https://github.com/settings/personal-access-tokens/new)

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

2. Vergeben Sie unter **Token name** einen klaren Namen (z. B. `MarkSketch`) und wählen Sie eine **Expiration** *(Standard ist `7 days`; wir empfehlen `90 days` oder `Custom`)*.
3. Wählen Sie unter **Repository access** entweder **`All repositories`** oder **`Only select repositories`** und markieren Sie die gewünschten Repositories.
4. Klicken Sie unten im Bereich **Permissions** rechts oben auf **`+ Add permissions`** *(standardmäßig steht hier `Repositories 0` — die Berechtigung muss zwingend hinzugefügt werden!)*.
5. Markieren Sie **`Contents`** und stellen Sie rechts im Dropdown auf **`Read and write`** *(dadurch wird `Metadata` automatisch als `Read-only` ergänzt)*.
6. Klicken Sie ganz unten auf **`Generate token`** und kopieren Sie das erzeugte **`github_pat_...`**-Token.
{: start="2"}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## SCHRITT 2. Token in MarkSketch einfügen & Konto automatisch prüfen

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/download/download_license_key.jpg' | relative_url }}" alt="SCHRITT 2. Token in MarkSketch einfügen & Konto automatisch prüfen" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Mit dem im globalen GitHub·Git-Tab verschlüsselt hinterlegten PAT führen Sie Push und Pull für alle Repositories aus und öffnen GitHub per Klick direkt im Standardbrowser.

1. Kehren Sie zum Fenster **GitHub-Anmeldung & Remote-Einstellungen** in MarkSketch zurück.
2. Fügen Sie das kopierte Token (`ghp_...` oder `github_pat_...`) in das Feld **`Personal Access Token (PAT)`** ein.
   - Über das **Augen-Symbol** rechts können Sie die Eingabe kurz sichtbar prüfen.
   - Das Feld **`GitHub-Benutzername`** darf leer bleiben — es wird bei der Prüfung automatisch ausgefüllt.
3. Klicken Sie auf **`GitHub-Anmeldung & Berechtigungen prüfen`**.
4. Nach erfolgreicher grüner Bestätigung füllt MarkSketch automatisch folgende Daten aus:
   - **GitHub-Benutzername**
   - **Standard-Commit-Autor / E-Mail** *(falls noch leer)*
   - **Berechtigungsstatus** (`repo`- bzw. `Fine-grained`-Schreibrecht)
   - **Liste Ihrer GitHub-Repositories**

</div>
</section>

<section class="ms-doc-section" markdown="1">
## SCHRITT 3. Remote-Repository (`origin`) verbinden & testen

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_git_studio.jpg' | relative_url }}" alt="SCHRITT 3. Remote-Repository (origin) verbinden & testen" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Falls Sie noch kein Repository auf GitHub angelegt haben, erstellen Sie zuvor unter [github.com/new](https://github.com/new) ein öffentliches oder privates Repository.

1. **Remote-URL (`origin`) festlegen**:
   - **Am einfachsten (Repository-Auswahl)**: Wählen Sie Ihr Repository direkt aus dem Menü **`Meine GitHub-Repositories`** — die HTTPS-Adresse wird automatisch eingetragen.
   - **Manuelle Eingabe**: Kopieren Sie auf GitHub unter **`<> Code` → `HTTPS`** die Adresse (z. B. `https://github.com/benutzername/meine-notizen.git`) und fügen Sie sie ein.
   - *(Tipp: Fügen Sie eine SSH-Adresse wie `git@github.com:...` ein, bietet MarkSketch sofort die Schaltfläche **`SSH-URL in HTTPS umwandeln`** an.)*
2. Klicken Sie auf **`Verbindung testen (HTTPS + Schreibrechte)`**, um Erreichbarkeit und Schreibberechtigung zu prüfen.
3. Prüfen Sie unten **Commit-Autor (`user.name` / `user.email`)** und klicken Sie rechts unten auf **`Verschlüsselt speichern`**.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## SCHRITT 4. Täglicher Sync: Pull, Push & GitHub im Browser öffnen

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="SCHRITT 4. Täglicher Sync: Pull, Push & GitHub im Browser öffnen" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Nach der Einrichtung synchronisieren Sie ganz ohne Terminal per Mausklick:

- **Pull (Änderungen abrufen)**: Holt neue Stände von anderen Geräten. Bei abweichenden Verläufen informiert MarkSketch klar über nötige Schritte.
- **Commit & Push (auf GitHub sichern)**: Geänderte Dateien stagen (`+`), Commit-Nachricht eingeben, **Committen** und anschließend **Push** klicken *(beim ersten Push wird der Upstream-Branch automatisch verknüpft)*.
- **Sync-Status-Badges**: In der Branch-Leiste zeigen **`↑N`** (ausstehende lokale Commits) und **`↓N`** (verfügbare Remote-Commits) den Stand auf einen Blick.
- **GitHub-Repository direkt im Standardbrowser öffnen (`v1.1.1`)**: Klicken Sie in der Git-Seitenleiste auf die angezeigte **`github.com/...`-Remote-Adresse** oder klicken Sie im Datei-Explorer mit der rechten Maustaste auf den verknüpften Arbeitsbereich und wählen **`GitHub — Im Standardbrowser öffnen`**, um Commits, Issues und Pull Requests direkt mit Ihrer bestehenden Browser-Anmeldung (auch für private Repositories) anzuzeigen.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## Wie ist Ihr Token geschützt? (AES-256-GCM · DPAPI)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="Wie ist Ihr Token geschützt? (AES-256-GCM · DPAPI)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Niemals im Klartext im Arbeitsordner oder in `.git/config`**: Ihr PAT wird niemals im Projektordner oder in `.git/config` abgelegt — selbst wenn Sie ein Repository öffentlich teilen, kann Ihr Token nicht abfließen.
- **macOS**: Verschlüsselt via **AES-256-GCM** in einer app-privaten Sicherheitsdatei (Dateirechte `0600` nur für den Eigentümer) und ausschließlich kurzzeitig im Arbeitsspeicher für HTTPS-Push/Pull entschlüsselt.
- **Windows**: Gesichert im benutzergebundenen **Windows DPAPI**-Speicher (nur unter Ihrem Windows-Konto entschlüsselbar) mit sicherer Übergabe an `git.exe`.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## Häufige Fragen & Fehlerbehebung (FAQ)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="Häufige Fragen & Fehlerbehebung (FAQ)" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### F1. Fehler `401 Bad credentials` oder Authentifizierung fehlgeschlagen

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/download/download_license_key.jpg' | relative_url }}" alt="F1. Fehler 401 Bad credentials oder Authentifizierung fehlgeschlagen" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Häufige Ursachen sind ein normales GitHub-Passwort statt eines PATs, versehentliche Leerzeichen am Anfang/Ende oder ein abgelaufenes Token.
- Erstellen Sie unter Schritt 1 ein neues Token, fügen Sie es sauber ein und klicken Sie auf **`GitHub-Anmeldung & Berechtigungen prüfen`**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### F2. Anmeldung klappt, aber `Push` meldet `403 Permission denied`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_git_diff_pat.jpg' | relative_url }}" alt="F2. Anmeldung klappt, aber Push meldet 403 Permission denied" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Dem Token fehlt das **Schreibrecht** für das Repository:
  - **Classic Token**: Prüfen Sie, ob beim Erstellen **`repo`** angehakt war.
  - **Fine-grained Token**: Prüfen Sie, ob unter **Repository access** das gewünschte Repository eingeschlossen ist und unter **Permissions → `+ Add permissions`** das Recht **`Contents`** auf **`Read and write`** steht *(bei `Repositories 0` funktioniert der Login, aber Push liefert `403`)*.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### F3. Eine `git@github.com:user/repo.git`-Adresse verbindet sich nicht

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="F3. Eine git@github.com:user/repo.git-Adresse verbindet sich nicht" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- MarkSketch nutzt für eine einfache Einrichtung ohne SSH-Schlüsselverwaltung konsequent **HTTPS + PAT**.
- Tragen Sie `https://github.com/user/repo.git` ein oder klicken Sie unter dem Eingabefeld auf **`SSH-URL in HTTPS umwandeln`**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### F4. Token verloren oder Einrichtung auf einem zweiten PC

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="F4. Token verloren oder Einrichtung auf einem zweiten PC" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Bestehende Tokens lassen sich auf GitHub nicht erneut anzeigen. Erstellen Sie unter **Settings → Developer settings → Personal access tokens** einfach ein neues Token und widerrufen (`Revoke` / `Delete`) Sie nicht mehr benötigte alte Schlüssel.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← Zurück: 7.2 Commits, Snapshots & Branches]({{ '/de/start/git/02-commits-snapshots-branches.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: 8.1 KI-API-Schlüssel & Verschlüsselung →]({{ '/de/start/ai/01-api-keys-security.html' | relative_url }})

</div>
</article>
</section>
