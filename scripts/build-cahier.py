"""Generate the EL MAESTRO specification book (cahier des charges) as a .docx.

Reads the markdown source at docs/phase-2/cahier-des-charges.md and emits a
production-ready Word document at docs/phase-2/cahier-des-charges.docx with:

- Branded cover page (EL MAESTRO colors from src/app/globals.css)
- Word-native table of contents (auto-built on first open / F9)
- Heading hierarchy (H1 / H2 / H3) mapped to "Heading 1/2/3" Word styles
- Markdown tables converted to native Word tables
- Bullet / numbered lists, code blocks, blockquotes
- Inline emphasis (bold, italic, inline code, links)
- Embedded Mermaid PNGs (sitemap, WhatsApp flow, form flow) at their named anchors
- Page footer ("EL MAESTRO - Cahier des charges v1.0" + page number)

Usage (from the repo root):

    .venv-docx/bin/python scripts/build-cahier.py

Re-runnable (idempotent): overwrites the docx every time.
"""
from __future__ import annotations

import re
from pathlib import Path

from docx import Document
from docx.enum.table import WD_ALIGN_VERTICAL, WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor


REPO_ROOT = Path(__file__).resolve().parents[1]
MD_PATH = REPO_ROOT / "docs" / "phase-2" / "cahier-des-charges.md"
DOCX_PATH = REPO_ROOT / "docs" / "phase-2" / "cahier-des-charges.docx"
ASSETS_DIR = REPO_ROOT / "docs" / "phase-2" / "assets"

BRAND = {
    "ink": RGBColor(0x10, 0x0D, 0x0A),
    "primary": RGBColor(0x16, 0x11, 0x0D),
    "accent": RGBColor(0x8F, 0x1F, 0x24),
    "accent_secondary": RGBColor(0xD8, 0xAD, 0x45),
    "muted": RGBColor(0x74, 0x67, 0x5E),
    "canvas": RGBColor(0xF4, 0xEE, 0xE5),
    "subtle": RGBColor(0xDE, 0xD0, 0xBD),
}

DIAGRAM_ANCHORS = {
    "sitemap.png": ASSETS_DIR / "sitemap.png",
    "flow-whatsapp.png": ASSETS_DIR / "flow-whatsapp.png",
    "flow-formulaire.png": ASSETS_DIR / "flow-formulaire.png",
}


def configure_base_styles(doc: Document) -> None:
    """Set body font + heading colors."""
    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(11)
    normal.font.color.rgb = BRAND["primary"]
    normal.paragraph_format.space_after = Pt(6)
    normal.paragraph_format.line_spacing = 1.25

    for level, size in [(1, 22), (2, 16), (3, 13)]:
        style = doc.styles[f"Heading {level}"]
        style.font.name = "Cambria"
        style.font.size = Pt(size)
        style.font.bold = True
        style.font.color.rgb = BRAND["accent"] if level == 1 else BRAND["primary"]
        style.paragraph_format.space_before = Pt(18 if level == 1 else 12)
        style.paragraph_format.space_after = Pt(6)
        style.paragraph_format.keep_with_next = True


def set_cell_background(cell, hex_color: str) -> None:
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_color)
    tc_pr.append(shd)


def add_page_break(doc: Document) -> None:
    p = doc.add_paragraph()
    p.add_run().add_break(WD_BREAK.PAGE)


def add_footer(doc: Document) -> None:
    section = doc.sections[0]
    footer = section.footer
    p = footer.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER

    run = p.add_run("EL MAESTRO - Cahier des charges v1.0  |  Page ")
    run.font.size = Pt(9)
    run.font.color.rgb = BRAND["muted"]

    fld_begin = OxmlElement("w:fldChar")
    fld_begin.set(qn("w:fldCharType"), "begin")
    run._r.append(fld_begin)

    instr = OxmlElement("w:instrText")
    instr.set(qn("xml:space"), "preserve")
    instr.text = "PAGE"
    run._r.append(instr)

    fld_end = OxmlElement("w:fldChar")
    fld_end.set(qn("w:fldCharType"), "end")
    run._r.append(fld_end)


