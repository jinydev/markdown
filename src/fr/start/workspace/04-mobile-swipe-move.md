---
layout: docs
title: "2.4 Balayage mobile rapide & Déplacement sécurisé de fichiers"
section: "Manuel Utilisateur"
version: MarkSketch v1.1.1
---

# 2.4 Rédaction rapide par balayage mobile & Déplacement sécurisé de fichiers

Lorsqu'une idée survient en déplacement, devoir d'abord choisir un dossier et un nom de fichier coupe souvent l'élan. Sur iPad, iPhone et Android, MarkSketch propose la **création de brouillon par balayage vers la gauche (écrire d'abord, enregistrer ensuite)** ainsi que le **déplacement sécurisé qui conserve les annotations `.mkink` liées**.

---

{% include manual_figure.html lang="fr" key="annotation" %}

<section class="ms-doc-section" markdown="1">
## 1. Créer un nouveau document en 0,5 seconde par balayage vers la gauche

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mobile_swipe.jpg' | relative_url }}" alt="1. Créer un nouveau document en 0,5 seconde par balayage vers la gauche" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Balayez vers la gauche dans la liste de fichiers pour ouvrir une note en 0,5 seconde, et balayez à deux doigts pour naviguer entre vos onglets ouverts.

</div>

<article class="ms-doc-article" markdown="1">
### Comment cela fonctionne

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_tab_plus_unlock.jpg' | relative_url }}" alt="Comment cela fonctionne" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **Balayez vers la gauche dans l'explorateur** : faites glisser votre doigt de droite à gauche sur la liste de fichiers ou une zone vide.
2. **Ouverture immédiate d'un éditeur vierge** : sans demander de nom de fichier, un éditeur Markdown déjà déverrouillé s'ouvre instantanément (en mode scindé 1:1 sur tablette Android 14 pouces).

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

3. **Notez librement vos idées** : saisissez votre titre (`# Notes de réunion`) et votre texte.
4. **Enregistrement intelligent en quittant** : lorsque vous touchez Retour (`←`) ou ouvrez un autre fichier, la fenêtre d'enregistrement apparaît automatiquement :
   - **Suggestion automatique du nom depuis le premier `#`** : le premier titre du document préremplit automatiquement le nom de fichier.
   - **Choix de l'emplacement** : enregistrez dans le dossier interne, un dossier local ou iCloud Drive / Google Drive / OneDrive, ou supprimez simplement le brouillon s'il était temporaire.
{: start="3"}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Changer d'onglet par balayage horizontal à deux doigts (`v1.0.4`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_two_finger_swipe.jpg' | relative_url }}" alt="2. Changer d'onglet par balayage horizontal à deux doigts (v1.0.4)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Sur iPhone, iPad et Android, lorsque plusieurs documents sont ouverts en onglets, vous pouvez passer d'un document à l'autre sans toucher la barre d'onglets en **balayant l'écran horizontalement avec deux doigts** :
- **Balayage à deux doigts vers la gauche** : onglet suivant (en boucle).
- **Balayage à deux doigts vers la droite** : onglet précédent (en boucle).
- **Compatible Aperçu et Code** : accompagné d'un léger retour haptique, ce geste est distingué intelligemment du **pincement pour zoomer**, du **défilement vertical** et du **défilement horizontal dans les marges étendues**.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Déplacement sécurisé de fichiers et dossiers (avec suivi des `.mkink`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="3. Déplacement sécurisé de fichiers et dossiers (avec suivi des .mkink)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Lorsque vous déplacez un fichier ou un dossier dans MarkSketch, les fichiers d'annotation compagnons .mkink et .pdf.mkink sont transférés automatiquement avec lui.

</div>

<article class="ms-doc-article" markdown="1">
### Pourquoi déplacer vos fichiers dans MarkSketch ?

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_mkink_sidecar.jpg' | relative_url }}" alt="Pourquoi déplacer vos fichiers dans MarkSketch ?" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Si vous déplacez uniquement un fichier `.md` depuis le gestionnaire de fichiers du système, le fichier compagnon `.mkink` reste dans le dossier d'origine et vos annotations semblent perdues. Le déplacement intégré de MarkSketch **transfère ensemble le document et ses annotations `.mkink` en un seul bloc**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Procédure selon votre plateforme

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="Procédure selon votre plateforme" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **iPad · iPhone** : faites un **appui long** sur le fichier ou dossier → **`Déplacer...`**, puis sélectionnez l'espace de travail et le sous-dossier de destination.
- **Android** : faites un **appui long** ou ouvrez le menu **`⋮` → `Déplacer`**, puis choisissez le dossier cible.
- **macOS · Windows** : utilisez le clic droit ou le glisser-déposer dans l'explorateur ; le renommage synchronise également le nom du fichier `.mkink` associé.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Protections automatiques lors d'un déplacement

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="Protections automatiques lors d'un déplacement" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Si un fichier portant le **même nom** existe déjà dans le dossier de destination, MarkSketch affiche un avertissement ou attribue automatiquement un suffixe numérique pour éviter tout écrasement accidentel.
- **Blocage des déplacements circulaires** : il est impossible de déplacer par erreur un dossier dans l'un de ses propres sous-dossiers.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. « Ouvrir dans MarkSketch » depuis une application externe (iPad · iPhone · Android)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="4. « Ouvrir dans MarkSketch » depuis une application externe (iPad · iPhone · Android)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- Depuis l'application **Fichiers** sur iPhone/iPad, un gestionnaire de fichiers Android, une messagerie ou une pièce jointe d'e-mail, sélectionnez un fichier `.md` puis choisissez **Partager → Ouvrir dans MarkSketch** pour l'ouvrir directement en édition.
- L'enregistrement met à jour le fichier à son emplacement d'origine via les autorisations sécurisées du système, sans créer de copies en double.

---

[← Précédent : 2.3 Stratégies de synchronisation cloud]({{ '/fr/start/workspace/03-cloud-sync.html' | relative_url }}) | [Accueil du manuel]({{ '/fr/start/index.html' | relative_url }}) | [Suivant : 3.1 Modes d'édition & Vue scindée 1:1 →]({{ '/fr/start/editing/01-editing-modes.html' | relative_url }})

</div>
</section>
