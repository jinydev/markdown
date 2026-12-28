---
layout: docs
title: "6.1 Démarrer l'annotation · 8 outils vectoriels & Stylet / Tactile"
section: "Manuel Utilisateur"
version: MarkSketch v1.1.1
---

# 6.1 Démarrer l'annotation & Les 8 outils vectoriels

{% include manual_figure.html lang="fr" key="annotation" %}

## 1. Activer / désactiver le mode annotation (`⌥⌘D` / `Ctrl+D` / icône Stylo)
- **macOS** : icône Stylo à droite de la barre de mise en forme ou raccourci **`⌥⌘D`**
- **Windows** : icône Stylo à droite de la barre de mise en forme ou raccourci **`Ctrl+D`**
- **iPad · iPhone · Android** : icône **Stylo** en haut de l'éditeur (ou `Ctrl+D` / `⌥⌘D` sur clavier externe)
- Si vous activez l'annotation depuis le mode Code seul, MarkSketch **bascule automatiquement en mode Aperçu** pour vous permettre d'écrire sans attendre.

---

## 2. Saisie au stylet, au doigt & rejet de la paume par plateforme

{% include manual_visual.html img="/assets/img/annotation/promo_8tools_palm_rejection.jpg" caption="Le rejet matériel de la paume pour Apple Pencil, Surface Pen et S-Pen combiné aux 8 outils vectoriels permet de poser naturellement la main sur l'écran." %}

- **iPad (Apple Pencil)** : activez l'option **Apple Pencil uniquement** dans la barre d'annotation pour ignorer totalement votre paume (rejet de la paume) : écrivez au Pencil tout en faisant défiler le document au doigt.
- **iPhone (optimisation tactile)** : **1 doigt pour annoter, 2 doigts pour faire défiler**, avec blocage automatique du geste système « retour » pendant l'écriture. Utilisez la bascule **Mode Déplacement / Main** pour parcourir le document d'une seule main.
- **Android (S-Pen & tactile)** : activez le **rejet de la paume S-Pen / stylet uniquement** dans les paramètres (optimisé Galaxy Note et tablettes) ; au doigt, 1 doigt annote, 2 doigts font défiler et le bouton **Défilement** permet de basculer à tout moment.
- **Windows (Surface Pen & souris)** : activez **Annotation stylet uniquement** dans les paramètres pour activer le rejet de la paume tactile, et utilisez le bouton **Défilement** dans la barre d'annotation pour passer immédiatement au défilement souris/tactile.

---

## 3. Les 8 outils vectoriels de précision

Chaque trait est enregistré en **vecteurs haute résolution ancrés aux coordonnées du document (`.mkink`)** : vos tracés restent parfaitement nets sur écran 4K, en fort zoom et à l'impression PDF. *(8 outils complets sur macOS, Windows, iPad et iPhone ; 6 outils sur Android.)*

### Écriture libre & mise en valeur
- **Stylo (Pen)** : écriture manuscrite libre, résolution d'équations, soulignement et cerclage de termes clés.
- **Surligneur (Highlighter)** : bande semi-transparente qui met en évidence phrases et lignes de code sans masquer le texte dessous.

### Formes & pointeurs
- **Ligne droite (Line)** : soulignements propres, séparateurs et axes de référence.
- **Flèche (Arrow)** : flux de code, pipelines de données et liens de causalité.
- **Rectangle (Rectangle)** : encadrement de blocs de code, formules clés ou zones d'interface.
- **Cercle / Ellipse (Ellipse)** : mise en avant de mots-clés, variables ou points importants d'un schéma.

### Notes & correction
- **Note texte (Text)** : cliquez à l'endroit voulu pour saisir au clavier un commentaire ou une explication soignée.
- **Gomme vectorielle (Eraser)** : efface proprement par trait entier en touchant le trait ou la forme à retirer.

---

## 4. Astuces de tracé précis

- **Aimantation `Shift` (angles et proportions parfaites)** :
  - Maintenez `Shift` en traçant une **ligne** ou une **flèche** pour la verrouiller à 0°, 45° ou 90°.
  - Maintenez `Shift` en traçant un **rectangle** ou une **ellipse** pour obtenir un carré parfait ou un cercle exact.
- **Palette 6 couleurs & 4 épaisseurs** : basculez en un clic entre rouge, bleu, vert, orange, violet et noir ainsi que 4 largeurs de trait.
- **Annuler dédié à l'annotation (`⌘Z` / `⇧⌘Z`)** : tant que le mode annotation est activé, `⌘Z` et `⇧⌘Z` annulent ou rétablissent **trait par trait** ; dès que vous quittez le mode annotation, ils reviennent à l'historique d'édition du texte.
- **Tout effacer** : réinitialisez d'un clic toutes les annotations du document actif depuis la barre d'annotation.

---

## 5. Tableau noir, tableau blanc & papier quadrillé autonomes (`v1.0.4`)

En complément de l'annotation directe sur le document (`.mkink`), ouvrez instantanément un **tableau autonome** depuis la vue document pour développer une démonstration mathématique, un schéma d'architecture ou une explication détaillée.

- **Comment l'ouvrir** :
  - **Windows / macOS** : bouton **Tableau noir** dans la barre d'outils supérieure, Palette de commandes ou raccourci (**macOS `⌥⌘B`** · **clavier externe Android `Ctrl+Alt+B`**).
  - **iPad · iPhone · Android** : bouton **`Tableau noir`** dans la barre supérieure, le menu Plus ou la barre d'annotation.
- **3 arrière-plans & multi-pages** :
  - Basculez en un clic entre **Tableau noir (vert profond)**, **Tableau blanc** et **Quadrillé** (la couleur de craie/feutre par défaut s'adapte automatiquement au fond).
  - Naviguez et ajoutez des pages avec **`◀ 1 / N ▶` · `+ Page`** ; vos pages restent conservées pendant la session même si vous fermez puis rouvrez le tableau.
- **7 outils & insertion PNG dans le document** :
  - Stylo, surligneur, ligne, flèche, rectangle, cercle, gomme, 6 couleurs craie/feutre, épaisseur, Annuler/Rétablir, avec prise en charge complète d'**Apple Pencil uniquement** (iPad) et **S-Pen uniquement** (bouton latéral = gomme immédiate sur Galaxy Tab).
  - Cliquez sur **`Insérer dans le document`** pour enregistrer la page active en PNG haute résolution (`./img/chalkboard_YYYYMMDD_HHmmss.png`) et l'insérer aussitôt dans le Markdown sous forme `![Tableau noir](./img/...)`.

---

[← Précédent : 5.1 7 formats d'export]({{ '/fr/start/export/01-export-formats.html' | relative_url }}) | [Accueil du manuel]({{ '/fr/start/index.html' | relative_url }}) | [Suivant : 6.2 Défilement synchronisé & Stockage .mkink →]({{ '/fr/start/annotation/02-scroll-mkink.html' | relative_url }})
