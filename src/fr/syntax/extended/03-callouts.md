---
layout: docs
title: "2.3 Encadrés Callout (:::callout)"
section: "Guide de syntaxe"
version: MarkSketch v1.1.1
---

# 2.3 Encadrés Callout (`:::callout{...}`) *(rétrocompatibilité · `> [!couleur]` recommandé dès `v1.1.1`)*

> **Note de changement `v1.1.1`** : `:::callout` n'étant pas une syntaxe Markdown standard et faisant double emploi avec les citations, il a été **retiré des boutons d'insertion de la barre d'outils et des menus**. Pour tout nouveau document, nous recommandons les **[1.2 Citations `>` multicolores (`> [!primary]` à `> [!note]`)]({{ '/fr/syntax/standard/02-lists-quotes.html' | relative_url }})**, compatibles avec GitHub et Obsidian. Les documents existants contenant `:::callout` continuent bien entendu de s'afficher normalement pour une rétrocompatibilité totale.

Cette syntaxe étendue MarkSketch permet de mettre en valeur conseils de cours, informations clés, mises en garde et alertes critiques dans un **encadré coloré avec titre**.

<section class="ms-doc-section" markdown="1">
## 1. Structure de base, raccourcis & 5 types pris en charge

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="1. Structure de base, raccourcis & 5 types pris en charge" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

En plus de la syntaxe complète `:::callout{type title="Titre"}`, vous pouvez utiliser la **syntaxe abrégée sans accolades (`:::tip Titre`, `:::warning Attention`, `:::caution`, `:::info`, `:::note`)**.

```markdown
:::callout{type title="Titre personnalisé"}
Rédigez le contenu mis en avant (listes, code et liens Markdown pris en charge).
:::

<!-- Syntaxe abrégée (macOS) -->
:::tip Astuce de rédaction rapide
Écrivez directement `:::tip`, `:::warning`, `:::caution`, `:::info` ou `:::note` sans accolades.
:::
```

</div>

<article class="ms-doc-article" markdown="1">
### Les 5 types de callout

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="Les 5 types de callout" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **`note` (titre par défaut : Remarque)** — précisions et contexte → export GitHub `> [!NOTE]`
- **`info` (titre par défaut : Information)** — guide et points importants → export GitHub `> [!NOTE]` *(macOS · iPad/iPhone · Windows)*
- **`tip` (titre par défaut : Astuce)** — bonnes pratiques et raccourcis → export GitHub `> [!TIP]`

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **`warning` (titre par défaut : Attention)** — pièges fréquents et précautions → export GitHub `> [!WARNING]`
- **`danger` (titre par défaut : Alerte)** — perte de données, sécurité → export GitHub `> [!CAUTION]` *(Android accepte également les alias `important` et `caution`)*
- Si `title="..."` est omis, le titre par défaut localisé s'affiche automatiquement.
- **Compatibilité 4 plateformes** : `note`, `tip`, `warning` et `danger` s'affichent de façon homogène sur **macOS, Windows, iPad/iPhone et Android**, et l'export compatible GitHub convertit automatiquement chaque encadré en alerte GitHub officielle.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Exemples pratiques

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="2. Exemples pratiques" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

```markdown
:::callout{tip title="Astuce pratique"}
Cliquez sur les icônes de la barre de mise en forme supérieure pour insérer instantanément des colonnes ou des tableaux à la position du curseur.
:::

:::callout{warning title="Édition dans un outil externe"}
Si vous modifiez le fichier dans VS Code ou un autre éditeur, utilisez le bouton **Recharger (`⇧⌘R`)** à côté du nom de fichier pour afficher la dernière version.
:::

:::callout{danger title="Sécurité"}
Ne saisissez jamais de clé API ou de Personal Access Token (PAT) directement dans le texte Markdown : utilisez toujours le coffre chiffré dans **Paramètres (`⌘,`)**.
:::
```

**Rendu dans MarkSketch :**
<div class="p-3 rounded-3 my-3" style="background: #f0fdf4; border-left: 4px solid #16a34a;">
  <div class="fw-bold small mb-1" style="color: #15803d;">Astuce pratique</div>
  <div class="small text-dark">Cliquez sur les icônes de la barre de mise en forme supérieure pour insérer instantanément des colonnes ou des tableaux à la position du curseur.</div>
</div>

<div class="p-3 rounded-3 my-3" style="background: #fffbeb; border-left: 4px solid #d97706;">
  <div class="fw-bold small mb-1" style="color: #b45309;">Édition dans un outil externe</div>
  <div class="small text-dark">Si vous modifiez le fichier dans VS Code ou un autre éditeur, utilisez le bouton <strong>Recharger (<code>⇧⌘R</code>)</strong> à côté du nom de fichier pour afficher la dernière version.</div>
</div>

<div class="p-3 rounded-3 my-3" style="background: #fef2f2; border-left: 4px solid #dc2626;">
  <div class="fw-bold small mb-1" style="color: #b91c1c;">Sécurité</div>
  <div class="small text-dark">Ne saisissez jamais de clé API ou de Personal Access Token (PAT) directement dans le texte Markdown : utilisez toujours le coffre chiffré dans <strong>Paramètres (<code>⌘,</code>)</strong>.</div>
</div>

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Édition en Aperçu & partage externe

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="3. Édition en Aperçu & partage externe" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Édition directe** : cliquez dans un encadré en mode Aperçu pour en modifier immédiatement le texte.
- **Export compatible GitHub** : **Fichier → Exporter → Markdown compatible GitHub (`.md`)** convertit automatiquement les blocs en alertes GitHub (`> [!TIP]`, `> [!WARNING]`, `> [!CAUTION]`).
- **Citations `>` multicolores légères (`v1.1.1`)** : pour combiner à la suite les 8 couleurs (`primary`, `secondary`, `info`, `success`, `warning`, `danger`, `tip`, `note`) avec la syntaxe standard `>`, consultez [1.2 Citations `>` multicolores]({{ '/fr/syntax/standard/02-lists-quotes.html' | relative_url }}).

---

[← Précédent : 2.2 Mise en page multi-colonnes]({{ '/fr/syntax/extended/02-columns.html' | relative_url }}) | [Vue d'ensemble Markdown2]({{ '/fr/syntax/extended/index.html' | relative_url }}) | [Suivant : 2.4 Documents modulaires & inclusion en ligne →]({{ '/fr/syntax/extended/04-includes.html' | relative_url }})

</div>
</section>
