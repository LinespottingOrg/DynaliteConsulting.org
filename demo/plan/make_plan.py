# Exempelvilla Klippudden — entréplan, A3, 1:100.
# Symbols and sheet follow Swedish building-drawing practice (Bygghandlingar 90):
# millimetres, room area with a decimal comma, filled cut walls, door swings, ISO text.
import html
from pathlib import Path

OUT = Path(__file__).resolve().parent
SHEET = OUT / "2026-12-12 - Dynalite Consulting - Planritning entreplan.svg"
PLAN = OUT / "2026-12-12 - Dynalite Consulting - Planritning entreplan plan.svg"

OX, OY = 96.0, 44.0  # paper mm of building (0, 0)


def X(mm):
    return OX + mm / 100.0


def Y(mm):
    return OY + mm / 100.0


def area(rects):
    return sum((x2 - x1) * (y2 - y1) for x1, y1, x2, y2 in rects) / 1_000_000


def fmt_area(m2):
    return f"{m2:.1f}".replace(".", ",")


def esc(s):
    return html.escape(str(s), quote=True)


class D:
    def __init__(self):
        self.p = []

    def add(self, s):
        self.p.append(s)

    def rect_r(self, x1, y1, x2, y2, **kw):
        self.rect(X(x1), Y(y1), X(x2) - X(x1), Y(y2) - Y(y1), **kw)

    def rect(self, x, y, w, h, fill="none", stroke="none", sw=0.25):
        self.add(
            f'<rect x="{x:.3f}" y="{y:.3f}" width="{w:.3f}" height="{h:.3f}" '
            f'fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
        )

    def line_r(self, x1, y1, x2, y2, stroke="#111", sw=0.25):
        self.line(X(x1), Y(y1), X(x2), Y(y2), stroke, sw)

    def line(self, x1, y1, x2, y2, stroke="#111", sw=0.25):
        self.add(
            f'<line x1="{x1:.3f}" y1="{y1:.3f}" x2="{x2:.3f}" y2="{y2:.3f}" '
            f'stroke="{stroke}" stroke-width="{sw}"/>'
        )

    def text(self, x, y, s, size=2.5, anchor="middle", fill="#111", rot=None):
        tr = f' transform="rotate({rot:.2f} {x:.3f} {y:.3f})"' if rot is not None else ""
        self.add(
            f'<text x="{x:.3f}" y="{y:.3f}" font-size="{size}" text-anchor="{anchor}" '
            f'fill="{fill}"{tr}>{esc(s)}</text>'
        )

    def text_r(self, rx, ry, s, **kw):
        self.text(X(rx), Y(ry), s, **kw)

    def door(self, hinge, closed, opened):
        hx, hy = X(hinge[0]), Y(hinge[1])
        cx, cy = X(closed[0]), Y(closed[1])
        ox, oy = X(opened[0]), Y(opened[1])
        r = ((cx - hx) ** 2 + (cy - hy) ** 2) ** 0.5
        cross = (cx - hx) * (oy - hy) - (cy - hy) * (ox - hx)
        sweep = 0 if cross > 0 else 1
        self.add(
            f'<path d="M {cx:.3f} {cy:.3f} A {r:.3f} {r:.3f} 0 0 {sweep} {ox:.3f} {oy:.3f}" '
            f'fill="none" stroke="#111" stroke-width="0.22"/>'
        )
        self.line(hx, hy, ox, oy, "#111", 0.28)

    def window(self, x1, y1, x2, y2, along):
        if along == "h":
            mid = (y1 + y2) / 2
            self.line_r(x1, mid - 60, x2, mid - 60, "#111", 0.18)
            self.line_r(x1, mid + 60, x2, mid + 60, "#111", 0.18)
        else:
            mid = (x1 + x2) / 2
            self.line_r(mid - 60, y1, mid - 60, y2, "#111", 0.18)
            self.line_r(mid + 60, y1, mid + 60, y2, "#111", 0.18)

    def tick(self, x, y):
        s = 0.85
        self.line(x - s, y + s, x + s, y - s, "#111", 0.22)

    def dim_h(self, x1, x2, y, ext_y, text, text_above=True):
        self.line(x1, ext_y, x1, y, "#111", 0.15)
        self.line(x2, ext_y, x2, y, "#111", 0.15)
        self.line(x1, y, x2, y, "#111", 0.22)
        self.tick(x1, y)
        self.tick(x2, y)
        ty = y - 1.15 if text_above else y + 2.35
        self.text((x1 + x2) / 2, ty, text, 2.15)

    def dim_v(self, y1, y2, x, ext_x, text):
        self.line(ext_x, y1, x, y1, "#111", 0.15)
        self.line(ext_x, y2, x, y2, "#111", 0.15)
        self.line(x, y1, x, y2, "#111", 0.22)
        self.tick(x, y1)
        self.tick(x, y2)
        self.text(x + 2.4, (y1 + y2) / 2, text, 2.15, rot=-90)


