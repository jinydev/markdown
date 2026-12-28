---
layout: docs
title: "2.6 Diagrammes Mermaid hors ligne (6 types) & Médias unifiés ![]() (YouTube · MP4 · MP3)"
section: "Guide de syntaxe"
version: MarkSketch v1.1.1
---

# 2.6 Diagrammes Mermaid hors ligne (6 types) & Médias unifiés `![]()` (YouTube · MP4 · MP3)

Pour illustrer une documentation technique ou un support de cours, schémas d'architecture et extraits vidéo/audio sont indispensables. MarkSketch intègre un **moteur Mermaid vectoriel natif 100 % hors ligne sans CDN** ainsi qu'une **syntaxe multimédia unifiée `![]()`** capable de lire en ligne images, YouTube, vidéos (MP4) et pistes audio (MP3).

<section class="ms-doc-section" markdown="1">
## 1. Diagrammes vectoriels Mermaid natifs 100 % hors ligne (6 types)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feature_markdown2_mermaid.jpg' | relative_url }}" alt="1. Diagrammes vectoriels Mermaid natifs 100 % hors ligne (6 types)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Écrivez simplement un bloc de code ```` ```mermaid ```` : le moteur natif de MarkSketch génère instantanément un diagramme vectoriel SVG net sans aucune connexion Internet ni script externe.

</div>

<article class="ms-doc-article" markdown="1">
### Les 6 types de diagrammes pris en charge

<div class="ms-doc-article-wide" markdown="1">

#### 1. Organigramme (`flowchart TD` / `flowchart LR`)

Représente processus, embranchements logiques et pipelines système avec nœuds et flèches.

````markdown
```mermaid
flowchart TD
    A[Rédaction Markdown] --> B{Besoin de présenter ?}
    B -->|Oui| C[Présentation 16:9 ⌥⌘P]
    B -->|Non| D[Export PDF · HTML]
    C --> E[Capture MP4 par diapo & fusion]
```
````

#### 2. Diagramme de séquence (`sequenceDiagram`)

Visualise chronologiquement les échanges entre utilisateur, application, serveur et stockage.

````markdown
```mermaid
sequenceDiagram
    participant User as Auteur
    participant App as MarkSketch
    participant Disk as Dossier local
    User->>App: Édition directe en Aperçu
    App->>Disk: Sauvegarde auto en .md pur
    User->>App: Annotation de cours (⌥⌘D)
    App->>Disk: Sauvegarde non destructive .mkink
```
````

#### 3. Diagramme d'états (`stateDiagram-v2`)

Décrit clairement le cycle de vie et les transitions d'un document, d'une tâche ou d'une commande.

````markdown
```mermaid
stateDiagram-v2
    [*] --> Brouillon
    Brouillon --> Relecture
    Relecture --> Publie
    Relecture --> Brouillon
    Publie --> [*]
```
````

#### 4. Carte mentale (`mindmap`)

Organise un programme de cours ou un brainstorming en branches hiérarchiques.

````markdown
```mermaid
mindmap
  root((MarkSketch))
    Édition
      Aperçu direct
      Multi-onglets
    Cours
      Annotation synchronisée
      Diaporama 16:9
      Studio vidéo MP4
    Visuel
      Mermaid hors ligne
      Médias unifiés
```
````

#### 5. Diagramme circulaire (`pie`)

Affiche en un coup d'œil la répartition en pourcentage de plusieurs catégories.

````markdown
```mermaid
pie title Répartition du support de cours
    "Concepts clés" : 45
    "Exemples pratiques" : 35
    "Questions et synthèse" : 20
```
````

#### 6. Diagramme entité-relation (`erDiagram`)

Modélise les tables de base de données et leurs relations cardinales.

````markdown
```mermaid
erDiagram
    WORKSPACE ||--o{ DOCUMENT : contains
    DOCUMENT ||--o| MKINK : annotates
    DOCUMENT ||--o{ SLIDE_CLIP : records
```
````

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Édition en ligne dans l'Aperçu & préservation à l'export

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/strength_02_live_preview.jpg' | relative_url }}" alt="Édition en ligne dans l'Aperçu & préservation à l'export" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Modifier en un clic** : survolez un diagramme rendu pour afficher le bouton **Modifier** en haut à droite, éditez le code Mermaid et appliquez aussitôt.
- **Export hors ligne HTML & PDF** : les diagrammes restent intégrés en SVG vectoriel net dans l'HTML autonome (`⇧⌘E`), le PDF document (`⇧⌘P`) et le PDF Diaporama 16:9 sans réseau.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Intégration multimédia unifiée `![]()` — YouTube · Vidéo (MP4) · Audio (MP3) (`v1.1.1`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="2. Intégration multimédia unifiée ![]() — YouTube · Vidéo (MP4) · Audio (MP3) (v1.1.1)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

