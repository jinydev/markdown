---
layout: docs
title: "1.1 Installation (5 plateformes) & Premier lancement"
section: "Démarrage & Configuration"
version: MarkSketch v1.1.1
---

# 1.1 Installation & Organisation de l'écran

MarkSketch propose deux méthodes d'installation adaptées à votre environnement et à votre mode d'achat préféré : **(1) les boutiques d'applications officielles** et **(2) l'installateur autonome en achat direct (Standalone · achat unique Polar)**. **Les fonctionnalités de l'application sont 100 % identiques dans les deux cas** ; seules la validation de la licence et la méthode de mise à jour diffèrent.

<section class="ms-doc-section" markdown="1">
## Comparaison des deux modes d'installation et d'achat

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/download/download_hero_desktop.jpg' | relative_url }}" alt="Comparaison des deux modes d'installation et d'achat" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

| Critère | Méthode 1 · Boutiques d'applications officielles | Méthode 2 · Achat direct (Windows Standalone) |
| :--- | :--- | :--- |
| **Canal de distribution** | **Apple App Store · Microsoft Store · Google Play** | **Téléchargement direct macOS `.dmg` · Windows `.exe`** sur le site officiel (`mark.jiny.app`) |
| **Différences fonctionnelles** | **100 % identique** (édition, annotation dans les marges étendues, tableau noir, présentation 16:9, enregistrement MP4, dictée vocale, Git, IA) | **100 % identique** |
| **Paiement & licence** | Achat intégré sur la boutique (**abonnements Basic / Pro / Premium** + option Licence À vie) | **Sans abonnement · Licence perpétuelle par achat unique (`$79.99`, Polar.sh MoR)** → activation par clé de série *(incluant les clés hors ligne `MSK1-...`)* |
| **Mises à jour automatiques** | Mises à jour automatiques en arrière-plan par chaque boutique officielle | L'assistant détecte automatiquement une installation existante lors d'une mise à jour (mettre à jour / désinstaller) |
| **Idéal pour** | Les utilisateurs préférant les mises à jour automatiques et un compte boutique unifié | Les utilisateurs souhaitant un achat unique sans abonnement, ou les PC Windows et organisations sans accès au Microsoft Store |

</div>

<article class="ms-doc-article" markdown="1">
### Méthode 1 · Boutiques d'applications officielles (accès direct à chaque boutique)

<div class="ms-doc-article-wide" markdown="1">

{% include store_badges.html local_anchor=true %}

</div>
</article>

<article class="ms-doc-article" markdown="1">
### <a id="install-direct"></a>Méthode 2 · Téléchargement direct &amp; Licence perpétuelle Polar (Windows Standalone)

<div class="ms-doc-article-wide" markdown="1">

{% include standalone_download.html %}

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Guide d'achat direct Windows Standalone &amp; activation par clé de série Polar

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/pricing_polar_license.jpg' | relative_url }}" alt="Guide d'achat direct Windows Standalone &amp; activation par clé de série Polar" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. **Télécharger l'installateur et lancer l'assistant**
   - Téléchargez et exécutez l'installateur correspondant à l'architecture de votre PC :
     - PC Windows 64 bits standard (Intel / AMD) : [`MarkSketch_Setup_1.1.1_x64.exe`]({{ site.data.stores.standalone.download_base }}{{ site.data.stores.standalone.win_x64_url }}) (`51.6 MB`)
     - PC Windows ARM64 (Surface Pro 11 · Snapdragon X · Parallels) : [`MarkSketch_Setup_1.1.1_ARM64.exe`]({{ site.data.stores.standalone.download_base }}{{ site.data.stores.standalone.win_arm64_url }}) (`47.4 MB`)
   - L'assistant d'installation prend en charge **8 langues**, installe l'application dans `JinyDev\MarkSketch` et enregistre automatiquement l'association des fichiers `.md`/`.markdown` ainsi que la désinstallation dans le Panneau de configuration. Si vous relancez l'assistant sur un PC déjà équipé, vous pouvez choisir **Mettre à jour / Réinstaller** ou **Désinstaller**.
   - *(Remarque Windows SmartScreen)* Lors du tout premier lancement d'un fichier `.exe` distribué directement, si la fenêtre Windows Defender SmartScreen s'affiche, cliquez sur **`Informations complémentaires → Exécuter quand même`** pour poursuivre.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

2. **Démarrer l'essai gratuit de 30 jours avec toutes les fonctionnalités**
   - Dès l'installation, vous profitez gratuitement de toutes les fonctionnalités Premium pendant 30 jours, sans carte bancaire requise.
