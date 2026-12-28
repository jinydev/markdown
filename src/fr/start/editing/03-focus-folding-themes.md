---
layout: docs
title: "3.3 Outils de concentration · Pliage de code · 4 thèmes éditoriaux"
section: "Manuel Utilisateur"
version: MarkSketch v1.1.1
---

# 3.3 Outils de concentration · Pliage de code · 4 thèmes éditoriaux

Lorsque vous rédigez une documentation technique ou un support de cours pendant plusieurs heures, l'encombrement visuel et la fatigue oculaire nuisent à la concentration. MarkSketch intègre des **modes de concentration**, le **pliage de sections et de blocs de code**, ainsi que **4 thèmes éditoriaux** conçus pour le confort de lecture prolongé.

---

{% include manual_figure.html lang="fr" key="workbench" %}

## 1. Outils d'immersion à l'écriture (Focus & Machine à écrire)

### 1. Mode Focus (`⌥⌘F` / `Ctrl+Alt+F`)
- Met en évidence **uniquement le paragraphe (ou bloc) actif** où se trouve le curseur, tout en estompant doucement le reste du document.
- Idéal pour rédiger un premier jet fluide ou peaufiner chaque phrase sans distraction.

### 2. Mode Machine à écrire (`⇧⌘T` / `Ctrl+Shift+T`)
- Maintient en permanence **la ligne en cours d'édition centrée verticalement** au milieu de l'écran, même en bas d'un long texte.
- Réduit nettement la fatigue du cou et des yeux lors des longues séances d'écriture.

### 3. Masquage instantané de la barre latérale (`⌥⌘S`)
- Masquez d'un seul raccourci l'explorateur, le plan et Git pour transformer toute la fenêtre en feuille de rédaction épurée.

---

## 2. Numéros de ligne & Pliage de sections (`⌥⌘L`)

Au-delà de 1 000 lignes, garder une vue d'ensemble claire d'un document devient indispensable.

### Affichage des numéros de ligne (`⌥⌘L`)
- Affiche la numérotation des lignes sources dans la marge gauche en mode Code et en mode Aperçu afin de citer précisément un passage lors d'une relecture en équipe ou d'un débogage.

### Pliage/dépliage des titres, blocs de code et Frontmatter (macOS)
- Cliquez sur les **flèches `▾` / `▸`** dans la gouttière gauche du mode Code pour replier ou déplier proprement :
  - **Sections de titres (`#` à `######`)** : repliez tout le contenu sous un titre sur une seule ligne pour survoler la structure du document.
  - **Blocs de code (```` ``` ````) et blocs Mermaid** : masquez temporairement les longs extraits pour vérifier le fil du texte.
  - **YAML Frontmatter (`---`)** : repliez les métadonnées d'en-tête pour démarrer directement sur le corps du document.

---

## 3. Quatre thèmes éditoriaux (gratuits à vie sur toutes les plateformes)

{% include manual_visual.html img="/assets/img/features/man_editing_focus.jpg" caption="Les 4 thèmes éditoriaux — Paper Light, GitHub Clean, Warm Sepia et Midnight Dark — sont inclus gratuitement à vie sur toutes les plateformes." %}

Changez de thème à tout moment depuis la barre d'état inférieure ou les Paramètres (`⌘,`). Les 4 thèmes restent gratuits à vie, même après la fin de l'essai ou d'un abonnement.

### 1. `Paper Light` (par défaut)
- Teinte papier clair à contraste équilibré réduisant l'éblouissement ; idéal pour l'écriture de jour et la projection en salle de cours.

### 2. `Midnight Dark`
- Thème sombre natif pensé pour le travail nocturne et le développement, faisant ressortir la coloration syntaxique et les couleurs d'annotation lumineuses.

### 3. `Warm Sepia`
- Nuance papier chaud atténuant la lumière bleue, parfaite pour la lecture et la révision prolongées.

### 4. `GitHub Clean`
- Reprend fidèlement la typographie et les espacements standards des README et wikis GitHub afin de visualiser le rendu exact avant publication.

---

[← Précédent : 3.2 Enregistrement · Verrouillage · Rechargement]({{ '/fr/start/editing/02-save-lock-reload.html' | relative_url }}) | [Accueil du manuel]({{ '/fr/start/index.html' | relative_url }}) | [Suivant : 3.4 Copie enrichie · Collage intelligent · Liens →]({{ '/fr/start/editing/04-rich-copy-links.html' | relative_url }})
