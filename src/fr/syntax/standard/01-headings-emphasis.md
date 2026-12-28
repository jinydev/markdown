---
layout: docs
title: "1.1 Titres · Paragraphes · Mise en forme du texte"
section: "Guide de syntaxe"
version: MarkSketch v1.1.1
---

# 1.1 Titres · Paragraphes · Mise en forme du texte

<section class="ms-doc-section" markdown="1">
## 1. Titres (Headings) — Prise en charge complète

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_headings_format.jpg' | relative_url }}" alt="1. Titres (Headings) — Prise en charge complète" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Utilisez de 1 à 6 symboles `#` pour structurer hiérarchiquement votre document. Ajoutez toujours une espace juste après `#`.

```markdown
# Titre 1 (H1)
## Titre 2 (H2)
### Titre 3 (H3)
#### Titre 4 (H4)
##### Titre 5 (H5)
###### Titre 6 (H6)
```

- **Raccourcis clavier** : utilisez `⌘1` à `⌘6` (ou `Ctrl+1` à `Ctrl+6` sur Windows) pour appliquer immédiatement le niveau de titre à la ligne courante.
- **Plan automatique synchronisé** : MarkSketch analyse tous vos titres en temps réel pour alimenter le **Plan hiérarchique (`⌃⌘2`)** à gauche et affiche un bouton de **pliage/dépliage (`-`/`+`)** à côté de chaque titre lorsque les numéros de ligne (`⌥⌘L`) sont activés.
- **Remarque** : les titres soulignés Setext (`===`, `---`) ne sont pas pris en charge car `---` sert de ligne de séparation horizontale. Utilisez toujours la syntaxe ATX (`#`).

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Paragraphes et retours à la ligne — Prise en charge complète

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="2. Paragraphes et retours à la ligne — Prise en charge complète" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Nouveau paragraphe** : insérez **une ligne vide** entre deux blocs de texte pour créer un nouveau paragraphe (`<p>`).
- **Retour à la ligne dans un paragraphe** : passer directement à la ligne suivante sans ligne vide insère un saut de ligne `<br />`.
- **Édition en mode Aperçu** : appuyer sur `Entrée` en mode Aperçu crée naturellement un nouveau paragraphe.

```markdown
Ceci est le premier paragraphe.
Cette ligne reste dans le même paragraphe avec un simple retour à la ligne.

Une ligne vide démarre un second paragraphe.
```

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Mise en forme en ligne (Inline Formatting) — Prise en charge complète

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="3. Mise en forme en ligne (Inline Formatting) — Prise en charge complète" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Combinez librement gras, italique, barré et code en ligne au sein de vos phrases :

- **Gras** : `**texte en gras**` ou `__texte en gras__` (`⌘B` / `Ctrl+B`) → **texte en gras**
- **Italique** : `*texte en italique*` ou `_texte en italique_` (`⌘I` / `Ctrl+I`) → *texte en italique*
- **Gras et italique** : `***gras et italique***` → ***gras et italique***
- **Barré (GFM)** : `~~texte barré~~` (`⇧⌘X` / barre de mise en forme) → ~~texte barré~~
- **Code en ligne** : `` `let value = 42` `` (`⌘E` / `Ctrl+E`) → `let value = 42`

```markdown
**texte en gras** ou __texte en gras__
*texte en italique* ou _texte en italique_
***gras et italique***
~~texte barré~~
Le code en ligne s'entoure d'accents graves : `let value = 42`.
```

> **Rendu obtenu :**  
> **texte en gras** ou __texte en gras__ / *texte en italique* ou _texte en italique_ / ***gras et italique*** / ~~texte barré~~ / `let value = 42`

> **Astuce** : le surlignage au stabilo (`==texte==`) fait partie de la syntaxe étendue Markdown2 de MarkSketch. Consultez [2.5 Surlignage · Formules · Frontmatter]({{ '/fr/syntax/extended/05-highlight-math-yaml.html' | relative_url }}).

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Échappement par barre oblique inversée (`\`) — Prise en charge complète

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="4. Échappement par barre oblique inversée (\) — Prise en charge complète" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Pour afficher un symbole Markdown **tel quel** sans qu'il déclenche une mise en forme, placez une barre oblique inversée (`\`) devant lui.

```markdown
\*Afficher les astérisques littéralement\*
\# Un dièse sans créer de titre
\| Une barre verticale hors tableau
```

**Rendu obtenu :**  
\*Afficher les astérisques littéralement\* / \# Un dièse sans créer de titre / \| Une barre verticale hors tableau

- 17 symboles pris en charge : `` \ * _ { } [ ] ( ) # + - . ! ~ $ | = ``

---

[← Vue d'ensemble Markdown standard]({{ '/fr/syntax/standard/index.html' | relative_url }}) | [Accueil de la syntaxe]({{ '/fr/syntax/index.html' | relative_url }}) | [Suivant : 1.2 Listes · Tâches · Citations →]({{ '/fr/syntax/standard/02-lists-quotes.html' | relative_url }})

</div>
</section>
