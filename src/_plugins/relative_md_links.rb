# ============================================================================
# relative_md_links.rb
# src/ 안의 순수 마크다운 상대 경로 링크(./file.md, ../index.md 등)를
# Jekyll 정적 사이트 빌드 시 자동으로 유효한 웹 경로(./file.html, ../)로 변환합니다.
# (코드 블록 ``` ... ``` 내부 예시는 절대 수정하지 않습니다.)
# ============================================================================

Jekyll::Hooks.register :pages, :pre_render do |page|
  next unless page.extname == ".md" && page.content

  parts = page.content.split(/(^```.*?^```[ \t]*$)/m)
  transformed = parts.each_with_index.map do |segment, idx|
    if idx.odd?
      # 펜스 코드 블록 내부는 그대로 보존
      segment
    else
      segment.gsub(/(?<!!)\[([^\]]+)\]\(((?:\.\.?\/)[^)#\s]+?\.md)(#[^)\s]+)?\)/) do
        label = Regexp.last_match(1)
        path = Regexp.last_match(2)
        anchor = Regexp.last_match(3) || ""
        web_path =
          if path.end_with?("/index.md")
            path.sub(/index\.md\z/, "")
          elsif path == "./index.md"
            "./"
          else
            path.sub(/\.md\z/, ".html")
          end
        "[#{label}](#{web_path}#{anchor})"
      end
    end
  end

  page.content = transformed.join
end
