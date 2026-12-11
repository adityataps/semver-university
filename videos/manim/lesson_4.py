# lesson_4.py — "Forbidden Bump Techniques" (~100s)
# The Museum of Bad Releases. Seven exhibits, all real, none approved.
from svu_theme import *


class L4S0_Title(Scene):
    def construct(self):
        set_bg(self)
        card = title_card()
        self.play(FadeIn(card, lag_ratio=0.3), run_time=1.2)
        self.wait(0.9)
        fade_all(self, run_time=0.8)


class L4S1_Doors(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("Welcome to the Museum of Bad Releases. Every exhibit here has shipped. Some of them still ship.", duration=4)

        left_door = Rectangle(width=3.4, height=5.4, stroke_color=NAVY2, stroke_width=3,
                              fill_color=NAVY, fill_opacity=0.9).shift(LEFT * 1.75)
        right_door = Rectangle(width=3.4, height=5.4, stroke_color=NAVY2, stroke_width=3,
                               fill_color=NAVY, fill_opacity=0.9).shift(RIGHT * 1.75)
        self.add(left_door, right_door)
        self.play(left_door.animate.shift(LEFT * 3.2).set_opacity(0),
                  right_door.animate.shift(RIGHT * 3.2).set_opacity(0), run_time=1.6)
        self.play(FadeOut(left_door, right_door), run_time=0.3)

        title = mono("Forbidden Bump Techniques", 44, GOLD_SOFT, BOLD)
        title.move_to(UP * 0.8)
        sub = mono("The Museum of Bad Releases · Exhibit hall A", 22, STEEL)
        sub.next_to(title, DOWN, buff=0.5)
        self.play(Write(title), run_time=1.2)
        self.play(FadeIn(sub), run_time=0.8)
        self.wait(1.5)
        fade_all(self)


class L4S2_StealthMajor(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("Exhibit one: the stealth major. A minor release smuggling a breaking change past the caret gate.", duration=4)

        plaque_t = plaque("EXHIBIT 1 — THE STEALTH MAJOR", "1.2.0 wearing a 2.0.0 coat", width=8.4, title_size=28)
        plaque_t.move_to(UP * 2.6)
        self.play(FadeIn(plaque_t, shift=DOWN * 0.2), run_time=1.0)

        # The gate: two pillars with a caret arch between them.
        pillar_l = Rectangle(width=0.3, height=2.2, stroke_color=STEEL, stroke_width=2,
                             fill_color=NAVY2, fill_opacity=1).shift(LEFT * 2.6 + DOWN * 0.4)
        pillar_r = Rectangle(width=0.3, height=2.2, stroke_color=STEEL, stroke_width=2,
                             fill_color=NAVY2, fill_opacity=1).shift(RIGHT * 2.6 + DOWN * 0.4)
        caret = mono("^", 60, STEEL, BOLD).move_to(UP * 1.6)
        gate = VGroup(pillar_l, pillar_r, caret)
        self.play(Create(gate), run_time=1.2)

        # The smuggler: minor box with a hidden major.
        coat = RoundedRectangle(corner_radius=0.1, width=2.2, height=1.0,
                                stroke_color=GOLD, stroke_width=2.5,
                                fill_color=NAVY, fill_opacity=0.95)
        coat.add(mono("1.2.0", 30, GOLD_SOFT, BOLD))
        hidden = mono("2.0.0", 30, DANGER, BOLD)
        hidden.set_opacity(0)
        hidden.move_to(coat)
        smuggler = VGroup(coat, hidden)
        smuggler.move_to(LEFT * 5.4 + DOWN * 0.4)

        self.play(FadeIn(smuggler), run_time=0.6)
        self.add_subcaption("It walks right through. The gate only checks the label.", duration=3)
        self.play(smuggler.animate.shift(RIGHT * 5.4), run_time=2.2)
        self.play(hidden.animate.set_opacity(1), coat.animate.set_stroke(DANGER), run_time=0.8)

        alarm = VGroup(
            mono("!", 80, DANGER, BOLD),
            mono("SECRET MAJOR DETECTED", 24, DANGER, BOLD),
        ).arrange(DOWN, buff=0.2).move_to(UP * 0.9)
        self.play(FadeIn(alarm[0], scale=2), run_time=0.4)
        self.play(Write(alarm[1]), run_time=0.8)
        self.play(Wiggle(alarm), run_time=0.8)
        self.wait(1.0)
        fade_all(self)


class L4S3_FunMajors(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("Exhibit two: fun majors. Bumping the major for the confetti. The changelog reads: vibes.", duration=4)

        plaque_t = plaque("EXHIBIT 2 — FUN MAJORS", "changelog: 'vibes.'", width=7.2, title_size=28)
        plaque_t.move_to(UP * 2.6)
        self.play(FadeIn(plaque_t, shift=DOWN * 0.2), run_time=1.0)

        tile = RoundedRectangle(corner_radius=0.1, width=2.6, height=1.2,
                                stroke_color=GOLD, stroke_width=2.5,
                                fill_color=NAVY, fill_opacity=0.9)
        tile.add(mono("3.0.0", 40, GOLD_SOFT, BOLD))
        tile.move_to(DOWN * 0.2)

        confetti = VGroup(*[
            Rectangle(width=0.12, height=0.12, stroke_width=0,
                      fill_color=c, fill_opacity=0.9)
            .shift(RIGHT * (i * 0.8 - 4.4) + UP * (2.2 + (i % 3) * 0.5))
            for i, c in enumerate([GOLD, STEEL, GOLD_SOFT] * 4)
        ])
        self.play(FadeIn(tile, scale=0.8), run_time=0.8)
        self.add_subcaption("Nothing broke. Everything was fine. The major was bumped anyway.", duration=3)
        self.play(*[
            c.animate.shift(DOWN * 4.5 + RIGHT * (0.6 if i % 2 else -0.6)).set_opacity(0)
            for i, c in enumerate(confetti)
        ], run_time=2.2)
        self.play(Indicate(tile), run_time=0.8)
        self.wait(3.6)
        fade_all(self)


class L4S4_ZeroXPurgatory(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("Exhibit three: 0.x purgatory. Estimated at 0.1.0 since 2019. Still 0.1.0.", duration=4)

        plaque_t = plaque("EXHIBIT 3 — 0.x PURGATORY", "est. 2019 — still 0.1.0", width=7.2, title_size=28)
        plaque_t.move_to(UP * 2.6)
        self.play(FadeIn(plaque_t, shift=DOWN * 0.2), run_time=1.0)

        case = RoundedRectangle(corner_radius=0.06, width=2.4, height=2.0,
                                stroke_color=STEEL, stroke_width=2,
                                fill_color=STEEL, fill_opacity=0.12)
        case.move_to(DOWN * 0.2)
        specimen = mono("0.1.0", 40, WHITE)
        specimen.move_to(case)
        self.play(Create(case), run_time=0.9)
        self.play(FadeIn(specimen), run_time=0.7)

        consumer_fig = consumer(scale=0.8).move_to(LEFT * 4.2 + DOWN * 0.4)
        pin = VGroup(Dot(radius=0.06, color=DANGER), Line(DOWN * 0.25, UP * 0.1, stroke_color=DANGER, stroke_width=2))
        pin.move_to(specimen.get_right() + RIGHT * 0.5 + UP * 0.4)
        exact = mono("pinned exactly. forever.", 18, STEEL)
        exact.next_to(consumer_fig, DOWN, buff=0.3)

        self.add_subcaption("Consumers survive 0.x by pinning exactly and never looking again.", duration=3)
        self.play(FadeIn(consumer_fig), run_time=0.7)
        self.play(consumer_fig.animate.shift(RIGHT * 1.2), run_time=1.0)
        self.play(FadeIn(pin), Write(exact), run_time=0.9)
        self.play(consumer_fig.animate.shift(LEFT * 1.2), run_time=1.0)
        self.wait(5.2)
        fade_all(self)


class L4S5_Ghost(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("Exhibit four: the continuously deployed service with no version door at all.", duration=4)

        plaque_t = plaque("EXHIBIT 4 — THE DOORLESS SERVICE", "version your API instead", width=7.6, title_size=28)
        plaque_t.move_to(UP * 2.6)
        self.play(FadeIn(plaque_t, shift=DOWN * 0.2), run_time=1.0)

        service = Rectangle(width=3.0, height=2.4, stroke_color=STEEL, stroke_width=2.5,
                            fill_color=NAVY, fill_opacity=0.9)
        service.move_to(LEFT * 2.2 + DOWN * 0.3)
        no_door = mono("no door.", 18, STEEL)
        no_door.next_to(service, DOWN, buff=0.3)

        ghost = VGroup(
            Polygon(
                LEFT * 0.7, UP * 0.2, LEFT * 0.55, UP * 0.75, LEFT * 0.2, UP * 0.95,
                RIGHT * 0.2, UP * 0.95, RIGHT * 0.55, UP * 0.75, RIGHT * 0.7, UP * 0.2,
                RIGHT * 0.7, DOWN * 0.5, RIGHT * 0.45, DOWN * 0.3, RIGHT * 0.2, DOWN * 0.5,
                LEFT * 0.05, DOWN * 0.3, LEFT * 0.3, DOWN * 0.5, LEFT * 0.55, DOWN * 0.3,
                LEFT * 0.7, DOWN * 0.5,
                stroke_color=WHITE, stroke_width=2, fill_color=WHITE, fill_opacity=0.25,
            ),
            Dot(radius=0.05, color=WHITE).shift(LEFT * 0.22 + UP * 0.45),
            Dot(radius=0.05, color=WHITE).shift(RIGHT * 0.22 + UP * 0.45),
        )
        ghost.move_to(RIGHT * 2.4 + DOWN * 0.2)
        nametag = mono("semver: n/a", 16, STEEL)
        nametag.next_to(ghost, DOWN, buff=0.4)

        self.play(Create(service), FadeIn(no_door), run_time=1.0)
        self.play(FadeIn(ghost, shift=UP * 0.3), FadeIn(nametag), run_time=1.0)
        self.add_subcaption("No door means no version. Version the API instead — /v1/, /v2/, anything.", duration=3)
        api = mono("/v1/  /v2/", 26, GOLD_SOFT)
        api.move_to(DOWN * 2.4)
        self.play(Write(api), run_time=1.0)
        self.wait(6.0)
        fade_all(self)


class L4S6_Untranslatable(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("Exhibit five: calendar versions. They do not translate. The package manager shrugs both into the bin.", duration=4)

        plaque_t = plaque("EXHIBIT 5 — UNTRANSLATABLE VERSIONS", "v3.2.1 vs v2026.12", width=10.4, title_size=28)
        plaque_t.move_to(UP * 2.6)
        self.play(FadeIn(plaque_t, shift=DOWN * 0.2), run_time=1.0)

        a = plaque("v3.2.1", width=2.6, height=1.1, title_size=26)
        b = plaque("v2026.12", width=2.6, height=1.1, title_size=26)
        a.arrange(RIGHT, buff=2.4).move_to(DOWN * 0.2)

        bin_ = RoundedRectangle(corner_radius=0.08, width=1.6, height=1.1,
                                stroke_color=STEEL, stroke_width=2,
                                fill_color=NAVY, fill_opacity=0.9)
        bin_.move_to(DOWN * 2.3)
        bin_label = mono("resolution", 14, STEEL)
        bin_label.next_to(bin_, DOWN, buff=0.2)

        self.play(FadeIn(a), FadeIn(b), FadeIn(bin_), FadeIn(bin_label), run_time=1.0)
        self.play(Wiggle(a, rotation_angle=0.15, run_time=0.4), Wiggle(b, rotation_angle=0.15, run_time=0.4), run_time=1.0)
        self.play(a.animate.move_to(bin_.get_top() + UP * 0.2).set_opacity(0.3),
                  b.animate.move_to(bin_.get_top() + UP * 0.2).set_opacity(0.3), run_time=1.2)
        shrug = mono("shrug.", 22, STEEL)
        shrug.move_to(UP * 0.9)
        self.play(Write(shrug), run_time=0.8)
        self.wait(1.0)
        fade_all(self)


class L4S7_Mirror(Scene):
    def construct(self):
        set_bg(self)
        self.add_subcaption("And the mirror exhibit: the MAJOR sash. Wear it honestly, or not at all.", duration=3)

        frame = Rectangle(width=4.2, height=4.6, stroke_color=GOLD, stroke_width=4,
                          fill_color=NAVY, fill_opacity=0.4)
        frame.move_to(ORIGIN)
        fig = consumer(scale=1.1).move_to(frame)
        sash = Polygon(LEFT * 1.1 + UP * 0.9, RIGHT * 1.1 + DOWN * 0.6, RIGHT * 1.1 + DOWN * 0.3,
                       LEFT * 1.1 + UP * 0.6, stroke_color=DANGER, stroke_width=1.5,
                       fill_color=DANGER, fill_opacity=0.8)
        sash.move_to(fig.get_center() + UP * 0.2)
        sash_label = mono("MAJOR", 16, WHITE, BOLD)
        sash_label.rotate(-20 * DEGREES).move_to(sash)

        self.play(Create(frame), run_time=1.0)
        self.play(FadeIn(fig), FadeIn(sash), FadeIn(sash_label), run_time=1.0)
        self.add_subcaption("A MAJOR is a promise about the future. Wear it honestly.", duration=3)
        self.wait(1.5)

        card = end_card("Lesson 4 — Forbidden Bump Techniques")
        card.move_to(ORIGIN)
        self.play(FadeOut(Group(*self.mobjects)), card[0].animate.scale(0.001), run_time=0.6)
        self.play(FadeIn(card[0], scale=0.8), run_time=1.0)
        self.play(FadeIn(card[1]), FadeIn(card[2]), run_time=0.8)
        self.wait(1.5)
        fade_all(self)