import { useEffect, useRef, useState } from "react";

// 사용자가 운영체제에서 "동작 줄이기"를 켰는지
export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// 화면에 들어올 때 한 번 부드럽게 나타나게 한다.
// 동작 줄이기가 켜져 있거나 IntersectionObserver가 없으면 아무것도 숨기지 않는다.
const REVEAL_TARGETS = [
  ".sec-head",
  ".about-grid > div",
  ".facts > li",
  ".cards > li",
  ".svc-list > li",
  ".timeline > li",
  ".adopt-panel",
  ".hotel > li",
  ".faq",
  ".stat-row",
  ".picker-grid",
  ".note-center",
  ".contact-band",
];

export function useReveal(scopeRef) {
  useEffect(() => {
    const root = scopeRef.current;
    if (!root || prefersReducedMotion() || !("IntersectionObserver" in window)) return;

    const items = [...root.querySelectorAll(REVEAL_TARGETS.join(","))];
    // 같은 묶음 안에서는 순서대로 조금씩 늦게 나타난다(최대 4칸)
    const seen = new Map();
    items.forEach((el) => {
      const group = el.parentElement;
      const n = seen.get(group) || 0;
      seen.set(group, n + 1);
      el.style.setProperty("--reveal-delay", `${Math.min(n, 4) * 70}ms`);
      el.setAttribute("data-reveal", "");
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          el.setAttribute("data-reveal", "in");
          io.unobserve(el);
          // 나타나는 동안만 지연·전환을 쓰고, 끝나면 거둔다
          const finish = () => el.getAttribute("data-reveal") === "in" && el.setAttribute("data-reveal", "done");
          el.addEventListener("transitionend", finish, { once: true });
          setTimeout(finish, 1200);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );
    items.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      items.forEach((el) => {
        el.removeAttribute("data-reveal");
        el.style.removeProperty("--reveal-delay");
      });
    };
  }, [scopeRef]);
}

// 숫자가 화면에 보이면 0에서 목표 값까지 올라간다.
export function CountUp({ to, duration = 1100 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    let raf = 0;
    setValue(0);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setValue(Math.round(to * eased));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration]);

  return (
    <span ref={ref}>
      <span className="sr-only">{to}</span>
      <span aria-hidden="true">{value}</span>
    </span>
  );
}
