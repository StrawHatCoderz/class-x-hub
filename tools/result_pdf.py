#!/usr/bin/env python3
"""Build a result PDF from a JSON file, laid out as RESULT_DOC_RULES.md says.

    pip install reportlab fonttools brotli
    python3 tools/result_pdf.py result.json "Results - Sample check.pdf"

Keep the JSON and the PDF outside this repository: it is public.

{
  "set": "Sample check",
  "subtitle": "Mathematics · Ch 13 Statistics · 1 January 2027",
  "questions": [
    {"n": 1, "title": "Made-up example", "state": "Partly right",
     "issue": "Calculation slip",
     "note": ["Your method is right. You wrote 4 × 5 as **25**."],
     "formula": ["Only when a formula is needed (rules B2 to B4)"],
     "steps": ["Work out 4 × 5 again.", "Add the column again."]},
    {"n": 2, "title": "Another example", "state": "Correct"}
  ]
}

"issue", "note", "formula" and "steps" are optional; "note" and "formula" are
lists of lines. **double stars** make the one key word bold.
"""
import io
import json
import re
import sys
from pathlib import Path
from xml.sax.saxutils import escape

from fontTools.ttLib import TTFont as FontFile
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A5
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import (
    HRFlowable, KeepTogether, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle,
)

ROOT = Path(__file__).resolve().parent.parent
SITE_FONTS = ROOT / "static" / "fonts"
SYMBOL_FONTS = ROOT / "tools" / "fonts"

INK, QUIET, LINE = HexColor("#1E2430"), HexColor("#5B6372"), HexColor("#E2E5EA")
SUMMARY_BG, FORMULA_BG, STEPS_BG = HexColor("#F7F8FA"), HexColor("#E6F0F3"), HexColor("#FFF6D6")
GOOD = (HexColor("#155E75"), HexColor("#E6F0F3"))
REDO = (HexColor("#B23A30"), HexColor("#FBEAE8"))
AGAIN = (QUIET, LINE)

# state: (tag text, tag colours, state repeated in quiet text beside the tag)
STATES = {
    "Correct": ("Correct", GOOD, False),
    "Correct, steps missing": ("Correct, steps missing", GOOD, False),
    "Partly right": ("Redo", REDO, True),
    "Wrong": ("Redo", REDO, True),
    "Not attempted": ("Redo", REDO, True),
    "Cannot check": ("Send again", AGAIN, True),
}

WIDTH = A5[0] - 24 * mm
# Each text font, then the symbol fonts tried for characters it does not have.
FONTS = {
    "Title": ["literata-latin-600-normal.woff2"],
    "Body": ["public-sans-latin-400-normal.woff2", "public-sans-symbols-400.ttf", "noto-sans-symbols-400.ttf"],
    "Bold": ["public-sans-latin-600-normal.woff2", "public-sans-symbols-600.ttf", "noto-sans-symbols-600.ttf"],
}
GLYPHS = {}  # font name: list of (registered name, characters it has)


def load_fonts():
    for name, files in FONTS.items():
        GLYPHS[name] = []
        for i, file in enumerate(files):
            folder = SITE_FONTS if file.endswith(".woff2") else SYMBOL_FONTS
            font = FontFile(folder / file)
            font.flavor = None  # ReportLab cannot read woff2
            data = io.BytesIO()
            font.save(data)
            data.seek(0)
            registered = name if i == 0 else f"{name}{i}"
            pdfmetrics.registerFont(TTFont(registered, data))
            GLYPHS[name].append((registered, set(font.getBestCmap())))


def markup(text, font):
    """Turn text with **bold** into ReportLab markup, using a symbol font where needed."""
    out = []
    for i, part in enumerate(re.split(r"\*\*(.+?)\*\*", text)):
        base = "Bold" if i % 2 else font
        for char in part:
            name = next((n for n, have in GLYPHS[base] if ord(char) in have), None)
            if name is None:
                sys.exit(f"No font has {char!r} (U+{ord(char):04X}), in: {text}")
            if out and out[-1][0] == name:
                out[-1][1] += char
            else:
                out.append([name, char])
    return "".join(
        escape(t) if n == font else f'<font name="{n}">{escape(t)}</font>' for n, t in out
    )


def style(font, size, leading, colour=INK, **more):
    return ParagraphStyle(font + str(size), fontName=font, fontSize=size, leading=leading, textColor=colour, **more)


TITLE = style("Title", 18, 24)
SMALL = style("Body", 9, 13, QUIET)
HEAD = style("Bold", 12, 17)
TEXT = style("Body", 11, 16)
STEP = style("Body", 11, 16, leftIndent=17, bulletFontName="Body", bulletFontSize=11)
LABEL = style("Bold", 9, 13)


def para(text, st):
    return Paragraph(markup(text, st.fontName), st)


