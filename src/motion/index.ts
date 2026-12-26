import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * All scroll and pointer motion. Pages stay plain HTML and opt in with data
 * attributes, so everything reads fine with JavaScript or motion turned off:
 *
 * data-rise        lines slide up from behind a mask
 * data-fill        words light up as you scroll through
 * data-stack       children are sheets that pile on top of each other
 * data-sideways    pinned track that moves sideways (desktop)
 * data-parallax    "0.2" moves against the scroll by that share of its height
 * data-magnetic    leans towards the pointer
 * data-mouse3d     hosts the 3D mouse
 */
export function initMotion(root: HTMLElement) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cleanups: Array<() => void> = [];
  let dead = false;
  const all = <T extends HTMLElement>(selector: string) => Array.from(root.querySelectorAll<T>(selector));

  for (const host of all("[data-mouse3d]")) {
    cleanups.push(mountMouse(host, reduce));
  }

  if (!reduce) {
    const ctx = gsap.context(() => {}, root);
    cleanups.push(() => ctx.revert());

    document.fonts.ready.then(() => {
      if (dead) return;
      ctx.add(() => {
        for (const el of all("[data-hero-letter]")) {
          gsap.from(el, { yPercent: 110, duration: 1.1, ease: "expo.out", delay: 0.06 * Number(el.dataset.heroLetter) });
        }

        const lines = new Map<Element, HTMLElement[]>();
        for (const line of all("[data-line]")) {
          const title = line.closest(".poster")!;
          lines.set(title, [...(lines.get(title) ?? []), line]);
        }
        for (const [title, group] of Array.from(lines)) {
          gsap.fromTo(
            group,
            { yPercent: 70, clipPath: "inset(0% -5% 100% -5%)" },
            { yPercent: 0, clipPath: "inset(-20% -5% -20% -5%)", duration: 1, ease: "expo.out", stagger: 0.09, clearProps: "transform,clipPath", scrollTrigger: { trigger: title, start: "top 92%", once: true } },
          );
        }

        for (const el of all("[data-rise]")) {
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            linesClass: "rise-line",
            autoSplit: true,
            onSplit: (self) => {
              // room for ascenders and commas inside the tight line boxes
              self.masks.forEach((m) => gsap.set(m, { paddingTop: "0.08em", marginTop: "-0.08em", paddingBottom: "0.1em", marginBottom: "-0.1em" }));
              return gsap.from(self.lines, {
                yPercent: 115,
                duration: 1,
                ease: "expo.out",
                stagger: 0.09,
                scrollTrigger: { trigger: el, start: "top 92%", once: true },
              });
            },
          });
        }

        for (const el of all("[data-fill]")) {
          const split = SplitText.create(el, { type: "words" });
          gsap.fromTo(
            split.words,
            { opacity: 0.16 },
            { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 48%", scrub: true } },
          );
        }

        for (const el of all("[data-parallax]")) {
          const share = Number(el.dataset.parallax);
          gsap.fromTo(
            el,
            { yPercent: share * 50 },
            { yPercent: share * -50, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
          );
        }

        const mm = gsap.matchMedia();
        mm.add("(min-width: 1024px)", () => {
          for (const stack of all("[data-stack]")) {
            const sheets = Array.from(stack.children) as HTMLElement[];
            sheets.slice(0, -1).forEach((sheet, i) => {
              gsap.to(sheet.firstElementChild, {
                scale: 0.9,
                rotate: i % 2 ? 1.6 : -1.6,
                filter: "brightness(0.35)",
                ease: "none",
                scrollTrigger: { trigger: sheets[i + 1], start: "top bottom", end: "top top+=90", scrub: true },
              });
            });
          }

          for (const section of all("[data-sideways]")) {
            const track = section.querySelector<HTMLElement>("[data-track]")!;
            const distance = () => track.scrollWidth - section.clientWidth;
            const move = gsap.to(track, {
              x: () => -distance(),
              ease: "none",
              scrollTrigger: { trigger: section, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 },
            });
            for (const n of Array.from(track.querySelectorAll<HTMLElement>("[data-numeral]"))) {
              gsap.fromTo(
                n,
                { yPercent: 38, rotate: 7 },
                { yPercent: 0, rotate: 0, ease: "none", scrollTrigger: { trigger: n, containerAnimation: move, start: "left right", end: "left 35%", scrub: true } },
              );
            }
          }
        });

        for (const el of all("[data-ticker-row]")) {
          gsap.fromTo(el, { xPercent: 0 }, { xPercent: Number(el.dataset.tickerRow), ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 } });
        }
        ScrollTrigger.refresh();
      });
    });

    if (window.matchMedia("(hover: hover)").matches) {
      for (const el of all("[data-magnetic]")) {
        const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
        const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          x((e.clientX - r.left - r.width / 2) * 0.3);
          y((e.clientY - r.top - r.height / 2) * 0.4);
        };
        const leave = () => {
          x(0);
          y(0);
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
          gsap.killTweensOf(el);
        });
      }
    }
  }

  return () => {
    dead = true;
    cleanups.forEach((fn) => fn());
  };
}

/** Swaps the still picture for the live 3D mouse once it is ready. */
function mountMouse(host: HTMLElement, still: boolean) {
  let destroy = () => {};
  let gone = false;
  if (still) return () => {};

  const count = host.closest("section")?.querySelector<HTMLElement>("[data-clicks]");
  let clicks = 0;

  import("./mouse3d")
    .then(({ createMouse3D }) => {
      if (gone) return;
      const mouse = createMouse3D(host);
      const poster = host.querySelector<HTMLElement>("[data-poster]");
      if (poster) poster.style.visibility = "hidden";

      const press = (e: PointerEvent) => {
        const r = host.getBoundingClientRect();
        mouse.click(e.clientX - r.left < r.width / 2);
        const ring = document.createElement("span");
        ring.className = "burst";
        ring.style.left = `${e.clientX - r.left}px`;
        ring.style.top = `${e.clientY - r.top}px`;
        ring.addEventListener("animationend", () => ring.remove());
        host.appendChild(ring);
        clicks += 1;
        if (count) count.textContent = clicks === 1 ? "1 click. Again." : `${clicks} clicks`;
      };
      host.addEventListener("pointerdown", press);
      destroy = () => {
        host.removeEventListener("pointerdown", press);
        mouse.destroy();
        if (poster) poster.style.visibility = "";
      };
    })
    .catch(() => {
      // No WebGL: the still picture stays.
    });

  return () => {
    gone = true;
    destroy();
  };
}