3. **Acheter une licence perpétuelle unique sur Polar.sh (MoR)**
   - Cliquez sur le bouton **`Acheter la licence À vie sur Polar`** ci-dessus (ou sur **`Acheter sur Polar`** dans l'application) pour ouvrir la page de paiement **Polar.sh**.
   - Polar agit en tant que **Merchant of Record (MoR)** officiel, gère de manière sécurisée les paiements par carte internationaux et les factures fiscales (TVA/GST), puis vous envoie **instantanément par e-mail votre clé de série dédiée** dès validation du paiement.
4. **Activer la clé de série et transférer la licence vers un autre PC**
   - Cliquez sur le badge d'essai en haut à droite de MarkSketch (ou ouvrez `Paramètres → Saisir une clé de série / Acheter`), collez votre **clé de série Polar**, puis cliquez sur **`[Activer la clé de série]`** pour débloquer définitivement toutes les fonctionnalités Premium.
   - *(Testeurs bêta / partenaires / licences institutionnelles)* Les clés signées hors ligne (`MSK1-...`) délivrées par l'éditeur s'activent immédiatement dans le même champ sans connexion Internet.
   - Pour migrer vers un nouveau PC, sélectionnez **`Paramètres → Informations de licence / Désactiver → Désactiver la licence sur ce PC`** (ou utilisez le **portail client Polar**), puis saisissez la clé sur votre nouvel ordinateur.
{: start="2"}

{% include manual_figure.html lang="fr" key="workbench" %}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 1. Configuration système requise par plateforme

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/start-ecosystem.jpg' | relative_url }}" alt="1. Configuration système requise par plateforme" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### macOS

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="macOS" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Système requis** : macOS 14.0 (Sonoma) ou ultérieur (Apple Silicon · Intel)
- **Points forts** : Application 100 % native macOS · Git intégré · Finder Quick Look · 8 langues
- **Distribution** : **Apple App Store** (abonnement unifié Mac · iPad · iPhone) et distribution directe `.dmg` notariée par Apple

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Windows

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="Windows" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Système requis** : Windows 10 (19041+) / Windows 11 (`x64` · `ARM64` natif)
- **Architecture native** : WinUI 3 + Windows App SDK 1.6 + Edge WebView2 intégré au système (interface Mica)
- **Distribution** : Paquet officiel MSIX sur le **Microsoft Store** + **installateur autonome (`.exe`) en téléchargement direct & achat unique Polar**

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### iPad · iPhone

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="iPad · iPhone" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Système requis** : iPadOS 17.0 ou ultérieur · iOS 17.0 ou ultérieur (application universelle)
- **Points forts** : Application 100 % native iPadOS · iOS · rejet de la paume Apple Pencil · Git intégré · 8 langues
- **Distribution** : **Apple App Store** (un seul achat ou abonnement couvre Mac, iPad et iPhone)

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Android

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="Android" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Système requis** : Android 8.0 (API 26) ou ultérieur — smartphones classiques · pliables · tablettes 14 pouces
- **Architecture native** : 100 % Java 17 pur + AndroidX + Material 3 + WebView
- **Distribution** : **Google Play** (unifié pour tous les formats d'écran)

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

> **Essai gratuit de 30 jours Premium dès l'installation** : quelle que soit la boutique choisie, vous accédez immédiatement et pendant 30 jours à 100 % des fonctionnalités sans enregistrer de carte bancaire. À la fin de l'essai, la consultation de vos fichiers `.md` locaux (en lecture seule) ainsi que les 4 formats d'export de base (PDF document · HTML · `.md` GitHub · `.md` fusionné) restent gratuits à vie.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Instructions détaillées de téléchargement et d'installation

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="2. Instructions détaillées de téléchargement et d'installation" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Installez MarkSketch en un clic sur Windows (Microsoft Store · .exe) et macOS (App Store · .dmg notarié par Apple) avec un essai complet de 30 jours.

</div>

<article class="ms-doc-article" markdown="1">
### <a id="install-apple"></a>1. Apple App Store — macOS · iPad · iPhone

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_01_mac.jpg' | relative_url }}" alt="1. Apple App Store — macOS · iPad · iPhone" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

MarkSketch est proposé sous forme d'application unifiée sur le **Mac App Store** et l'**App Store iOS/iPadOS**.

#### Installation sur macOS

1. Ouvrez l'**App Store** sur votre Mac et recherchez **`MarkSketch`**.
2. Cliquez sur **`Obtenir (Installer)`** : l'application est vérifiée par signature Apple puis installée automatiquement dans le dossier `Applications`.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

3. Au premier lancement, utilisez **`Ajouter un dossier à l'espace de travail` (`⇧⌘O`)** dans l'explorateur de gauche pour connecter directement vos dossiers Markdown locaux ou votre dossier **iCloud Drive**.
4. *(Distribution directe)* Sur Mac Apple Silicon, ouvrez `MarkSketch-1.1.1-Standalone-arm64.dmg` ; sur Mac Intel, ouvrez `MarkSketch-1.1.1-Standalone-x86_64.dmg` (notariés par Apple) et glissez `MarkSketch.app` dans `Applications`.
{: start="3"}

#### Installation sur iPad · iPhone

1. Ouvrez l'**App Store** sur votre iPad ou iPhone, recherchez **`MarkSketch`** et touchez **`Obtenir`**.
2. À la première ouverture, le dossier par défaut et le guide de bienvenue sont prêts. Vous pouvez choisir librement parmi **3 emplacements de stockage : (1) dossier interne de l'app, (2) dossier local externe de l'appareil, (3) iCloud Drive**.
3. Si vous disposez déjà d'un abonnement ou d'une licence sur Mac, ouvrez **`Paramètres` → « Restaurer les achats précédents »** pour activer instantanément votre accès sur iPad et iPhone sans frais supplémentaires.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### <a id="install-windows"></a>2. Microsoft Store — Windows 10 / 11 (`x64` · `ARM64`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_02_windows.jpg' | relative_url }}" alt="2. Microsoft Store — Windows 10 / 11 (x64 · ARM64)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

La version Windows est distribuée sous forme de paquet officiel **Microsoft MSIX**, pour une installation, des mises à jour et une désinstallation propres sans dépendance manuelle.

1. Ouvrez le **Microsoft Store** depuis le menu Démarrer et recherchez **`MarkSketch`**.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

2. Cliquez sur **`Télécharger / Installer`** : le paquet natif correspondant à votre processeur (`x64` Intel/AMD ou `ARM64` Snapdragon X) est installé automatiquement.
3. Une fois l'installation terminée, les intégrations suivantes sont actives automatiquement :
   - **Association de fichiers dans l'Explorateur Windows** : un double-clic sur un fichier `.md`, `.markdown` ou `.mkd` l'ouvre directement dans MarkSketch.
   - **Dossier par défaut et détection automatique OneDrive** : `Documents\MarkSketch` est créé par défaut et `%OneDrive%\MarkSketch` est ajouté automatiquement à votre espace de travail s'il existe.
   - **Moteur Edge WebView2 natif** : exploite directement le WebView2 intégré à Windows 11 et le style Mica pour un démarrage rapide et un rendu net.
{: start="2"}

</div>
</article>

<article class="ms-doc-article" markdown="1">
### <a id="install-android"></a>3. Google Play — Smartphones, pliables et tablettes 14" Android

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="3. Google Play — Smartphones, pliables et tablettes 14&quot; Android" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Développée en **Java 17 100 % natif** (sans Kotlin ni Flutter), la version Android reste légère et fluide aussi bien sur des smartphones plus anciens (Android 8.0 / gamme Galaxy Note 8) que sur les derniers pliables (Galaxy Z Fold) et les grandes tablettes 14 pouces.

1. Ouvrez le **Google Play Store** sur votre smartphone ou tablette et recherchez **`MarkSketch`**.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

2. Touchez **`Installer`** puis ouvrez l'application : l'interface s'adapte automatiquement à la taille de votre écran :
   - **Smartphone classique** : explorateur 1 colonne pensé pour une main + barre d'icônes supérieure + balayage vers la gauche pour créer une note.
   - **Smartphone pliable** : bascule sans perte d'état entre l'écran externe (1 colonne) et l'écran déplié (explorateur 2 colonnes + vue scindée).
   - **Tablette 14 pouces / Samsung DeX** : explorateur 2 colonnes de niveau bureau + édition scindée + raccourcis clavier externe.
3. Depuis l'explorateur, connectez un **dossier local de l'appareil** ou un dossier/fichier **Google Drive · OneDrive** via le sélecteur officiel Android (SAF) pour gérer vos `.md` et vos annotations `.mkink` directement dans le cloud.
{: start="2"}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Organisation de l'écran bureau (6 zones communes macOS · Windows)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/manual_01_start.jpg' | relative_url }}" alt="3. Organisation de l'écran bureau (6 zones communes macOS · Windows)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

