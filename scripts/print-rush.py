"""Build the two A4 demo sheets with Python 3 and reportlab, fonttools[woff], qrcode."""
import json
from io import BytesIO
from pathlib import Path

import qrcode
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from reportlab.lib.colors import HexColor, white
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont as PDFont
from reportlab.pdfgen.canvas import Canvas

ROOT = Path(__file__).resolve().parents[1]
WIDTH, HEIGHT = A4
LEFT, RIGHT = 34, WIDTH - 34
INK, BLUE, MUTED, LINE = map(HexColor, ('#101d39', '#1645cc', '#46556e', '#94a3ba'))


def register_fonts():
    variable = TTFont(ROOT / 'public/fonts/dm-sans.woff2')
    for name, weight in [('Body', 450), ('Bold', 775)]:
        font = instantiateVariableFont(variable, {'wght': weight})
        font.flavor = None
        font['name'].setName(f'DMSans-{name}', 6, 3, 1, 1033)
        raw = BytesIO()
        font.save(raw)
        raw.seek(0)
        pdfmetrics.registerFont(PDFont(name, raw))


def qr_code(pdf, url, x, y, size):
    qr = qrcode.QRCode(border=4)
    qr.add_data(url)
    matrix = qr.get_matrix()
    unit = size / len(matrix)
    shape = pdf.beginPath()
    for row, line in enumerate(matrix):
        for col, filled in enumerate(line):
            if filled:
                shape.rect(x + col * unit, y + (len(matrix)-row-1) * unit, unit, unit)
    pdf.setFillColor(INK)
    pdf.drawPath(shape, fill=1, stroke=0)
    pdf.linkURL(url, (x, y, x + size, y + size))


def wrap(text, width):
    lines = simpleSplit(text, 'Body', 10.3, width)
    if len(lines) == 2:
        # Avoid a lone word on the last line of a challenge.
        for n in range(1, 6):
            shorter = simpleSplit(text, 'Body', 10.3, width * (1 - n*.075))
            if len(shorter) > 2 or len(lines[1]) >= len(lines[0]) * .72:
                break
            lines = shorter
    return lines