def add_cover_page(doc: Document) -> None:
    """Custom branded cover page."""
    for _ in range(4):
        doc.add_paragraph()

    tag = doc.add_paragraph()
    tag.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = tag.add_run("RESTAURANT LOUNGE  ABOMEY-CALAVI  BENIN")
    run.font.name = "Calibri"
    run.font.size = Pt(11)
    run.font.bold = True
    run.font.color.rgb = BRAND["accent_secondary"]

    title = doc.add_paragraph()
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = title.add_run("EL MAESTRO")
    run.font.name = "Cambria"
    run.font.size = Pt(54)
    run.font.bold = True
    run.font.color.rgb = BRAND["primary"]

    subtitle = doc.add_paragraph()
    subtitle.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = subtitle.add_run("Cahier des charges")
    run.font.name = "Cambria"
    run.font.size = Pt(28)
    run.font.color.rgb = BRAND["accent"]
    subtitle.paragraph_format.space_after = Pt(36)

    meta_table = doc.add_table(rows=4, cols=2)
    meta_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    meta_table.autofit = True
    rows = [
        ("Version", "1.0 (Draft pour relecture)"),
        ("Date", "20 mai 2026"),
        ("Auteur", "Equipe projet EL MAESTRO"),
        ("Statut", "A valider par le proprietaire"),
    ]
    for (label, value), row in zip(rows, meta_table.rows):
        c1, c2 = row.cells
        c1.width = Cm(4.5)
        c2.width = Cm(8.5)
        p1 = c1.paragraphs[0]
        r1 = p1.add_run(label)
        r1.font.bold = True
        r1.font.size = Pt(11)
        r1.font.color.rgb = BRAND["muted"]
        p2 = c2.paragraphs[0]
        r2 = p2.add_run(value)
        r2.font.size = Pt(11)
        r2.font.color.rgb = BRAND["primary"]
        c1.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
        c2.vertical_alignment = WD_ALIGN_VERTICAL.CENTER

    for _ in range(6):
        doc.add_paragraph()

    foot = doc.add_paragraph()
    foot.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = foot.add_run("Document confidentiel  -  EL MAESTRO, Abomey-Calavi, Benin")
    run.font.size = Pt(9)
    run.font.italic = True
    run.font.color.rgb = BRAND["muted"]

    add_page_break(doc)


def add_toc(doc: Document) -> None:
    h = doc.add_paragraph()
    run = h.add_run("Sommaire")
    run.font.name = "Cambria"
    run.font.size = Pt(22)
    run.font.bold = True
    run.font.color.rgb = BRAND["accent"]
    h.paragraph_format.space_after = Pt(12)

    p = doc.add_paragraph()
    run = p.add_run()
    fld_begin = OxmlElement("w:fldChar")
    fld_begin.set(qn("w:fldCharType"), "begin")
    run._r.append(fld_begin)
    instr = OxmlElement("w:instrText")
    instr.set(qn("xml:space"), "preserve")
    instr.text = r'TOC \o "1-3" \h \z \u'
    run._r.append(instr)
    sep = OxmlElement("w:fldChar")
    sep.set(qn("w:fldCharType"), "separate")
    run._r.append(sep)

    placeholder = doc.add_paragraph(
        "Ouvrez ce document dans Word ou LibreOffice et appuyez sur F9 pour generer le sommaire."
    )
    placeholder.runs[0].font.italic = True
    placeholder.runs[0].font.color.rgb = BRAND["muted"]
    placeholder.runs[0].font.size = Pt(10)

    end_run = doc.add_paragraph().add_run()
    fld_end = OxmlElement("w:fldChar")
    fld_end.set(qn("w:fldCharType"), "end")
    end_run._r.append(fld_end)

    add_page_break(doc)


