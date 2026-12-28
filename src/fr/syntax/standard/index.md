---
layout: docs
title: "1. Syntaxe de base (Markdown standard · CommonMark / GFM)"
section: "Guide de syntaxe"
version: MarkSketch v1.1.1
standard: CommonMark / GFM (GitHub Flavored Markdown)
---

# 1. Syntaxe de base (Markdown standard · CommonMark / GFM)

La **syntaxe de base** regroupe les règles **standard universelles** utilisées sur GitHub, Notion, les blogs et les wikis. MarkSketch analyse et affiche le Markdown standard à très haute vitesse grâce à son moteur natif dédié à chaque plateforme (**moteur MarkSketch macOS/iPadOS · Windows C# Core · Android Java Core**).

<section class="ms-doc-section" markdown="1">
## Prise en charge du Markdown standard dans MarkSketch

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_03_syntax.jpg' | relative_url }}" alt="Prise en charge du Markdown standard dans MarkSketch" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Prise en charge complète (syntaxe essentielle sur toutes les plateformes)

<div class="ms-doc-article-wide" markdown="1">

#### Titres, paragraphes et mise en forme

- **Titres ATX (`#` à `######`)** : ancres (slugs) multilingues uniques, plan hiérarchique en temps réel et pliage de sections sur macOS.
- **Paragraphes & retours à la ligne** : ligne vide pour un nouveau paragraphe, retour simple en `<br />`, touche `Entrée` en mode Aperçu pour créer un nouveau paragraphe.
- **Gras (`**texte**`, `__texte__`)** : `⌘B` / `Ctrl+B` et barre de mise en forme.
- **Italique (`*texte*`, `_texte_`)** : `⌘I` / `Ctrl+I` et barre de mise en forme.
- **Barré (`~~texte~~`)** : `⇧⌘X` et barre de mise en forme.
- **Code en ligne (`` `code` ``)** : `⌘E` / `Ctrl+E`, échappement HTML automatique.
- **Échappement par barre oblique inversée (`\*`, `\#`, `\|`)** : prise en charge de 17 symboles `` \*_{}[]()#+-.!~$|= ``.

#### Listes, citations, code et lignes de séparation

- **Listes de tâches (GFM `- [ ]`, `- [x]`)** : clic/toucher directement dans l'Aperçu avec synchronisation bidirectionnelle exacte sur le numéro de ligne source.
- **Citations (`> ...`)** : analyse récursive des titres, listes, blocs de code et citations imbriquées (`>>`), plus les **citations `>` multicolores en 8 teintes (`v1.1.1`)**.
- **Blocs de code clôturés (```` ```lang ```` / `~~~`)** : badge de langage, coloration syntaxique hors ligne et pliage sur macOS.
- **Lignes horizontales (`---`, `***`, `___`)** : conversion en direct en `<hr>` en mode Aperçu.

#### Liens, images et tableaux GFM

- **Liens en ligne (`[texte](URL)`)** : `⌘K` / `Ctrl+K`, blocage automatique XSS contre `javascript:`.
- **Images standard (`![description](chemin)`)** : URL distante, chemin local relatif (`./img/`), espace réservé `![]()` cliquable sur macOS et **intégration multimédia unifiée `![]()` (`v1.1.1`)**.
- **Tableaux (GFM Table)** : alignement gauche/centre/droite (`:---` / `:---:` / `---:`), mise en forme dans les cellules et **import hors ligne Excel (`.xlsx`) / CSV (`v1.1.1`)**.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Prise en charge partielle ou spécificités par plateforme

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="Prise en charge partielle ou spécificités par plateforme" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Listes à puces et numérotées (`-`, `*`, `+`, `1.`)** : prise en charge complète au niveau 1 sur toutes les plateformes (les sous-listes indentées sont aplaties au niveau principal).
- **HTML brut (`<details>`, `<kbd>`, `<u>`, etc.)** : rendu après assainissement de sécurité (`<script>` et `on*=` supprimés) sur **macOS et iPad/iPhone** *(échappé par sécurité sur Windows et Android)*.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Syntaxes volontairement non prises en charge (alternatives recommandées)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="Syntaxes volontairement non prises en charge (alternatives recommandées)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Titres soulignés Setext (`===` / `---`)** : `---` étant réservé aux lignes horizontales, utilisez toujours la syntaxe ATX (`#`).
- **Blocs de code indentés par 4 espaces** : utilisez les blocs clôturés (```` ``` ````), beaucoup plus lisibles.
- **Liens de référence / liens automatiques (`[accueil][1]`, `<https://...>`)** : utilisez les liens en ligne `[texte](URL)`.
- **Notes de bas de page (`[^1]`)** : envisagées dans une évolution ultérieure.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## Pages détaillées de la syntaxe de base

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/syntax_hub_hero.jpg' | relative_url }}" alt="Pages détaillées de la syntaxe de base" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. [1.1 Titres, paragraphes & mise en forme du texte]({{ '/fr/syntax/standard/01-headings-emphasis.html' | relative_url }})
2. [1.2 Listes, tâches, citations multicolores & séparateurs]({{ '/fr/syntax/standard/02-lists-quotes.html' | relative_url }})
3. [1.3 Liens, images, tableaux GFM & import Excel/CSV]({{ '/fr/syntax/standard/03-links-images-tables.html' | relative_url }})
4. [1.4 Blocs de code & HTML brut]({{ '/fr/syntax/standard/04-code-html.html' | relative_url }})

---

[← Accueil de la syntaxe]({{ '/fr/syntax/index.html' | relative_url }}) | [Suivant : 1.1 Titres, paragraphes & mise en forme →]({{ '/fr/syntax/standard/01-headings-emphasis.html' | relative_url }})

</div>
</section>
