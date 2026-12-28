---
layout: docs
title: "8.3 Dual-Bild-/SVG-Erzeugung & 6 Stilvorlagen"
section: "Benutzerhandbuch"
version: MarkSketch v1.1.1
---

# 8.3 Dual-Bild-/SVG-Erzeugung & 6 Stilvorlagen

Illustrationen, Konzeptgrafiken und Diagramme für Vorlesungsskripte oder Fachartikel erstellen Sie ohne Wechsel in externe Grafiktools direkt im **KI-Studio (`⌥⌘A`) → Tab `Bild erzeugen`** (**macOS · iPad · iPhone**). Jede Grafik wird unter einem regulären relativen Pfad (`./img/ai_....png` oder `.svg`) abgelegt und auf **allen 5 Plattformen fehlerfrei angezeigt**.

---

{% include manual_figure.html lang="de" key="ai_drawer" %}

<section class="ms-doc-section" markdown="1">
## 1. Dual-Engine: Cloud-Bilder + Offline-Vektor-SVG

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/ai/promo_ai_dual_image_svg.jpg' | relative_url }}" alt="1. Dual-Engine: Cloud-Bilder + Offline-Vektor-SVG" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Selbst wenn das kostenlose Kontingent der Cloud-Bild-API ausgeschöpft ist, erzeugt die Engine automatisch gestochen scharfe Offline-Vektor-SVGs und speichert sie dauerhaft in ./img/.

- **Automatischer Kontext aus markiertem Text**: Markieren Sie im Dokument einen Erklärungsabsatz oder eine Struktur und wechseln Sie in den Tab `Bild erzeugen`, wird Ihr Prompt automatisch um diesen Kontext ergänzt.
- **Automatischer Fallback bei Free-Tier-Limit (`HTTP 429`) & lokalen LLMs**: Stößt das kostenlose Gemini-Bildkontingent an seine Grenze oder arbeiten Sie mit einem lokalen LLM (Ollama / LM Studio) ohne Bildgenerator, schaltet MarkSketch ohne Unterbrechung auf die **Text-KI-Vektor-SVG-Engine** um und generiert sofort ein klares `.svg`-Diagramm.
- **Vorschaukarte & sicheres Einfügen**: Begutachten Sie das erzeugte Bild bzw. SVG zunächst in der Vorschaukarte im Panel und fügen Sie es dann gezielt unter dem Cursor oder am Dokumentende ein.

</div>
</section>

<section class="ms-doc-section" markdown="1">
## 2. Einheitliche Bildsprache mit 6 Stilvorlagen (Styleguide)

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="2. Einheitliche Bildsprache mit 6 Stilvorlagen (Styleguide)" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

Legen Sie unter **Einstellungen (`⌘,`) → Bild-Styleguide** einmalig einen Standardstil fest, damit sämtliche Abbildungen eines Dokuments optisch aus einem Guss wirken.

</div>

<article class="ms-doc-article" markdown="1">
### Die 6 unterstützten Stilvorlagen

<div class="ms-doc-article-grid">
<figure class="ms-doc-article-media">
<img src="{{ '/assets/img/features/thumb_ai_image_svg.jpg' | relative_url }}" alt="Die 6 unterstützten Stilvorlagen" loading="lazy">
</figure>
<div class="ms-doc-article-body" markdown="1">

- **Editorial-Illustration**: Ideal für Fachkolumnen, Blog-Titelbilder und Vorlesungsdeckblätter
- **Minimalistischer Flat-Vektor**: Klare Konzeptgrafiken und Icons im Apple-Keynote-Stil
- **Tech-Architektur-Diagramm**: Systemarchitekturen, Software-Pipelines und isometrische Technik-Visualisierungen

</div>
</div>

<div class="ms-doc-article-wide" markdown="1">

- **Warmes Aquarell**: Essays, geisteswissenschaftliche Skripte und atmosphärische Erklärgrafiken
- **Fotorealistisch**: Realistische Produkt- und Szenendarstellungen
- **Benutzerdefiniert (Custom)**: Eigene Stilvorgaben etwa für Markenfarben, Linienführung und Textur

> Möchten Sie nur ein einzelnes Bild in einem anderen Stil erstellen, überschreiben Sie den Standardstil einfach punktuell über das zusätzliche Stilfeld im Tab `Bild erzeugen`.

</div>
</article>
</section>

<section class="ms-doc-section" markdown="1">
## 3. Automatisches Speichern (`./img/`) & Markdown2-Layout

<figure class="ms-doc-section-media">
<img src="{{ '/assets/img/features/strength_04_charts_media.jpg' | relative_url }}" alt="3. Automatisches Speichern (./img/) & Markdown2-Layout" loading="lazy">
</figure>

<div class="ms-doc-section-intro" markdown="1">

1. Geben Sie im Tab `Bild erzeugen` Ihre Bildbeschreibung ein und klicken Sie auf **Erzeugen**.
2. Die fertige Grafik wird automatisch im Unterordner **`./img/`** neben Ihrem Dokument gespeichert.
3. Per Klick auf Einfügen landet `![Beschreibung](./img/ai_....png)` direkt im Text und erscheint sofort in der Vorschau.
4. Ziehen Sie das Bild in der Vorschau bequem auf die gewünschte Größe oder kombinieren Sie es mit **`{w=70% center}`** und **`:::columns{ratio=4:6}`** für publikationsreife Layouts ([Bildgröße & Platzierung]({{ '/de/syntax/extended/01-image-layout.html' | relative_url }})).

---

[← Zurück: 8.2 Streaming-KI-Chat & Confirm Diff]({{ '/de/start/ai/02-ai-chat-confirm-diff.html' | relative_url }}) | [Handbuch-Startseite]({{ '/de/start/' | relative_url }}) | [Weiter: Erweiterte Syntax-Anleitung →]({{ '/de/syntax/' | relative_url }})

</div>
</section>