def build():
    d = D()
    # Shells, then voids. Cut walls stay black.
    d.rect_r(-6200, 0, 0, 6600, fill="#1a1a1a")
    d.rect_r(0, 0, 16800, 10800, fill="#1a1a1a")

    rooms = {
        "ENTRÉ": [(400, 400, 4200, 1900), (400, 1900, 2500, 3600)],
        "TEKNIK": [(2600, 2000, 4200, 3600)],
        "HALL": [(4300, 400, 5500, 3600), (5500, 2200, 7300, 3600)],
        "WC": [(5600, 400, 7300, 2100)],
        "SOVRUM": [(400, 3700, 4200, 7500), (2500, 7500, 4200, 10400)],
        "BADRUM": [(400, 7600, 2400, 10400)],
        "GÄSTRUM": [(4300, 3700, 7300, 10400)],
        "MATSAL": [(7400, 400, 12000, 3600)],
        "VARDAGSRUM": [(7400, 3700, 12000, 10400)],
        "ARBETSRUM": [(12100, 400, 16400, 3600)],
        "TVÄTT": [(12100, 3700, 14200, 5600)],
        "KÖK": [(14300, 3700, 16400, 10400), (12100, 5700, 14300, 10400)],
        "GARAGE": [(-5800, 400, 0, 6200)],
    }
    for rects in rooms.values():
        for r in rects:
            d.rect_r(*r, fill="#fff")

    punches = [
        (1000, -30, 2000, 420),          # D1
        (-20, 1600, 420, 2600),           # D2
        (4180, 800, 4320, 1700),          # D3
        (900, 3580, 1800, 3720),          # D4
        (2480, 2300, 2620, 3100),         # D5
        (5900, 2080, 6700, 2220),         # D6
        (7280, 2400, 7420, 3300),         # D7
        (5600, 3580, 6500, 3720),         # D8
        (800, 7480, 1700, 7620),          # D9
        (11980, 1400, 12120, 2300),       # D10
        (11980, 7800, 12120, 8700),       # D11
        (15000, 3580, 15900, 3720),       # D12
        (14180, 4000, 14320, 4900),       # D13
        (8600, 10380, 10100, 10820),      # D14
        (14500, 10380, 16000, 10820),     # D15
        (8600, 3580, 11000, 3720),        # opening
        (-4150, -30, -1650, 420),         # garage door
        # windows
        (-30, 8200, 420, 9400),
        (2800, 10380, 4000, 10820),
        (4800, 10380, 6600, 10820),
        (7600, 10380, 8400, 10820),
        (10400, 10380, 11800, 10820),
        (12500, 10380, 14200, 10820),
        (16380, 8000, 16820, 9800),
        (16380, 800, 16820, 2300),
        (12800, -30, 14800, 420),
        (8200, -30, 11000, 420),
        (4500, -30, 5300, 420),
        (6000, -30, 6600, 420),
        (2500, -30, 3500, 420),
        (-6220, 2800, -5780, 4000),
    ]
    for p in punches:
        d.rect_r(*p, fill="#fff")

    # Glass lines. Outer walls are 400 thick; garage west wall is 400.
    windows = [
        ("v", 0, 400, 8200, 9400),
        ("h", 2800, 4000, 10400, 10800),
        ("h", 4800, 6600, 10400, 10800),
        ("h", 7600, 8400, 10400, 10800),
        ("h", 10400, 11800, 10400, 10800),
        ("h", 12500, 14200, 10400, 10800),
        ("v", 16400, 16800, 8000, 9800),
        ("v", 16400, 16800, 800, 2300),
        ("h", 12800, 14800, 0, 400),
        ("h", 8200, 11000, 0, 400),
        ("h", 4500, 5300, 0, 400),
        ("h", 6000, 6600, 0, 400),
        ("h", 2500, 3500, 0, 400),
        ("v", -6200, -5800, 2800, 4000),
    ]
    for w in windows:
        d.window(w[1], w[2], w[3], w[4], w[0]) if False else None
    for along, a, b, c, e in windows:
        if along == "h":
            d.window(a, c, b, e, "h")
        else:
            d.window(a, c, b, e, "v")

    # Garage door leaf.
    d.line_r(-4150, 200, -1650, 200, "#111", 0.22)
    d.line_r(-4150, 0, -1650, 400, "#111", 0.18)

    doors = [
        ((2000, 400), (1000, 400), (2000, 1400)),
        ((400, 1600), (400, 2600), (1400, 1600)),
        ((4300, 800), (4300, 1700), (5200, 800)),
        ((900, 3700), (1800, 3700), (900, 4600)),
        ((2600, 2300), (2600, 3100), (3400, 2300)),
        ((5900, 2100), (6700, 2100), (5900, 1300)),
        ((7400, 2400), (7400, 3300), (8300, 2400)),
        ((5600, 3700), (6500, 3700), (5600, 4600)),
        ((1700, 7500), (800, 7500), (1700, 6600)),
        ((12100, 1400), (12100, 2300), (13000, 1400)),
        ((12100, 7800), (12100, 8700), (13000, 7800)),
        ((15000, 3700), (15900, 3700), (15000, 4600)),
        ((14300, 4000), (14300, 4900), (15200, 4000)),
        ((8600, 10400), (9350, 10400), (8600, 9650)),
        ((10100, 10400), (9350, 10400), (10100, 9650)),
        ((14500, 10400), (15250, 10400), (14500, 9650)),
        ((16000, 10400), (15250, 10400), (16000, 9650)),
    ]
    for hinge, closed, opened in doors:
        d.door(hinge, closed, opened)

    # Light fittings only, so the plan still reads as architecture.
    furn = "#9a9a9a"
    d.line_r(15800, 6200, 15800, 10400, furn, 0.18)
    d.line_r(16400, 9800, 12800, 9800, furn, 0.18)
    d.rect_r(15800, 8600, 16400, 9200, fill="none", stroke=furn, sw=0.18)
    d.line_r(500, 8600, 1400, 8600, furn, 0.18)
    d.line_r(1400, 8600, 1400, 9500, furn, 0.18)
    d.line_r(1400, 9500, 500, 9500, furn, 0.18)
    d.line_r(500, 9500, 500, 8600, furn, 0.18)
    d.rect_r(600, 9800, 1100, 10300, fill="none", stroke=furn, sw=0.18)
    d.rect_r(2800, 2140, 3800, 2480, fill="none", stroke="#111", sw=0.22)
    d.text_r(3300, 2360, "EL", size=2.0)

    labels = [
        ("ENTRÉ", (3300, 1150), 3.1),
        ("TEKNIK", (3400, 3000), 2.5),
        ("HALL", (4700, 2100), 2.6),
        ("WC", (6450, 1150), 2.8),
        ("SOVRUM", (1800, 5200), 3.1),
        ("BADRUM", (1400, 9000), 2.5),
        ("GÄSTRUM", (5800, 6800), 3.0),
        ("MATSAL", (9700, 1900), 3.1),
        ("VARDAGSRUM", (9700, 7200), 3.1),
        ("ARBETSRUM", (14250, 1900), 3.0),
        ("TVÄTT", (13150, 4650), 2.5),
        ("KÖK", (15000, 7800), 3.2),
        ("GARAGE", (-2900, 3400), 3.2),
    ]
    areas = {}
    for name, rects in rooms.items():
        areas[name] = area(rects)
        m2 = areas[name]
        pos = next(p for n, p, _ in labels if n == name)
        size = next(s for n, _, s in labels if n == name)
        d.text_r(pos[0], pos[1], name, size=size)
        d.text_r(pos[0], pos[1] + 380, fmt_area(m2) + " m²", size=2.15, fill="#333")

    # Level marks.
    for rx, ry in ((1100, 3000), (1800, 11800)):
        cx, cy = X(rx), Y(ry)
        d.line(cx - 1.5, cy, cx + 1.5, cy, "#111", 0.2)
        d.line(cx, cy - 1.5, cx, cy + 1.5, "#111", 0.2)
        d.text(cx + 2.2, cy + 0.7, "+0.000", 2.0, anchor="start")

    # Terrace and pool. Pool is drawn after the deck lines.
    d.rect_r(0, 10800, 16800, 14000, fill="none", stroke="#111", sw=0.28)
    for yy in range(11200, 14000, 400):
        d.line_r(0, yy, 16800, yy, "#d5d5d5", 0.12)
    d.rect_r(9800, 11600, 15400, 13400, fill="#fff", stroke="#111", sw=0.28)
    d.rect_r(10000, 11800, 15200, 13200, fill="none", stroke="#111", sw=0.15)
    for yy in (12200, 12500, 12800):
        d.line_r(10400, yy, 14800, yy, "#9ec3d6", 0.16)
    d.text_r(12600, 12450, "POOL", size=2.8)
    d.text_r(12600, 12800, "10,1 m²", size=2.0, fill="#333")
    d.text_r(5200, 12700, "ALTAN", size=3.0)

    # Window and door marks, kept short so they survive a video frame.
    marks = [
        (1500, 700, "D1"),
        (700, 2000, "D2"),
        (4700, 1100, "D3"),
        (1400, 4100, "D4"),
        (3000, 2500, "D5"),
        (6300, 1950, "D6"),
        (8000, 2700, "D7"),
        (6000, 4200, "D8"),
        (1300, 7100, "D9"),
        (12600, 1700, "D10"),
        (12600, 8100, "D11"),
        (15400, 4200, "D12"),
        (14700, 4400, "D13"),
        (9350, 10000, "D14"),
        (15250, 10000, "D15"),
        (9800, 3400, "Ö"),
        (-2900, 700, "GP"),
        (700, 8600, "F1"),
        (3400, 10100, "F2"),
        (5700, 10100, "F3"),
        (8000, 10100, "F4"),
        (11100, 10100, "F5"),
        (13300, 10100, "F6"),
        (16000, 8900, "F7"),
        (16000, 1500, "F8"),
        (13800, 700, "F9"),
        (9600, 700, "F10"),
        (4900, 700, "F11"),
        (6300, 700, "F12"),
        (3000, 700, "F13"),
        (-5400, 3400, "F14"),
    ]
    for rx, ry, name in marks:
        d.text_r(rx, ry, name, size=1.7, fill="#444")

    indoor = sum(v for k, v in areas.items() if k != "GARAGE")
    return d, areas, indoor


