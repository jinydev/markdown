---
layout: docs
title: "4.2 Finder Quick Look · Nouveau fichier clic droit · Intégration OS"
section: "Manuel Utilisateur"
version: MarkSketch v1.1.1
---

# 4.2 Finder Quick Look · Nouveau fichier par clic droit · Intégration OS

MarkSketch est une application 100 % native profondément intégrée à chaque système d'exploitation. Sans même ouvrir l'application, vous pouvez prévisualiser, créer et ouvrir vos fichiers Markdown directement depuis le **Finder macOS, l'Explorateur Windows ou l'app Fichiers sur iOS/iPadOS**.

---

{% include manual_figure.html lang="fr" key="workbench" %}

<section class="ms-doc-section" markdown="1">
## 1. macOS Finder Quick Look (aperçu instantané avec la barre `Espace`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_quicklook_os.jpg' | relative_url }}" alt="1. macOS Finder Quick Look (aperçu instantané avec la barre Espace)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Dans le Finder macOS, sélectionnez un fichier .md et appuyez sur Espace pour prévisualiser instantanément Markdown2, graphiques, Mermaid et annotations .mkink sans lancer l'app.

Par défaut, le Finder macOS n'affiche que du texte brut lorsqu'on appuie sur `Espace` sur un fichier `.md`. L'extension Quick Look de MarkSketch transforme instantanément le Finder en visionneuse Markdown haute qualité.

</div>

<article class="ms-doc-article" markdown="1">
### Éléments rendus directement dans le Finder

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_finder_quicklook.jpg' | relative_url }}" alt="Éléments rendus directement dans le Finder" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Markdown standard + extensions Markdown2** : cartes multi-colonnes (`:::columns`), encadrés (callouts), tailles/alignements d'images et formules KaTeX.
- **Diagrammes Mermaid 100 % hors ligne** : rendus en graphiques vectoriels SVG complets au lieu de blocs de code brut.
- **Superposition des annotations `.mkink`** : les surlignages, flèches et notes manuscrites associés au document apparaissent directement dans l'aperçu Quick Look.
- **Adaptation automatique clair / sombre** : suit automatiquement l'apparence système de macOS.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Activation

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_quicklook_os.jpg' | relative_url }}" alt="Activation" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- L'extension est enregistrée automatiquement dès le premier lancement de MarkSketch. Si le Finder affiche encore du texte brut, vérifiez dans **Réglages Système macOS → Général → Ouverture et extensions → Coup d'œil (Quick Look)** que l'interrupteur **MarkSketch** est bien activé.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. « Nouveau document Markdown » par clic droit dans le Finder & Application par défaut

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_finder_quicklook.jpg' | relative_url }}" alt="2. « Nouveau document Markdown » par clic droit dans le Finder & Application par défaut" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Définir MarkSketch comme éditeur `.md` par défaut en un clic

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="Définir MarkSketch comme éditeur .md par défaut en un clic" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. Dans MarkSketch, ouvrez **`⌘,` (Paramètres) → Finder · App par défaut**.
2. Cliquez sur **« Définir MarkSketch comme application par défaut pour .md »** : tout double-clic sur un fichier `.md` dans le Finder l'ouvrira désormais aussitôt dans MarkSketch.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Créer un fichier `.md` directement dans un dossier du Finder

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_context_menu.jpg' | relative_url }}" alt="Créer un fichier .md directement dans un dossier du Finder" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Grâce à l'intégration des Services macOS, faites un **clic droit sur n'importe quel dossier du Finder → Services → `New Markdown Document (MarkSketch)`** pour créer un nouveau fichier `.md` à cet emplacement et l'ouvrir immédiatement dans MarkSketch.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Intégration Explorateur Windows & gestionnaires de fichiers mobiles

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="3. Intégration Explorateur Windows & gestionnaires de fichiers mobiles" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Windows 10 / 11 (Microsoft Store & Standalone)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows 10 / 11 (Microsoft Store & Standalone)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- L'installation enregistre automatiquement les associations `.md`, `.markdown` et `.mkd` pour une ouverture directe par double-clic depuis l'Explorateur Windows.
- Le dossier `%OneDrive%\MarkSketch` est détecté automatiquement afin d'être ajouté en un clic à vos espaces de travail.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Application Fichiers (iPad · iPhone) & Gestionnaires Android

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="Application Fichiers (iPad · iPhone) & Gestionnaires Android" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Touchez un fichier `.md` ou choisissez **« Ouvrir dans MarkSketch »** depuis l'application Fichiers d'iOS/iPadOS ou un explorateur Android pour éditer et enregistrer directement le fichier à son emplacement d'origine.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← Précédent : 4.1 Palette de commandes & Recherche globale]({{ '/fr/start/productivity/01-command-palette-search.html' | relative_url }}) | [Accueil du manuel]({{ '/fr/start/index.html' | relative_url }}) | [Suivant : 4.3 Paramètres · 8 langues · Raccourcis clavier →]({{ '/fr/start/productivity/03-settings-shortcuts.html' | relative_url }})

</div>
</article>
</section>
