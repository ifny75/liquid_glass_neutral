const root = document.documentElement;
const cursorLight = document.getElementById("cursorLight");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

let targetX = window.innerWidth / 2;
let targetY = window.innerHeight / 2;
let lightX = targetX;
let lightY = targetY;

function animateLight() {
  lightX += (targetX - lightX) * 0.12;
  lightY += (targetY - lightY) * 0.12;

  if (cursorLight) {
    cursorLight.style.left = `${lightX}px`;
    cursorLight.style.top = `${lightY}px`;
  }

  requestAnimationFrame(animateLight);
}

animateLight();

window.addEventListener("pointermove", (event) => {
  targetX = event.clientX;
  targetY = event.clientY;

  root.style.setProperty("--mx", `${(event.clientX / window.innerWidth) * 100}%`);
  root.style.setProperty("--my", `${(event.clientY / window.innerHeight) * 100}%`);

  if (cursorLight) {
    cursorLight.style.opacity = "1";
  }
});

window.addEventListener("pointerleave", () => {
  if (cursorLight) {
    cursorLight.style.opacity = "0";
  }
});

menuBtn?.addEventListener("click", () => {
  navLinks?.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => navLinks?.classList.remove("open"));
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = `${Math.min(index * 80, 220)}ms`;
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion) {
  document.querySelectorAll(".tilt-card").forEach((card) => {
    let rect;

    card.addEventListener("pointerenter", () => {
      rect = card.getBoundingClientRect();
      card.style.transition = "transform .12s ease, box-shadow .2s ease";
    });

    card.addEventListener("pointermove", (event) => {
      rect = rect || card.getBoundingClientRect();

      const localX = event.clientX - rect.left;
      const localY = event.clientY - rect.top;
      const px = localX / rect.width;
      const py = localY / rect.height;

      const rotateX = (0.5 - py) * 8;
      const rotateY = (px - 0.5) * 10;

      card.style.setProperty("--mx", `${px * 100}%`);
      card.style.setProperty("--my", `${py * 100}%`);
      card.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.01)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transition = "transform .55s cubic-bezier(.18,.84,.24,1), box-shadow .35s ease";
      card.style.transform = "";
      card.style.removeProperty("--mx");
      card.style.removeProperty("--my");
      rect = null;
    });
  });

  document.querySelectorAll(".magnetic").forEach((item) => {
    item.addEventListener("pointermove", (event) => {
      const rect = item.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);

      item.style.transform = `translate(${dx * 0.12}px, ${dy * 0.18}px) translateY(-2px)`;
      item.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
      item.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height) * 100}%`);
    });

    item.addEventListener("pointerleave", () => {
      item.style.transform = "";
      item.style.removeProperty("--mx");
      item.style.removeProperty("--my");
    });
  });
}

const segmented = document.getElementById("segmented");
const buttons = segmented?.querySelectorAll("button") || [];
const thumb = segmented?.querySelector(".thumb");

buttons.forEach((button, index) => {
  button.addEventListener("click", () => {
    buttons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    if (thumb) {
      thumb.style.transform = `translateX(calc(${index} * (100% + 6px)))`;
    }
  });
});

document.querySelectorAll("a[href='#']").forEach((link) => {
  link.addEventListener("click", (event) => event.preventDefault());
});
