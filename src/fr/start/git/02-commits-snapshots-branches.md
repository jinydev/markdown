---
layout: docs
title: "7.2 Commits · Messages IA · Restauration d'instantanés · Branches"
section: "Manuel Utilisateur"
version: MarkSketch v1.1.1
---

# 7.2 Commits · Messages IA · Restauration d'instantanés · Branches

{% include manual_figure.html lang="fr" key="git_sidebar" %}

<section class="ms-doc-section" markdown="1">
## 1. Rédiger un commit & générer un message par IA

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_chat_diff.jpg' | relative_url }}" alt="1. Rédiger un commit & générer un message par IA" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. Saisissez un résumé clair de vos changements dans le champ de message en haut du panneau Git (pris en charge sur **macOS · Windows · iPad · iPhone**).
2. **Suggestion automatique par IA (macOS · iPad · iPhone · Premium)** : cliquez sur **`Générer un message IA`** pour que l'IA analyse le Diff indexé (ou en cours) et rédige un message de commit synthétique et précis *(nécessite une clé API IA ou un LLM local configuré dans les Paramètres)*.
3. Cliquez sur **`Committer`** (ou **`Indexer & Committer`** sur Windows) pour enregistrer l'instantané.
4. **Identité de l'auteur** : macOS et iPadOS utilisent l'auteur configuré dans les réglages Git/distant (ou `MarkSketch User` par défaut), tandis que Windows utilise `git config user.name/email`.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Consulter et restaurer un instantané passé en un clic (macOS)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_snapshot_time.jpg' | relative_url }}" alt="2. Consulter et restaurer un instantané passé en un clic (macOS)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Cliquez sur n'importe quel commit de l'historique pour relire l'ancienne version d'un document et la restaurer en un clic sans rien risquer.

Si vous avez remanié un long document et souhaitez récupérer un paragraphe ou une version antérieure, voyagez dans votre historique comme avec une machine à remonter le temps *(iPad et iPhone permettent la consultation de l'historique des commits récents)*.

1. Cliquez sur le commit souhaité dans l'**Historique des commits récents** en bas du panneau Git.
2. La **visionneuse d'instantané** s'ouvre et présente la liste des fichiers modifiés ainsi que le texte Markdown complet à cette date.
3. Cliquez sur **Restaurer** pour rétablir le document à cet instantané : l'état juste avant la restauration reste lui-même protégé par Annuler (`⌘Z`).

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Gestion des branches (Changer · Créer une branche — macOS)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_git_studio.jpg' | relative_url }}" alt="3. Gestion des branches (Changer · Créer une branche — macOS)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Travaillez sur une nouvelle édition ou un brouillon expérimental dans une branche dédiée sans jamais perturber votre branche principale (`main`). *(Windows, iPad et iPhone affichent la branche active.)*

- **Changer de branche** : sélectionnez une autre branche locale dans le menu déroulant en haut du panneau Git.
- **Créer une branche** : choisissez **`Nouvelle branche...`**, saisissez un nom (par exemple `draft/chapitre2`) : la nouvelle branche est créée depuis le commit courant et activée immédiatement.
- Si des modifications non enregistrées risquent de provoquer un conflit, MarkSketch vous avertit avant de basculer afin de protéger votre travail.

---

[← Précédent : 7.1 Initialisation de dépôt · Diff · Gestion des modifications]({{ '/fr/start/git/01-init-diff-staging.html' | relative_url }}) | [Accueil du manuel]({{ '/fr/start/index.html' | relative_url }}) | [Suivant : 7.3 Dépôt distant GitHub & Authentification PAT →]({{ '/fr/start/git/03-remote-pat-security.html' | relative_url }})

</div>
</section>
