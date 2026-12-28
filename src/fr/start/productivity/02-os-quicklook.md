---
layout: docs
title: "4.2 Finder Quick Look · Nouveau fichier clic droit · Intégration OS"
section: "Manuel Utilisateur"
version: MarkSketch v1.1.1
---

# 4.2 Finder Quick Look · Nouveau fichier par clic droit · Intégration OS

MarkSketch est une application 100 % native profondément intégrée à chaque système d'exploitation. Sans même ouvrir l'application, vous pouvez prévisualiser, créer et ouvrir vos fichiers Markdown directement depuis le **Finder macOS, l'Explorateur Windows ou l'app Fichiers sur iOS/iPadOS**.

---

{% include manual_figure.html lang="fr" key="workbench" %}

## 1. macOS Finder Quick Look (aperçu instantané avec la barre `Espace`)

{% include manual_visual.html img="/assets/img/features/man_quicklook_os.jpg" caption="Dans le Finder macOS, sélectionnez un fichier .md et appuyez sur Espace pour prévisualiser instantanément Markdown2, graphiques, Mermaid et annotations .mkink sans lancer l'app." %}

Par défaut, le Finder macOS n'affiche que du texte brut lorsqu'on appuie sur `Espace` sur un fichier `.md`. L'extension Quick Look de MarkSketch transforme instantanément le Finder en visionneuse Markdown haute qualité.

### Éléments rendus directement dans le Finder
- **Markdown standard + extensions Markdown2** : cartes multi-colonnes (`:::columns`), encadrés (callouts), tailles/alignements d'images et formules KaTeX.
- **Diagrammes Mermaid 100 % hors ligne** : rendus en graphiques vectoriels SVG complets au lieu de blocs de code brut.
- **Superposition des annotations `.mkink`** : les surlignages, flèches et notes manuscrites associés au document apparaissent directement dans l'aperçu Quick Look.
- **Adaptation automatique clair / sombre** : suit automatiquement l'apparence système de macOS.

### Activation
- L'extension est enregistrée automatiquement dès le premier lancement de MarkSketch. Si le Finder affiche encore du texte brut, vérifiez dans **Réglages Système macOS → Général → Ouverture et extensions → Coup d'œil (Quick Look)** que l'interrupteur **MarkSketch** est bien activé.

---

## 2. « Nouveau document Markdown » par clic droit dans le Finder & Application par défaut

### Définir MarkSketch comme éditeur `.md` par défaut en un clic
1. Dans MarkSketch, ouvrez **`⌘,` (Paramètres) → Finder · App par défaut**.
2. Cliquez sur **« Définir MarkSketch comme application par défaut pour .md »** : tout double-clic sur un fichier `.md` dans le Finder l'ouvrira désormais aussitôt dans MarkSketch.

### Créer un fichier `.md` directement dans un dossier du Finder
- Grâce à l'intégration des Services macOS, faites un **clic droit sur n'importe quel dossier du Finder → Services → `New Markdown Document (MarkSketch)`** pour créer un nouveau fichier `.md` à cet emplacement et l'ouvrir immédiatement dans MarkSketch.

---

## 3. Intégration Explorateur Windows & gestionnaires de fichiers mobiles

### Windows 10 / 11 (Microsoft Store & Standalone)
- L'installation enregistre automatiquement les associations `.md`, `.markdown` et `.mkd` pour une ouverture directe par double-clic depuis l'Explorateur Windows.
- Le dossier `%OneDrive%\MarkSketch` est détecté automatiquement afin d'être ajouté en un clic à vos espaces de travail.

### Application Fichiers (iPad · iPhone) & Gestionnaires Android
- Touchez un fichier `.md` ou choisissez **« Ouvrir dans MarkSketch »** depuis l'application Fichiers d'iOS/iPadOS ou un explorateur Android pour éditer et enregistrer directement le fichier à son emplacement d'origine.

---

[← Précédent : 4.1 Palette de commandes & Recherche globale]({{ '/fr/start/productivity/01-command-palette-search.html' | relative_url }}) | [Accueil du manuel]({{ '/fr/start/index.html' | relative_url }}) | [Suivant : 4.3 Paramètres · 8 langues · Raccourcis clavier →]({{ '/fr/start/productivity/03-settings-shortcuts.html' | relative_url }})