INLINE_PATTERN = re.compile(
    r"(\*\*(?P<bold>[^*]+)\*\*"
    r"|\*(?P<italic>[^*]+)\*"
    r"|`(?P<code>[^`]+)`"
    r"|\[(?P<linktxt>[^\]]+)\]\((?P<linkurl>[^)]+)\))"
)


def add_inline_runs(paragraph, text: str, base_size: int = 11) -> None:
    """Parse simple inline markdown and append runs to the paragraph."""
    pos = 0
    for m in INLINE_PATTERN.finditer(text):
        if m.start() > pos:
            run = paragraph.add_run(text[pos : m.start()])
            run.font.size = Pt(base_size)
        if m.group("bold") is not None:
            run = paragraph.add_run(m.group("bold"))
            run.font.bold = True
            run.font.size = Pt(base_size)
        elif m.group("italic") is not None:
            run = paragraph.add_run(m.group("italic"))
            run.font.italic = True
            run.font.size = Pt(base_size)
        elif m.group("code") is not None:
            run = paragraph.add_run(m.group("code"))
            run.font.name = "Consolas"
            run.font.size = Pt(base_size - 1)
            run.font.color.rgb = BRAND["accent"]
        elif m.group("linktxt") is not None:
            run = paragraph.add_run(m.group("linktxt"))
            run.font.color.rgb = BRAND["accent"]
            run.font.underline = True
            run.font.size = Pt(base_size)
        pos = m.end()
    if pos < len(text):
        run = paragraph.add_run(text[pos:])
        run.font.size = Pt(base_size)


def add_table_from_markdown(doc: Document, header: list[str], rows: list[list[str]]) -> None:
    table = doc.add_table(rows=1 + len(rows), cols=len(header))
    table.style = "Light Grid Accent 1"
    table.alignment = WD_TABLE_ALIGNMENT.CENTER

    hdr = table.rows[0]
    for i, cell_text in enumerate(header):
        cell = hdr.cells[i]
        set_cell_background(cell, "16110D")
        p = cell.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.LEFT
        run = p.add_run(cell_text.strip())
        run.font.bold = True
        run.font.color.rgb = RGBColor(0xFF, 0xFA, 0xF3)
        run.font.size = Pt(10)

    for r_idx, row in enumerate(rows, start=1):
        for c_idx, cell_text in enumerate(row):
            cell = table.rows[r_idx].cells[c_idx]
            p = cell.paragraphs[0]
            add_inline_runs(p, cell_text.strip(), base_size=10)
            if r_idx % 2 == 0:
                set_cell_background(cell, "FBF6EE")

    doc.add_paragraph()


def add_code_block(doc: Document, code_text: str) -> None:
    p = doc.add_paragraph()
    p.paragraph_format.left_indent = Cm(0.5)
    p.paragraph_format.space_after = Pt(6)
    pPr = p._p.get_or_add_pPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), "F4EEE5")
    pPr.append(shd)
    run = p.add_run(code_text)
    run.font.name = "Consolas"
    run.font.size = Pt(9)
    run.font.color.rgb = BRAND["primary"]


def add_diagram(doc: Document, image_name: str) -> None:
    image_path = DIAGRAM_ANCHORS.get(image_name)
    if image_path is None or not image_path.exists():
        warn = doc.add_paragraph(f"[Diagramme introuvable : {image_name}]")
        warn.runs[0].font.italic = True
        warn.runs[0].font.color.rgb = BRAND["accent"]
        return
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.add_run().add_picture(str(image_path), width=Cm(15))
    caption = doc.add_paragraph()
    caption.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = caption.add_run(f"Figure - {image_name}")
    run.font.italic = True
    run.font.size = Pt(9)
    run.font.color.rgb = BRAND["muted"]


