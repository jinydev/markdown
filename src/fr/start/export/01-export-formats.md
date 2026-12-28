---
layout: docs
title: "5.1 7 formats d'export (PDF · PPTX · DOCX · HTML · MD)"
section: "Manuel Utilisateur"
version: MarkSketch v1.1.1
---

# 5.1 7 formats d'export (Export)

**MarkSketch** exporte vos documents Markdown selon votre public et votre usage vers **7 formats : `.md` fusionné, `.md` compatible GitHub, HTML autonome, PDF document, PDF Diaporama 16:9, PowerPoint 16:9 (`.pptx`) et Microsoft Word (`.docx`)**. *(Moteur 100 % hors ligne intégré sur macOS, Windows, iOS et Android.)*

- **4 formats de base gratuits à vie** : PDF document, HTML autonome, `.md` compatible GitHub et `.md` fusionné restent **gratuits et illimités à vie**, même après la fin de l'essai 30 jours ou d'un abonnement (en mode lecture seule).
- **Exports bureautiques et présentation (`.pptx` · `.docx` · PDF Diaporama 16:9)** : notre moteur OpenXML 100 % hors ligne génère sans pandoc, sans LibreOffice et sans Internet des fichiers directement modifiables dans Microsoft PowerPoint, Keynote, Google Slides, Word, Pages et Google Docs.

> **Où lancer l'export ?**
> - **macOS · Windows** : barre de menus → **Fichier → Exporter** ou **Palette de commandes (`⇧⌘K` / `Ctrl+Shift+P`)**
> - **HUD de présentation 16:9** : cliquez sur le bouton **`PPTX`** en haut de l'écran de présentation pour enregistrer immédiatement le diaporama en `.pptx`
> - **iPad · iPhone · Android** : menu Partager / Plus (`⋯`) en haut de l'éditeur → **Exporter**

---

{% include manual_figure.html lang="fr" key="slides" %}

<section class="ms-doc-section" markdown="1">
## 1. Vue d'ensemble des 7 formats d'export

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_04_publishing.jpg' | relative_url }}" alt="1. Vue d'ensemble des 7 formats d'export" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

À partir d'un seul fichier .md, exportez 100 % hors ligne en PowerPoint (.pptx), Word (.docx), PDF document, PDF Diaporama 16:9, HTML autonome, .md GitHub ou .md fusionné.

</div>

