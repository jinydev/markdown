---
layout: docs
title: "7.3 Dépôt distant (GitHub) & Authentification sécurisée PAT"
section: "Manuel Utilisateur"
version: MarkSketch v1.1.1
---

# 7.3 Dépôt distant (GitHub) & Authentification sécurisée par jeton PAT

En reliant votre espace de travail à un dépôt distant GitHub, vous sauvegardez et synchronisez en toute sécurité vos documents Markdown et vos annotations sur **macOS et Windows**. *(iPad et iPhone sont centrés sur le versionnage Git local ; sur Android, la synchronisation cloud SAF est recommandée.)*

Même si vous configurez GitHub pour la première fois, suivez les étapes ci-dessous : tout est prêt en **moins de 2 minutes**.

---

{% include manual_figure.html lang="fr" key="integrated_studio" %}

<section class="ms-doc-section" markdown="1">
## Pourquoi utiliser un jeton (PAT) plutôt que votre mot de passe GitHub ?

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_git_diff_pat.jpg' | relative_url }}" alt="Pourquoi utiliser un jeton (PAT) plutôt que votre mot de passe GitHub ?" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Par mesure de sécurité, GitHub interdit l'utilisation directe du mot de passe de compte pour les opérations Git (HTTPS Push/Pull). À la place, vous générez sur GitHub un **Personal Access Token (PAT)** — une clé dédiée à l'application — que vous enregistrez dans MarkSketch.

| Type de jeton | Préfixe | Portée des permissions | Recommandé pour |
| :--- | :--- | :--- | :--- |
| **Jeton Classic** *(recommandé pour débuter)* | `ghp_...` | Tous vos dépôts GitHub (publics et privés) | Connecter rapidement plusieurs dépôts de documentation |
| **Jeton Fine-grained** *(sécurité avancée)* | `github_pat_...` | Uniquement les dépôts sélectionnés manuellement | Restreindre l'accès à 1 ou 2 dépôts précis avec privilèges minimaux |

> **Première configuration ?** Nous recommandons la **Méthode A (jeton Classic)**, la plus simple et la moins sujette aux erreurs.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## ÉTAPE 1. Générer un jeton (PAT) sur GitHub

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="ÉTAPE 1. Générer un jeton (PAT) sur GitHub" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Ouvrez d'abord **Paramètres (`⌘,` / `Paramètres`) → onglet partagé `GitHub · Git` (`v1.1.1`)**, ou cliquez sur l'icône **Lien distant** en haut du panneau **Git (Contrôle de source)** dans la barre latérale gauche.

> **Onglet partagé `GitHub · Git` (`v1.1.1`)** : il vous suffit d'enregistrer une seule fois votre PAT et votre auteur de commit par défaut dans cet onglet pour effectuer des Push/Pull sur tous vos espaces de travail.

</div>

<article class="ms-doc-article" markdown="1">
### Méthode A. Recommandée pour débuter — Jeton Classic en 1 minute (`ghp_...`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="Méthode A. Recommandée pour débuter — Jeton Classic en 1 minute (ghp_...)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

