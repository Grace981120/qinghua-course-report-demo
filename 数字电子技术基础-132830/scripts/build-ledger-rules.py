"""Render the ledger design rules as a standalone, dependency-free HTML page."""

from html import escape
from pathlib import Path
import re


ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "教学质量台账-开发设计规则.md"
OUTPUT = ROOT / "ledger-rules.html"


def inline(value):
    parts = []
    cursor = 0
    for match in re.finditer(r"\[([^\]]+)\]\(([^)]+)\)", value):
        parts.append(escape(value[cursor:match.start()]))
        parts.append(
            f'<a href="{escape(match.group(2), quote=True)}" '
            f'target="_blank" rel="noopener noreferrer">{escape(match.group(1))}</a>'
        )
        cursor = match.end()
    parts.append(escape(value[cursor:]))
    return "".join(parts)


def cells(line):
    return [cell.strip() for cell in line.strip().strip("|").split("|")]


def render(lines):
    body = []
    toc = []
    index = 0
    heading_index = 0
    while index < len(lines):
        line = lines[index].strip()
        if not line:
            index += 1
            continue

        heading = re.match(r"^(#{1,3})\s+(.+)$", line)
        if heading:
            level = len(heading.group(1))
            title = heading.group(2)
            heading_index += 1
            anchor = f"section-{heading_index}"
            body.append(f'<h{level} id="{anchor}">{inline(title)}</h{level}>')
            if level <= 2:
                toc.append((anchor, title, level))
            index += 1
            continue

        if line.startswith("> "):
            body.append(f'<aside class="intro">{inline(line[2:])}</aside>')
            index += 1
            continue

        if line.startswith("|") and index + 1 < len(lines) and re.match(r"^\|[\s:|-]+\|$", lines[index + 1].strip()):
            headers = cells(line)
            index += 2
            rows = []
            while index < len(lines) and lines[index].strip().startswith("|"):
                rows.append(cells(lines[index]))
                index += 1
            head = "".join(f"<th>{inline(cell)}</th>" for cell in headers)
            body.append('<div class="table-scroll"><table><thead><tr>' + head + '</tr></thead><tbody>')
            for row in rows:
                body.append("<tr>" + "".join(f"<td>{inline(cell)}</td>" for cell in row) + "</tr>")
            body.append("</tbody></table></div>")
            continue

        list_kind = "ul" if line.startswith("- ") else "ol" if re.match(r"^\d+\. ", line) else None
        if list_kind:
            body.append(f"<{list_kind}>")
            while index < len(lines):
                current = lines[index].strip()
                marker = re.match(r"^- (.+)$" if list_kind == "ul" else r"^\d+\. (.+)$", current)
                if not marker:
                    break
                body.append(f"<li>{inline(marker.group(1))}</li>")
                index += 1
            body.append(f"</{list_kind}>")
            continue

        paragraph = [line]
        index += 1
        while index < len(lines) and lines[index].strip() and not re.match(r"^(?:#{1,3} |\|>|- |\d+\. )", lines[index].strip()):
            paragraph.append(lines[index].strip())
            index += 1
        body.append(f"<p>{inline(' '.join(paragraph))}</p>")

    navigation = "".join(
        f'<a class="toc-level-{level}" href="#{anchor}">{escape(title)}</a>'
        for anchor, title, level in toc
    )
    return "\n".join(body), navigation


def main():
    content, navigation = render(SOURCE.read_text(encoding="utf-8").splitlines())
    page = f"""<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light">
  <title>教学质量台账开发设计规则</title>
  <style>
    :root {{ font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif; color: #1c1d1e; background: #f7f9fc; font-size: 15px; line-height: 1.75; }}
    * {{ box-sizing: border-box; }}
    html {{ scroll-behavior: smooth; }}
    body {{ margin: 0; }}
    .topbar {{ position: sticky; top: 0; z-index: 5; height: 64px; display: flex; align-items: center; padding: 0 32px; color: #fff; background: #1c1d1e; box-shadow: 0 2px 12px #1c1d1e20; }}
    .topbar strong {{ font-size: 16px; font-weight: 600; }}
    .topbar span {{ margin-left: auto; color: #bfc4ce; font-size: 13px; }}
    .layout {{ display: grid; grid-template-columns: 248px minmax(0, 1fr); gap: 32px; max-width: 1600px; margin: 0 auto; padding: 32px; }}
    nav {{ position: sticky; top: 96px; align-self: start; max-height: calc(100vh - 120px); overflow: auto; padding: 18px 0; background: #fff; border: 1px solid #e9ecf0; border-radius: 8px; }}
    nav b {{ display: block; padding: 0 20px 10px; color: #7f848a; font-size: 13px; font-weight: 600; }}
    nav a {{ display: block; padding: 6px 20px; color: #454a50; text-decoration: none; font-size: 14px; line-height: 1.45; }}
    nav a:hover, nav a:focus-visible {{ color: #1d70f2; background: #e8f1ff; outline: 0; }}
    .content {{ min-width: 0; padding: 28px 40px 64px; background: #fff; border: 1px solid #e9ecf0; border-radius: 8px; box-shadow: 0 6px 28px #1c1d1e08; }}
    h1, h2, h3 {{ scroll-margin-top: 90px; line-height: 1.4; }}
    h1 {{ margin: 0 0 18px; font-size: 30px; letter-spacing: -.02em; }}
    h2 {{ margin: 48px 0 18px; padding-bottom: 10px; border-bottom: 1px solid #e9ecf0; font-size: 23px; }}
    h3 {{ margin: 30px 0 12px; font-size: 18px; }}
    p {{ margin: 14px 0; }}
    .intro {{ margin: 0 0 28px; padding: 14px 18px; border-left: 3px solid #2970ff; border-radius: 0 6px 6px 0; background: #f3f7ff; color: #454a50; }}
    a {{ color: #1d70f2; overflow-wrap: anywhere; }}
    a:hover {{ color: #1257bd; }}
    ul, ol {{ margin: 10px 0 20px; padding-left: 24px; }}
    li {{ margin: 8px 0; padding-left: 2px; }}
    li::marker {{ color: #2970ff; }}
    .table-scroll {{ max-width: 100%; margin: 18px 0 26px; overflow-x: auto; border: 1px solid #e9ecf0; border-radius: 6px; }}
    table {{ width: 100%; border-collapse: collapse; font-size: 14px; line-height: 1.6; }}
    th, td {{ min-width: 120px; padding: 12px 16px; text-align: left; vertical-align: top; border-bottom: 1px solid #e9ecf0; }}
    th {{ white-space: nowrap; background: #f5f7fa; font-weight: 600; }}
    tr:last-child td {{ border-bottom: 0; }}
    tr:hover td {{ background: #fafcff; }}
    @media (max-width: 900px) {{ .layout {{ display: block; padding: 16px; }} nav {{ position: static; max-height: 240px; margin-bottom: 16px; }} .content {{ padding: 24px 20px 48px; }} .topbar {{ padding: 0 20px; }} .topbar span {{ display: none; }} h1 {{ font-size: 25px; }} h2 {{ font-size: 20px; }} }}
  </style>
</head>
<body>
  <header class="topbar"><strong>教学质量台账 · 开发设计规则</strong><span>页面与组件规范</span></header>
  <div class="layout">
    <nav aria-label="文档目录"><b>目录</b>{navigation}</nav>
    <main class="content">{content}</main>
  </div>
</body>
</html>
"""
    OUTPUT.write_text(page, encoding="utf-8")
    print(f"Rendered {OUTPUT}")


if __name__ == "__main__":
    main()
