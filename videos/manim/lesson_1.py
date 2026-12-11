# lesson_1.py — "The Day the Padding Stopped" (~90s)
# The origin story: left-pad, and why versions became promises.
from svu_theme import *


class L1S0_Title(Scene):
    def construct(self):
        set_bg(self)
        card = title_card()
        self.play(FadeIn(card, lag_ratio=0.3), run_time=1.2)
        self.wait(0.9)
        fade_all(self, run_time=0.8)


class L1S1_LeftPad(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("Every package has dependencies. Some are small. Some are load-bearing.", duration=4)

        q1 = mono('"', 46, WHITE)
        tiles = VGroup(*[
            Rectangle(width=0.17, height=0.6, stroke_width=0,
                      fill_color=GOLD, fill_opacity=0.45)
            for _ in range(6)
        ])
        tiles.arrange(RIGHT, buff=0.04)
        word = mono("Hello", 46, GOLD_SOFT)
        q2 = mono('"', 46, WHITE)
        row = VGroup(q1, tiles, word, q2).arrange(RIGHT, buff=0.1)
        row.move_to(UP * 0.6)

        brace = Brace(VGroup(*tiles), UP, buff=0.35)
        brace_text = mono("padding", 24, GOLD)
        brace_text.next_to(brace, UP, buff=0.15)

        self.play(FadeIn(row), run_time=1.5)
        self.play(GrowFromEdge(brace, DOWN), FadeIn(brace_text), run_time=1.0)

        credit = mono("left-pad@1.3.0 — 11 lines of code", 24, STEEL)
        credit.next_to(row, DOWN, buff=1.1)
        self.add_subcaption("One of them was eleven lines of code that added padding to a string.", duration=4)
        self.play(Write(credit), run_time=1.5)
        self.wait(1.5)
        fade_all(self)


class L1S2_Pyramid(Scene):
    def tile(self, label=None, color=STEEL, w=0.9, h=0.42):
        r = RoundedRectangle(corner_radius=0.05, width=w, height=h,
                             stroke_color=color, stroke_width=1.5,
                             fill_color=NAVY, fill_opacity=0.85)
        if label:
            r.add(mono(label, 13, GOLD_SOFT if color is GOLD else WHITE))
        return r

    def construct(self):
        set_bg(self)
        self.add_subcaption("One package, depended on by thousands — a pyramid held up by eleven lines.", duration=4)

        base = self.tile("left-pad@1.3.0", color=GOLD, w=2.4)
        rows = []
        for count in (3, 5, 7):
            rows.append(VGroup(*[self.tile() for _ in range(count)]).arrange(RIGHT, buff=0.12))
        pyramid = VGroup(*rows, base).arrange(DOWN, buff=0.18, aligned_edge=DOWN)
        pyramid.move_to(LEFT * 1.2)

        downloads = VGroup(
            mono("~1,500,000,000", 34, GOLD_SOFT, BOLD),
            mono("downloads / week", 22, STEEL),
        ).arrange(DOWN, buff=0.2)
        downloads.next_to(pyramid, RIGHT, buff=1.2)

        self.play(FadeIn(base), run_time=0.8)
        self.play(LaggedStart(*[FadeIn(r) for r in rows], lag_ratio=0.4), run_time=1.5)
        self.play(FadeIn(downloads, shift=LEFT * 0.3), run_time=1.0)
        self.wait(2.0)
        fade_all(self)


class L1S3_Collapse(Scene):
    def construct(self):
        set_bg(self)
        cmd = mono("$ npm unpublish left-pad", 30, DANGER)
        cmd.move_to(UP * 2.4)
        self.add_subcaption("The maintainers unpublished it. The internet, being the internet, noticed.", duration=4)
        self.play(Write(cmd), run_time=1.5)

        base = RoundedRectangle(corner_radius=0.05, width=2.4, height=0.42,
                                stroke_color=GOLD, stroke_width=1.5,
                                fill_color=NAVY, fill_opacity=0.85)
        base.add(mono("left-pad@1.3.0", 13, GOLD_SOFT))
        base.move_to(DOWN * 1.8)
        above = VGroup(*[
            RoundedRectangle(corner_radius=0.05, width=0.9, height=0.42,
                             stroke_color=STEEL, stroke_width=1.5,
                             fill_color=NAVY, fill_opacity=0.85)
            for _ in range(7)
        ]).arrange(RIGHT, buff=0.12)
        above.next_to(base, UP, buff=0.3)

        self.play(FadeIn(VGroup(base, above)), run_time=0.8)
        self.play(base.animate.set_fill(DANGER, opacity=0.9).set_stroke(DANGER), run_time=0.6)
        self.add_subcaption("One unpublish. Ten million builds. A lesson nobody asked for.", duration=4)
        self.play(base.animate.shift(DOWN * 2.5).set_fill(opacity=0), FadeOut(base), run_time=1.2)
        self.play(Wiggle(above, scale_value=1.08, run_time=0.4), run_time=1.2)

        stamp = VGroup(mono("BUILD FAILED", 52, DANGER, BOLD)).rotate(8 * DEGREES)
        stamp.move_to(UP * 0.4)
        self.play(FadeIn(stamp, scale=1.6), run_time=0.5)
        self.wait(1.2)
        fade_all(self)


class L1S4_TwoLedgers(Scene):
    def construct(self):
        set_bg(self)
        divider = DashedLine(UP * 3.2, DOWN * 3.2, stroke_color=NAVY2, stroke_width=2)
        self.add(divider)

        # Left: bookkeeping — numbers that only count.
        left_head = mono("versions as bookkeeping", 26, STEEL)
        left_head.move_to(UP * 2.4 + LEFT * 3.6)
        ticks = mono("1.0.0", 40, WHITE)
        ticks.move_to(LEFT * 3.6)
        self.add_subcaption("Versions as bookkeeping: numbers that only count.", duration=3)
        self.play(FadeIn(left_head), run_time=0.6)
        self.add(ticks)
        self.play(Transform(ticks, mono("2.1.7", 40, WHITE)), run_time=0.5)
        self.play(Transform(ticks, mono("9.9.9", 40, WHITE)), run_time=0.5)
        self.play(FadeOut(ticks), run_time=0.5)

        # Right: promises — numbers that mean something.
        right_head = mono("versions as promises", 26, GOLD)
        right_head.move_to(UP * 2.4 + RIGHT * 3.6)
        self.add_subcaption("Versions as promises: numbers that mean something.", duration=3)
        self.play(FadeIn(right_head), run_time=0.6)

        slots = VGroup()
        for label in ("MAJOR", "MINOR", "PATCH"):
            box = RoundedRectangle(corner_radius=0.08, width=1.5, height=0.7,
                                   stroke_color=GOLD, stroke_width=2,
                                   fill_color=NAVY, fill_opacity=0.6)
            box.add(mono(label, 18, GOLD_SOFT, BOLD))
            slots.add(box)
        slots.arrange(RIGHT, buff=0.25).move_to(RIGHT * 3.2 + UP * 0.6)
        self.play(LaggedStart(*[FadeIn(s, shift=UP * 0.2) for s in slots], lag_ratio=0.2), run_time=1.2)

        consumer_fig = consumer(x=3.2, scale=0.8).next_to(slots, DOWN, buff=0.9)
        arrows = VGroup(*[
            Arrow(s.get_bottom(), consumer_fig.get_top() + RIGHT * (s.get_center()[0] - consumer_fig.get_center()[0]) * 0.4,
                  stroke_color=GOLD, buff=0.15, stroke_width=2)
            for s in slots
        ])
        self.play(Create(arrows), FadeIn(consumer_fig), run_time=1.2)

        bottom = mono("left-pad had the first kind. The world needed the second.", 22, GOLD_SOFT)
        bottom.move_to(DOWN * 2.7)
        self.play(Write(bottom), run_time=1.5)
        self.wait(1.0)
        fade_all(self)


class L1S5_Seu(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("SemVer University. The promises are fake. The curriculum is not.", duration=4)

        card = end_card("Lesson 1 — The Day the Padding Stopped")
        card.move_to(ORIGIN)
        self.play(FadeIn(card[0], scale=0.8), run_time=1.2)   # seal
        self.play(FadeIn(card[1]), FadeIn(card[2]), run_time=1.0)

        tagline = mono("the promises are fake and the curriculum is not", 24, GOLD_SOFT)
        tagline.next_to(card, DOWN, buff=0.6)
        self.play(Write(tagline), run_time=1.5)
        self.wait(2.0)
        fade_all(self)