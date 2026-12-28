---
layout: docs
title: "2.5 Surlignage · Formules LaTeX→MathML hors ligne · Frontmatter · Compatibilité GitHub"
section: "Guide de syntaxe"
version: MarkSketch v1.1.1
---

# 2.5 Surlignage · Formules LaTeX→MathML hors ligne · Frontmatter · Compatibilité GitHub

<section class="ms-doc-section" markdown="1">
## 1. Surlignage au stabilo (`==texte==`) — Prise en charge complète

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_headings_format.jpg' | relative_url }}" alt="1. Surlignage au stabilo (==texte==) — Prise en charge complète" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Pour mettre en évidence un mot-clé ou un point à retenir avec un surlignage jaune (`<mark>`), entourez-le de doubles signes égal `==`.

```markdown
MarkSketch réunit ==l'édition directe en Aperçu== et ==la syntaxe étendue Markdown2==.
```

**Rendu dans MarkSketch :**  
MarkSketch réunit <mark>l'édition directe en Aperçu</mark> et <mark>la syntaxe étendue Markdown2</mark>.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Formules LaTeX → MathML Core natif 100 % hors ligne Zero-CDN (`v1.0.4`)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="2. Formules LaTeX → MathML Core natif 100 % hors ligne Zero-CDN (v1.0.4)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Depuis MarkSketch `v1.0.4`, aucune dépendance à un CDN externe (KaTeX/MathJax) ni à Internet n'est nécessaire : **un moteur intégré de conversion LaTeX → W3C MathML Core fonctionne à 100 % hors ligne sur macOS, iPad, iPhone, Windows et Android**.

</div>

<article class="ms-doc-article" markdown="1">
### Pourquoi le MathML Core natif sans CDN ?

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_syntax_math_code.jpg' | relative_url }}" alt="Pourquoi le MathML Core natif sans CDN ?" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **100 % hors ligne & latence nulle** : en avion, sur réseau sécurisé ou en amphithéâtre sans Wi-Fi, vos formules s'affichent instantanément grâce au moteur mathématique natif du système (WebKit / WebView2 / Chromium MathML Core).
- **Préservé à la copie enrichie et à l'export** : la copie enrichie (`⌥⌘C`), l'HTML autonome, le PDF document et les diapositives 16:9 conservent la structure MathML nette sans script externe.

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Aucune collision avec `_` (italique)** : les indices multiples (`y_{real,j}`, `z_{\text{ling}}^{(t)}`) sont protégés dès l'analyse afin de ne jamais être interprétés comme de l'italique Markdown (`_..._`).

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Syntaxe de base (`$...$` en ligne · `$$...$$` en bloc)

<div class="ms-doc-article-wide" markdown="1">

```markdown
La relation d'équivalence masse-énergie d'Einstein s'écrit $E = mc^2$, et le profil
pédagogique se note $\mathcal{P}_{\text{inst}}^{(t)} = (z_{\text{ling}}^{(t)}, z_{\text{pros}}^{(t)})$.

$$
\int_{0}^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}, \qquad
\hat{\sigma}_{F_0}^{(u)} = \sqrt{\frac{1}{N} \sum_{i=1}^{N} (x_i - \bar{x})^2}
$$
```

**Rendu obtenu :**

La relation d'équivalence masse-énergie d'Einstein s'écrit \(E = mc^2\).

$$
\int_{0}^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

</div>
</article>

<article class="ms-doc-article" markdown="1">
### Principales commandes LaTeX prises en charge hors ligne (`v1.0.4`)

<div class="ms-doc-article-wide" markdown="1">

