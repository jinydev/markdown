---
layout: docs
title: "8.1 Clés API IA · LLM local & Chiffrement sécurisé par OS"
section: "Manuel Utilisateur"
version: MarkSketch v1.1.1
---

# 8.1 Clés API IA · LLM local & Chiffrement sécurisé par OS

MarkSketch suit le modèle **BYOK (Bring Your Own Key)** sans serveur relais ni abonnement IA mensuel obligatoire. Sur **les 5 plateformes (macOS · iPad · iPhone · Windows · Android)**, vos clés API restent chiffrées localement sur votre appareil et communiquent directement avec votre fournisseur IA ou votre LLM local.

---

{% include manual_figure.html lang="fr" key="settings" %}

## 1. Fournisseurs IA, LLM locaux & récupération en direct des modèles

{% include manual_visual.html img="/assets/img/ai/promo_ai_byok_ollama.jpg" caption="Connectez directement vos clés Gemini ou OpenAI sans serveur intermédiaire, ou basculez vers un LLM local Ollama / LM Studio 100 % hors ligne (zéro donnée envoyée à l'extérieur)." %}

Configurez votre fournisseur et votre clé API dans les Paramètres (**macOS `⌘,` → onglet IA · LLM local** · **iPad/iPhone/Windows/Android `Paramètres`**). Sur macOS, iPad et iPhone, MarkSketch récupère automatiquement **la liste des modèles en direct**, et le menu déroulant en haut du panneau IA vous permet de changer de modèle instantanément sans rouvrir les Paramètres.

### Google Gemini API
- **Modèle texte par défaut** : `gemini-3.5-flash-lite` *(migration automatique depuis les anciens modèles par défaut)*
- **Modèle image par défaut** : `gemini-nano-banana-3` *(génération d'image cloud + bascule automatique vers la génération vectorielle SVG par IA texte en cas de quota gratuit HTTP 429)*
- **Atouts** : streaming très réactif, excellent pour résumer, structurer, traduire et créer des diagrammes.

### OpenAI API
- **Modèles texte par défaut** : `gpt-4o-mini` · `gpt-4.1`
- **Modèle image par défaut** : `gpt-image-1`
- **Atouts** : suivi très rigoureux des consignes, excellent pour le Markdown structuré et les tableaux complexes.

### LLM local (Ollama · LM Studio) & API compatible OpenAI personnalisée
- **Modèles pris en charge** : choisissez librement `llama3.2`, `qwen2.5`, `deepseek-r1`, `gemma3` ou tout modèle servi localement.
- **Atouts** : **0 € de coût API et confidentialité totale hors ligne / intranet**, tout en profitant du chat IA en streaming et de la génération hors ligne de diagrammes vectoriels SVG. *(Pour connecter un iPad/iPhone à un serveur Ollama sur votre Mac/PC via le Wi-Fi local, pensez à autoriser l'accès au réseau local.)*

---

{% include manual_figure.html lang="fr" key="ai_drawer" %}

## 2. Architecture de stockage chiffré local par plateforme

Pour éviter toute exposition accidentelle de vos clés API dans vos dossiers Markdown ou dépôts Git, chaque plateforme stocke vos identifiants dans un **espace chiffré dédié à l'application, strictement séparé de vos dossiers de travail**.

### macOS
- **Chiffrement AES-256-GCM** : conservé dans un fichier privé de l'application (permissions propriétaire `0600`) avec un Nonce aléatoire et une balise d'intégrité à chaque sauvegarde.

### iPad · iPhone
- **AES-256-GCM + protection de fichiers iOS** : stocké de manière chiffrée dans l'espace privé du bac à sable applicatif.

### Windows
- **Chiffrement lié au compte utilisateur Windows (DPAPI)** : déchiffrable uniquement par votre session Windows actuelle, rendant toute copie sur un autre PC inutilisable.

### Android
- **Chiffrement local AES-256-GCM** : conservé dans le stockage privé sécurisé de l'application.

> Sur toutes les plateformes, la clé n'est déchiffrée en mémoire que le temps d'envoyer votre requête API ; ni vos clés ni le contenu de vos documents ne transitent jamais par un serveur de l'éditeur.

---

[← Précédent : 7.3 Dépôt distant GitHub & Authentification PAT]({{ '/fr/start/git/03-remote-pat-security.html' | relative_url }}) | [Accueil du manuel]({{ '/fr/start/index.html' | relative_url }}) | [Suivant : 8.2 Chat IA en streaming · Confirm Diff →]({{ '/fr/start/ai/02-ai-chat-confirm-diff.html' | relative_url }})