![MarkSketch 6 zones principales sur bureau]({{ '/assets/img/screenshots/fr/main-preview.png' | relative_url }})

Les versions macOS et Windows partagent **6 zones identiques**, conçues pour réduire les distractions et privilégier la gestion de fichiers locaux et l'écriture.

</div>

<article class="ms-doc-article" markdown="1">
### 1. Barre de titre supérieure (haut de la fenêtre)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="1. Barre de titre supérieure (haut de la fenêtre)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Regroupe sur une seule ligne le renommage en ligne du fichier, **`Enregistrer`** (`⌘S` / `Ctrl+S`), **`Recharger`** lors d'une modification externe (`⇧⌘R` / `Ctrl+Shift+R`), la recherche dans le document (`⌘F` / `Ctrl+F`), le panneau IA (`⌥⌘A` / `Ctrl+Shift+A`) et les Paramètres (`⌘,` / `Paramètres`).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 2. Barre d'outils de mise en forme (sous la barre de titre)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/manual_02_editing.jpg' | relative_url }}" alt="2. Barre d'outils de mise en forme (sous la barre de titre)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Regroupe Annuler (`⌘Z` / `Ctrl+Z`), Rétablir, Titres H1–H3, styles de texte, listes, liens, images, **colonnes multiples et encadrés Markdown2**, tableaux, code et formules mathématiques.
- À droite : zoom, numéros de ligne et bascule immédiate du mode annotation (`⌥⌘D` / `Ctrl+D`).

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 3. Rail latéral gauche (bord gauche de la fenêtre)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_explorer_drag.jpg' | relative_url }}" alt="3. Rail latéral gauche (bord gauche de la fenêtre)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Donne un accès fixe à l'espace de travail (`⌃⌘1` / `Ctrl+Shift+1`), au plan hiérarchique (`⌃⌘2` / `Ctrl+Shift+2`), au contrôle de source Git (`⌃⌘3` / `Ctrl+Shift+3`), au verrouillage d'édition, à l'annotation et aux paramètres.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 4. Tiroir coulissant animé (à côté du rail)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_productivity_tools.jpg' | relative_url }}" alt="4. Tiroir coulissant animé (à côté du rail)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- L'explorateur d'espaces de travail, le plan hiérarchique (H1–H6) et le panneau Git s'ouvrent en superposition fluide afin d'éviter tout saut de mise en page du document.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 5. Canevas principal (centre)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/feature_preview_split.jpg' | relative_url }}" alt="5. Canevas principal (centre)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Alternez librement entre **Aperçu direct (protégé par verrouillage lecture seule par défaut)**, **Code source** et **Vue scindée 1:1** pour rédiger et relire avec précision.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### 6. Barre d'état inférieure (bas de la fenêtre)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_themes_four.jpg' | relative_url }}" alt="6. Barre d'état inférieure (bas de la fenêtre)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Affiche la **pilule de verrouillage (`Lecture seule` ↔ `Édition`)**, le compteur de mots/caractères/lignes et le temps de lecture estimé, l'indicateur d'enregistrement automatique, le sélecteur de mode (`Aperçu / Code / Scindé`), les modes Focus et Machine à écrire, ainsi que les 4 thèmes éditoriaux.

