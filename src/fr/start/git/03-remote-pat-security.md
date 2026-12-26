---
layout: docs
title: "7.3 Synchro GitHub & Guide de création du jeton PAT"
---

# 7.3 Synchro GitHub & Guide de création du jeton PAT

Connectez MarkSketch à GitHub pour sauvegarder et synchroniser vos documents Markdown entre **macOS et Windows** via HTTPS chiffré. Même si vous débutez avec GitHub, la configuration prend **moins de 2 minutes**.

---

{% include manual_figure.html lang="fr" key="integrated_studio" %}

## Pourquoi utiliser un Personal Access Token (PAT) au lieu de mon mot de passe ?

Par mesure de sécurité, GitHub n'accepte plus votre mot de passe habituel pour les opérations Git HTTPS (Push/Pull). Vous créez à la place un **Personal Access Token (PAT)** dédié, stocké de façon chiffrée dans MarkSketch.

| Type de jeton | Préfixe | Portée | Idéal pour |
| :--- | :--- | :--- | :--- |
| **Classic PAT** *(Recommandé pour débuter)* | `ghp_...` | Tous vos dépôts GitHub (publics et privés) | Configuration rapide sur plusieurs dépôts de notes |
| **Fine-grained PAT** *(Accès minimal)* | `github_pat_...` | Uniquement les dépôts sélectionnés | Limiter l'accès à 1 ou 2 dépôts précis |

---

## ÉTAPE 1. Créer un jeton PAT sur GitHub

Ouvrez le **panneau Git** à gauche dans MarkSketch puis cliquez sur **Paramètres distant / Connexion GitHub**.

### Option A. Recommandée aux débutants — Classic PAT (`ghp_...`)

1. Cliquez sur le lien **`Se connecter sur GitHub et créer un jeton (repo)`** *(lien direct : [Créer un Classic PAT](https://github.com/settings/tokens/new?description=MarkSketch&scopes=repo))*.
2. Connectez-vous à votre compte GitHub (avec 2FA si activée).
3. Vérifiez que **Note** et la case **`repo`** sont déjà pré-remplies.
4. Choisissez une durée **Expiration** (par ex. `90 days` ou `No expiration`).
5. Cliquez sur le bouton vert **`Generate token`** en bas de page et copiez immédiatement le jeton **`ghp_...`**.

> ⚠️ **Important :** GitHub n'affiche le jeton **qu'une seule fois**. Copiez-le tout de suite avant de fermer l'onglet (en cas de perte, supprimez l'ancien et générez-en un nouveau).

### Option B. Par dépôt — Fine-grained PAT (`github_pat_...`)

1. Cliquez sur **`Jeton granulaire`** *(lien direct : [Créer un Fine-grained PAT](https://github.com/settings/personal-access-tokens/new))*.
2. Saisissez un **Token name**, choisissez **Expiration** *(par défaut `7 days` ; préférez `90 days`)*, puis sélectionnez **`All repositories`** ou **`Only select repositories`** sous **Repository access**.
3. Dans l'encadré **Permissions**, cliquez sur **`+ Add permissions`** en haut à droite *(la liste démarre à `Repositories 0`)*.
4. Cochez **`Contents`**, puis changez son niveau d'accès en **`Read and write`** (`Metadata` passe automatiquement en `Read-only`).
5. Cliquez sur **`Generate token`** et copiez le jeton **`github_pat_...`**.

---

## ÉTAPE 2. Coller et vérifier le jeton dans MarkSketch

1. Revenez dans la fenêtre **Connexion GitHub & Dépôt distant** de MarkSketch.
2. Collez le jeton dans **Personal Access Token (PAT)** *(laissez le nom d'utilisateur vide : il se remplit automatiquement)*.
3. Cliquez sur **`Se connecter et vérifier les autorisations`**.
4. MarkSketch remplit automatiquement votre **nom d'utilisateur GitHub**, vos **informations d'auteur de commit** et charge la **liste de vos dépôts**.

---

## ÉTAPE 3. Associer le dépôt (`origin`) et tester la connexion

1. Choisissez votre dépôt dans le menu **Mes dépôts GitHub**, ou collez son URL **HTTPS** (ex. `https://github.com/utilisateur/mes-notes.git`).
   - *(Si vous collez une URL SSH `git@github.com:...`, cliquez sur le bouton de conversion automatique vers HTTPS.)*
2. Cliquez sur **`Tester la connexion réelle (HTTPS + autorisations)`**.
3. Cliquez sur **`Enregistrer chiffré`** pour terminer.

---

## ÉTAPE 4. Synchronisation quotidienne & Sécurité

- **Pull / Push** : Synchronisez en un clic depuis la barre Git et surveillez les compteurs **`↑N` / `↓N`**.
- **Stockage chiffré hors projet** : Le PAT n'est jamais écrit en clair dans votre dossier ni dans `.git/config`. Il est chiffré en **AES-256-GCM (`0600`) sur macOS** et via **DPAPI sur Windows**.

---

## Dépannage rapide (FAQ)

- **`401 Bad credentials`** : Vérifiez que vous avez collé un PAT (pas votre mot de passe), sans espace superflu, et qu'il n'est pas expiré.
- **`403 Permission denied` lors du Push** : Vérifiez la case **`repo`** (Classic) ou cliquez sur **`+ Add permissions` → `Contents: Read and write`** + sélection du dépôt (Fine-grained, sinon `Repositories 0` provoque `403`).
- **URL SSH refusée** : Utilisez le format HTTPS `https://github.com/user/repo.git`.

---

Suivant : [8.1 Clés API & Sécurité LLM local →]({{ '/fr/start/ai/01-api-keys-security.html' | relative_url }})
