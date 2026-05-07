// 浙大城院 MC 协会官网 - 交互逻辑

(function () {
  "use strict";

  // ===== 导航：滚动样式与移动端切换 =====
  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.querySelector(".nav__menu");

  if (toggle && menu) {
    toggle.addEventListener("click", () => menu.classList.toggle("open"));
    menu.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => menu.classList.remove("open"))
    );
  }

  window.addEventListener("scroll", () => {
    if (!nav) return;
    if (window.scrollY > 80) {
      nav.style.background = "rgba(26, 31, 43, 0.98)";
    } else {
      nav.style.background = "rgba(26, 31, 43, 0.92)";
    }
  });

  // ===== 滚动入场动画 =====
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // ===== 倒计时 =====
  // 目标：下一年的迎新（设为下一个 9 月 13 日）
  function nextTarget() {
    const now = new Date();
    let year = now.getFullYear();
    let target = new Date(year, 8, 13, 0, 0, 0); // 9 月 = month 8
    if (target.getTime() <= now.getTime()) {
      target = new Date(year + 1, 8, 13, 0, 0, 0);
    }
    return target;
  }

  const target = nextTarget();
  const cells = {
    d: document.querySelector('[data-cd="d"]'),
    h: document.querySelector('[data-cd="h"]'),
    m: document.querySelector('[data-cd="m"]'),
    s: document.querySelector('[data-cd="s"]'),
  };

  function pad(n) {
    return n < 10 ? "0" + n : "" + n;
  }

  function tick() {
    if (!cells.d) return;
    const now = new Date();
    let diff = Math.max(0, target.getTime() - now.getTime()) / 1000;
    const d = Math.floor(diff / 86400);
    diff -= d * 86400;
    const h = Math.floor(diff / 3600);
    diff -= h * 3600;
    const m = Math.floor(diff / 60);
    const s = Math.floor(diff - m * 60);
    cells.d.textContent = pad(d);
    cells.h.textContent = pad(h);
    cells.m.textContent = pad(m);
    cells.s.textContent = pad(s);
  }
  tick();
  setInterval(tick, 1000);

  // ===== 年份 =====
  const y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();
})();
