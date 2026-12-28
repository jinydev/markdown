---
layout: docs
title: "2.1 Espaces de travail & Explorateur de fichiers"
section: "Espaces de travail & Fichiers"
version: MarkSketch v1.1.1
---

# 2.1 Espaces de travail (Workspace) & Explorateur de fichiers (`⌃⌘1` / `Ctrl+Shift+1`)

MarkSketch est une application Markdown **Local-First** qui n'enferme jamais vos documents dans une base de données propriétaire ou un serveur cloud fermé. Comme dans VS Code, vous ouvrez et organisez directement vos **fichiers `.md` standard** dans vos dossiers locaux ou cloud, garantissant une compatibilité à 100 % avec tout autre éditeur, outil Git ou solution de sauvegarde.

---

{% include manual_figure.html lang="fr" key="workbench" %}

<section class="ms-doc-section" markdown="1">
## 1. Architecture des espaces de travail locaux et cloud par plateforme

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="1. Architecture des espaces de travail locaux et cloud par plateforme" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Connectez directement vos dossiers locaux ainsi qu'iCloud, OneDrive et Google Drive sur macOS, Windows, iPad, iPhone et Android pour synchroniser vos .md et .mkink.

</div>

<article class="ms-doc-article" markdown="1">
### macOS

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="macOS" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Dossiers multi-racines illimités** : utilisez `⇧⌘O` ou le menu contextuel de l'explorateur pour ajouter autant de dossiers locaux que souhaité (mémorisés de façon permanente via Security-Scoped Bookmarks).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Proposition d'ajout automatique à l'espace de travail lors de l'ouverture d'un fichier isolé (`v1.1.0`)** : lorsque vous ouvrez directement un fichier `.md` ou `.pdf` depuis le Finder dans un dossier non encore enregistré, MarkSketch vous propose une seule fois d'ajouter ce dossier à l'espace de travail afin de parcourir facilement les autres fichiers et sous-dossiers *(la question n'est jamais répétée pour les dossiers déjà enregistrés)*.
- **Synchronisation cloud** : ajoutez simplement vos dossiers locaux synchronisés **iCloud Drive**, OneDrive, Dropbox ou Google Drive comme espaces de travail.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Windows

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Dossier de documents par défaut** : `%USERPROFILE%\Documents\MarkSketch` est créé automatiquement comme espace de travail initial, et l'Explorateur Windows ouvre directement les fichiers `.md`, `.markdown`, `.mkd` et `.pdf`.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Proposition d'ajout automatique lors de l'ouverture d'un fichier isolé (`v1.1.0`)** : ouvrir un fichier situé hors espace de travail propose une fois d'ajouter son dossier parent pour naviguer librement dans l'arborescence.
- **Détection automatique OneDrive** : si `%OneDrive%\MarkSketch` existe, il est détecté et enregistré automatiquement ; vous pouvez également ajouter un nombre illimité de dossiers locaux ou cloud avec `Ctrl+Shift+O`.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### iPad · iPhone (3 espaces de stockage)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="iPad · iPhone (3 espaces de stockage)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **1. Dossier interne de l'application** : prêt immédiatement sans aucune configuration.
- **2. Dossier local externe de l'appareil** : connectez un dossier sur « Sur mon iPad / iPhone » afin que vos fichiers restent conservés même si vous désinstallez l'application.
- **3. iCloud Drive** : synchronisez automatiquement vos documents `.md` et vos annotations `.mkink` entre Mac, iPad et iPhone.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Android (3 espaces de stockage · SAF)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="Android (3 espaces de stockage · SAF)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **1. Dossier interne (`MarkSketchDocs`)** : espace prêt à l'emploi pour rédiger aussitôt.
- **2. Dossier local de l'appareil** : connectez un dossier du stockage interne ou d'une carte SD via le sélecteur officiel Android (SAF) pour conserver vos fichiers indépendamment de l'application.
- **3. Stockage cloud (Google Drive · OneDrive · Dropbox)** : connectez un dossier cloud entier ou ouvrez directement un fichier individuel.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

> **Garantie de sécurité lors du retrait d'un espace de travail** : supprimer un dossier racine de la liste des espaces de travail dans MarkSketch ne supprime jamais les fichiers réels sur votre disque ou dans le cloud ; cela retire uniquement le lien dans la barre latérale.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Gestion rapide des fichiers, balayage mobile et déplacement sécurisé

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="2. Gestion rapide des fichiers, balayage mobile et déplacement sécurisé" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Explorateur Pro v1.1.1 : création de sous-dossiers, déplacement par glisser-déposer entre dossiers et espaces de travail (avec .mkink), renommage protégeant .md et insertion de tableaux Excel/CSV.

</div>

