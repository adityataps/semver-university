# lesson_2.py — "The Bump Ceremony" (~100s)
# Majors break, minors extend, patches repair. Staged as liturgy.
from svu_theme import *


def mortarboard(scale=1.0):
    """A graduation cap, geometrically. The only regalia this budget allows."""
    board = Polygon(
        LEFT * 0.5, UP * 0.18, RIGHT * 0.5, UP * 0.02, RIGHT * 0.0, UP * -0.16, LEFT * -0.5, UP * 0.0,
        stroke_color=GOLD_SOFT, stroke_width=2, fill_color=NAVY2, fill_opacity=1,
    )
    button = Dot(radius=0.035, color=GOLD)
    tassel = VGroup(
        Line(button.get_center(), RIGHT * 0.55 + DOWN * 0.35, stroke_color=GOLD, stroke_width=2),
        Dot(radius=0.045, color=GOLD).shift(RIGHT * 0.55 + DOWN * 0.35),
    )
    g = VGroup(board, button, tassel)
    g.scale(scale)
    return g


def version_tag(digits="1.2.3", width=2.0):
    """A version as a character: tag box + cap."""
    box = RoundedRectangle(corner_radius=0.1, width=width, height=0.8,
                           stroke_color=GOLD, stroke_width=2.5,
                           fill_color=NAVY, fill_opacity=0.9)
    box.add(mono(digits, 34, GOLD_SOFT, BOLD))
    cap = mortarboard(0.9).next_to(box, UP, buff=0.12)
    return VGroup(box, cap)


class L2S0_Title(Scene):
    def construct(self):
        set_bg(self)
        card = title_card()
        self.play(FadeIn(card, lag_ratio=0.3), run_time=1.2)
        self.wait(0.9)
        fade_all(self, run_time=0.8)


