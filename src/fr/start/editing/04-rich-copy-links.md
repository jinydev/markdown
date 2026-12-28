---
layout: docs
title: "3.4 Copie enrichie · Collage intelligent · Liens relatifs et cloud"
section: "Édition & Mise en forme"
version: MarkSketch v1.1.1
---

# 3.4 Copie enrichie · Collage intelligent · Liens relatifs et cloud

Ces outils essentiels vous permettent de transférer vos documents MarkSketch vers un e-mail, Word ou Notion en conservant la mise en forme, de convertir des articles web en Markdown propre et de relier des dizaines de fichiers `.md` locaux ou cloud comme un wiki personnel.

---

{% include manual_figure.html lang="fr" key="split_sync" %}

<section class="ms-doc-section" markdown="1">
## 1. Copie enrichie (`⌥⌘C` · Rich Copy)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="1. Copie enrichie (⌥⌘C · Rich Copy)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Au lieu de copier la syntaxe Markdown brute (`#`, `**`, `|---|---|`), MarkSketch place dans le presse-papiers la **mise en forme rendue (HTML + RTF + texte brut)**.

</div>

<article class="ms-doc-article" markdown="1">
### Applications compatibles immédiatement

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="Applications compatibles immédiatement" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Apple Notes · Apple Mail · Gmail** : conserve proprement la hiérarchie des titres, le gras, les listes, les tableaux, les citations, les blocs de code et même les **formules MathML hors ligne (`v1.0.4`)**.
- **Notion · Google Docs · Microsoft Word · Pages** : les tableaux Markdown et les blocs mis en forme sont convertis en tableaux et styles natifs.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Sélection ou document entier** : sélectionnez un passage avant d'appuyer sur `⌥⌘C` pour ne copier que cet extrait ; sans sélection, le document entier est copié avec toute sa mise en forme.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Collage intelligent (`⇧⌥⌘V` · Smart Paste as Markdown)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="2. Collage intelligent (⇧⌥⌘V · Smart Paste as Markdown)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Collez du contenu issu du web, de Notion ou de Word avec ⇧⌥⌘V pour le convertir automatiquement en Markdown GFM propre.

MarkSketch analyse automatiquement le type de contenu présent dans le presse-papiers pour l'insérer sous la forme Markdown la plus propre.

</div>

<article class="ms-doc-article" markdown="1">
### 1. Pages web, Notion et Word (HTML) → Conversion automatique en Markdown GFM

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="1. Pages web, Notion et Word (HTML) → Conversion automatique en Markdown GFM" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Copiez un article de navigateur ou une page Notion puis collez avec `⇧⌥⌘V` : titres (`#`), emphase (`**`), liens, listes, tableaux et blocs de code sont convertis en Markdown standard sans balises superflues.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Texte sélectionné + URL collée → Création instantanée d'un lien `[Texte](URL)`

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="2. Texte sélectionné + URL collée → Création instantanée d'un lien [Texte](URL)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Avec une URL telle que `https://mark.jiny.app` dans le presse-papiers, sélectionnez l'expression `Site officiel` dans votre document et appuyez sur `⇧⌥⌘V`.
- Au lieu d'écraser votre texte, MarkSketch le transforme instantanément en **`[Site officiel](https://mark.jiny.app)`**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. URL d'image ou image dans le presse-papiers → Insertion automatique de figure

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="3. URL d'image ou image dans le presse-papiers → Insertion automatique de figure" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Si le presse-papiers contient une capture d'écran ou une image, elle est enregistrée automatiquement dans `./img/` et insérée avec une syntaxe d'image propre.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Navigation par liens `.md` relatifs/sous-dossiers & récupération d'accès cloud (`v1.0.4`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="3. Navigation par liens .md relatifs/sous-dossiers & récupération d'accès cloud (v1.0.4)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Reliez vos documents entre eux à la manière d'un wiki et naviguez d'une fiche à l'autre en un clic ou un toucher.

</div>

<article class="ms-doc-article" markdown="1">
### Trois types de liens pris en charge

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_tab_reorder.jpg' | relative_url }}" alt="Trois types de liens pris en charge" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **URL web externes (`https://...`)** : s'ouvrent dans le navigateur par défaut du système.
- **Ancres internes du document (`#titre-section`)** : font défiler en douceur jusqu'au titre `H1–H6` correspondant.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Liens Markdown relatifs et sous-dossiers (`./chapitre2.md`, `./sub/01_architecture.md#algorithme`)** :
  - **En lecture seule** : un simple clic (bureau) ou un simple toucher (mobile) ouvre le fichier `.md` lié dans **un nouvel onglet MarkSketch**.
  - **En mode édition** : sur bureau, utilisez **`⌘ + clic`** (macOS) ou **`Ctrl + clic`** (Windows) pour suivre le lien sans perturber l'édition du texte.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Récupération automatique des autorisations cloud & encodages multilingues (`v1.0.4`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="Récupération automatique des autorisations cloud & encodages multilingues (v1.0.4)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

MarkSketch résout automatiquement les contraintes propres à chaque OS lors de l'ouverture de liens `.md` situés dans des dossiers externes ou cloud :

- **iCloud Drive (iOS · iPadOS · macOS)** : détecte les fichiers fantômes `.icloud` non encore téléchargés, lance leur téléchargement automatiquement puis les ouvre dans un onglet. Si l'autorisation du dossier parent est requise, une seule sélection suffit ensuite pour tous les sous-liens.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Android SAF (Storage Access Framework)** : lorsqu'un fichier a été ouvert seul sans autorisation sur le dossier parent, la feuille d'autorisation du dossier s'ouvre puis relance automatiquement l'ouverture du lien cliqué dès validation.
- **Windows OneDrive (Fichiers à la demande)** : relance automatiquement la lecture en cas de latence de téléchargement d'un fichier stocké uniquement dans le cloud.
- **Normalisation Unicode NFC/NFD** : résout de manière transparente les différences d'encodage des noms de fichiers accentués ou coréens synchronisés entre macOS (NFD) et Windows/Android (NFC).
- **Détection automatique d'encodage** : ouvre sans corruption de caractères les fichiers enregistrés en UTF-8, **UTF-16, CP949, EUC-KR ou Shift-JIS**.

> **Astuce avancée** : créez un fichier `00_index_principal.md` à la racine de votre projet et reliez vos chapitres sous la forme `[Chapitre 1 — Vue d'ensemble](./01_plan/01-overview.md)` pour transformer MarkSketch en base de connaissances personnelle (Personal Wiki) ultra-rapide et 100 % hors ligne sur iCloud, OneDrive ou en local.

[← Précédent : 3.3 Concentration · Pliage · 4 thèmes]({{ '/fr/start/editing/03-focus-folding-themes.html' | relative_url }}) | [Accueil du manuel]({{ '/fr/start/index.html' | relative_url }}) | [Suivant : 4.1 Palette de commandes & Recherche globale →]({{ '/fr/start/productivity/01-command-palette-search.html' | relative_url }})

</div>
</article>
</section>