def box(items, colour):
    table = Table([[items]], colWidths=[WIDTH])
    table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), colour),
        ("LEFTPADDING", (0, 0), (-1, -1), 8), ("RIGHTPADDING", (0, 0), (-1, -1), 8),
        ("TOPPADDING", (0, 0), (-1, -1), 5), ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
    ]))
    return table


def tag_row(q):
    text, (fg, bg), show_state = STATES[q["state"]]
    tag_width = pdfmetrics.stringWidth(text, "Bold", 9) + 12
    quiet = " · ".join(([q["state"]] if show_state else []) + ([q["issue"]] if q.get("issue") else []))
    table = Table(
        [[Paragraph(text, style("Bold", 9, 13, fg)), para(quiet, SMALL)]],
        colWidths=[tag_width, WIDTH - tag_width], hAlign="LEFT",
    )
    table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (0, 0), bg), ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("LEFTPADDING", (0, 0), (0, 0), 6), ("RIGHTPADDING", (0, 0), (0, 0), 6),
        ("LEFTPADDING", (1, 0), (1, 0), 7), ("RIGHTPADDING", (1, 0), (1, 0), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 1), ("BOTTOMPADDING", (0, 0), (-1, -1), 2),
    ]))
    return table


def question(q):
    parts = [
        HRFlowable(width="100%", thickness=0.7, color=LINE, spaceBefore=12, spaceAfter=8),
        para(f"Q{q['n']} · {q['title']}", HEAD), Spacer(1, 3), tag_row(q), Spacer(1, 4),
    ]
    for line in q.get("note", []):
        parts += [para(line, TEXT), Spacer(1, 3)]
    if q.get("formula"):
        parts += [Spacer(1, 3), box([para("Formula to use", LABEL)] + [para(f, TEXT) for f in q["formula"]], FORMULA_BG)]
    if q.get("steps"):
        steps = [Paragraph(markup(s, "Body"), STEP, bulletText=f"{i}.") for i, s in enumerate(q["steps"], 1)]
        parts += [Spacer(1, 5), box([para("Do this", LABEL)] + steps, STEPS_BG)]
    return KeepTogether(parts)


def summary(questions):
    def names(tag):
        return ", ".join(f"Q{q['n']}" for q in questions if STATES[q["state"]][0] == tag)

    right = sum(q["state"].startswith("Correct") for q in questions)
    rows = [("Correct", f"{right} of {len(questions)}" if right else ""),
            ("Redo", names("Redo")), ("Send again", names("Send again"))]
    return box([para(f"**{k}:** {v}", TEXT) for k, v in rows if v], SUMMARY_BG)


def check(data):
    """Stop on anything that would break the rules in a way a reader might miss."""
    problems, seen = [], set()
    if not data["questions"]:
        problems.append("there are no questions")
    for q in data["questions"]:
        where = f"Q{q['n']}"
        if q["n"] in seen:
            problems.append(f"{where} appears twice")
        seen.add(q["n"])
        for key in ("note", "formula", "steps"):
            if not isinstance(q.get(key, []), list):
                problems.append(f"{where}: \"{key}\" must be a list")
        if q["state"] not in STATES:
            problems.append(f"{where}: unknown state {q['state']!r}")
        elif STATES[q["state"]][0] == "Redo" and not q.get("steps"):
            problems.append(f"{where}: a Redo question needs steps")
        elif q["state"] == "Correct" and (q.get("steps") or q.get("formula")):
            problems.append(f"{where}: a Correct answer takes a note only")
    if problems:
        sys.exit("\n".join(problems))


class Footer(Canvas):
    """Adds the set name and "Page 1 of 2", which needs the page count first."""

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.pages = []

    def showPage(self):
        self.pages.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        for page in self.pages:
            self.__dict__.update(page)
            self.setFont("Body", 9)
            self.setFillColor(QUIET)
            self.drawString(12 * mm, 8 * mm, self._doc.info.title.removeprefix("Results - "))
            self.drawRightString(A5[0] - 12 * mm, 8 * mm, f"Page {self._pageNumber} of {len(self.pages)}")
            super().showPage()
        super().save()


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    source, target = Path(sys.argv[1]), Path(sys.argv[2])
    if ROOT in target.resolve().parents or ROOT in source.resolve().parents:
        sys.exit("Keep results outside this repository: it is public.")
    data = json.loads(source.read_text(encoding="utf-8"))
    check(data)
    load_fonts()
    story = [para(data["set"], TITLE), para(data["subtitle"], SMALL), Spacer(1, 8), summary(data["questions"])]
    story += [question(q) for q in data["questions"]]
    SimpleDocTemplate(
        str(target), pagesize=A5, title=f"Results - {data['set']}",
        leftMargin=12 * mm - 6, rightMargin=12 * mm - 6,  # the frame adds 6 pt of its own
        topMargin=14 * mm - 6, bottomMargin=14 * mm - 6,
    ).build(story, canvasmaker=Footer)


if __name__ == "__main__":
    main()