</div>
</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Interface adaptative pour tablettes, pliables et smartphones (iPad · iPhone · Android)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_mobile_swipe.jpg' | relative_url }}" alt="4. Interface adaptative pour tablettes, pliables et smartphones (iPad · iPhone · Android)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Interface 100 % native qui s'adapte automatiquement aux écrans d'iPad, d'iPhone, de smartphones Android, de pliables et de tablettes 14 pouces.

![MarkSketch édition scindée et annotation sur tablette]({{ '/assets/img/screenshots/android-tablet-split.png' | relative_url }})

</div>

<article class="ms-doc-article" markdown="1">
### iPad · Tablette Android 14" (dont Samsung DeX)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_03_ios.jpg' | relative_url }}" alt="iPad · Tablette Android 14&quot; (dont Samsung DeX)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Explorateur** : affichage à **2 colonnes** avec barre latérale de fichiers à gauche et aperçu en direct à droite.
- **Éditeur** : nom du fichier en en-tête, modes **Aperçu / Code / Vue scindée 1:1**, rejet de la paume Apple Pencil / S-Pen et raccourcis Magic Keyboard / clavier externe.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Smartphones pliables (Galaxy Z Fold, etc.)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/platform_04_android.jpg' | relative_url }}" alt="Smartphones pliables (Galaxy Z Fold, etc.)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Continuité d'affichage** : passage instantané et sans perte de contexte entre l'explorateur 1 colonne sur écran fermé et l'**explorateur 2 colonnes + vue scindée** sur écran déplié.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### iPhone · Smartphones classiques (Galaxy Note, etc.)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_mobile_swipe.jpg' | relative_url }}" alt="iPhone · Smartphones classiques (Galaxy Note, etc.)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Optimisation à une main** : liste claire sur 1 colonne, boutons d'icônes en en-tête (`Paramètres`, Nouveau dossier, `+`), **balayage vers la gauche pour créer rapidement un document**, tiroir de plan glissant depuis la gauche, verrouillage lecture seule par défaut déverrouillable en un toucher, écriture à 1 doigt et défilement à 2 doigts.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← Accueil du manuel]({{ '/fr/start/index.html' | relative_url }}) | [Suivant : 1.2 Menus & 6 zones de travail →]({{ '/fr/start/getting-started/02-layout.html' | relative_url }})

</div>
</article>
</section>
