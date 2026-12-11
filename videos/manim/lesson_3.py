# lesson_3.py — "The Number Line" (~110s)
# The most technical lesson: ranges, caret, tilde, 0.x, pre-releases.
# The pilot candidate — build this first if we render one video only.
from svu_theme import *

# Tick positions on the version line (hand-placed; version space is not linear).
LINE_TICKS = [
    ("1.2.3", -4.6), ("1.2.4", -3.4), ("1.2.9", -2.2), ("1.3.0", -0.6),
    ("1.9.9", 1.8), ("2.0.0", 3.4), ("2.0.1", 4.6),
]


def version_line(ticks=LINE_TICKS, width=12.0):
    line = Line(LEFT * width / 2, RIGHT * width / 2, stroke_color=STEEL, stroke_width=2)
    marks = VGroup()
    for label, x in ticks:
        tick = Line(DOWN * 0.14, UP * 0.14, stroke_color=STEEL, stroke_width=2).shift(RIGHT * x)
        lab = mono(label, 17, WHITE).next_to(tick, DOWN, buff=0.18)
        marks.add(tick, lab)
    return VGroup(line, marks)


def tick_at(group, label):
    """Return the tick mobject for a version label."""
    marks = group[1]
    for i, child in enumerate(marks):
        if i % 2 == 1 and child.text == label:
            return marks[i - 1]
    raise ValueError(label)


def label_at(group, label):
    """Return the label mobject for a version label."""
    marks = group[1]
    for i, child in enumerate(marks):
        if i % 2 == 1 and child.text == label:
            return child
    raise ValueError(label)


def range_span(x1, x2, color=GOLD, height=0.6):
    span = Rectangle(width=x2 - x1, height=height, stroke_color=color, stroke_width=2,
                     fill_color=color, fill_opacity=0.16)
    span.shift(RIGHT * (x1 + x2) / 2)
    caps = VGroup(
        Line(DOWN * height / 2, UP * height / 2, stroke_color=color, stroke_width=3).shift(RIGHT * x1),
        DashedLine(DOWN * height / 2, UP * height / 2, stroke_color=color, stroke_width=3,
                   dash_length=0.08).shift(RIGHT * x2),
    )
    return VGroup(span, caps)


class L3S0_Title(Scene):
    def construct(self):
        set_bg(self)
        card = title_card()
        self.play(FadeIn(card, lag_ratio=0.3), run_time=1.2)
        self.wait(0.9)
        fade_all(self, run_time=0.8)


