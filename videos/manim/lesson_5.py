# lesson_5.py — "The Yank" (~95s)
# Courtroom drama: the registry vs. version 1.2.3.
from svu_theme import *


def zigzag(width=1.6, height=0.28, strokes=7, color=GOLD_SOFT):
    """A decorative signature squiggle, built from straight segments."""
    pts = []
    for i in range(strokes + 1):
        x = -width / 2 + width * i / strokes
        y = (height / 2) if i % 2 == 0 else (-height / 2)
        pts.append(np_array(x, y, 0))
    return VGroup(*[Line(pts[i], pts[i + 1], stroke_color=color, stroke_width=2)
                    for i in range(strokes)])


def np_array(x, y, z):
    import numpy as np
    return np.array([x, y, z], dtype=float)


class L5S0_Title(Scene):
    def construct(self):
        set_bg(self)
        card = title_card()
        self.play(FadeIn(card, lag_ratio=0.3), run_time=1.2)
        self.wait(0.9)
        fade_all(self, run_time=0.8)


class L5S1_Courtroom(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("The case of the registry versus version 1.2.3. The charge: rewriting history after publication.", duration=4)

        # Wood-panel backdrop: flat gold-brown lines.
        panels = VGroup(*[
            Line(LEFT * 6.5, RIGHT * 6.5, stroke_color="#5a4632", stroke_width=2)
            .shift(DOWN * 0.2 * i + UP * 3.0)
            for i in range(8)
        ])
        self.play(Create(panels), run_time=1.2)

        charge = VGroup(
            mono("THE PEOPLE vs. v1.2.3", 34, GOLD_SOFT, BOLD),
            mono("charge: rewriting history after publication", 20, STEEL),
        ).arrange(DOWN, buff=0.35)
        charge.move_to(UP * 1.2)
        self.play(Write(charge[0]), run_time=1.2)
        self.play(FadeIn(charge[1]), run_time=0.8)

        # The defendant: a version tag in cuffs.
        defendant = RoundedRectangle(corner_radius=0.1, width=2.0, height=0.8,
                                     stroke_color=GOLD, stroke_width=2.5,
                                     fill_color=NAVY, fill_opacity=0.9)
        defendant.add(mono("1.2.3", 30, GOLD_SOFT, BOLD))
        defendant.move_to(DOWN * 1.6)
        cuffs = VGroup(
            Circle(radius=0.12, stroke_color=STEEL, stroke_width=2.5),
            Circle(radius=0.12, stroke_color=STEEL, stroke_width=2.5),
            Line(LEFT * 0.12, RIGHT * 0.12, stroke_color=STEEL, stroke_width=2),
        )
        cuffs.arrange(RIGHT, buff=0.3).next_to(defendant, DOWN, buff=0.35)
        self.play(FadeIn(defendant, shift=UP * 0.2), run_time=0.8)
        self.play(Create(cuffs), run_time=0.8)
        self.wait(1.5)
        fade_all(self)


class L5S2_Prosecution(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("The prosecution notes: 1.2.3 was published, installed, trusted — then re-published with different code.", duration=4)
        self.add_subcaption("A contract, retconned.", duration=2)

        consumer_fig = consumer(scale=0.9).move_to(LEFT * 4.4 + DOWN * 0.6)
        lockfile = VGroup(
            Rectangle(width=1.3, height=1.7, stroke_color=STEEL, stroke_width=2,
                      fill_color=NAVY, fill_opacity=0.9),
            mono("lockfile", 13, STEEL),
            mono("1.2.3", 18, GOLD_SOFT, BOLD),
        )
        lockfile[1].move_to(lockfile[0].get_top() + DOWN * 0.3)
        lockfile[2].move_to(lockfile[0].get_center() + DOWN * 0.2)
        lockfile.move_to(consumer_fig.get_right() + RIGHT * 0.6)
        self.play(FadeIn(consumer_fig), FadeIn(lockfile), run_time=1.0)

        # Timeline: tag moves from one code block to another.
        code_a = Rectangle(width=1.8, height=1.2, stroke_color=STEEL, stroke_width=2,
                           fill_color=NAVY, fill_opacity=0.85)
        code_a.add(mono("code A", 16, WHITE))
        code_a.move_to(RIGHT * 0.6 + UP * 0.4)
        code_b = Rectangle(width=1.8, height=1.2, stroke_color=DANGER, stroke_width=2,
                           fill_color=NAVY, fill_opacity=0.85)
        code_b.add(mono("code B", 16, DANGER))
        code_b.move_to(RIGHT * 3.8 + UP * 0.4)
        timeline = Line(code_a.get_right(), code_b.get_left(), stroke_color=STEEL, stroke_width=2)
        tag_marker = mono("1.2.3", 20, GOLD_SOFT, BOLD)
        tag_marker.next_to(code_a, UP, buff=0.3)

        self.play(Create(timeline), FadeIn(code_a), FadeIn(code_b), FadeIn(tag_marker), run_time=1.2)
        evidence = mono("Evidence: tag moved", 22, DANGER)
        evidence.move_to(DOWN * 2.2)
        self.play(tag_marker.animate.move_to(code_b.get_top() + UP * 0.3), run_time=1.5)
        self.play(Write(evidence), run_time=0.9)
        self.wait(1.5)
        fade_all(self)


class L5S3_Defense(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("The defense argues it was 'just a typo.' The court's position: published versions are immutable.", duration=4)
        self.add_subcaption("Typos are fixed by shipping 1.2.4, not by time travel.", duration=3)

        developer = consumer(scale=0.9).move_to(LEFT * 3.8 + DOWN * 0.6)
        sweat = VGroup(*[
            Line(DOWN * 0.15, UP * 0.1, stroke_color=STEEL, stroke_width=2)
            .shift(LEFT * 0.35 + UP * 0.5 + DOWN * 0.25 * i)
            for i in range(3)
        ])
        sweat.move_to(developer.get_top() + RIGHT * 0.4)
        bubble = VGroup(
            RoundedRectangle(corner_radius=0.15, width=3.0, height=0.9,
                             stroke_color=STEEL, stroke_width=2, fill_color=NAVY, fill_opacity=0.9),
            mono("but it was a typo!", 20, WHITE),
        )
        bubble[1].move_to(bubble[0])
        bubble.move_to(LEFT * 3.4 + UP * 2.2)
        self.play(FadeIn(developer), FadeIn(sweat), run_time=0.9)
        self.play(FadeIn(bubble, shift=DOWN * 0.15), run_time=0.8)

        judge = svu_seal(1.1)
        wig = VGroup(
            Circle(radius=0.18, stroke_color=WHITE, stroke_width=2).shift(LEFT * 0.95 + UP * 0.55),
            Circle(radius=0.18, stroke_color=WHITE, stroke_width=2).shift(RIGHT * 0.95 + UP * 0.55),
        )
        judge.add(wig)
        judge.move_to(RIGHT * 3.6 + UP * 0.8)
        policy = mono("Immutable per institutional policy", 20, GOLD)
        policy.next_to(judge, DOWN, buff=0.5)
        self.play(FadeIn(judge, scale=0.85), run_time=1.0)
        self.play(Write(policy), run_time=1.0)
        self.wait(5.7)
        fade_all(self)


class L5S4_Verdict(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("Verdict: the approved remedies. Ship the fix. Deprecate the broken version with a pointer. Yank it from default resolution.", duration=4)
        self.add_subcaption("Deprecate — don't delete. History has consumers.", duration=3)

        g = gavel()
        g.move_to(UP * 2.2 + RIGHT * 2.0)
        g.rotate(-30 * DEGREES)
        block = RoundedRectangle(corner_radius=0.05, width=1.2, height=0.3,
                                 stroke_color=GOLD_SOFT, stroke_width=2, fill_color=NAVY2, fill_opacity=1)
        block.move_to(DOWN * 1.0 + RIGHT * 2.0)
        self.play(FadeIn(g), FadeIn(block), run_time=0.8)
        self.play(g.animate.rotate(10 * DEGREES), run_time=0.25)
        self.play(g.animate.rotate(-40 * DEGREES).move_to(block.get_top() + UP * 0.3), run_time=0.3)
        self.play(Flash(block, color=GOLD, flash_radius=1.2), run_time=0.5)

        # Montage of approved remedies.
        fix = VGroup(
            mono("1.2.4", 28, GOLD_SOFT, BOLD),
            VGroup(Line(LEFT * 0.2 + UP * 0.05, DOWN * 0.1, stroke_color=OK, stroke_width=3),
                   Line(DOWN * 0.1, RIGHT * 0.25 + UP * 0.35, stroke_color=OK, stroke_width=3)),
        )
        fix[1].next_to(fix[0], RIGHT, buff=0.3)
        fix.move_to(LEFT * 3.6 + DOWN * 0.4)

        broken = mono("1.2.3", 28, WHITE)
        broken.move_to(LEFT * 3.6 + DOWN * 1.8)
        stamp = VGroup(
            Rectangle(width=2.4, height=0.7, stroke_color=DANGER, stroke_width=2.5),
            mono("DEPRECATED", 20, DANGER, BOLD),
        )
        stamp[1].move_to(stamp[0])
        stamp.rotate(8 * DEGREES).move_to(broken)

        arrow = Arrow(broken.get_right(), fix.get_left() + DOWN * 0.1, stroke_color=GOLD,
                     buff=0.2, stroke_width=2.5)

        self.play(FadeIn(fix), run_time=0.8)
        self.play(FadeIn(broken), run_time=0.6)
        self.play(FadeIn(stamp, scale=1.3), run_time=0.6)
        self.play(Create(arrow), run_time=0.8)
        self.play(broken.animate.set_color("#5a6280"), stamp.animate.set_opacity(0.55), run_time=1.2)

        line = mono("deprecate, don't delete", 26, GOLD_SOFT)
        line.move_to(DOWN * 2.9)
        self.play(Write(line), run_time=1.2)
        self.wait(1.5)
        fade_all(self)


class L5S5_Changelog(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("And the changelog — the human face of semver. Every bump deserves a line.", duration=3)
        self.add_subcaption("A version without a story is just noise.", duration=3)

        wall = VGroup()
        mappings = [
            ("Added", "MINOR", GOLD),
            ("Fixed", "PATCH", GOLD_SOFT),
            ("Removed / broken", "MAJOR", DANGER),
        ]
        frames = VGroup()
        for left, right, color in mappings:
            frame = RoundedRectangle(corner_radius=0.08, width=3.4, height=1.5,
                                     stroke_color=NAVY2, stroke_width=2,
                                     fill_color=NAVY, fill_opacity=0.6)
            l = mono(left, 20, WHITE)
            r = mono("→ " + right, 20, color, BOLD)
            pair = VGroup(l, r).arrange(RIGHT, buff=0.3)
            pair.move_to(frame)
            frames.add(VGroup(frame, pair))
        frames.arrange(RIGHT, buff=0.5)
        wall.add(frames)

        kia = plaque("Keep a Changelog", "keepachangelog.com — the human face of semver", width=6.4, title_size=26)
        kia.move_to(DOWN * 2.4)

        self.play(LaggedStart(*[FadeIn(f, shift=UP * 0.2) for f in frames], lag_ratio=0.3), run_time=1.5)
        self.play(FadeIn(kia), run_time=0.9)
        self.wait(1.5)
        fade_all(self)


class L5S6_Certificate(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("Which is why our certificates are immutable too. Institutional consistency is not a feature.", duration=3)
        self.add_subcaption("It's a personality disorder with a seal on it. Class dismissed.", duration=3)

        sheet = Rectangle(width=6.4, height=3.8, stroke_color=GOLD, stroke_width=3,
                          fill_color="#fcfbf7", fill_opacity=1)
        sheet.move_to(UP * 0.5)
        title = mono("CERTIFICATE", 26, "#1c2554", BOLD)
        title.move_to(sheet.get_top() + DOWN * 0.5)
        name = mono("Ada Lovelace", 30, "#20242f")
        name.next_to(title, DOWN, buff=0.4)
        rank = mono("10/10 · Exemplary Alignment", 18, "#b08d2c")
        rank.next_to(name, DOWN, buff=0.25)
        mini_seal = svu_seal(0.5).move_to(sheet.get_bottom() + UP * 0.7 + LEFT * 2.0)
        mini_seal[0].set_stroke("#b08d2c")
        mini_seal[1].set_stroke("#b08d2c")

        immutable = VGroup(
            Rectangle(width=2.6, height=0.75, stroke_color="#b08d2c", stroke_width=3),
            mono("IMMUTABLE", 22, "#b08d2c", BOLD),
        )
        immutable[1].move_to(immutable[0])
        immutable.rotate(6 * DEGREES).move_to(sheet.get_right() + LEFT * 1.4 + UP * 0.4)

        sigs = VGroup()
        for x, label in ((RIGHT * 0.9, "Dean of Minor Bumps"), (RIGHT * 2.3, "President of Major Breaks")):
            squig = zigzag(1.2, 0.22).move_to(sheet.get_bottom() + UP * 0.7 + x)
            cap = mono(label, 11, "#20242f")
            cap.next_to(squig, DOWN, buff=0.12)
            sigs.add(VGroup(squig, cap))

        self.play(FadeIn(sheet, scale=0.9), run_time=0.9)
        self.play(Write(title), FadeIn(name), FadeIn(rank), run_time=1.2)
        self.play(FadeIn(mini_seal), run_time=0.8)
        self.play(FadeIn(immutable, scale=1.4), run_time=0.5)
        self.play(LaggedStart(*[FadeIn(s) for s in sigs], lag_ratio=0.3), run_time=1.0)
        self.wait(1.5)

        card = end_card("Lesson 5 — The Yank")
        card.move_to(ORIGIN)
        self.play(FadeOut(Group(*self.mobjects)), run_time=0.6)
        self.play(FadeIn(card[0], scale=0.8), run_time=1.0)
        self.play(FadeIn(card[1]), FadeIn(card[2]), run_time=0.8)
        self.wait(1.5)
        fade_all(self)