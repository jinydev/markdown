---
layout: docs
title: "8.3 Génération double Image/SVG & 6 guides de style"
section: "Manuel Utilisateur"
version: MarkSketch v1.1.1
---

# 8.3 Génération double Image/SVG & 6 guides de style visuel

Plus besoin de quitter votre éditeur pour illustrer un support de cours ou un article technique : ouvrez **Panneau Assistant IA (`⌥⌘A`) → onglet `Génération d'images`** (**macOS · iPad · iPhone**) pour créer et insérer directement vos visuels. Chaque visuel généré est enregistré en chemin relatif standard (`./img/ai_....png` ou `.svg`) afin de s'afficher **à 100 % à l'identique sur les 5 plateformes**.

---

{% include manual_figure.html lang="fr" key="ai_drawer" %}

<section class="ms-doc-section" markdown="1">
## 1. Moteur double : Image Cloud + SVG vectoriel hors ligne

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/ai/promo_ai_dual_image_svg.jpg' | relative_url }}" alt="1. Moteur double : Image Cloud + SVG vectoriel hors ligne" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Même si votre quota gratuit d'API d'image cloud est atteint, MarkSketch bascule automatiquement sur la génération de diagrammes SVG vectoriels enregistrés dans ./img/.

- **Contexte automatique depuis la sélection** : si vous sélectionnez un paragraphe explicatif dans le document avant d'ouvrir l'onglet Génération d'images, le prompt s'enrichit automatiquement à partir de ce contexte.
- **Bascule automatique en cas de quota gratuit (`HTTP 429`) ou de LLM local** : si vous atteignez la limite gratuite d'images cloud sur Gemini, ou si vous utilisez un LLM local (Ollama · LM Studio) sans génération raster, votre travail ne s'interrompt pas : MarkSketch **bascule automatiquement vers le moteur de génération vectorielle SVG par IA texte** et produit aussitôt un schéma `.svg` net.
- **Carte de prévisualisation & insertion maîtrisée** : inspectez d'abord l'image ou le SVG généré dans le panneau, puis choisissez d'insérer sous le curseur ou d'ajouter en fin de document.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Six guides de style pour une identité visuelle cohérente

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="2. Six guides de style pour une identité visuelle cohérente" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Définissez une fois votre direction artistique dans **Paramètres (`⌘,` / `Paramètres`) → Guide de style d'image** afin que toutes les illustrations créées au fil de votre document partagent la même harmonie visuelle.

</div>

<article class="ms-doc-article" markdown="1">
### Les 6 styles prédéfinis

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="Les 6 styles prédéfinis" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Illustration éditoriale** : chroniques techniques, images de couverture de blog et couvertures de cours.
- **Vecteur plat minimaliste** : schémas conceptuels et icônes épurés inspirés d'Apple Keynote.
- **Diagramme d'architecture technique** : schémas système, pipelines logiciels et visuels technologiques isométriques.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Aquarelle chaleureuse** : essais, supports pédagogiques et illustrations narratives douces.
- **Photo photoréaliste** : mises en scène réalistes de produits ou de situations.
- **Personnalisé (Custom)** : renseignez vos propres couleurs de marque, textures et règles typographiques.

> Pour générer ponctuellement un visuel dans un autre style, utilisez simplement le champ de style complémentaire dans l'onglet `Génération d'images` afin de surcharger temporairement la règle par défaut.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Enregistrement automatique (`./img/`) & mise en page visuelle Markdown2

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="3. Enregistrement automatique (./img/) & mise en page visuelle Markdown2" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. Décrivez le visuel souhaité dans l'onglet `Génération d'images` puis cliquez sur **Générer**.
2. Le fichier créé est enregistré automatiquement dans le dossier **`./img/`** à côté de votre document.
3. Cliquez sur Insérer depuis la carte d'aperçu pour ajouter `![Description](./img/ai_....png)` dans le texte et le voir apparaître immédiatement dans l'Aperçu.
4. Cliquez ensuite sur l'image dans l'Aperçu pour la **redimensionner à la souris** ou combinez-la avec **`{w=70% center}`** et **`:::columns{ratio=4:6}`** pour obtenir une mise en page éditoriale professionnelle ([Syntaxe de taille et mise en page d'images]({{ '/fr/syntax/extended/01-image-layout.html' | relative_url }})).

---

[← Précédent : 8.2 Chat IA en streaming · Confirm Diff]({{ '/fr/start/ai/02-ai-chat-confirm-diff.html' | relative_url }}) | [Accueil du manuel]({{ '/fr/start/index.html' | relative_url }}) | [Suivant : Guide complet de la syntaxe Markdown2 →]({{ '/fr/syntax/index.html' | relative_url }})

</div>
</section>
