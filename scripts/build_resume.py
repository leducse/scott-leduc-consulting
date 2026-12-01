#!/usr/bin/env python3
"""Build PDF and Markdown from the same profile that renders the resume page."""
from __future__ import annotations
import argparse
import calendar
import json
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, KeepTogether

ROOT = Path(__file__).resolve().parents[1]

def date(value):
    if value == "Present":
        return value
    year, month = value.split("-")
    return f"{calendar.month_abbr[int(month)]} {year}"

def build(output_dir):
    profile = json.loads((ROOT / "content/profile.json").read_text())
    output_dir.mkdir(parents=True, exist_ok=True)
    stem = output_dir / "Scott_LeDuc_Resume"
    accent = colors.HexColor("#36553d")
    styles = getSampleStyleSheet()
    for name, size, leading, extra in [
        ("Name", 27, 31, {"fontName": "Helvetica-Bold", "textColor": colors.HexColor("#25372d")}),
        ("Headline", 12, 17, {"textColor": accent}),
        ("Contact", 8.5, 13, {"textColor": colors.HexColor("#526259")}),
        ("Section", 9, 13, {"fontName": "Helvetica-Bold", "textColor": accent, "spaceBefore": 12, "spaceAfter": 6, "keepWithNext": True}),
        ("Body", 9.6, 14, {"spaceAfter": 5}),
        ("Role", 10.5, 15, {"fontName": "Helvetica-Bold", "spaceBefore": 6, "keepWithNext": True}),
        ("Scope", 8.6, 12, {"textColor": colors.HexColor("#526259"), "spaceAfter": 5, "keepWithNext": True}),
        ("BulletItem", 9.6, 14, {"leftIndent": 11, "firstLineIndent": -8, "spaceAfter": 5}),
    ]:
        styles.add(ParagraphStyle(name=name, fontSize=size, leading=leading, fontName="Helvetica", alignment=TA_LEFT, **extra)) if "fontName" not in extra else styles.add(ParagraphStyle(name=name, fontSize=size, leading=leading, alignment=TA_LEFT, **extra))
    story = []
    def p(text, style="Body"):
        return Paragraph(text, styles[style])
    def add(text, style="Body"):
        story.append(p(text, style))
    def section(title):
        add(escape(title.upper()), "Section")
    def role(entry):
        add(escape(entry["title"]), "Role")
        add(escape(f'{entry["company"]} | {date(entry["start"])} - {date(entry["end"])}'), "Scope")
        for text in entry["bullets"]:
            add("&#8226; " + escape(text), "BulletItem")
    add(escape(profile["name"]), "Name")
    add(escape(profile["headline"]), "Headline")
    add('Fairfax, VA | <a href="mailto:leducse@gmail.com">leducse@gmail.com</a> | <a href="https://decision-layer.com">decision-layer.com</a>', "Contact")
    add('<a href="https://www.linkedin.com/in/scott-leduc">linkedin.com/in/scott-leduc</a> | <a href="https://github.com/leducse">github.com/leducse</a>', "Contact")
    section("Profile")
    add(escape(profile["summary"]))
    section("Core expertise")
    for item in profile["skills"]:
        add(f'<b>{escape(item["name"])}:</b> {escape(item["items"])}')
    section("Professional experience")
    role(profile["roles"][0])
    story.append(PageBreak())
    section("Professional experience, continued")
    for item in profile["roles"][1:]:
        role(item)
    section("Selected independent projects")
    for item in profile["projects"]:
        parts = [p(escape(item["name"]), "Role"), p(escape(item["scope"]), "Scope")]
        parts += [p("&#8226; " + escape(text), "BulletItem") for text in item["bullets"]]
        story.append(KeepTogether(parts))
    section("Education & certifications")
    for entry in profile["education"]:
        degree = entry["studyType"] + (", " + entry["area"] if entry.get("area") else "")
        add(f'<b>{escape(degree)}</b> | {escape(entry["institution"])}, {escape(entry["endDate"])}')
    add(escape(" | ".join(profile["certifications"])), "Scope")
    story.append(Spacer(1, 7))
    add('Project details: <a href="https://decision-layer.com/portfolio">decision-layer.com/portfolio</a>', "Contact")
    def footer(canvas, doc):
        canvas.saveState()
        canvas.setStrokeColor(colors.HexColor("#d5ded6"))
        canvas.line(.6*inch, .47*inch, 7.9*inch, .47*inch)
        canvas.setFont("Helvetica", 8)
        canvas.setFillColor(colors.HexColor("#667168"))
        canvas.drawString(.6*inch, .30*inch, "Scott LeDuc | Data science & AI leadership")
        canvas.drawRightString(7.9*inch, .30*inch, str(doc.page))
        canvas.restoreState()
    doc = SimpleDocTemplate(str(stem.with_suffix(".pdf")), pagesize=letter, rightMargin=.6*inch, leftMargin=.6*inch, topMargin=.5*inch, bottomMargin=.65*inch, title="Scott LeDuc | Data science & AI leadership", author="Scott LeDuc")
    doc.build(story, onFirstPage=footer, onLaterPages=footer)
    lines = [f'# {profile["name"]}', "", f'**{profile["headline"]}**', "", 'Fairfax, VA | leducse@gmail.com | https://decision-layer.com', 'https://www.linkedin.com/in/scott-leduc | https://github.com/leducse', "", "## Profile", "", profile["summary"], "", "## Core expertise", ""]
    lines += [f'**{x["name"]}:** {x["items"]}\n' for x in profile["skills"]]
    lines += ["## Professional experience", ""]
    for x in profile["roles"]:
        lines += [f'### {x["title"]}', f'**{x["company"]}** | {date(x["start"])} - {date(x["end"])}', ""]
        lines += [f'- {b}' for b in x["bullets"]] + [""]
    lines += ["## Selected independent projects", ""]
    for x in profile["projects"]:
        lines += [f'### {x["name"]}', x["scope"], ""] + [f'- {b}' for b in x["bullets"]] + [""]
    lines += ["## Education", ""]
    for x in profile["education"]:
        lines += [f'**{x["studyType"]}{", " + x["area"] if x.get("area") else ""}** | {x["institution"]}, {x["endDate"]}']
    lines += ["", "## Certifications", ""] + [f'- {x}' for x in profile["certifications"]]
    stem.with_suffix(".md").write_text("\n".join(lines) + "\n")
    print(f"Built {stem.with_suffix('.pdf')} and Markdown")

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--output-dir", type=Path, default=ROOT / "public")
    build(parser.parse_args().output_dir)