<article class="ms-doc-article" markdown="1">
### 1. Création, déplacement, renommage et suppression (`Explorateur Pro v1.1.1`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="1. Création, déplacement, renommage et suppression (Explorateur Pro v1.1.1)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Nouveau fichier / sous-dossier dans le dossier sélectionné** : faites un clic droit sur une racine ou un sous-dossier, ou utilisez les icônes **`Nouveau fichier` / `Nouveau dossier`** en haut de l'explorateur pour créer aussitôt des fichiers ou des sous-dossiers (y compris des chemins imbriqués comme `chapitres/semaine01`).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Glisser-déposer intra et inter-espaces de travail & menu Déplacer (suivi automatique de `.mkink`)** : déplacez fichiers et dossiers par glisser-déposer ou clic droit **`Déplacer...`** dans le même espace de travail ou vers un autre. Les déplacements circulaires (déplacer un dossier parent dans l'un de ses sous-dossiers) sont automatiquement bloqués, et les fichiers d'annotation compagnons `.mkink` / `.pdf.mkink` ainsi que les onglets ouverts sont mis à jour simultanément.
- **Renommage avec protection automatique de `.md` & duplication** : lors du renommage d'un fichier Markdown, l'extension `.md` est masquée puis rétablie automatiquement à la validation pour éviter toute suppression accidentelle. La commande **`Dupliquer`** copie également le fichier `.mkink` associé.
- **Filtre rapide · 4 modes de tri · fichiers cachés · copie du chemin** : filtrage instantané par nom, 4 tris (Nom A→Z / Z→A · Dernière modification · Type de fichier), affichage des fichiers cachés, tout développer/réduire et copie du chemin absolu ou relatif.
- **Clic droit sur une racine d'espace de travail → Ouvrir le dépôt GitHub (`v1.1.1`)** : si l'espace de travail est relié à un dépôt distant GitHub (`origin`), faites un clic droit sur la racine puis choisissez **`GitHub — Ouvrir dans le navigateur par défaut`** pour ouvrir immédiatement le dépôt dans votre navigateur système (compatible avec vos sessions de connexion aux dépôts privés).
- **Insertion en tableau par clic droit sur Excel (`.xlsx`) / CSV (`v1.1.1`)** : faites un clic droit sur un fichier `.xlsx`, `.csv` ou `.tsv` dans l'explorateur pour l'insérer directement sous forme de tableau Markdown dans le document actif.
- **Afficher dans le gestionnaire de fichiers du système** : sur bureau, faites un clic droit → **`Afficher dans le Finder` (macOS)** ou **`Ouvrir dans l'Explorateur Windows` (Windows)**.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Nouveau document instantané par balayage vers la gauche (iPad · iPhone · Android)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_mobile_swipe.jpg' | relative_url }}" alt="2. Nouveau document instantané par balayage vers la gauche (iPad · iPhone · Android)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Sur mobile et tablette, notez vos idées avant même de réfléchir au nom du fichier :

1. Depuis la liste des fichiers, **balayez vers la gauche** pour ouvrir instantanément un éditeur vierge (passage automatique en **mode scindé** sur tablette Android 14 pouces).
2. Saisissez vos notes ou annotez, puis touchez Retour : la **fenêtre d'enregistrement** s'affiche.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

3. Le **premier titre `#`** du texte est automatiquement proposé comme nom de fichier ; choisissez le dossier de destination (interne, local ou iCloud / Google Drive / OneDrive) et validez en un toucher.
{: start="3"}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Recherche globale, visionneuse d'images native & lecteur PDF (`v1.1.0`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt="3. Recherche globale, visionneuse d'images native & lecteur PDF (v1.1.0)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

{% include manual_figure.html lang="fr" key="workspace_search" %}

</div>

<article class="ms-doc-article" markdown="1">
### Recherche globale dans l'espace de travail (`⇧⌘F`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_quickopen_modes.jpg' | relative_url }}" alt="Recherche globale dans l'espace de travail (⇧⌘F)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Sur macOS, recherchez instantanément dans le contenu de tous les fichiers Markdown de l'ensemble de vos espaces de travail et accédez directement à la ligne correspondante.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Visionneuse d'images native (`10 % – 500 %`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="Visionneuse d'images native (10 % – 500 %)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Cliquez sur une image (`png`, `jpg`, `webp`, `heic`, `svg`, etc.) dans l'explorateur macOS pour l'afficher sans fermer votre document en cours, avec curseur de zoom, pincement, fond en damier et bouton **`Insérer dans le document`**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Lecteur PDF en lecture seule & annotation `.pdf.mkink` (toutes plateformes · `v1.1.0`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt="Lecteur PDF en lecture seule & annotation .pdf.mkink (toutes plateformes · v1.1.0)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Cliquez sur n'importe quel fichier `.pdf` de l'arborescence pour l'ouvrir dans la visionneuse lecture seule qui protège le PDF d'origine, annoter sur plusieurs pages via `.pdf.mkink` et présenter en 16:9. Consultez [6.5 Lecteur PDF · `.pdf.mkink` · Présentation PDF]({{ '/fr/start/annotation/05-pdf-viewer-ink.html' | relative_url }}).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← Précédent : 1.3 Essai 30 jours, Plans & Restauration]({{ '/fr/start/getting-started/03-plans-restore.html' | relative_url }}) | [Accueil du manuel]({{ '/fr/start/index.html' | relative_url }}) | [Suivant : 2.2 Multi-onglets · Récents · Ouverture rapide →]({{ '/fr/start/workspace/02-multitab-quickopen.html' | relative_url }})

</div>
</article>
</section>