<article class="ms-doc-article" markdown="1">
### 1. Markdown fusionné unique (`.md` · `⇧⌘M`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_01_local_tabs.jpg' | relative_url }}" alt="1. Markdown fusionné unique (.md · ⇧⌘M)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Nom par défaut** : `<document>_merged.md`
- **Usage idéal** : rassembler des sous-documents modulaires inclus dans un seul fichier `.md` tout en conservant la syntaxe étendue Markdown2 pour archivage ou partage.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Markdown standard compatible GitHub (`.md` · toutes plateformes)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="2. Markdown standard compatible GitHub (.md · toutes plateformes)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Nom par défaut** : `<document>_github.md`
- **Usage idéal** : publier sans aucune casse sur GitHub (`README.md`, Wiki), Notion ou tout lecteur Markdown standard.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Document HTML autonome (`.html` · toutes plateformes / `⇧⌘E`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="3. Document HTML autonome (.html · toutes plateformes / ⇧⌘E)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Nom par défaut** : `<document>.html`
- **Usage idéal** : partager une page web autonome, une annonce interne ou un portfolio fidèle au thème éditorial sélectionné, lisible dans n'importe quel navigateur.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. PDF document (`.pdf` · toutes plateformes / `⇧⌘P`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_pdf_ink.jpg' | relative_url }}" alt="4. PDF document (.pdf · toutes plateformes / ⇧⌘P)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Nom par défaut** : `<document>.pdf`
- **Usage idéal** : imprimer ou distribuer à des étudiants ou collègues un document à mise en page fixe incluant annotations de cours, diagrammes Mermaid hors ligne et 8 types de graphiques vectoriels.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. PDF Diaporama 16:9 (`.pdf` · Pro et supérieur)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_slides_studio.jpg' | relative_url }}" alt="5. PDF Diaporama 16:9 (.pdf · Pro et supérieur)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Nom par défaut** : `<document>_slides.pdf`
- **Usage idéal** : distribuer un support de présentation multi-pages fidèle à la mise en page paysage 16:9 du mode diaporama (`⌥⌘P`).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 6. Diaporama PowerPoint 16:9 (`.pptx` · `v1.1.1` 100 % hors ligne)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/annotation/promo_annotation_pdf_pptx.jpg' | relative_url }}" alt="6. Diaporama PowerPoint 16:9 (.pptx · v1.1.1 100 % hors ligne)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Nom par défaut** : `<document>.pptx`
- **Usage idéal** : livrer ou co-éditer votre présentation directement dans Microsoft PowerPoint, Apple Keynote, Google Slides ou LibreOffice Impress.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 7. Document Microsoft Word (`.docx` · `v1.1.1` 100 % hors ligne)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_office_export.jpg' | relative_url }}" alt="7. Document Microsoft Word (.docx · v1.1.1 100 % hors ligne)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Nom par défaut** : `<document>.docx`
- **Usage idéal** : remettre un rapport, mémoire, contrat ou cours au format bureautique modifiable dans Microsoft Word, Apple Pages, Google Docs ou LibreOffice Writer.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Export PowerPoint 16:9 (`.pptx` · `v1.1.1`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/annotation/promo_annotation_pdf_pptx.jpg' | relative_url }}" alt="2. Export PowerPoint 16:9 (.pptx · v1.1.1)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Sans pandoc ni LibreOffice, le moteur OpenXML pur génère des diapositives PowerPoint 16:9 conservant tableaux, graphiques, images et notes du présentateur.

Sans convertisseur externe (pandoc, LibreOffice, Python) ni connexion réseau, notre **moteur OpenXML natif 100 % hors ligne** produit un fichier écran large 16:9 (`.pptx`) qui s'ouvre sans aucun avertissement de réparation dans PowerPoint, Keynote et Google Slides, avec tous les textes et formes modifiables.

</div>

<article class="ms-doc-article" markdown="1">
### Trois accès rapides

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="Trois accès rapides" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **Fichier → Exporter → Diaporama PowerPoint 16:9 (`.pptx`)**
2. **Palette de commandes (`⇧⌘K` / `Ctrl+Shift+P`)** en tapant `PowerPoint` ou `PPTX`
3. **Bouton `PPTX` dans la barre HUD supérieure** du mode présentation 16:9 (`⌥⌘P`)

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Éléments Markdown fidèlement préservés

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="Éléments Markdown fidèlement préservés" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Découpage des diapositives & palette du thème** : applique vos règles de séparation (`---` / `#` / `##` / automatique) ainsi que la palette des 4 thèmes éditoriaux.
- **Tableaux GFM & blocs de code** : convertis en tableaux PowerPoint natifs et encadrés de code lisibles.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Citations `>` multicolores (8 couleurs) & blocs pliables `:::collapse`** : restitués sous forme de cartes d'accentuation colorées et de blocs structurés.
- **Graphiques hors ligne (```` ```chart ````) & images locales** : résumé des données de graphique et intégration automatique des images locales dans `ppt/media/`.
- **Notes du présentateur (`<!-- notes: ... -->`)** : écrites directement dans la zone native `notesSlides` de PowerPoint.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Export Microsoft Word (`.docx` · `v1.1.1`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_office_export.jpg' | relative_url }}" alt="3. Export Microsoft Word (.docx · v1.1.1)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Assemble un paquet `.docx` standard **100 % hors ligne** grâce au moteur OpenXML intégré, prêt à être édité avec ses styles natifs dans Microsoft Word, Apple Pages, Google Docs et LibreOffice Writer.

</div>

<article class="ms-doc-article" markdown="1">
### Deux accès rapides

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feat_showcase_office_export.jpg' | relative_url }}" alt="Deux accès rapides" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **Fichier → Exporter → Document Microsoft Word (`.docx`)**
2. **Palette de commandes (`⇧⌘K` / `Ctrl+Shift+P`)** en tapant `Word` ou `DOCX`

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Éléments Markdown fidèlement préservés

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="Éléments Markdown fidèlement préservés" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Styles de titres Word natifs (`Heading1`–`Heading6`)** : le volet de navigation (Plan) et la table des matières automatique de Word fonctionnent immédiatement.
- **Mise en forme en ligne & hyperliens cliquables** : gras, italique, barré, surlignage, code en ligne, formules et liens cliquables (`https://`, `mailto:`).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Tableaux GFM & listes (puces, numéros, tâches)** : tableaux natifs `<w:tbl>` avec en-tête ombré et alignement des colonnes, numérotation Word et cases `☑`/`☐`.
- **Citations `>` en 8 couleurs, colonnes multiples (`:::columns`) & blocs `:::collapse`** : encadrés à bordure colorée, tableaux multi-colonnes et sections structurées.
- **Conversion des graphiques (```` ```chart ````) en tableaux de données Word** : les données de vos 8 types de graphiques sont présentées sous forme de tableaux natifs propres.
- **Images locales aux proportions réelles & fusion des sous-documents** : les images locales sont intégrées dans `word/media/` à leur ratio d'origine, et les inclusions `![Titre](./sub.md)` sont fusionnées automatiquement.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Export Markdown fusionné unique (`⇧⌘M`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_05_git_export.jpg' | relative_url }}" alt="4. Export Markdown fusionné unique (⇧⌘M)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Déplie en un seul fichier `.md` un document modulaire découpé en plusieurs sous-fichiers (`![Titre](./sections/01_intro.md)`).

- Résout récursivement toutes les références `![Titre](./chemin.md)` pour les intégrer dans le corps principal.
- Nettoie automatiquement les en-têtes YAML Frontmatter redondants des sous-fichiers et bloque toute référence circulaire (`A → B → A`).
- Laisse intacts les exemples situés dans les blocs de code et conserve intégralement la syntaxe étendue Markdown2.
- Ne modifie jamais vos fichiers sources ni vos sous-documents.

---

{% include manual_figure.html lang="fr" key="annotation" %}

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 5. Export Markdown standard compatible GitHub

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="5. Export Markdown standard compatible GitHub" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Convertit automatiquement vos enrichissements **Markdown2** et inclusions de sous-documents en Markdown GFM + HTML compatible afin d'offrir un rendu impeccable sur GitHub, Notion et tout lecteur classique.

</div>

<article class="ms-doc-article" markdown="1">
### Règles de conversion automatique

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/syntax_extended_banner.jpg' | relative_url }}" alt="Règles de conversion automatique" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Inclusion de sous-document (`![Titre](./sub.md)`)** → dépliée récursivement en un seul fichier.
- **Accordéon pliable (`:::collapse` / `:::details`)** → converti en bloc HTML GitHub standard `<details><summary>Titre</summary> ... </details>`.
- **Colonnes multiples (`:::columns` + `|||`)** → converties en tableau HTML standard à 2 ou 3 colonnes.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Encadrés (`:::callout{tip}` · raccourci `:::tip`)** → convertis en alertes officielles GitHub (`> [!TIP]`, `> [!NOTE]`, `> [!WARNING]`, etc.).
- **YouTube & médias `![]()`** → convertis en miniatures/liens médias cliquables sur GitHub.
- **Images étendues (`{w=60% center caption="Figure 1"}`)** → converties en balises standard `<p align="center"><img ...></p>`.
- **Exemples dans les blocs de code** → préservés tels quels.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 6. HTML autonome (`⇧⌘E`), PDF document (`⇧⌘P`) & PDF Diaporama 16:9

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="6. HTML autonome (⇧⌘E), PDF document (⇧⌘P) & PDF Diaporama 16:9" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Document HTML autonome (`⇧⌘E`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/course_04_publishing.jpg' | relative_url }}" alt="Document HTML autonome (⇧⌘E)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Enregistre un fichier HTML5 complet intégrant la feuille CSS de votre thème éditorial actif (`Paper Light`, `Midnight Dark`, `Warm Sepia`, `GitHub Clean`) ainsi que les SVG hors ligne des diagrammes Mermaid et des 8 types de graphiques.
- Supprime automatiquement tous les éléments d'interface d'édition (curseur, poignées de redimensionnement, numéros de ligne) pour un rendu final irréprochable.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### PDF document (`⇧⌘P`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="PDF document (⇧⌘P)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Génère un PDF vectoriel haute définition respectant votre thème, les colonnes et accordéons Markdown2, les citations `>` multicolores, les diagrammes Mermaid hors ligne, les 8 types de graphiques, les formules MathML et les tableaux.
- **Avec ou sans annotations (`.mkink`)** : si la couche d'encre (`⌥⌘H`) est affichée, vos surlignages, flèches et notes sont imprimés dans le PDF ; si vous la masquez temporairement, vous obtenez un PDF vierge de toute annotation.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### PDF Diaporama 16:9 (Pro et supérieur · essai 30 jours)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_03_ink_slides.jpg' | relative_url }}" alt="PDF Diaporama 16:9 (Pro et supérieur · essai 30 jours)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Exporte en une seule action toutes vos diapositives 16:9 (découpées selon `---` ou les titres) dans un PDF paysage multi-pages ; lancé depuis le mode présentation (`⌥⌘P`), il inclut également vos annotations en direct.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 7. Foire aux questions (FAQ)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/pricing_trial_ownership.jpg' | relative_url }}" alt="7. Foire aux questions (FAQ)" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Q1. L'export modifie-t-il mon fichier `.md` d'origine ?

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="Q1. L'export modifie-t-il mon fichier .md d'origine ?" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Non. Les 7 formats d'export créent toujours un nouveau fichier à l'emplacement choisi sans jamais toucher au `.md` ni au `.mkink` source.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Q2. Faut-il installer Microsoft Office ou pandoc pour exporter en `.pptx` ou `.docx` ?

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_pptx_docx_export.jpg' | relative_url }}" alt="Q2. Faut-il installer Microsoft Office ou pandoc pour exporter en .pptx ou .docx ?" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Non. MarkSketch intègre son propre moteur OpenXML natif : la génération fonctionne à 100 % hors ligne sans Microsoft Office, pandoc ni LibreOffice.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Q3. Puis-je encore exporter mes documents après la fin de l'essai ou d'un abonnement ?

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/pricing_trial_ownership.jpg' | relative_url }}" alt="Q3. Puis-je encore exporter mes documents après la fin de l'essai ou d'un abonnement ?" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Oui. MarkSketch ne verrouille jamais vos fichiers locaux. Les 4 exports de base (PDF document, HTML autonome, `.md` compatible GitHub et `.md` fusionné) restent gratuits à vie et sans limite.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← Précédent : 4.3 Paramètres · 8 langues · Raccourcis clavier]({{ '/fr/start/productivity/03-settings-shortcuts.html' | relative_url }}) | [Accueil du manuel]({{ '/fr/start/index.html' | relative_url }}) | [Suivant : 6.1 Démarrer l'annotation & 8 outils vectoriels →]({{ '/fr/start/annotation/01-tools-8types.html' | relative_url }})

</div>
</article>
</section>
