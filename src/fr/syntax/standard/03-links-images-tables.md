---
layout: docs
title: "1.3 Liens · Images · Tableaux GFM · Import Excel/CSV"
section: "Guide de syntaxe"
version: MarkSketch v1.1.1
---

# 1.3 Liens · Images standard · Tableaux (GFM Table)

<section class="ms-doc-section" markdown="1">
## 1. Liens en ligne (`[texte](URL)`) — Prise en charge complète

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_rich_copy_paste.jpg' | relative_url }}" alt="1. Liens en ligne ([texte](URL)) — Prise en charge complète" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Placez le libellé cliquable entre crochets `[...]` et l'URL ou le chemin de fichier relatif entre parenthèses `(...)`.

```markdown
[Dépôt GitHub MarkSketch](https://github.com/jinydev/markquill_for_mac)
```

[Dépôt GitHub MarkSketch](https://github.com/jinydev/markquill_for_mac)

- **Raccourci** : `⌘K` / `Ctrl+K` (ou icône Lien de la barre d'outils).
- **Protection XSS** : les schémas dangereux tels que `javascript:` et `vbscript:` sont neutralisés (`#`) au rendu.
- **Remarque** : les liens de référence (`[lien][id]`) et liens automatiques entre chevrons (`<https://...>`) ne sont pas pris en charge ; utilisez toujours la forme en ligne.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Images standard (`![texte alternatif](chemin)`) — Prise en charge complète

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="2. Images standard (![texte alternatif](chemin)) — Prise en charge complète" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Ajoutez un point d'exclamation (`!`) devant la syntaxe de lien pour intégrer une image.

```markdown
![Texte alternatif](./img/sample.png)
![Image distante](https://example.com/logo.png)
![]()
```

- **Raccourci & copier-coller** : utilisez `⇧⌘I` pour choisir un fichier ou **`⌘V`** pour coller une image du presse-papiers ; elle est enregistrée automatiquement dans `./img/` et insérée en chemin relatif.
- **Emplacement vide cliquable** : saisir `![]()` affiche un badge interactif en mode Aperçu permettant de sélectionner une image en un clic.
- **Chargement local sécurisé** : les chemins relatifs `./img/...` sont chargés en sécurité via le schéma interne dédié (`markquill-local://`).
- **Taille, alignement, ratio et légende** : pour ajuster la largeur, centrer ou ajouter une ombre/légende, consultez la syntaxe étendue [2.1 Taille, alignement, ratio & légende d'images]({{ '/fr/syntax/extended/01-image-layout.html' | relative_url }}).
- **Intégration multimédia unifiée `![]()` (`v1.1.1`)** : la même syntaxe `![]()` lit désormais directement les URL YouTube ainsi que les vidéos (`.mp4`, `.webm`, `.mov`, `.m4v`, `.ogv`) et fichiers audio (`.mp3`, `.wav`, `.m4a`, `.ogg`, `.aac`, `.flac`, `.opus`) locaux ou distants avec lecteur HTML5 natif et streaming Byte-Range. Voir [2.6 Diagrammes Mermaid & Médias unifiés `![]()`]({{ '/fr/syntax/extended/06-mermaid-youtube.html' | relative_url }}).

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Tableaux (GFM Tables) — Prise en charge complète

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_tables_excel.jpg' | relative_url }}" alt="3. Tableaux (GFM Tables) — Prise en charge complète" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Structurez vos tableaux avec des barres verticales (`|`) et des tirets (`-`), et alignez chaque colonne grâce aux deux-points (`:`) sur la ligne de séparation :

- **`:---` (ou `---`)** : aligné à gauche (par défaut)
- **`:---:`** : centré
- **`---:`** : aligné à droite

```markdown
| Fonction | Raccourci | Exemple d'alignement |
|:---|:---:|---:|
| Enregistrer | `⌘S` | 100 % |
| Annuler | `⌘Z` | 150 étapes |
| Recharger | `⇧⌘R` | Détection temps réel |
```

**Rendu obtenu :**

| Fonction | Raccourci | Exemple d'alignement |
|:---|:---:|---:|
| Enregistrer | `⌘S` | 100 % |
| Annuler | `⌘Z` | 150 étapes |
| Recharger | `⇧⌘R` | Détection temps réel |

- Les cellules acceptent librement le **gras**, l'*italique*, le `code en ligne` et les liens.

</div>

<article class="ms-doc-article" markdown="1">
### 3.1 Conversion hors ligne Excel (`.xlsx`) · CSV · TSV → Tableau Markdown (`v1.1.1`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_tables_excel.jpg' | relative_url }}" alt="3.1 Conversion hors ligne Excel (.xlsx) · CSV · TSV → Tableau Markdown (v1.1.1)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Plus besoin de tracer vos barres `|` à la main : convertissez vos feuilles Excel ou fichiers CSV en tableau Markdown GFM **100 % hors ligne** *(macOS · Windows · iOS · Android)*.

1. Cliquez sur l'icône **Tableau (`⊞`)** de la barre d'outils → **`Insérer un tableau depuis Excel (.xlsx) / CSV...`** *(ou faites un clic droit directement sur un fichier `.xlsx`, `.csv` ou `.tsv` dans l'explorateur de gauche)*.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

2. Prévisualisez en direct et ajustez les options : **choix de la feuille** (multi-feuilles `.xlsx`), **première ligne comme en-tête**, **alignement automatique à droite (`---:`) des colonnes numériques** et **nombre maximal de lignes**.
3. Cliquez sur **`Insérer le tableau`** pour injecter à la position du curseur un tableau GFM proprement échappé (`|` → `\|`, retours à la ligne → `<br>`).
   - Reconnaissance automatique sans erreur d'encodage pour **UTF-8 (avec ou sans BOM)** ainsi que **CP949 / EUC-KR** générés par Excel sous Windows.
{: start="2"}

[← Précédent : 1.2 Listes · Tâches · Citations]({{ '/fr/syntax/standard/02-lists-quotes.html' | relative_url }}) | [Vue d'ensemble Markdown standard]({{ '/fr/syntax/standard/index.html' | relative_url }}) | [Suivant : 1.4 Blocs de code & HTML brut →]({{ '/fr/syntax/standard/04-code-html.html' | relative_url }})

</div>
</article>
</section>
