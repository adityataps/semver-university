# ============================================================
# SemVer University — shared video theme.
# Navy/gold, after hours. The Office of Version Integrity
# recommends restraint; the exhibits are the exception.
# No LaTeX: every teaching object here is Text, not MathTex —
# version numbers are typography, not equations.
# ============================================================

from manim import *

# Palette — the site's navy and gold, darkened for screen.
BG = "#10162e"        # deep navy, lights out
NAVY = "#1c2554"      # site navy
NAVY2 = "#2a3670"     # site navy-2
GOLD = "#c9a227"      # site gold-2
GOLD_SOFT = "#f3e9c9" # site gold-soft
STEEL = "#8ea2d6"     # readable secondary on navy
WHITE = "#f5f6fa"
DANGER = "#c25e54"
OK = "#7fae6a"
MONO = "Menlo"


def mono(text, size=30, color=WHITE, weight=NORMAL):
    return Text(text, font_size=size, color=color, weight=weight, font=MONO)


def set_bg(scene):
    scene.camera.background_color = BG


def fade_all(scene, run_time=0.5):
    scene.play(FadeOut(Group(*scene.mobjects)), run_time=run_time)


def plaque(title, sub=None, width=7.2, height=2.0, title_size=34):
    """A gold-framed museum plaque. The recurring set-piece of Lesson 4,
    and the only furniture any exhibit is allowed."""
    frame = RoundedRectangle(
        corner_radius=0.12, width=width, height=height,
        stroke_color=GOLD, stroke_width=3,
        fill_color=NAVY, fill_opacity=0.55,
    )
    t = mono(title, title_size, GOLD_SOFT, BOLD)
    parts = [frame, t]
    if sub:
        s = mono(sub, 22, STEEL)
        parts = [frame, VGroup(t, s).arrange(DOWN, buff=0.3)]
    inner = parts[1]
    return VGroup(frame, inner)


def svu_seal(radius=1.3):
    """The seal, stylized for screen: two rings, SVU at center,
    institutional lettering above and below. Upright, as policy requires."""
    outer = Circle(radius=radius, stroke_color=GOLD, stroke_width=3)
    inner = Circle(radius=radius * 0.8, stroke_color=GOLD, stroke_width=1.5)
    center = mono("SVU", int(radius * 30), GOLD_SOFT, BOLD)
    top = mono("SEAL OF ISSUE", max(12, int(radius * 9)), STEEL)
    bottom = mono("EST. 1.0.0", max(12, int(radius * 9)), STEEL)
    top.next_to(center, UP, buff=radius * 0.28)
    bottom.next_to(center, DOWN, buff=radius * 0.28)
    return VGroup(outer, inner, top, center, bottom)


def end_card(lesson_label):
    """Standard outro: seal, university name, lesson line."""
    seal = svu_seal(1.25)
    uni = mono("SemVer University", 40, GOLD_SOFT, BOLD)
    sub = mono(lesson_label + "  ·  est. 1.0.0", 22, STEEL)
    return VGroup(seal, uni, sub).arrange(DOWN, buff=0.55)


def title_card():
    """Standard intro: seal, university name, office line. Fades in, holds,
    fades out — the only advertising this institution runs."""
    seal = svu_seal(0.95)
    uni = mono("SemVer University", 36, GOLD_SOFT, BOLD)
    sub = mono("Office of Version Integrity · est. 1.0.0", 20, STEEL)
    return VGroup(seal, uni, sub).arrange(DOWN, buff=0.45)


def consumer(x=0, scale=1.0):
    """A confused consumer: stick figure with a laptop. The only recurring
    character, and the only one who pays for our decisions."""
    head = Circle(radius=0.22, stroke_color=STEEL, stroke_width=2.5)
    body = Line(DOWN * 0.22, DOWN * 1.0, stroke_color=STEEL, stroke_width=2.5)
    arm_l = Line(ORIGIN + DOWN * 0.45, LEFT * 0.5 + DOWN * 0.75, stroke_color=STEEL, stroke_width=2.5)
    arm_r = Line(ORIGIN + DOWN * 0.45, RIGHT * 0.45 + DOWN * 0.55, stroke_color=STEEL, stroke_width=2.5)
    leg_l = Line(DOWN * 1.0, LEFT * 0.4 + DOWN * 1.7, stroke_color=STEEL, stroke_width=2.5)
    leg_r = Line(DOWN * 1.0, RIGHT * 0.4 + DOWN * 1.7, stroke_color=STEEL, stroke_width=2.5)
    laptop = VGroup(
        RoundedRectangle(corner_radius=0.04, width=0.55, height=0.36,
                         stroke_color=GOLD, stroke_width=2, fill_color=NAVY, fill_opacity=0.9),
    )
    laptop.next_to(arm_r.get_end(), RIGHT, buff=0.05)
    fig = VGroup(head, body, arm_l, arm_r, leg_l, leg_r)
    grp = VGroup(fig, laptop)
    grp.scale(scale)
    grp.shift(RIGHT * x)
    return grp


def gavel():
    """A gavel. One strike is all the judiciary this production can afford."""
    head = RoundedRectangle(corner_radius=0.08, width=0.9, height=0.42,
                           stroke_color=GOLD_SOFT, stroke_width=2.5,
                           fill_color=NAVY2, fill_opacity=1)
    handle = Line(ORIGIN, RIGHT * 1.0, stroke_color=GOLD_SOFT, stroke_width=4)
    handle.next_to(head, RIGHT, buff=0)
    return VGroup(head, handle)