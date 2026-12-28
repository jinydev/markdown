---
layout: docs
title: "6.5 Lecteur PDF · Annotation .pdf.mkink · Présentation PDF 16:9"
section: "Manuel Utilisateur"
version: MarkSketch v1.1.1
---

# 6.5 Lecteur PDF lecture seule · Annotation multi-pages `.pdf.mkink` · Présentation PDF 16:9 (`v1.1.0`)

Depuis MarkSketch **v1.1.0** (sur les 4 plateformes : macOS, Windows, iPadOS/iOS et Android), ouvrez vos **articles scientifiques, manuels et supports `.pdf`** directement dans votre espace de travail sans passer par un lecteur externe, annotez-les de façon **100 % non destructive dans un fichier compagnon `.pdf.mkink`** et présentez-les en **mode diaporama PDF 16:9**.

> **Principe de conception (lecture seule & protection de l'original)** : MarkSketch étant un studio d'écriture Markdown, il n'altère jamais le contenu interne de vos PDF (pas de suppression de texte ni de fusion de pages). **Le fichier `.pdf` d'origine demeure strictement intact en lecture seule** ; tous vos surlignages, soulignements et annotations sont stockés en vecteurs dans un fichier compagnon `.pdf.mkink`.

---

## 1. Ouvrir un PDF & utiliser le lecteur lecture seule

### Quatre façons d'ouvrir un fichier PDF
1. **Explorateur d'espaces de travail** : cliquez sur un fichier `.pdf` (icône badge PDF rouge) dans l'arborescence de gauche.
2. **Lien depuis un document Markdown** : cliquez sur un lien relatif tel que `[Article de référence](./papers/paper01.pdf)` dans vos notes `.md`.
3. **Raccourci Ouvrir (`⌘O` / `Ctrl+O`)** : sélectionnez un `.pdf` dans le sélecteur de fichiers.
4. **Gestionnaire de fichiers du système** : ouvrez un PDF avec MarkSketch depuis le Finder macOS, l'Explorateur Windows, l'app Fichiers iOS/iPadOS ou un explorateur Android *(sur bureau, l'ouverture d'un PDF isolé propose une fois d'ajouter son dossier parent à l'espace de travail)*.

### Barre de contrôle dédiée aux PDF (traduite en 8 langues en direct)
- **Badge `Lecture seule`** : sur un onglet PDF, la barre de mise en forme Markdown et les modes `Code`/`Scindé` sont automatiquement masqués et l'édition texte reste verrouillée.
- **Navigation par page (`◀ Page / Total ▶`)** : défilement continu ou saut direct à la page voulue.
- **Sommaire (`Plan` · macOS · iPad/iPhone · Android)** : ouvre la table des matières intégrée (signets PDF) en fenêtre contextuelle pour sauter en un clic vers chaque chapitre ou section.
- **Recherche texte (`⌘F` · macOS · iPad/iPhone)** : recherche dans le texte du PDF et fait défiler jusqu'aux résultats.
- **Contrôle du zoom (`-` · `%` · `+` · `Ajuster`)** : zoom libre et ajustement automatique à la largeur de la fenêtre.
- **Exporter une copie PDF annotée (`⇪`)** : laisse le PDF source intact et génère une copie distribuable (`<fichier>_annotated.pdf`) intégrant vos annotations `.pdf.mkink`.
- **Ouvrir dans une app externe (`↗`)** : transmet instantanément le fichier au lecteur PDF par défaut du système (Aperçu, Edge, Acrobat, etc.).

---

## 2. Format `.pdf.mkink` v2 non destructif multi-pages

{% include manual_visual.html img="/assets/img/features/man_mkink_sidecar.jpg" caption="Conservez votre PDF original intact et stockez vos annotations vectorielles page par page dans un fichier compagnon .pdf.mkink parfaitement synchronisé sur toutes vos plateformes." %}

Alors qu'un document Markdown utilise `<document>.mkink` (v1) sur une page continue, un PDF comporte plusieurs pages et peut coexister dans le même dossier avec un `.md` portant le même nom. Le **format `.pdf.mkink` v2** élimine toute collision :

```text
Projet_Seminaire/
├── 01_resume_article.md            ← Notes Markdown
├── 01_resume_article.mkink         ← Annotations Markdown (v1)
├── 01_resume_article.pdf           ← PDF original (jamais modifié)
└── 01_resume_article.pdf.mkink     ← Annotations PDF multi-pages (v2 · zéro conflit)
```

### Points forts de `.pdf.mkink` v2
- **Coordonnées normalisées par page (`0.0 – 1.0`)** : chaque trait est enregistré relativement aux dimensions de sa page (`"0"`, `"1"`, `"2"`…). Même en changeant de zoom, de résolution d'écran ou d'appareil entre **macOS, Windows, iPad, iPhone et Android**, chaque surlignage et soulignement reste aligné au pixel près.
- **Mode stylet exclusif & 8 outils vectoriels** : prise en charge native d'**Apple Pencil** (iPad), **S-Pen** (Galaxy Tab) et **Surface Pen** (Windows). Activez le bouton **`Annoter`** pour retrouver la barre complète (stylo, surligneur en fusion Multiply, ligne, flèche, rectangle, ellipse, note texte, gomme, aimantation `Shift`, Annuler/Rétablir/Tout effacer).
- **Sauvegarde auto & suivi de gestion de fichiers** : chaque trait est enregistré aussitôt dans `.pdf.mkink`. Renommer, déplacer ou supprimer le PDF dans l'espace de travail met à jour son `.pdf.mkink` automatiquement ; effacer toutes les annotations supprime le fichier vide.

---

## 3. Mode présentation PDF 16:9 (`⌥⌘P` / `Présenter`)

{% include manual_visual.html img="/assets/img/annotation/promo_annotation_pdf_pptx.jpg" caption="En mode présentation PDF, les pages portrait s'ajustent à la largeur de l'écran 16:9 avec défilement fluide et annotation en direct synchronisée." %}

Pour vos séminaires d'articles, cours sur manuel PDF ou présentations de diaporamas PDF, lancez le **même studio de présentation 16:9** directement depuis votre onglet PDF.

### 1 page = 1 diapositive & ajustement intelligent à la largeur
- **Documents portrait (articles A4, papiers 2 colonnes, manuels PDF)** : afin que le texte reste parfaitement lisible sur un écran 16:9, la page est **agrandie automatiquement à 100 % de la largeur** et vous faites défiler verticalement en douceur au trackpad, à la molette ou avec `↑`/`↓`.
- **Diaporamas PDF paysage (16:9)** : affichés plein cadre centrés sans marge perdue.
- **Annotations `.pdf.mkink` existantes + couche live** : vos surlignages `.pdf.mkink` préparés défilent en arrière-plan avec la page, et vos nouveaux traits au laser, stylo, surligneur ou flèche restent synchronisés 1:1 au défilement.
- **Outils partagés du studio de présentation** :
  - **`←` / `→` · `Espace`** : page précédente / suivante (démarre immédiatement à la page PDF en cours de lecture)
  - **`G`** : grille de miniatures de toutes les pages pour sauter instantanément à n'importe quelle page
  - **`K`** : bascule vers le **tableau noir, tableau blanc ou quadrillé** autonome
  - **`R` / `M` (macOS)** : enregistrez et fusionnez votre exposé PDF (défilement, annotations live et tableau noir compris) en **vidéo MP4 1080p/4K**

---

[← Précédent : 6.4 Présentation 16:9 & Studio vidéo MP4]({{ '/fr/start/annotation/04-slides-mp4.html' | relative_url }}) | [Accueil du manuel]({{ '/fr/start/index.html' | relative_url }}) | [Suivant : 7.1 Initialisation Git · Diff · Indexation →]({{ '/fr/start/git/01-init-diff-staging.html' | relative_url }})
