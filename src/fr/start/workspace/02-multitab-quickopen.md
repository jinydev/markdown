---
layout: docs
title: "2.2 Multi-onglets · Historique récent · Ouverture rapide (⌘P)"
section: "Espaces de travail & Fichiers"
version: MarkSketch v1.1.1
---

# 2.2 Multi-onglets · Historique récent · Ouverture rapide (`⌘P`)

Même lorsque vous travaillez sur 5 ou 10 documents en parallèle, vous n'avez plus besoin de fouiller l'arborescence des dossiers. Maîtriser la barre d'onglets, la réorganisation par glisser-déposer, l'historique des fichiers récents et l'ouverture rapide floue (Fuzzy) transforme radicalement votre vitesse de navigation.

---

{% include manual_figure.html lang="fr" key="quick_open" %}

## 1. Barre d'onglets multi-documents (`⌘T` · `+` · Glisser-déposer · `⌘/Ctrl+←/→`)

{% include manual_visual.html img="/assets/img/features/strength_01_local_tabs.jpg" caption="Ouvrez plusieurs fichiers .md en onglets, réorganisez-les par glisser-déposer et passez de l'un à l'autre avec ⌘/Ctrl+←·→." %}

### Consulter et rédiger plusieurs documents en parallèle
- Gardez un document de référence dans l'onglet de gauche et votre support de cours ou spécification technique dans l'onglet de droite, puis basculez instantanément au clic ou au clavier.
- **État indépendant par onglet** : chaque onglet mémorise séparément sa **pile Annuler (Undo), sa position de défilement, la position du curseur et l'état de sa couche d'annotation (`.mkink`)**. Lorsque vous revenez sur un onglet, vous retrouvez exactement votre ligne de travail.

### Bouton `+` pour créer un onglet même en lecture seule & barre d'onglets permanente (`v1.0.4`)
- **Nouveau document immédiat depuis le mode lecture seule** : même si le document actif est verrouillé en lecture seule, cliquez (ou touchez) le bouton **`+`** à droite de la barre d'onglets pour ouvrir aussitôt **un nouvel onglet vierge déjà déverrouillé** avec le curseur prêt à écrire.
- **Barre d'onglets toujours visible sur iPhone et iPad** : même avec un seul document ouvert ou un écran vide, le bouton `+` reste visible afin de démarrer une nouvelle note sans ouvrir la barre latérale.
- **Protection des brouillons non enregistrés** : ouvrir un nouvel onglet préserve intactes les modifications non sauvegardées de vos onglets existants, et fermer un onglet modifié (`⌘W` / `Ctrl+W`) affiche une invite de confirmation.

### Réorganisation des onglets par glisser-déposer & menu contextuel (`v1.0.4`)
- **iPad · iPhone** : effectuez un **appui long sur un onglet puis faites-le glisser vers la gauche ou la droite** pour réorganiser la barre en temps réel.
- **Windows (WinUI 3)** : **glissez-déposez les onglets à la souris** à l'emplacement souhaité (y compris à la toute fin) ou faites un **clic droit** pour accéder à **Déplacer vers la gauche · Déplacer vers la droite · Fermer les autres onglets**. Le défilement horizontal suit automatiquement l'onglet actif lorsque de nombreux documents sont ouverts.
- **Android** : réorganisez les onglets par appui long et glisser-déposer ou via le menu d'onglet.

### Raccourcis d'onglets, défilement clavier & gestes tactiles (`v1.0.4`)
- **Ouvrir un nouvel onglet vierge** : bouton **`+`** en haut · `⌘T` (macOS · clavier externe iPad) · `Ctrl+T` (Windows)
- **Fermer l'onglet actif** : `⌘W` (macOS · iPad) / `Ctrl+W` (Windows)
- **Passer à l'onglet précédent / suivant (`v1.0.4`)** :
  - **macOS / clavier externe iPad** : **`⌘ + ←`** (onglet précédent) / **`⌘ + →`** (onglet suivant)
  - **Windows / clavier externe Android · DeX** : **`Ctrl + ←`** (onglet précédent) / **`Ctrl + →`** (onglet suivant)
  - **Tactile iPhone · iPad · Android** : **balayage horizontal à deux doigts** (vers la gauche → onglet suivant, vers la droite → onglet précédent) — pris en charge en mode Aperçu et Code sans conflit avec le pincement, le défilement vertical ou le défilement horizontal des marges étendues.