def dimensions(d):
    # Clear room widths along the north facade, plus the overall outside measure.
    ext = Y(0)
    chain = Y(0) - 9
    overall = Y(0) - 16
    pairs = [
        (-5800, 0, "5800"),
        (400, 4200, "3800"),
        (4300, 7300, "3000"),
        (7400, 12000, "4600"),
        (12100, 16400, "4300"),
    ]
    for a, b, t in pairs:
        d.dim_h(X(a), X(b), chain, ext, t, text_above=True)
    d.dim_h(X(-6200), X(16800), overall, ext, "23000", text_above=True)

    # East side: storey heights and the terrace.
    ext_x = X(16800)
    inner_x = X(16800) + 10
    out_x = X(16800) + 18
    d.dim_v(Y(400), Y(3600), inner_x, ext_x, "3200")
    d.dim_v(Y(3700), Y(10400), inner_x, ext_x, "6700")
    d.dim_v(Y(0), Y(10800), out_x, ext_x, "10800")
    d.dim_v(Y(10800), Y(14000), inner_x, X(16800), "3200")

    # Garage depth, on the west.
    d.dim_v(Y(400), Y(6200), X(-6200) - 10, X(-6200), "5800")
    d.dim_v(Y(0), Y(6600), X(-6200) - 18, X(-6200), "6600")