| Catégorie | Exemples de commandes LaTeX | Description |
| :--- | :--- | :--- |
| **Fractions & racines** | `\frac{a}{b}`, `\dfrac{a}{b}`, `\sqrt{x}`, `\sqrt[n]{x}` | Fractions imbriquées et racines n-ièmes |
| **Exposants & indices** | `x^2`, `x_i`, `z_{\text{ling}}^{(t)}`, `A_{i,j}^{k}` | Indices/exposants imbriqués et simultanés (`msubsup`) |
| **Grands opérateurs** | `\sum_{i=1}^{n}`, `\prod`, `\int_{a}^{b}`, `\lim_{x \to 0}` | Bornes placées au-dessus et en dessous (`munderover`) en mode bloc |
| **Lettres grecques & symboles** | `\alpha`–`\omega`, `\Gamma`–`\Omega`, `\infty`, `\pm`, `\le`, `\ge`, `\neq`, `\approx`, `\in`, `\subset`, `\to`, `\Rightarrow`, `\forall`, `\exists` | Symboles mathématiques standards scientifiques et d'ingénierie |
| **Polices & texte** | `\mathbb{R}`, `\mathcal{D}`, `\mathrm{d}`, `\mathbf{x}`, `\text{Texte}` | Ajourée, calligraphique, droite, grasse et texte multilingue |
| **Accents mathématiques** | `\hat{\sigma}`, `\bar{x}`, `\vec{v}`, `\tilde{y}`, `\dot{x}` | Alignement précis des accents (`mover`) |
| **Matrices & délimiteurs** | `\begin{pmatrix}...\end{pmatrix}`, `bmatrix`, `vmatrix`, `cases`, `\left( ... \right)` | Matrices, systèmes par cas et parenthèses extensibles |

> **Conseil de rédaction** : pour écrire un prix en dollars dans du texte courant (`\$10`, `\$20`), échappez le symbole avec `\$` ou placez une espace afin qu'il ne soit pas interprété comme une formule. Les signes `$` à l'intérieur des blocs de code (```` ``` ````) sont toujours laissés intacts.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. YAML Frontmatter (`--- ... ---`) — Prise en charge complète

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/course_03_developer.jpg' | relative_url }}" alt="3. YAML Frontmatter (--- ... ---) — Prise en charge complète" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Placer un bloc de métadonnées YAML encadré par `---` tout en haut du document affiche une **carte YAML grise discrète sans bordure** dans l'Aperçu MarkSketch, repliable avec `-`/`+` lorsque les numéros de ligne (`⌥⌘L`) sont activés.

```markdown
---
title: Documentation MarkSketch
author: MarkSketch
tags: [markdown2, macos]
---
```

- Lors d'une inclusion de sous-document (`![Titre](./sub.md)`) ou d'un export fusionné (`⇧⌘M`), les blocs Frontmatter redondants des sous-fichiers sont automatiquement masqués.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 4. Conversion automatique en Markdown compatible GitHub (gratuit à vie)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="4. Conversion automatique en Markdown compatible GitHub (gratuit à vie)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Avant de publier un document Markdown2 sur GitHub (`README.md`, Wiki) ou Notion, lancez **Exporter → Markdown compatible GitHub (`.md`)** — disponible gratuitement à vie sur **macOS, Windows, iPad, iPhone et Android**.

</div>

<article class="ms-doc-article" markdown="1">
### Règles de conversion automatique

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/git/promo_git_github_sync.jpg' | relative_url }}" alt="Règles de conversion automatique" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Image étendue** `![desc](./a.png){w=60% center caption="Figure 1"}` → `<p align="center"><img src="./a.png" alt="desc" width="60%" /><br /><em>Figure 1</em></p>`
- **Colonnes multiples** `:::columns{ratio=4:6 middle}` + `|||` → `<table width="100%"><tr><td width="40%" valign="middle">...</td><td width="60%" valign="middle">...</td></tr></table>`

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Encadré Callout** `:::callout{tip title="Astuce"}` · `:::tip` → Alertes officielles GitHub (`> [!TIP]`)
- **Accordéon pliable** `:::collapse` / `:::details` → `<details><summary>Titre</summary>...</details>`
- **Vidéo YouTube** `![](URL YouTube)` / `![Titre](URL)` (et ancien `@[youtube](URL)`) → miniature cliquable `[![Titre](miniature)](URL)`
- **Sous-document inclus** `![Chapitre 1](./ch1.md)` *(macOS · iPadOS · Windows)* → fusion récursive automatique
- Les exemples de syntaxe placés dans des blocs de code clôturés (```` ``` ````) sont protégés et laissés intacts.
- Pour tous les détails sur les 7 formats, consultez [5.1 7 formats d'export]({{ '/fr/start/export/01-export-formats.html' | relative_url }}).

[← Précédent : 2.4 Documents modulaires & inclusion en ligne]({{ '/fr/syntax/extended/04-includes.html' | relative_url }}) | [Vue d'ensemble Markdown2]({{ '/fr/syntax/extended/index.html' | relative_url }}) | [Suivant : 2.6 Diagrammes Mermaid & Médias unifiés →]({{ '/fr/syntax/extended/06-mermaid-youtube.html' | relative_url }})

</div>
</article>
</section>