- **Défilement du document au clavier matériel (`v1.0.4`)** :
  - **En lecture seule et en mode annotation** : utilisez `↑` / `↓` / `←` / `→`, `PageUp` / `PageDown`, `Home` / `End`, `Espace` / `Shift+Espace` pour faire défiler en douceur en mode Aperçu comme en mode Code *(le déplacement `Espace + glisser` en mode annotation sur macOS reste conservé)*.
  - **Pendant l'édition (Aperçu · Code · Scindé)** : utilisez **`Ctrl + ↑` / `↓`** (Windows · Android) ou **`⌘ + ↑` / `↓`** · **`⌥⌘ + ↑` / `↓`** (macOS · clavier externe iPad) pour faire défiler le texte sans perdre votre position de curseur.
- **Ouvrir depuis l'explorateur** : cliquer sur un fichier `.md` bascule vers son onglet s'il est déjà ouvert, ou ouvre un nouvel onglet dans le cas contraire.

---

## 2. Historique des fichiers récents (`⌃⌘4`) & épinglage en haut

Lorsque vous gérez plusieurs espaces de travail, ne perdez plus de temps à chercher dans quel dossier se trouvait le document modifié la veille.

### Vue chronologique vs groupement par dossier
- Cliquez sur l'icône **Horloge (`⌃⌘4`)** dans le rail latéral gauche pour afficher les documents ouverts récemment du plus récent au plus ancien.
- Utilisez le sélecteur en haut du panneau pour alterner entre la **liste chronologique** et le **regroupement par dossier d'espace de travail**.

### Épingler les documents clés en tête de liste
- Cliquez sur l'icône **Épingle** à côté de votre fichier `TODO.md`, de votre cours principal ou de votre index de projet pour le maintenir en permanence en haut de la liste.
- Si un fichier est renommé ou déplacé dans MarkSketch, l'historique met automatiquement à jour son chemin.

---

## 3. Ouverture rapide floue (`⌘P`)

Inspirée de VS Code et des IDE professionnels, l'ouverture rapide vous permet d'ouvrir n'importe quel document de tous vos espaces de travail en 0,1 seconde sans quitter le clavier.

### Recherche floue (Fuzzy) par fragments de nom
- Appuyez sur `⌘P` et saisissez seulement quelques fragments du nom de fichier. Par exemple, tapez `slides mp4` ou `04 mp4` pour faire remonter immédiatement `04-slides-mp4.md` en première position.
- Sélectionnez le résultat avec `↑` / `↓` et validez avec `Entrée` pour l'ouvrir dans un onglet.

### Saut de titre `#` et exécution de commandes `>` depuis la même barre
Ajoutez un seul préfixe au début du champ `⌘P` pour changer instantanément de mode :
- **Préfixe `#` (saut vers un titre du document actif)** : tapez `#` suivi d'un mot-clé pour défiler directement vers la section `H1–H6` correspondante dans un long document.
- **Préfixe `>` (Palette de commandes)** : tapez `>` pour basculer dans la **Palette de commandes (`⇧⌘K`)** et lancer n'importe quelle action (changement de thème, présentation 16:9, insertion Mermaid, export, etc.).

> **Bonne habitude** : avant de parcourir l'arborescence de dossiers, essayez d'appuyer sur **`⌘P`**. Après quelques jours, votre rythme de navigation double littéralement.

---

[← Précédent : 2.1 Espaces de travail & Explorateur]({{ '/fr/start/workspace/01-workspace-explorer.html' | relative_url }}) | [Accueil du manuel]({{ '/fr/start/index.html' | relative_url }}) | [Suivant : 2.3 Stratégies de synchronisation cloud →]({{ '/fr/start/workspace/03-cloud-sync.html' | relative_url }})
