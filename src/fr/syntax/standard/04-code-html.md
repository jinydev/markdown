---
layout: docs
title: "1.4 Blocs de code & HTML brut"
section: "Guide de syntaxe"
version: MarkSketch v1.1.1
---

# 1.4 Blocs de code · HTML brut

## 1. Blocs de code clôturés (Fenced Code Blocks) — Prise en charge complète

Encadrez votre code par trois accents graves (```` ``` ````) ou trois tildes (`~~~`). Indiquez le nom du langage après la ligne d'ouverture (`swift`, `python`, `javascript`, `typescript`, `bash`, `json`, `html`, `css`, `sql`, etc.) pour activer la **coloration syntaxique hors ligne** et le badge de langage.

````markdown
```swift
struct Greeting {
    let message = "Hello, MarkSketch!"
}
```
````

**Rendu obtenu :**

```swift
struct Greeting {
    let message = "Hello, MarkSketch!"
}
```

- **Raccourci** : `⌥⌘K` (ou icône Bloc de code de la barre de mise en forme).
- **Pliage des blocs de code** : lorsque les numéros de ligne (`⌥⌘L`) sont activés, cliquez sur `-`/`+` à gauche d'un long bloc de code pour le replier temporairement.
- **Remarque** : les blocs de code indentés par 4 espaces ne sont pas pris en charge ; utilisez toujours les blocs clôturés (```` ``` ````).

---

## 2. HTML brut en ligne et en bloc — Prise en charge sécurisée (anti-XSS)

Pour les éléments absents du Markdown standard tels que `<kbd>`, `<u>`, `<sup>`, `<sub>`, `<details>` ou `<summary>`, vous pouvez écrire directement du HTML dans votre document.

Avant tout affichage, MarkSketch nettoie automatiquement (Sanitizing) les balises `<script>`, les gestionnaires d'événements (`onclick=`, `onerror=`, etc.) et les URL `javascript:` pour garantir votre sécurité.

```markdown
Le raccourci d'enregistrement est <kbd>⌘</kbd> + <kbd>S</kbd> ; la formule de l'eau est H<sub>2</sub>O et 2<sup>10</sup> = 1024.

<details>
<summary>Cliquer pour afficher les précisions</summary>
Les blocs HTML details fonctionnent aussi bien en Aperçu que dans les exports HTML et PDF.
</details>
```

**Rendu obtenu :**

Le raccourci d'enregistrement est <kbd>⌘</kbd> + <kbd>S</kbd> ; la formule de l'eau est H<sub>2</sub>O et 2<sup>10</sup> = 1024.

<details>
<summary>Cliquer pour afficher les précisions</summary>
Les blocs HTML details fonctionnent aussi bien en Aperçu que dans les exports HTML et PDF.
</details>

---

## Étape suivante : Syntaxe étendue MarkSketch (Markdown2)

Découvrez comment dépasser les limites du Markdown standard (taille/alignement/ratio d'images, colonnes multiples, encadrés, documents modulaires, surlignage, formules MathML hors ligne, Mermaid, graphiques vectoriels et accordéons) dans **[2. Syntaxe étendue (Markdown2)]({{ '/fr/syntax/extended/index.html' | relative_url }})**.

---

[← Précédent : 1.3 Liens, images & tableaux]({{ '/fr/syntax/standard/03-links-images-tables.html' | relative_url }}) | [Accueil de la syntaxe]({{ '/fr/syntax/index.html' | relative_url }}) | [Suivant : 2. Syntaxe étendue (Markdown2) →]({{ '/fr/syntax/extended/index.html' | relative_url }})