def parse_table_block(lines: list[str], start: int) -> tuple[list[str], list[list[str]], int]:
    """Parse a markdown table starting at lines[start]."""
    header_cells = [c.strip() for c in lines[start].strip().strip("|").split("|")]
    rows: list[list[str]] = []
    idx = start + 2
    while idx < len(lines) and lines[idx].strip().startswith("|"):
        cells = [c.strip() for c in lines[idx].strip().strip("|").split("|")]
        if len(cells) < len(header_cells):
            cells.extend([""] * (len(header_cells) - len(cells)))
        rows.append(cells[: len(header_cells)])
        idx += 1
    return header_cells, rows, idx


def add_bullet(doc: Document, text: str, level: int = 0) -> None:
    p = doc.add_paragraph(style="List Bullet")
    p.paragraph_format.left_indent = Cm(0.6 + 0.6 * level)
    add_inline_runs(p, text)


def add_numbered(doc: Document, text: str) -> None:
    p = doc.add_paragraph(style="List Number")
    add_inline_runs(p, text)


def render_markdown(doc: Document, md_text: str) -> None:
    lines = md_text.splitlines()
    i = 0
    in_code = False
    code_buffer: list[str] = []
    skip_title_block = True

    while i < len(lines):
        line = lines[i]

        if line.strip().startswith("```"):
            if in_code:
                add_code_block(doc, "\n".join(code_buffer))
                code_buffer = []
                in_code = False
            else:
                in_code = True
            i += 1
            continue
        if in_code:
            code_buffer.append(line)
            i += 1
            continue

        stripped = line.strip()

        if skip_title_block:
            if stripped == "---":
                skip_title_block = False
                i += 1
                continue
            i += 1
            continue

        if not stripped:
            i += 1
            continue

        if re.fullmatch(r"-{3,}", stripped):
            i += 1
            continue

        if stripped.startswith("# "):
            doc.add_heading(stripped[2:].strip(), level=1)
            i += 1
            continue
        if stripped.startswith("## "):
            doc.add_heading(stripped[3:].strip(), level=1)
            i += 1
            continue
        if stripped.startswith("### "):
            doc.add_heading(stripped[4:].strip(), level=2)
            i += 1
            continue
        if stripped.startswith("#### "):
            doc.add_heading(stripped[5:].strip(), level=3)
            i += 1
            continue

        if stripped.startswith("|") and i + 1 < len(lines) and re.match(r"^\|[\s\-:|]+\|$", lines[i + 1].strip()):
            header, rows, next_idx = parse_table_block(lines, i)
            add_table_from_markdown(doc, header, rows)
            i = next_idx
            continue

        bullet_match = re.match(r"^(\s*)-\s+(.*)", line)
        if bullet_match:
            level = len(bullet_match.group(1)) // 2
            add_bullet(doc, bullet_match.group(2), level=level)
            i += 1
            continue

        num_match = re.match(r"^(\d+)\.\s+(.*)", stripped)
        if num_match:
            add_numbered(doc, num_match.group(2))
            i += 1
            continue

        diagram_matches = re.findall(
            r"assets/([a-z0-9\-]+\.png)", stripped, flags=re.IGNORECASE
        )
        if diagram_matches:
            p = doc.add_paragraph()
            add_inline_runs(p, stripped)
            for name in diagram_matches:
                add_diagram(doc, name)
            i += 1
            continue

        p = doc.add_paragraph()
        add_inline_runs(p, stripped)
        i += 1


def build() -> Path:
    md_text = MD_PATH.read_text(encoding="utf-8")

    doc = Document()
    section = doc.sections[0]
    section.top_margin = Cm(2.0)
    section.bottom_margin = Cm(2.0)
    section.left_margin = Cm(2.2)
    section.right_margin = Cm(2.2)

    configure_base_styles(doc)
    add_cover_page(doc)
    add_toc(doc)
    add_footer(doc)
    render_markdown(doc, md_text)

    DOCX_PATH.parent.mkdir(parents=True, exist_ok=True)
    doc.save(DOCX_PATH)
    return DOCX_PATH


if __name__ == "__main__":
    out = build()
    print(f"OK : {out.relative_to(REPO_ROOT)} ({out.stat().st_size / 1024:.1f} KB)")