1. Cliquez sur le lien **`Se connecter à GitHub et générer un jeton (portée repo)`** en haut de la fenêtre de configuration MarkSketch.
   - *(Sur Windows, cliquez sur **`Ouvrir la création Classic PAT`**.)*
   - Lien direct : [Ouvrir la page de création de jeton Classic GitHub](https://github.com/settings/tokens/new?description=MarkSketch&scopes=repo)

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

2. Connectez-vous à votre compte GitHub dans le navigateur *(saisissez votre code 2FA si l'authentification à deux facteurs est activée)*.
3. Les champs essentiels sont **déjà préremplis** :
   - **Note** : `MarkSketch Mac` ou `MarkSketch`
   - **Select scopes** : la case **`repo`** est déjà cochée *(accès lecture/écriture, y compris dépôts privés)*.
4. Choisissez la durée souhaitée dans **Expiration** *(par ex. `90 days`, `1 year` ou `No expiration`)*.
5. Descendez en bas de page et cliquez sur le bouton vert **`Generate token`**.
6. Cliquez sur l'icône **Copier** à côté de la longue chaîne commençant par **`ghp_`** pour la copier dans le presse-papiers.
{: start="2"}

> **Important** : pour des raisons de sécurité, GitHub n'affiche le jeton **qu'une seule fois juste après sa génération**. Copiez-le immédiatement avant de fermer l'onglet et passez à l'ÉTAPE 2 *(si vous fermez la page par erreur, supprimez le jeton et générez-en un nouveau)*.

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Méthode B. Accès limité à certains dépôts — Jeton Fine-grained (`github_pat_...`)

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_git_diff_pat.jpg' | relative_url }}" alt="Méthode B. Accès limité à certains dépôts — Jeton Fine-grained (github_pat_...)" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

Utilisez cette méthode pour n'autoriser l'accès qu'à un ou deux dépôts précis.

1. Cliquez sur **`Générer un jeton Fine-grained`** dans la fenêtre MarkSketch.
   - Lien direct : [Ouvrir la page de création de jeton Fine-grained GitHub](https://github.com/settings/personal-access-tokens/new)

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

2. Donnez un nom reconnaissable dans **Token name** (ex. `MarkSketch`) et choisissez **Expiration** *(la valeur par défaut étant `7 days`, il est conseillé de sélectionner `90 days` ou `Custom`)*.
3. Dans **Repository access**, choisissez **`All repositories`** ou **`Only select repositories`** puis sélectionnez les dépôts souhaités.
4. Dans la section **Permissions**, cliquez sur **`+ Add permissions`** en haut à droite *(par défaut `Repositories 0` est vide : il est indispensable d'ajouter la permission !)*.
5. Cochez **`Contents`** dans la liste puis passez son menu déroulant sur **`Read and write`** *(`Metadata` s'ajoute automatiquement en `Read-only`)*.
6. Cliquez sur **`Generate token`** en bas de page et copiez la chaîne **`github_pat_...`**.
{: start="2"}

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## ÉTAPE 2. Coller le jeton dans MarkSketch & vérifier le compte automatiquement

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/download/download_license_key.jpg' | relative_url }}" alt="ÉTAPE 2. Coller le jeton dans MarkSketch & vérifier le compte automatiquement" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Enregistrez votre PAT chiffré une seule fois dans l'onglet partagé GitHub · Git pour pousser et tirer tous vos dépôts, et ouvrez GitHub dans votre navigateur en un clic.

1. Revenez dans la fenêtre **Connexion GitHub · Dépôt distant** de MarkSketch.
2. Collez votre jeton (`ghp_...` ou `github_pat_...`) dans le champ **`Personal Access Token (PAT)`**.
   - Cliquez sur l'icône **Œil** à droite du champ pour vérifier visuellement la saisie.
   - **Vous pouvez laisser le champ `Nom d'utilisateur GitHub` vide** : il sera rempli automatiquement lors de la vérification.
3. Cliquez sur **`Se connecter à GitHub et vérifier les autorisations`**.
4. Après un instant, un indicateur vert confirme la connexion et remplit automatiquement :
   - **Votre nom d'utilisateur GitHub**
   - **Votre nom et e-mail d'auteur de commit par défaut** *(s'ils étaient vides)*
   - **Le statut des autorisations** (`repo` ou écriture `Fine-grained`)
   - **La liste de vos dépôts GitHub**

</div>
</section>

<section class="ms-doc-section" markdown="1">
## ÉTAPE 3. Associer le dépôt distant (`origin`) & tester la connexion

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/feat_showcase_git_studio.jpg' | relative_url }}" alt="ÉTAPE 3. Associer le dépôt distant (origin) & tester la connexion" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Si vous n'avez pas encore de dépôt sur GitHub, créez-en un (public ou privé) sur [github.com/new](https://github.com/new).

1. **Définir l'URL du dépôt distant (`origin`)** :
   - **Méthode la plus simple** : sélectionnez votre dépôt dans le menu **`Mes dépôts GitHub`** qui apparaît après connexion : son adresse HTTPS est remplie automatiquement.
   - **Saisie manuelle** : collez l'URL copiée depuis l'onglet vert **`<> Code` → `HTTPS`** sur GitHub (ex. `https://github.com/username/my-notes.git`).
   - *(Astuce : si vous collez une URL SSH `git@github.com:...`, un bouton **`Convertir l'URL SSH en HTTPS`** s'affiche pour la convertir en un clic.)*
2. Cliquez sur **`Tester la connexion réelle (HTTPS + autorisations)`** pour confirmer l'accès en lecture et écriture.
3. Vérifiez les informations d'auteur (`user.name` / `user.email`) puis cliquez sur **`Enregistrer chiffré`** en bas à droite : la configuration est terminée.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## ÉTAPE 4. Synchronisation quotidienne : Pull & Push

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="ÉTAPE 4. Synchronisation quotidienne : Pull & Push" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Une fois configuré, synchronisez vos documents en un clic sans ouvrir de terminal :

- **Pull (récupérer les modifications distantes)** : cliquez sur **Pull** pour charger les changements effectués depuis un autre ordinateur. En cas de divergence d'historique nécessitant votre attention, un message clair vous guide.
- **Commit & Push (sauvegarder sur GitHub)** : indexez (`+`) vos fichiers, saisissez un message, cliquez sur **Committer**, puis cliquez sur **Push** *(la branche amont est configurée automatiquement lors du premier Push)*.
- **Badges de synchronisation** : dans la barre de branche, **`↑N`** indique le nombre de commits à envoyer et **`↓N`** le nombre de commits à récupérer.
- **Ouvrir le dépôt GitHub directement dans le navigateur (`v1.1.1`)** : cliquez sur l'adresse **`github.com/...`** dans la barre latérale Git, ou faites un clic droit sur une racine d'espace de travail reliée à GitHub → **`GitHub — Ouvrir dans le navigateur par défaut`** pour consulter historique, issues et PR dans votre navigateur système (avec vos sessions actives pour les dépôts privés).

</div>
</section>

<section class="ms-doc-section" markdown="1">
## Comment la sécurité de votre jeton est-elle garantie ? (AES-256-GCM · DPAPI)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="Comment la sécurité de votre jeton est-elle garantie ? (AES-256-GCM · DPAPI)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

- **Jamais en clair dans le dossier ou `.git/config`** : votre PAT n'est jamais écrit en clair dans votre dossier de travail ni dans `.git/config` ; vous pouvez donc partager ou publier votre dépôt sans aucun risque de fuite.
- **macOS** : stocké dans un fichier privé dédié à l'application (permissions propriétaire `0600`) chiffré en **AES-256-GCM**, puis déchiffré uniquement en mémoire le temps d'un Push ou Pull HTTPS.
- **Windows** : protégé via **Windows DPAPI**, déchiffrable exclusivement par votre compte utilisateur Windows actuel, et relié de manière sécurisée au `git.exe` installé.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## Foire aux questions & dépannage (FAQ)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="Foire aux questions & dépannage (FAQ)" loading="lazy">
</figure>

<article class="ms-doc-article" markdown="1">
### Q1. J'obtiens l'erreur `401 Bad credentials` ou un échec d'authentification.

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/download/download_license_key.jpg' | relative_url }}" alt="Q1. J'obtiens l'erreur 401 Bad credentials ou un échec d'authentification." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Vous avez saisi votre mot de passe GitHub habituel au lieu d'un PAT, un espace s'est glissé avant/après le jeton lors du copier-coller, ou le jeton a expiré.
- Retournez à l'ÉTAPE 1 pour générer un nouveau jeton, collez-le puis cliquez sur **`Se connecter à GitHub et vérifier les autorisations`**.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Q2. La connexion réussit, mais le `Push` échoue avec `403 Permission denied`.

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_git_diff_pat.jpg' | relative_url }}" alt="Q2. La connexion réussit, mais le Push échoue avec 403 Permission denied." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Il manque la permission d'**écriture** sur le dépôt :
  - **Jeton Classic** : vérifiez que la case **`repo`** était bien cochée lors de la création.
  - **Jeton Fine-grained** : vérifiez que **Repository access** inclut votre dépôt et que dans **Permissions → `+ Add permissions`**, **`Contents`** est bien réglé sur **`Read and write`** *(si `Repositories 0` est resté vide, la connexion réussit mais le Push renvoie `403`)*.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Q3. J'ai saisi `git@github.com:username/repo.git` et la connexion ne fonctionne pas.

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/man_cloud_sync.jpg' | relative_url }}" alt="Q3. J'ai saisi git@github.com:username/repo.git et la connexion ne fonctionne pas." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- MarkSketch utilise **HTTPS + PAT** afin de fonctionner sans configuration manuelle de clés SSH.
- Utilisez le format `https://github.com/username/repo.git` ou cliquez sur le bouton **`Convertir l'URL SSH en HTTPS`** sous le champ.

</div>
</div>
</article>

<article class="ms-doc-article" markdown="1">
### Q4. J'ai perdu mon jeton ou je configure un deuxième ordinateur.

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_autosave_lock.jpg' | relative_url }}" alt="Q4. J'ai perdu mon jeton ou je configure un deuxième ordinateur." loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- Un jeton existant ne peut pas être réaffiché par GitHub. Rendez-vous dans **Settings → Developer settings → Personal access tokens** sur GitHub pour générer un nouveau jeton et révoquer (`Delete` / `Revoke`) ceux que vous n'utilisez plus.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

[← Précédent : 7.2 Commits · Messages IA · Restauration d'instantanés · Branches]({{ '/fr/start/git/02-commits-snapshots-branches.html' | relative_url }}) | [Accueil du manuel]({{ '/fr/start/index.html' | relative_url }}) | [Suivant : 8.1 Clés API IA, LLM local & Sécurité →]({{ '/fr/start/ai/01-api-keys-security.html' | relative_url }})

</div>
</article>
</section>