class L3S1_Line(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("Version space is not a number line. It is worse: it is a promise line.", duration=4)

        title = mono("The Number Line", 44, GOLD_SOFT, BOLD)
        title.move_to(UP * 2.4)
        line = version_line()
        line.move_to(DOWN * 0.4)

        self.play(Write(title), run_time=1.0)
        self.play(Create(line[0]), run_time=1.2)
        self.play(LaggedStart(*[FadeIn(m) for m in line[1]], lag_ratio=0.12), run_time=1.5)

        note = mono("every point is a published contract", 20, STEEL)
        note.next_to(line, DOWN, buff=0.9)
        self.play(FadeIn(note), run_time=0.8)
        self.wait(1.5)
        fade_all(self)


class L3S2_Caret(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("The caret: from this version up to, but never including, the next major.", duration=4)

        formula = mono("^1.2.3   :=   >=1.2.3  <2.0.0", 30, GOLD_SOFT)
        formula.move_to(UP * 2.4)
        line = version_line()
        line.move_to(DOWN * 0.6)
        self.add(line)
        self.play(Write(formula), run_time=1.2)

        span = range_span(-4.6, 3.4)
        span.shift(DOWN * 0.15)
        self.play(Create(span[1]), GrowFromCenter(span[0]), run_time=1.4)

        inside = [tick_at(line, l) for l in ("1.2.3", "1.2.4", "1.2.9", "1.3.0", "1.9.9")]
        outside = [tick_at(line, l) for l in ("2.0.0", "2.0.1")]
        self.add_subcaption("1.9.9 qualifies. 2.0.0 does not. The wall is the major.", duration=3)
        self.play(*[t.animate.set_color(GOLD) for t in inside], run_time=0.9)
        self.play(*[t.animate.set_color(DANGER) for t in outside], Indicate(outside[0]), run_time=0.9)

        wall = mono("<2.0.0 — exclusive", 22, DANGER)
        wall.next_to(tick_at(line, "2.0.0"), UP, buff=1.15)
        wall.shift(LEFT * (wall.width / 2 - 0.1))
        self.play(Write(wall), run_time=0.9)
        self.wait(1.5)
        fade_all(self)


class L3S3_Tilde(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("The tilde: patch-level freedom only. The minor stays a wall.", duration=4)

        formula = mono("~1.2.3   :=   >=1.2.3  <1.3.0", 30, GOLD_SOFT)
        formula.move_to(UP * 2.4)
        line = version_line()
        line.move_to(DOWN * 0.6)
        self.add(line)
        self.play(Write(formula), run_time=1.2)

        span = range_span(-4.6, -0.6)
        span.shift(DOWN * 0.15)
        self.play(Create(span[1]), GrowFromCenter(span[0]), run_time=1.2)
        self.play(*[t.animate.set_color(GOLD) for t in
                    [tick_at(line, l) for l in ("1.2.3", "1.2.4", "1.2.9")]], run_time=0.8)

        minor_tick = tick_at(line, "1.3.0")
        self.add_subcaption("1.3.0 dims dramatically. It was never in scope.", duration=3)
        self.play(minor_tick.animate.set_color("#3a4260").set_opacity(0.4),
                  label_at(line, "1.3.0").animate.set_color("#3a4260"), run_time=1.5)
        self.wait(1.5)
        fade_all(self)


class L3S4_ZeroX(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("In 0.x, the minor IS the major. 0.2.3 allows up to 0.3.0 — not 1.0.0.", duration=4)
        self.add_subcaption("And 0.0.3 allows only up to 0.0.4. Zero-point-zero is a gimlet eye.", duration=3)

        ticks = [("0.0.3", -5.0), ("0.0.4", -3.8), ("0.2.3", -0.8), ("0.3.0", 1.4), ("1.0.0", 4.4)]
        line = version_line(ticks)
        line.move_to(DOWN * 0.6)
        self.add(line)

        span_a = range_span(-0.8, 1.4)
        span_a.shift(DOWN * 0.15)
        formula_a = mono("^0.2.3  →  <0.3.0", 26, GOLD_SOFT)
        formula_a.move_to(UP * 2.2 + RIGHT * 2.2)
        self.play(Write(formula_a), Create(span_a[1]), GrowFromCenter(span_a[0]), run_time=1.4)

        span_b = range_span(-5.0, -3.8, color=STEEL)
        span_b.shift(UP * 0.75)
        formula_b = mono("^0.0.3  →  <0.0.4", 26, STEEL)
        formula_b.move_to(UP * 2.2 + LEFT * 2.6)
        self.play(Write(formula_b), Create(span_b[1]), GrowFromCenter(span_b[0]), run_time=1.2)

        note = mono("0.x: the minor is the major. read the changelog like it's billed hourly", 17, GOLD)
        note.move_to(DOWN * 2.6)
        self.play(Write(note), run_time=1.4)
        self.wait(10.1)
        fade_all(self)


class L3S5_Ladder(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("Pre-releases precede their release: alpha, beta, rc. The ladder is ordered.", duration=4)

        steps_data = [
            ("1.0.0-alpha", STEEL),
            ("1.0.0-alpha.1", STEEL),
            ("1.0.0-beta", STEEL),
            ("1.0.0-rc.1", GOLD),
            ("1.0.0", GOLD_SOFT),
        ]
        steps = VGroup()
        for label, color in steps_data:
            step = RoundedRectangle(corner_radius=0.06, width=2.6, height=0.52,
                                    stroke_color=color, stroke_width=2,
                                    fill_color=NAVY, fill_opacity=0.85)
            step.add(mono(label, 18, color if color != STEEL else WHITE, BOLD if label == "1.0.0" else NORMAL))
            steps.add(step)
        steps.arrange(DOWN, buff=0.3, aligned_edge=LEFT).move_to(LEFT * 2.4 + DOWN * 0.2)
        # stair-step arrangement
        for i, s in enumerate(steps):
            s.shift(RIGHT * 0.55 * i)

        glow = Circle(radius=0.55, stroke_color=GOLD, stroke_width=2).move_to(steps[-1])
        self.play(LaggedStart(*[FadeIn(s, shift=RIGHT * 0.3) for s in steps], lag_ratio=0.3), run_time=2.0)
        self.play(Create(glow), Indicate(steps[-1]), run_time=1.0)

        build = VGroup(
            mono("1.0.0+build.1", 20, WHITE),
            mono("= ", 20, STEEL),
            mono("1.0.0+build.4821", 20, WHITE),
        ).arrange(RIGHT, buff=0.2)
        build.move_to(RIGHT * 2.6 + UP * 2.2)
        build_note = mono("+build is ignored in precedence.\nAlways. Forever.", 16, GOLD_SOFT)
        build_note.next_to(build, DOWN, buff=0.4)
        self.add_subcaption("Build metadata is ignored in precedence. Always. Forever.", duration=3)
        self.play(Write(build[0]), Write(build[1]), Write(build[2]), run_time=1.2)
        self.play(Write(build_note), run_time=1.0)
        self.wait(1.5)
        fade_all(self)


class L3S6_Seal(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("Order is not negotiable. The line remembers every promise.", duration=3)

        card = end_card("Lesson 3 — The Number Line")
        card.move_to(UP * 0.55)
        self.play(FadeIn(card[0], scale=0.8), run_time=1.2)
        self.play(FadeIn(card[1]), FadeIn(card[2]), run_time=1.0)

        line = mono("order is not negotiable", 26, GOLD_SOFT)
        line.next_to(card, DOWN, buff=0.6)
        self.play(Write(line), run_time=1.5)
        self.wait(1.5)
        fade_all(self)