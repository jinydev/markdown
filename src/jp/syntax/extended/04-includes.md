---
layout: docs
title: "2.4 ドキュメント分割とインライン結合"
---

# 2.4 ドキュメント分割とインライン結合

長いマニュアルや書籍を章ごとの `.md` に分けて管理し、親文書で `@[include]` すると Preview でリアルタイム結合表示されます。外部共有時は「単一結合 `.md`」エクスポートで 1 ファイルへ展開できます。

```markdown
@[include](./chapters/01-intro.md)
@[include](./chapters/02-architecture.md)
```
