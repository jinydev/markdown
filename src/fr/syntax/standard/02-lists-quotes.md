---
layout: docs
title: "1.2 Listes · Tâches · Citations multicolores · Lignes horizontales"
section: "Guide de syntaxe"
version: MarkSketch v1.1.1
---

# 1.2 Listes · Listes de tâches · Citations · Lignes horizontales

<section class="ms-doc-section" markdown="1">
## 1. Listes à puces (`-`, `*`, `+`) — Niveau 1 complet

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="1. Listes à puces (-, , +) — Niveau 1 complet" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Placez `-`, `*` ou `+` suivi d'une espace pour énumérer des éléments.

```markdown
- Pomme
- Banane
- Cerise
```

- Pomme
- Banane
- Cerise

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Listes numérotées (`1.`, `2.`, ...) — Niveau 1 complet

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="2. Listes numérotées (1., 2., ...) — Niveau 1 complet" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Placez un chiffre suivi d'un point (`.`) ou d'une parenthèse fermante (`)`). Modifier le chiffre du premier élément définit automatiquement le numéro de départ (`start`).

```markdown
1. Définition des besoins
2. Conception et implémentation
3. Tests et déploiement
```

1. Définition des besoins
2. Conception et implémentation
3. Tests et déploiement

> **Remarque (prise en charge partielle)** : le moteur actuel de MarkSketch effectue le rendu sur un niveau principal ; les sous-listes indentées de niveau 2 ou 3 sont aplaties au niveau de la liste parente.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Listes de tâches (GFM Task List) — Clic bidirectionnel

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="3. Listes de tâches (GFM Task List) — Clic bidirectionnel" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Créez des cases à cocher avec `- [ ]` (à faire) ou `- [x]` (terminé).  
**Dans l'Aperçu MarkSketch, cliquer sur une case met automatiquement à jour `[ ]` ↔ `[x]` sur la ligne exacte du fichier Markdown source.**

```markdown
- [x] Synthétiser la syntaxe Markdown standard
- [x] Vérifier le rendu dans MarkSketch
- [ ] Explorer la syntaxe étendue (Markdown2)
```

- [x] Synthétiser la syntaxe Markdown standard
- [x] Vérifier le rendu dans MarkSketch
- [ ] Explorer la syntaxe étendue (Markdown2)

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Citations (Blockquotes) — Prise en charge complète

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="4. Citations (Blockquotes) — Prise en charge complète" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Préfixez une ligne avec `>` pour créer une citation. Les titres, listes, blocs de code et **citations imbriquées (`>>`)** à l'intérieur d'une citation sont analysés récursivement.

```markdown
> Une bonne documentation doit être aussi lisible que le code lui-même.
>
> > Les citations imbriquées sont également prises en charge récursivement.
```

> Une bonne documentation doit être aussi lisible que le code lui-même.
>
> > Les citations imbriquées sont également prises en charge récursivement.

> **Astuce** : pour les blocs encadrés historiques avec titre, voir [2.3 Encadrés Callout (`:::callout`)]({{ '/fr/syntax/extended/03-callouts.html' | relative_url }}). Pour enchaîner plusieurs couleurs ligne par ligne dans une syntaxe standard compatible GitHub/Obsidian, utilisez les **citations `>` multicolores (`v1.1.1`)** ci-dessous.

</div>

<article class="ms-doc-article" markdown="1">
### 4.1 Citations `>` multicolores (8 couleurs combinables en continu · `v1.1.1`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_lists_quotes.jpg' | relative_url }}" alt="4.1 Citations > multicolores (8 couleurs combinables en continu · v1.1.1)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Ajoutez une balise `[!couleur]` juste après `>` pour combiner **8 couleurs sémantiques (`primary`, `secondary`, `info`, `success`, `warning`, `danger`, `tip`, `note`)** sans même insérer de ligne vide entre elles. Chaque nouvelle balise `[!couleur]` démarre automatiquement un bloc coloré distinct.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

```markdown
> Citation standard par défaut.
> [!primary] Met en avant l'objectif principal en bleu (Primary).
> [!secondary] Ajoute une précision secondaire (Secondary).
> [!info] Information complémentaire (Info).
> [!success] Toutes les vérifications ont réussi (Success).
> [!warning]
> Premier point d'attention
> Deuxième point d'attention (prise en charge multi-lignes)
> [!danger] Point critique nécessitant une action immédiate (Danger).
> [!tip] Astuce pratique (Tip).
> [!note] Remarque de contexte (Note).
```

- **Menu de couleurs dans la barre de mise en forme** : cliquez sur le bouton Citation (`❝`) pour insérer directement une citation standard `>` ou l'une des 8 couleurs pastillées, ou changer immédiatement la couleur d'une citation existante.
- **Alias acceptés (insensibles à la casse)** : `[!warn]` → `warning`, `[!caution]` / `[!error]` → `danger`, `[!important]` → `note`.
- **Cohérence sur toutes les plateformes et sorties** : rendu adapté aux thèmes clair/sombre sur macOS, Windows, iOS et Android dans l'Aperçu, la coloration du mode Code, les diapositives 16:9, Quick Look et les exports (HTML, PDF, `.pptx`, `.docx`).

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 5. Lignes horizontales (Horizontal Rules) — Prise en charge complète

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_headings_format.jpg' | relative_url }}" alt="5. Lignes horizontales (Horizontal Rules) — Prise en charge complète" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Écrivez au moins trois `-`, `*` ou `_` seuls sur une ligne pour tracer une ligne de séparation horizontale (`<hr>`).

```markdown
---
***
___
```

- **Conversion instantanée en mode Aperçu** : tapez `---` sur une ligne vide puis appuyez sur `Entrée` pour insérer immédiatement une ligne horizontale.

---

[← Précédent : 1.1 Titres, paragraphes & mise en forme]({{ '/fr/syntax/standard/01-headings-emphasis.html' | relative_url }}) | [Vue d'ensemble Markdown standard]({{ '/fr/syntax/standard/index.html' | relative_url }}) | [Suivant : 1.3 Liens, images & tableaux →]({{ '/fr/syntax/standard/03-links-images-tables.html' | relative_url }})

</div>
</section>