def draw_sheet(pdf, sector, page):
    def label(x, y, text, size=10.5, font='Body', colour=INK, align='left'):
        pdf.setFillColor(colour)
        pdf.setFont(font, size)
        draw = {'left': pdf.drawString, 'right': pdf.drawRightString, 'centre': pdf.drawCentredString}
        draw[align](x, HEIGHT-y, text)
        return pdf.stringWidth(text, font, size)

    def rule(y, start=LEFT, end=RIGHT, colour=LINE, width=.6):
        pdf.setLineWidth(width)
        pdf.setStrokeColor(colour)
        pdf.line(start, HEIGHT-y, end, HEIGHT-y)

    url = 'https://epos.reviews/rush/?utm_source=scorecard&utm_medium=print&utm_campaign=rush#' + sector['id']
    pdf.bookmarkPage(sector['id'])
    pdf.addOutlineEntry(sector['name'], sector['id'])
    # Receipt mark from public/receipt.svg, drawn as vectors for monochrome printers.
    pdf.saveState()
    pdf.translate(LEFT-2, HEIGHT-23)
    pdf.scale(.64, -.64)
    mark = pdf.beginPath()
    mark.moveTo(3, 6)
    mark.curveTo(3, 3.8, 4.8, 2, 7, 2)
    mark.lineTo(29, 2)
    mark.curveTo(31.2, 2, 33, 3.8, 33, 6)
    for xy in [(33, 36), (25.5, 32), (18, 36), (10.5, 32), (3, 36)]:
        mark.lineTo(*xy)
    mark.close()
    pdf.setFillColor(BLUE)
    pdf.drawPath(mark, stroke=0, fill=1)
    pdf.setStrokeColor(white)
    pdf.setLineWidth(2.7)
    pdf.setLineCap(1)
    pdf.lines([(10,10,26,10), (10,16,19,16), (10,22,15,22), (19,23,21.5,25.5), (21.5,25.5,27,19.8)])
    pdf.restoreState()
    word = label(LEFT+25, 41, 'epos', 17, 'Bold')
    label(LEFT+25+word, 41, '.reviews', 17, 'Bold', BLUE)
    label(RIGHT, 40, sector['name'] + '   /   EPOS demo scorecard', 11, 'Bold', INK, 'right')

    lead = label(LEFT, 84, 'The Saturday ', 32, 'Bold')
    label(LEFT+lead, 84, 'Rush Test', 32, 'Bold', BLUE)
    label(LEFT, 105, 'Ask each supplier to run the same five tasks on the plan they quoted. Use demo data only.', 11)

    slots = (RIGHT - LEFT + 16) / 3
    for i, key in enumerate('ABC'):
        x = LEFT + slots * i
        label(x, 133, key, 12, 'Bold', BLUE)
        label(x+15, 133, 'Supplier and plan', 10, 'Body', MUTED)
        rule(155, x, x+slots-16)
    for x, code, meaning in [(LEFT, 'S', 'Shown on the quoted plan'), (LEFT+196, '+', 'Extra cost applies'), (LEFT+359, '?', 'Unproven in this demo')]:
        label(x, 180, code, 13, 'Bold', BLUE)
        label(x+15, 180, meaning, 10.5, 'Bold')

    label(LEFT, 210, 'Write S, + or ? for each supplier', 10, 'Bold', MUTED)
    centres = [RIGHT-116, RIGHT-70, RIGHT-24]
    for x, key in zip(centres, 'ABC'):
        label(x, 210, key, 11, 'Bold', BLUE, 'centre')
    rule(218, colour=INK, width=1.15)
    row = 88
    if len(sector['tasks']) != 5:
        raise ValueError('Each printed sheet needs five challenges')
    for i, task in enumerate(sector['tasks']):
        top = 218 + i*row
        label(LEFT, top+18, f'{i+1:02}', 12, 'Bold', BLUE)
        label(LEFT+24, top+18, task['title'], 12.5, 'Bold')
        y = top+33
        for field, prefix in [('action', ''), ('check', 'Check  ')]:
            x = LEFT + 24
            if prefix:
                y += 1
                x += label(x, y, prefix, 10.3, 'Bold', BLUE)
            for line in wrap(task[field], centres[0]-x-29):
                if y > top+row-6:
                    raise ValueError('Text overflows on ' + task['title'])
                label(x, y, line, 10.3)
                y += 12.8
        pdf.setLineWidth(.85)
        pdf.setStrokeColor(LINE)
        for x in centres:
            pdf.roundRect(x-13, HEIGHT-top-row/2-13, 26, 26, 4, stroke=1, fill=0)
        rule(top+row)

    label(LEFT, 681, 'Notes', 12.5, 'Bold')
    label(LEFT+45, 681, 'Record extra fees and anything you still need to see.', 10.5, 'Body', MUTED)
    for y in (702, 723, 744):
        rule(y)
    label(LEFT, 779, 'Take the test on your phone', 12, 'Bold')
    width = label(LEFT, 797, 'epos.reviews/rush/', 11, 'Bold', BLUE)
    rule(799, LEFT, LEFT+width, BLUE)
    pdf.linkURL(url, (LEFT, HEIGHT-803, LEFT+width, HEIGHT-784))
    label(RIGHT-88, 797, f"{sector['name']}   /   {page} of 2", 9.5, 'Body', MUTED, 'right')
    qr_code(pdf, url, RIGHT-71, HEIGHT-824, 76)
    pdf.showPage()


if __name__ == '__main__':
    register_fonts()
    data = json.loads((ROOT / 'scripts/rush-data.json').read_text(encoding='utf-8'))
    buffer = BytesIO()
    pdf = Canvas(buffer, pagesize=A4, invariant=1)
    pdf.setTitle('The Saturday Rush Test | EPOS demo scorecards for hospitality and retail')
    pdf.setAuthor('epos.reviews')
    for page, sector in enumerate(data, 1):
        draw_sheet(pdf, sector, page)
    pdf.save()
    (ROOT / 'public/saturday-rush.pdf').write_bytes(buffer.getvalue())
