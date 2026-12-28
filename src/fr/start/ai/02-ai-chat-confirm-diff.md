---
layout: docs
title: "8.2 Chat IA en streaming · 5 rôles · Confirm Diff"
section: "Manuel Utilisateur"
version: MarkSketch v1.1.1
---

# 8.2 Chat IA en streaming · 5 rôles d'experts · Confirm Diff (`⌥⌘A`)

{% include manual_figure.html lang="fr" key="ai_drawer" %}

## 1. Espace collaboratif IA et capacités par plateforme

### macOS (`⌥⌘A` panneau droit) · iPad & iPhone (bouton IA supérieur)
- **Réponse en streaming temps réel & sélecteur de modèle en direct** : la réponse s'affiche au fil de l'eau et vous changez de modèle cloud ou local directement depuis le menu déroulant supérieur.
- **5 préréglages de rôles d'experts** : choisissez entre **Éditeur général · Rédacteur technique · Éditeur de blog · Relecteur/Traducteur · Concepteur pédagogique** selon l'objectif de votre document.
- **3 portées de contexte & pièces jointes `.md` de référence** : ciblez le bloc sélectionné, le document entier ou une question libre, et joignez d'**autres fichiers `.md` de votre espace de travail** comme références pour fournir un contexte complet à l'IA.
- **3 modes d'application sécurisés** : **Insérer sous le curseur · Ajouter en fin de document · Remplacer avec Confirm Diff ligne par ligne**.

### Windows (`Ctrl+Shift+A` tiroir droit) & Android (Plus → Collaboration IA)
- Lancez des préréglages (résumé, reformulation, traduction, plan de cours) ou des requêtes libres basées sur le document actif, relisez la réponse puis insérez-la en toute sécurité.

---

## 2. Interroger l'IA sur un bloc sélectionné

1. Cliquez sur l'icône IA en haut ou appuyez sur **`⌥⌘A`** pour ouvrir le **panneau Assistant IA**.
2. Sélectionnez à la souris le paragraphe, la liste ou le bloc de code à retravailler dans l'éditeur Aperçu ou Code.
3. Réglez la portée de contexte sur **`Bloc sélectionné`** : le nombre de caractères et un aperçu de votre sélection s'affichent automatiquement.
4. Cliquez sur une action rapide ou saisissez votre consigne libre dans le champ en bas du panneau.

### Cinq actions rapides prêtes à l'emploi
- **Améliorer le style** : rend les tournures maladroites fluides, naturelles et bien formatées en Markdown.
- **Résumer** : condense un long passage en points clés synthétiques.
- **Traduire** : traduit avec un style naturel adapté à la documentation technique.
- **Mettre en tableau** : transforme une liste ou une comparaison textuelle en tableau Markdown (`|`) propre.
- **Texte → Diagramme Mermaid** : convertit instantanément une explication en organigramme ou diagramme de séquence Mermaid hors ligne.

---

{% include manual_figure.html lang="fr" key="integrated_studio" %}

## 3. Comparaison ligne par ligne Confirm Diff & application sans risque

{% include manual_visual.html img="/assets/img/ai/promo_ai_hero.jpg" caption="Obtenez des propositions adaptées grâce aux 5 rôles d'experts et aux références .md multiples, puis validez uniquement les lignes approuvées dans la vue Confirm Diff." %}

L'IA n'écrase jamais votre document sans votre accord explicite :

1. Relisez d'abord la réponse complète dans la carte de conversation une fois le streaming terminé.
2. Choisissez votre mode d'insertion : **`Insérer sous le curseur`**, **`Ajouter en bas`** ou **`Remplacer (Confirm Diff)`**.
3. Dans la **vue Confirm Diff**, comparez côte à côte les lignes retirées (en rouge) et les nouvelles propositions (en vert), puis approuvez pour appliquer en toute sécurité.
4. Même après validation, la commande Annuler unifiée (**`⌘Z` / `Ctrl+Z`**) vous ramène à tout moment à l'état précédent.

---

## 4. Synergie avec Git intégré & les agents de codage externes

- **Messages de commit Git IA** : dans le panneau Git (`⌃⌘3`), l'IA analyse votre Diff et rédige automatiquement un message de commit clair ([7.2 Commits & Messages IA]({{ '/fr/start/git/02-commits-snapshots-branches.html' | relative_url }})).
- **Agents de codage externes + `Recharger` (`⇧⌘R`)** : laissez MarkSketch ouvert comme visionneuse Aperçu / Annotation / Présentation pendant que VS Code, Cursor ou Claude Code modifient vos fichiers `.md` locaux ; dès que le point orange s'allume, appuyez sur `⇧⌘R` pour afficher instantanément la dernière révision.

---

[← Précédent : 8.1 Clés API IA · LLM local & Sécurité]({{ '/fr/start/ai/01-api-keys-security.html' | relative_url }}) | [Accueil du manuel]({{ '/fr/start/index.html' | relative_url }}) | [Suivant : 8.3 Génération d'images/SVG & 6 styles →]({{ '/fr/start/ai/03-image-svg-styles.html' | relative_url }})