À partir de `v1.1.1`, plus besoin de mémoriser une syntaxe spéciale : **la syntaxe Markdown standard `![]()` intègre indifféremment images, liens YouTube, vidéos locales/distantes et fichiers audio locaux/distants** *(macOS · Windows · iOS · Android)*.

</div>

<article class="ms-doc-article" markdown="1">
### Quatre types de médias avec une seule syntaxe

<div class="ms-doc-article-wide" markdown="1">

```markdown
<!-- 1. Image standard -->
![Schéma d'architecture](./img/architecture.png)

<!-- 2. Vidéo YouTube (carte 16:9 → lecture en ligne) -->
![](https://youtu.be/dQw4w9WgXcQ)
![Démo d'architecture système](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)

<!-- 3. Vidéo locale / distante (lecteur HTML5 <video> natif + streaming Byte-Range) -->
![Extrait de démonstration](./videos/demo.mp4)
![Enregistrement en ligne](https://example.com/lecture.webm)

<!-- 4. Audio local / distant (lecteur HTML5 <audio> natif + streaming Byte-Range) -->
![Explication audio](./audio/pronunciation.mp3)
![Enregistrement de séminaire](./audio/session01.m4a)
```

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Extensions prises en charge & streaming local Byte-Range

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_voice_dictation.jpg' | relative_url }}" alt="Extensions prises en charge & streaming local Byte-Range" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Vidéo (`<video controls>`)** : `.mp4`, `.webm`, `.mov`, `.m4v`, `.ogv` (URL `https://` et chemins locaux relatifs `./videos/...`).
- **Audio (`<audio controls>`)** : `.mp3`, `.wav`, `.m4a`, `.ogg`, `.aac`, `.flac`, `.opus` (URL distantes et chemins locaux relatifs `./audio/...`).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Streaming local Byte-Range (HTTP 206)** : les vidéos et pistes audio locales sont diffusées en `206 Partial Content`, offrant **un démarrage instantané et un déplacement fluide dans la barre de progression même sur des fichiers MP4/MP3 volumineux**.
- **Lecture directe en Aperçu et en Diaporama 16:9** : lancez vos vidéos et extraits audio directement dans le document ou la présentation sans ouvrir de lecteur externe.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Boîte d'insertion rapide YouTube (`▶` · `Format → Insérer une vidéo YouTube...`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_slide_recording.jpg' | relative_url }}" alt="Boîte d'insertion rapide YouTube (▶ · Format → Insérer une vidéo YouTube...)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. Cliquez sur le bouton **`▶` (Insérer YouTube)** de la barre d'outils, utilisez **Format → Insérer une vidéo YouTube...** ou la Palette de commandes (`⇧⌘K`).
2. Si un lien YouTube se trouve déjà dans votre presse-papiers, le champ URL se **préremplit automatiquement**.
3. Ajoutez éventuellement un titre et un **temps de démarrage (`?t=90`, `1m30s`, etc.)** pour générer une carte vidéo 16:9 élégante.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Syntaxes antérieures toujours compatibles

<div class="ms-doc-article-wide" markdown="1">

```markdown
@[youtube](https://youtu.be/dQw4w9WgXcQ)
@[youtube: Démo d'architecture système](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)
@youtube(https://youtu.be/dQw4w9WgXcQ)
```

```html
<iframe src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ" title="YouTube video"></iframe>
```

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Lecture respectueuse de la vie privée & conversion GitHub

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="Lecture respectueuse de la vie privée & conversion GitHub" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Domaine sans cookie** : cliquer sur une carte YouTube lance la lecture via le domaine renforcé `youtube-nocookie.com` directement dans le document ou la diapositive 16:9.
- **Export compatible GitHub** : **Fichier → Exporter → Markdown compatible GitHub (`.md`)** transforme automatiquement les vidéos YouTube en miniatures cliquables et les vidéos/audios en liens compatibles :

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

```markdown
[![Démo d'architecture système](https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg)](https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=90)
```

[← Précédent : 2.5 Surlignage · Formules · Frontmatter]({{ '/fr/syntax/extended/05-highlight-math-yaml.html' | relative_url }}) | [Vue d'ensemble Markdown2]({{ '/fr/syntax/extended/index.html' | relative_url }}) | [Suivant : 2.7 Graphiques vectoriels & Accordéons →]({{ '/fr/syntax/extended/07-charts-collapse.html' | relative_url }})

</div>
</article>
</section>
