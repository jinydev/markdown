---
layout: docs
title: "2.5 ハイライト・数式・Frontmatter"
---

# 2.5 ハイライト・LaTeX 数式・YAML Frontmatter

## インライン蛍光ハイライト
```markdown
MarkSketch は ==100% ローカルの純粋な Markdown== で保存されます。
```

## LaTeX 数式
```markdown
$$
\int_{0}^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$
```

## YAML Frontmatter カード
先頭の YAML メタデータ（`title`・`author`・`date`・`tags`）を美しいヘッダーカードとして描画しつつ、Jekyll・Hugo・Obsidian との互換性を維持します。

## Zero-CDN 100% オフライン LaTeX → ネイティブ MathML Core（`v1.0.4`）
- 外部 CDN 不要で全4プラットフォーム（macOS・iOS/iPadOS・Windows・Android）にて `$...$`・`$$...$$` をネイティブ描画します。
- `\frac`・`\sqrt`・上下添字・ギリシャ文字・`\mathbb`/`\mathcal`・行列（`pmatrix`/`bmatrix`）・装飾記号（`\hat`/`\bar`/`\vec`）に対応し、リッチコピー・HTML/PDF エクスポート・16:9 スライドでもそのまま保持されます。