class L2S1_Podium(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("Every release passes through the Bump Ceremony. Three numbers. Three promises.", duration=4)

        title = mono("The Bump Ceremony", 48, GOLD_SOFT, BOLD)
        title.move_to(UP * 2.2)
        sub = mono("Lesson 2 — Majors break, minors extend, patches repair", 22, STEEL)
        sub.next_to(title, DOWN, buff=0.4)

        podium = RoundedRectangle(corner_radius=0.08, width=1.6, height=1.1,
                                  stroke_color=NAVY2, stroke_width=2.5,
                                  fill_color=NAVY, fill_opacity=0.9)
        podium.move_to(DOWN * 1.2 + RIGHT * 2.2)

        hero = version_tag("1.2.3")
        hero.move_to(DOWN * 2.6 + LEFT * 3.4)

        self.play(Write(title), run_time=1.2)
        self.play(FadeIn(sub), run_time=0.6)
        self.play(FadeIn(podium, shift=UP * 0.2), run_time=0.8)
        self.play(FadeIn(hero), run_time=0.6)
        self.play(hero.animate.shift(RIGHT * 5.2 + UP * 1.4), run_time=1.6)
        self.wait(1.5)
        fade_all(self)


class L2S2_Patch(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("A bug is found. The fix changes nothing anyone asked for. PATCH: it was always a bug.", duration=4)

        slots = VGroup()
        labels = ("X", "Y", "Z")
        digits = ("1", "2", "3")
        for lab, dig in zip(labels, digits):
            box = RoundedRectangle(corner_radius=0.08, width=1.15, height=1.3,
                                   stroke_color=GOLD, stroke_width=2,
                                   fill_color=NAVY, fill_opacity=0.6)
            d = mono(dig, 52, GOLD_SOFT, BOLD)
            d.move_to(box)
            l = mono(lab, 20, STEEL)
            l.next_to(box, DOWN, buff=0.2)
            slots.add(VGroup(box, d, l))
        slots.arrange(RIGHT, buff=0.35).move_to(UP * 1.4)
        z_box, z_dig, z_lab = slots[2][0], slots[2][1], slots[2][2]

        bug = VGroup(
            Ellipse(width=0.5, height=0.34, stroke_color=DANGER, stroke_width=2, fill_color=NAVY, fill_opacity=1),
            *[Line(ORIGIN + LEFT * 0.25 + DOWN * 0.1 * i, LEFT * 0.45 + DOWN * (0.12 + 0.12 * i),
                   stroke_color=DANGER, stroke_width=1.5) for i in range(3)],
            *[Line(ORIGIN + RIGHT * 0.25 + DOWN * 0.1 * i, RIGHT * 0.45 + DOWN * (0.12 + 0.12 * i),
                   stroke_color=DANGER, stroke_width=1.5) for i in range(3)],
        )
        bug.next_to(z_box, DOWN, buff=0.9)

        consumer_fig = consumer(x=-3.6, scale=0.9).move_to(DOWN * 0.9 + LEFT * 3.4)
        laptop_ok = mono("working. as always.", 18, OK)
        laptop_ok.next_to(consumer_fig, DOWN, buff=0.3)

        banner = mono("PATCH — x.y.Z up · backward-compatible bug fix", 22, GOLD)
        banner.move_to(DOWN * 2.9)

        self.play(LaggedStart(*[FadeIn(s, shift=UP * 0.15) for s in slots], lag_ratio=0.2), run_time=1.2)
        self.play(FadeIn(bug, shift=UP * 0.2), run_time=0.7)
        self.add_subcaption("The consumer notices nothing. That is the point.", duration=3)
        self.play(Transform(z_dig, mono("4", 52, GOLD, BOLD).move_to(z_box)), run_time=0.6)
        self.play(FadeOut(bug), run_time=0.5)
        self.play(FadeIn(consumer_fig), FadeIn(laptop_ok), run_time=0.8)
        self.play(Indicate(consumer_fig, scale_factor=1.08), run_time=0.8)
        self.play(Write(banner), run_time=1.2)
        self.wait(1.5)
        fade_all(self)


class L2S3_Minor(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("A feature is requested. It is additive, optional, and does not break anyone. MINOR: it was always a feature.", duration=4)

        slots = VGroup()
        for lab, dig in zip(("X", "Y", "Z"), ("1", "2", "3")):
            box = RoundedRectangle(corner_radius=0.08, width=1.15, height=1.3,
                                   stroke_color=GOLD, stroke_width=2,
                                   fill_color=NAVY, fill_opacity=0.6)
            d = mono(dig, 52, GOLD_SOFT, BOLD)
            d.move_to(box)
            l = mono(lab, 20, STEEL)
            l.next_to(box, DOWN, buff=0.2)
            slots.add(VGroup(box, d, l))
        slots.arrange(RIGHT, buff=0.35).move_to(UP * 1.4)
        y_box, y_dig = slots[1][0], slots[1][1]
        z_dig = slots[2][1]

        gift = VGroup(
            RoundedRectangle(corner_radius=0.06, width=0.9, height=0.7,
                             stroke_color=GOLD, stroke_width=2, fill_color=NAVY2, fill_opacity=1),
            Line(UP * 0.35, DOWN * 0.35, stroke_color=GOLD_SOFT, stroke_width=2.5),
            Line(LEFT * 0.45, RIGHT * 0.45, stroke_color=GOLD_SOFT, stroke_width=2.5),
            VGroup(Dot(radius=0.05, color=GOLD).shift(LEFT * 0.12 + UP * 0.42),
                   Dot(radius=0.05, color=GOLD).shift(RIGHT * 0.12 + UP * 0.42)),
        )
        gift.next_to(y_box, UP, buff=0.7)

        consumer_fig = consumer(x=-3.6, scale=0.9).move_to(DOWN * 0.9 + LEFT * 3.4)
        approve = mono("the consumer approves, cautiously", 18, OK)
        approve.next_to(consumer_fig, DOWN, buff=0.3)

        banner = mono("MINOR — x.Y.0 up · backward-compatible feature", 22, GOLD)
        banner.move_to(DOWN * 2.9)

        self.play(LaggedStart(*[FadeIn(s, shift=UP * 0.15) for s in slots], lag_ratio=0.2), run_time=1.0)
        self.add_subcaption("Consumers on the minor train upgrade and nothing explodes.", duration=3)
        self.play(FadeIn(gift, shift=DOWN * 0.2), run_time=0.7)
        self.play(Transform(y_dig, mono("3", 52, GOLD, BOLD).move_to(y_box)),
                  Transform(z_dig, mono("0", 52, STEEL).move_to(slots[2][0])), run_time=0.6)
        self.play(FadeIn(consumer_fig), FadeIn(approve), Indicate(consumer_fig, scale_factor=1.08), run_time=1.0)
        self.play(Write(banner), run_time=1.2)
        self.wait(4.7)
        fade_all(self)


class L2S4_Major(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("A function is renamed for clarity. Clarity is not compatibility. MAJOR: it was always broken. For you.", duration=4)

        old_fn = mono("fetchUsers()", 36, WHITE)
        old_fn.move_to(UP * 2.2)
        self.play(Write(old_fn), run_time=0.9)
        new_fn = mono("getUsers()", 36, DANGER, BOLD)
        new_fn.move_to(old_fn)
        self.play(TransformMatchingShapes(old_fn, new_fn), run_time=0.9)

        slots = VGroup()
        for lab, dig in zip(("X", "Y", "Z"), ("1", "2", "3")):
            box = RoundedRectangle(corner_radius=0.08, width=1.15, height=1.3,
                                   stroke_color=GOLD, stroke_width=2,
                                   fill_color=NAVY, fill_opacity=0.6)
            d = mono(dig, 52, GOLD_SOFT, BOLD)
            d.move_to(box)
            l = mono(lab, 20, STEEL)
            l.next_to(box, DOWN, buff=0.2)
            slots.add(VGroup(box, d, l))
        slots.arrange(RIGHT, buff=0.35).move_to(UP * 0.2)

        consumer_fig = consumer(x=-3.6, scale=0.9).move_to(DOWN * 1.2 + LEFT * 3.4)
        fire = VGroup(*[
            Polygon(UP * 0.5, LEFT * 0.22, RIGHT * 0.22,
                    stroke_color="#e08a3c", stroke_width=1.5,
                    fill_color="#e08a3c", fill_opacity=0.75)
            .shift(RIGHT * 0.3 * i).scale(0.8 - 0.12 * i)
            for i in range(3)
        ])
        fire.move_to(consumer_fig.get_right() + UP * 0.15)

        banner = mono("MAJOR — X.0.0 up · the contract changed. For you.", 22, DANGER)
        banner.move_to(DOWN * 2.9)

        self.play(LaggedStart(*[FadeIn(s, shift=UP * 0.15) for s in slots], lag_ratio=0.2), run_time=0.8)
        self.add_subcaption("The old name is gone. The consumer's build is on fire. This is a MAJOR.", duration=3)
        self.play(slots[0][1].animate.become(mono("2", 52, DANGER, BOLD).move_to(slots[0][0])),
                  slots[1][1].animate.become(mono("0", 52, STEEL).move_to(slots[1][0])),
                  slots[2][1].animate.become(mono("0", 52, STEEL).move_to(slots[2][0])), run_time=0.7)
        self.play(FadeIn(consumer_fig), run_time=0.6)
        self.play(FadeIn(fire), Wiggle(fire, scale_value=1.15, run_time=0.5), run_time=1.0)
        alarm = mono("BUILD BROKEN", 30, DANGER, BOLD).rotate(6 * DEGREES)
        alarm.next_to(new_fn, RIGHT, buff=0.8)
        self.play(FadeIn(alarm, scale=1.4), run_time=0.5)
        self.play(Write(banner), run_time=1.2)
        self.wait(1.5)
        fade_all(self)


class L2S5_OneZero(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("Until 1.0.0, everything may change, and nothing is promised. 1.0.0 is when the promises begin.", duration=4)

        scroll = RoundedRectangle(corner_radius=0.06, width=3.4, height=3.6,
                                  stroke_color=NAVY2, stroke_width=2,
                                  fill_color=NAVY, fill_opacity=0.5)
        scroll.move_to(LEFT * 3.2 + UP * 0.3)
        lines = VGroup(*[
            Line(LEFT * 1.3, RIGHT * 1.3, stroke_color=STEEL, stroke_width=2)
            for _ in range(6)
        ]).arrange(DOWN, buff=0.42).move_to(scroll)
        scroll_label = mono("CHANGELOG", 20, GOLD_SOFT, BOLD)
        scroll_label.next_to(scroll, UP, buff=0.25)

        consumer_fig = consumer(x=-3.2, scale=0.8).next_to(scroll, DOWN, buff=0.7)
        calm = mono("reading. calmly. for once.", 18, OK)
        calm.next_to(consumer_fig, RIGHT, buff=0.5)

        zero_card = VGroup(
            mono("0.y.z — everything may change.", 26, STEEL),
            mono("no promises. no shame.", 20, STEEL),
        ).arrange(DOWN, buff=0.3)
        zero_card.move_to(RIGHT * 2.8 + UP * 1.4)

        one_card = VGroup(
            mono("1.0.0 — the promises begin.", 30, GOLD_SOFT, BOLD),
            mono("from here, breaking is a decision, not a mood", 20, GOLD),
        ).arrange(DOWN, buff=0.3)
        one_card.move_to(RIGHT * 2.8 + DOWN * 1.2)

        self.play(FadeIn(scroll), FadeIn(scroll_label), run_time=0.8)
        self.play(LaggedStart(*[FadeIn(l) for l in lines], lag_ratio=0.25), run_time=1.5)
        self.play(FadeIn(consumer_fig), FadeIn(calm), run_time=0.8)
        self.play(FadeIn(zero_card, shift=RIGHT * 0.2), run_time=0.9)
        self.play(FadeIn(one_card, shift=RIGHT * 0.2), run_time=0.9)
        self.wait(2.0)
        fade_all(self)


class L2S6_Seal(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("Three numbers. Three promises. That is the whole ceremony.", duration=3)

        card = end_card("Lesson 2 — The Bump Ceremony")
        card.move_to(UP * 0.55)
        self.play(FadeIn(card[0], scale=0.8), run_time=1.2)
        self.play(FadeIn(card[1]), FadeIn(card[2]), run_time=1.0)

        line = mono("three numbers. three promises.", 26, GOLD_SOFT)
        line.next_to(card, DOWN, buff=0.6)
        self.play(Write(line), run_time=1.5)
        self.wait(1.5)
        fade_all(self)