---
layout: docs
title: "2.2 Mise en page multi-colonnes (:::columns)"
section: "Guide de syntaxe"
version: MarkSketch v1.1.1
---

# 2.2 Mise en page multi-colonnes (`:::columns{...}` + `|||`)

Dépassez la mise en page purement verticale du Markdown classique et créez des **grilles de 2 à 4 colonnes côte à côte** sans écrire une seule balise HTML `<div>`. Idéal pour placer **une image ou du code à gauche et son explication à droite**, ou construire des **comparaisons en 2 colonnes et des cartes de synthèse en 3 colonnes**.

---

## 1. Structure de base & syntaxe abrégée

Encadrez le bloc par `:::columns` et `:::`, puis séparez chaque colonne par `|||` sur une ligne seule. En plus de la forme à accolades `{...}`, la **syntaxe abrégée sans accolades (`:::columns ratio=4:6 divider`)** est également prise en charge.

```markdown
:::columns{attributs}
Contenu de la première colonne (titres, paragraphes, images, listes et code autorisés)
|||
Contenu de la deuxième colonne
:::

<!-- Syntaxe abrégée (sans accolades · macOS) -->
:::columns ratio=4:6 divider
Contenu de la colonne gauche
|||
Contenu de la colonne droite
:::
```

---

> **Compatibilité multi-plateformes** : `:::columns` + `|||` ainsi que `ratio=` et `card` fonctionnent sur **les 4 plateformes** (`divider` sur macOS, iPad/iPhone et Android ; `gap=` sur macOS, iPad/iPhone et Windows). La barre flottante visuelle de la section 4 ainsi que `valign`/`stack` sont propres à **macOS (moteur MarkSketch)**.

## 2. Liste des attributs pris en charge

### Attributs essentiels (toutes plateformes)
- **`ratio=<ratio>` (raccourci `r=<ratio>`)** : définit la proportion relative de chaque colonne (ex. `ratio=4:6`, `ratio=3:7`, `ratio=1:2:1` ; répartition égale par défaut).
- **`card`** : présente chaque colonne sous forme de carte légèrement teintée et encadrée.

### Style, espacement et comportement adaptatif
- **`divider`** *(macOS · iPad/iPhone · Android)* : affiche une fine ligne verticale de 1 px entre les colonnes.
- **`gap=<px>`** *(macOS · iPad/iPhone · Windows)* : règle l'espacement entre colonnes (ex. `gap=16`, `gap=28`, par défaut `24px`).
- **`valign=<alignement>` (`top`, `middle`, `bottom`)** *(macOS · iPad/iPhone)* : alignement vertical entre les colonnes (`top` par défaut).
- **`stack=<px>`** *(macOS · iPad/iPhone)* : largeur en dessous de laquelle les colonnes s'empilent en 1 colonne sur fenêtre étroite/mobile (`560px` par défaut).

---

## 3. Exemples pratiques

### Exemple A : Comparaison en 2 colonnes (`ratio=5:5 divider`)

```markdown
:::columns{ratio=5:5 divider}
#### Approche classique (HTML brut)
Nécessite des balises `<div>` complexes et des styles en ligne que GitHub supprime au rendu.
|||
#### Approche MarkSketch Markdown2
`:::columns` et `|||` suffisent pour créer des colonnes propres, converties automatiquement à l'export GitHub.
:::
```

**Rendu dans MarkSketch :**
<div class="row g-0 border rounded-3 p-3 my-3 bg-white">
  <div class="col-md-6 pe-md-3 border-end-md">
    <h6 class="fw-bold text-dark">Approche classique (HTML brut)</h6>
    <p class="small text-secondary mb-0">Nécessite des balises <code>&lt;div&gt;</code> complexes et des styles en ligne que GitHub supprime au rendu.</p>
  </div>
  <div class="col-md-6 ps-md-3 mt-3 mt-md-0" style="border-left: 1px solid #e2e8f0;">
    <h6 class="fw-bold text-dark">Approche MarkSketch Markdown2</h6>
    <p class="small text-secondary mb-0"><code>:::columns</code> et <code>|||</code> suffisent pour créer des colonnes propres, converties automatiquement à l'export GitHub.</p>
  </div>
</div>

### Exemple B : Image + Explication en 2 colonnes (`ratio=4:6 middle gap=28`)

```markdown
:::columns{ratio=4:6 middle gap=28}
![Architecture système](./img/arch.png){w=100% round shadow}
|||
### Synthèse de l'architecture
- Placez un schéma ou une capture d'écran dans la colonne de gauche.
- L'attribut `middle` centre verticalement le texte explicatif face à l'image.
:::
```

### Exemple C : Cartes de synthèse en 3 colonnes (`card gap=16`)

```markdown
:::columns{card gap=16}
#### 1. Rédiger
Saisissez directement en Aperçu et insérez des colonnes depuis la barre d'outils.
|||
#### 2. Modulariser
Découpez les longs documents avec `![Chapitre](./ch1.md)`.
|||
#### 3. Versionner
Vérifiez vos Diff et restaurez des instantanés avec Git intégré (`⌃⌘3`).
:::
```

**Rendu dans MarkSketch :**
<div class="row g-3 my-3">
  <div class="col-md-4"><div class="p-3 border rounded-3 bg-light h-100"><h6 class="fw-bold text-dark">1. Rédiger</h6><p class="small text-secondary mb-0">Saisissez directement en Aperçu et insérez des colonnes depuis la barre d'outils.</p></div></div>
  <div class="col-md-4"><div class="p-3 border rounded-3 bg-light h-100"><h6 class="fw-bold text-dark">2. Modulariser</h6><p class="small text-secondary mb-0">Découpez les longs documents avec <code>![Chapitre](./ch1.md)</code>.</p></div></div>
  <div class="col-md-4"><div class="p-3 border rounded-3 bg-light h-100"><h6 class="fw-bold text-dark">3. Versionner</h6><p class="small text-secondary mb-0">Vérifiez vos Diff et restaurez des instantanés avec Git intégré (<code>⌃⌘3</code>).</p></div></div>
</div>

---

## 4. Insertion au curseur & barre flottante en Aperçu (macOS)

- **Insertion en un clic** : cliquez sur l'icône **Colonnes multiples** de la barre de mise en forme ou choisissez **Format → Mise en page multi-colonnes Markdown2** pour insérer un modèle à la position du curseur.
- **Barre flottante supérieure** : cliquez dans un bloc multi-colonnes pour afficher les contrôles rapides :
  - Proportions : `[1:1]` `[4:6]` `[6:4]` `[3:7]`
  - Alignement vertical : `[Haut]` `[Centre]` `[Bas]`
  - Style : `[Séparateur]` `[Carte]`
  - Structure : `[+ Ajouter une colonne]` `[- Supprimer une colonne]` `[Dégrouper]`
- **Protection de `|||` dans les blocs de code** : un texte contenant `|||` à l'intérieur d'un bloc de code clôturé (```` ``` ````) n'est jamais confondu avec un séparateur de colonne.
- **Synchronisation avec le Plan** : les titres (`###`, `####`) placés dans les colonnes apparaissent automatiquement dans le Plan hiérarchique (`⌃⌘2`).

---

[← Précédent : 2.1 Taille & alignement d'images]({{ '/fr/syntax/extended/01-image-layout.html' | relative_url }}) | [Vue d'ensemble Markdown2]({{ '/fr/syntax/extended/index.html' | relative_url }}) | [Suivant : 2.3 Encadrés Callout (`:::callout`) →]({{ '/fr/syntax/extended/03-callouts.html' | relative_url }})
