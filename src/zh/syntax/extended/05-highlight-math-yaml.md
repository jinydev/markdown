---
layout: docs
title: "2.5 荧光高亮、数学公式与 Frontmatter"
---

# 2.5 荧光高亮、LaTeX 公式与 YAML Frontmatter

```markdown
==重点强调== 与公式：
$$
\int_{0}^{\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$
```

## 零 CDN 100% 离线 LaTeX → 原生 MathML Core 引擎（`v1.0.4`）
- 无需联网或外部 CDN，在 macOS、iOS/iPadOS、Windows、Android 全平台离线渲染 `$...$` 与 `$$...$$` 公式。
- 完整支持 `\frac`、`\sqrt`、上下标、希腊字母、`\mathbb`/`\mathcal`、矩阵（`pmatrix`/`bmatrix`）与重音符号（`\hat`/`\bar`/`\vec`），并在富文本复制、HTML/PDF 导出及 16:9 幻灯片中保持原样。