def sheet_chrome(d, indoor):
    d.rect(8, 8, 404, 281, fill="none", stroke="#111", sw=0.45)
    d.rect(10, 10, 400, 277, fill="none", stroke="#111", sw=0.15)

    # North arrow.
    nx, ny = 392, 28
    d.line(nx, ny + 8, nx, ny - 6, "#111", 0.35)
    d.add(
        f'<polygon points="{nx:.2f},{ny-8:.2f} {nx-1.6:.2f},{ny-4:.2f} {nx+1.6:.2f},{ny-4:.2f}" fill="#111"/>'
    )
    d.text(nx, ny - 10.5, "N", 3.2)

    # Scale bar, 5 m at 1:100 = 50 mm.
    sx, sy = 22, 262
    d.line(sx, sy, sx + 50, sy, "#111", 0.3)
    for i in range(6):
        d.line(sx + i * 10, sy - 1.2, sx + i * 10, sy + 1.2, "#111", 0.22)
        d.text(sx + i * 10, sy + 3.6, str(i), 1.8)
    d.text(sx + 25, sy - 2.2, "m", 1.8)
    d.text(sx + 25, sy + 6.2, "Skala 1:100", 2.0)

    # Title block.
    x, y, w, h = 248, 198, 158, 86
    d.rect(x, y, w, h, fill="#fff", stroke="#111", sw=0.4)
    rows = [8, 18, 29, 40, 51, 62, 73]
    for ry in rows:
        d.line(x, y + ry, x + w, y + ry, "#111", 0.12)
    d.line(x + 36, y + 18, x + 36, y + h, "#111", 0.12)
    d.text(x + w / 2, y + 5.4, "DYNALITE CONSULTING", 2.6)
    d.text(x + w / 2, y + 14.2, "EXEMPELVILLA KLIPPUDDEN", 2.8)
    fields = [
        (0, "Ritning", "Planritning, entréplan"),
        (1, "Ritningsnr", "A-40-1-001"),
        (2, "Skala", "1:100"),
        (3, "Format", "A3"),
        (4, "Datum", "2026-12-12"),
        (5, "Status", "EXEMPEL"),
    ]
    for i, (_, k, v) in enumerate(fields):
        yy = y + 18 + i * 11
        d.text(x + 2, yy + 6.4, k, 2.0, anchor="start", fill="#333")
        d.text(x + 39, yy + 6.6, v, 2.6, anchor="start")

    d.text(20, 196, "Invändig rumsarea " + fmt_area(indoor) + " m² exkl. garage.", 2.2, anchor="start")
    d.text(20, 200.2, "Yttervägg 400. Innervägg 100. Mått i millimeter, färdig yta.", 2.2, anchor="start")
    d.text(20, 204.4, "FG entréplan +0.000. Rumshöjd 2700 där annat ej anges.", 2.2, anchor="start")
    d.text(20, 208.6, "D dörr, F fönster, Ö öppning, GP takskjutport, EL elskåp.", 2.2, anchor="start")
    d.text(20, 214.2, "Exempelritning för demonstration. Inte en bygglovshandling.", 2.2, anchor="start")

    # Door schedule.
    d.text(20, 222, "Dörrar", 2.4, anchor="start")
    schedule = [
        "D1 ytterdörr 10×21",
        "D2 passage garage 10×21",
        "D3 entré–hall 9×21",
        "D4 entré–sovrum 9×21",
        "D5 entré–teknik 8×21",
        "D6 hall–wc 8×21",
        "D7 hall–matsal 9×21",
        "D8 hall–gästrum 9×21",
        "D9 sovrum–badrum 9×21",
        "D10 matsal–arbetsrum 9×21",
        "D11 vardagsrum–kök 9×21",
        "D12 arbetsrum–kök 9×21",
        "D13 kök–tvätt 9×21",
        "D14 altandörr vardagsrum 15×21",
        "D15 altandörr kök 15×21",
        "GP takskjutport 25×21",
        "Ö matsal–vardagsrum fri bredd 2400",
    ]
    col_x = [20, 92, 164]
    for i, item in enumerate(schedule):
        d.text(col_x[i // 6], 226.5 + (i % 6) * 3.6, item, 1.85, anchor="start")


def svg_doc(body, w, h, vb):
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="{vb}">\n'
        '<style>text { font-family: ISOCPEUR, Arial, sans-serif; }</style>\n'
        '<rect width="100%" height="100%" fill="#ffffff"/>\n'
        + body
        + "\n</svg>\n"
    )


def main():
    d, areas, indoor = build()
    dimensions(d)
    sheet_chrome(d, indoor)
    body = "\n".join(d.p)
    SHEET.write_text(svg_doc(body, "420mm", "297mm", "0 0 420 297"), encoding="utf-8")

    # Plan only, for the System Builder background. Same geometry, no sheet furniture.
    d2, _, _ = build()
    # Crop: garage west -6200 through terrace south 14000, with a small paper margin.
    x0, y0 = X(-7000), Y(-2500)
    x1, y1 = X(18600), Y(15200)
    # Rebuild in a viewBox that is the plan's own millimetres by translating.
    # Easiest correct crop: wrap the same paper coordinates.
    cropped = "\n".join(d2.p)
    PLAN.write_text(
        svg_doc(cropped, "1920px", "1080px", f"{x0:.2f} {y0:.2f} {x1-x0:.2f} {y1-y0:.2f}"),
        encoding="utf-8",
    )
    print(f"indoor {indoor:.2f}")
    for name, m2 in areas.items():
        print(f"{name} {m2:.2f}")
    print(SHEET)
    print(PLAN)


if __name__ == "__main__":
    main()
