// register gsap plugin
gsap.registerPlugin(ScrollTrigger);

/* data: simulated catalog (inline, no fetch) */
const DATA = {
  main: {
    id: "airpods-pro-2",
    name: "AirPods Pro (2nd generation)",
    price: 329.0,
    image:
      "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/airpods-4-anc-select-202409?wid=532&hei=582&fmt=png-alpha&.v=Qklmb1JJend3cVIxSUxIeFBIRk96bThJMURFZUhTTm9tejgvK2t1SGM0Z2o5Z1E1ellDTTZFb0JncEN1V1JWSkoyZWdNMk9CcVkreUdEWkc5LzhTdmhnYWU4aDlESWZ0ano5VnZaZFRrblU",
    desc: "ANC, Adaptive Transparency, USB-C MagSafe Case.",
  },
  suggestions: [
    {
      id: "tech21-translucent-evopop-airpods-4-case-coral",
      name: "Tech21 Translucent EvoPop AirPods 4 Case - Coral",
      price: 54.95,
      image:
        "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/HS5T2?wid=532&hei=582&fmt=png-alpha&.v=U0pldnNTYnREY2orSHVaVzUxbExpd0hqc0NvK2RZTVd5TWVhUDFuQlo0MHIza3FVRkxkcEJQWXJkSGtFUThXb2ZMUFY3TkNnYXBhVUhSTVNDM3BoVFE",
      side: "left",
    },
    {
      id: "home-pod-mini-yellow",
      name: "HomePod mini - Yellow",
      price: 129.0,
      image:
        "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/homepod-mini-select-yellow-202110_FV1?wid=1868&hei=880&fmt=jpeg&qlt=90&.v=K2c3bEwyaWVDeDZkdHpLbHkwcGVSaE4velBNdHlNczA1bWJLdHU3d0dhTzB3REtrUExnSnVSelpEdXZEbDh6emh2cmVWZlJxS3lEakdTNUJ0b3RabElLTjQxSElFZVJPbjF4NEwzYXFKTFBnTDQxbmJZbXlOVlovRDA5RFZocz0",
      side: "left",
    },
    {
      id: "beats-solo-buds-true-wireless-earbuds-transparent-red",
      name: "Beats Solo Buds – True Wireless Earbuds – Transparent Red",
      price: 99.95,
      image:
        "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MUW03?wid=1144&hei=1144&fmt=jpeg&qlt=90&.v=aTRWZEFSZno3NDU2d1ZXTWNkcnppQWtuVHYzMERCZURia3c5SzJFOTlPaHhNQ0ZhdnU4OTFpbitJRmo4UW5zYTFRRVJrTDRqb0U3aHBqMmVoQ0k0dEE",
      side: "right",
    },
    {
      id: "beats-USB-C-to-USB-C",
      name: "Beats USB-C to USB-C Woven Cable (1.5 m / 5 ft) – Rapid Red",
      price: 24.95,
      image:
        "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MDGF4?wid=1144&hei=1144&fmt=jpeg&qlt=90&.v=ZmxPNmYyOHh2UjI1a2s2M1U0YUJVd2tuVHYzMERCZURia3c5SzJFOTlPZ0hUK0w0V09HR093OWR4ZGsxenJnWjh1QXcvcXVUYUhpTUh2a1oxREtSMGc",
      side: "right",
    },
  ],
};

/* helpers */
const fmt = (n) =>
  new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" }).format(
    n,
  );

function imagesReady(container) {
  const imgs = Array.from(container.querySelectorAll("img"));
  if (!imgs.length) return Promise.resolve();
  return Promise.all(
    imgs.map((img) =>
      img.complete
        ? Promise.resolve()
        : new Promise((res) => {
            img.onload = img.onerror = res;
          }),
    ),
  );
}

const FALLBACK_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800">
    <rect width="100%" height="100%" fill="#0a0c10"/>
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
      fill="#708090" font-family="Inter, system-ui, sans-serif" font-size="28">image unavailable</text>
  </svg>`);

/* hero: canvas sequence (pinned) + blackout */
const canvas = document.getElementById("heroSeq");
const ctx = canvas.getContext("2d", { alpha: false });
const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
const nativeW = 1158,
  nativeH = 770,
  nativeRatio = nativeW / nativeH;

function resizeCanvas() {
  const vw = Math.round(window.visualViewport?.width ?? window.innerWidth);
  const vh = Math.round(window.visualViewport?.height ?? window.innerHeight);

  canvas.style.width = vw + "px";
  canvas.style.height = vh + "px";
  canvas.width = Math.round(vw * dpr);
  canvas.height = Math.round(vh * dpr);

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, vw, vh);

  if (seqImg.complete && seqImg.naturalWidth) draw(seqImg);
}

function draw(image) {
  const vw = canvas.width / dpr,
    vh = canvas.height / dpr,
    viewRatio = vw / vh;
  let w, h;
  if (nativeRatio > viewRatio) {
    w = vw;
    h = vw / nativeRatio;
  } else {
    h = vh;
    w = vh * nativeRatio;
  }
  const x = (vw - w) / 2,
    y = (vh - h) / 2;
  ctx.clearRect(0, 0, vw, vh);
  ctx.drawImage(image, x, y, w, h);
}

const frameCount = 148;
const src = (i) =>
  `https://www.apple.com/105/media/us/airpods-pro/2019/1299e2f5_9206_4470_b28e_08307a42f19b/anim/sequence/large/01-hero-lightpass/${String(i).padStart(4, "0")}.jpg`;

const seqImg = new Image();
seqImg.src = src(1);
seqImg.onload = () => {
  resizeCanvas();
  draw(seqImg);
};

addEventListener("resize", resizeCanvas, { passive: true });
addEventListener(
  "orientationchange",
  () => {
    resizeCanvas();
    gsap.delayedCall(0.05, () => ScrollTrigger.refresh());
  },
  { passive: true },
);

(() => {
  for (let i = 2; i <= frameCount; i++) {
    const im = new Image();
    im.src = src(i);
  }
})();

function renderFrame(i) {
  const t = Math.min(frameCount, Math.max(1, i | 0));
  if (seqImg.src.endsWith(`${String(t).padStart(4, "0")}.jpg`)) return;
  seqImg.onload = () => draw(seqImg);
  seqImg.src = src(t);
}

const heroTL = gsap.timeline({
  scrollTrigger: {
    trigger: "#hero",
    start: "top top",
    end: "+=2000",
    scrub: 0.25,
    pin: true,
  },
});
const seqState = { frame: 1 };
heroTL.to(seqState, {
  frame: frameCount,
  ease: "none",
  duration: 1,
  onUpdate() {
    renderFrame(seqState.frame);
  },
});
heroTL.to("#blackout", { opacity: 1, ease: "none", duration: 0.22 }, 0.78);

/* render shop from DATA */
async function renderShop() {
  const card = document.getElementById("productCard");
  card.innerHTML = `
    <figure class="cardMedia">
      <img class="cardImg"
           src="${DATA.main.image}"
           alt="${DATA.main.name}"
           loading="eager" />
    </figure>
    <div class="cardBody">
      <h3 class="cardTitle">${DATA.main.name}</h3>
      <p class="cardDesc">${DATA.main.desc || ""}</p>
      <div class="cardFooter">
        <div class="cardPrice">${fmt(DATA.main.price)}</div>
        <button class="btn" type="button" data-buy>Buy Now</button>
      </div>
    </div>
  `;
  const mainImg = card.querySelector("img");
  mainImg.referrerPolicy = "no-referrer";
  mainImg.addEventListener("error", () => {
    mainImg.src = FALLBACK_SVG;
  });

  const grid = document.getElementById("suggestions");
  grid.innerHTML = "";
  DATA.suggestions.forEach((p, i) => {
    const side =
      p.side && (p.side === "right" || p.side === "left")
        ? p.side
        : i < 2
          ? "left"
          : "right";
    const el = document.createElement("article");
    el.className = `sugCard ${side}`;
    el.innerHTML = `
      <img src="${p.image}" alt="${p.name}" loading="lazy" decoding="async" />
      <div class="sugCardBody">
        <div class="sugCardTitle">${p.name}</div>
        <div class="sugCardFooter">
          <span class="sugCardPrice">${fmt(p.price)}</span>
          <button class="btn" type="button" data-buy>Buy Now</button>
        </div>
      </div>
    `;
    const img = el.querySelector("img");
    img.referrerPolicy = "no-referrer";
    img.addEventListener("error", () => {
      img.src = FALLBACK_SVG;
    });
    grid.appendChild(el);
  });

  await imagesReady(document.getElementById("shop"));
}

/* shop animation (pinned briefly) */
let shopST;
function killShopST() {
  if (shopST) {
    shopST.kill();
    shopST = null;
  }
}

function buildShop() {
  killShopST();

  const card = document.getElementById("productCard");
  const sugs = document.getElementById("suggestions");
  const left = gsap.utils.toArray(".sugCard.left");
  const right = gsap.utils.toArray(".sugCard.right");

  gsap.set(card, { scale: 0.6, opacity: 0, y: 10, transformOrigin: "50% 50%" });
  gsap.set(sugs, { opacity: 0 });
  gsap.set(left, { xPercent: -60, opacity: 0 });
  gsap.set(right, { xPercent: 60, opacity: 0 });

  const cardTl = gsap
    .timeline({ paused: true })
    .to(card, {
      scale: 1,
      opacity: 1,
      y: 0,
      duration: 0.5,
      ease: "power2.out",
    });

  const itemsTl = gsap
    .timeline({ paused: true })
    .to(sugs, { opacity: 1, duration: 0.2, ease: "power1.out" })
    .to(
      left[0],
      { xPercent: 0, opacity: 1, duration: 0.45, ease: "power2.out" },
      ">-0.05",
    )
    .to(
      left[1],
      { xPercent: 0, opacity: 1, duration: 0.45, ease: "power2.out" },
      ">-0.15",
    )
    .to(
      right[0],
      { xPercent: 0, opacity: 1, duration: 0.45, ease: "power2.out" },
      ">-0.15",
    )
    .to(
      right[1],
      { xPercent: 0, opacity: 1, duration: 0.45, ease: "power2.out" },
      ">-0.15",
    );

  shopST = ScrollTrigger.create({
    id: "shop-master",
    trigger: "#shop",
    start: "top top",
    end: () => "+=" + Math.max(1000, innerHeight * 1.2),
    pin: true,
    anticipatePin: 1,
    scrub: true,
    onUpdate(self) {
      const p = self.progress;
      cardTl.progress(
        gsap.utils.clamp(0, 1, gsap.utils.mapRange(0.0, 0.5, 0, 1, p)),
      );
      itemsTl.progress(
        gsap.utils.clamp(0, 1, gsap.utils.mapRange(0.5, 1.0, 0, 1, p)),
      );
    },
  });
}

/* floating cta: move left -> right, morph in shop, do nothing on click */
(() => {
  const cta = document.getElementById("floatingCta");
  const ctaLabel = cta?.querySelector(".ctaLabel");
  const ctaIcon = cta?.querySelector(".ctaIcon");
  const cartBadge = document.getElementById("cartBadge");
  if (!cta || !ctaLabel || !ctaIcon || !cartBadge) return;

  let cartCount = 0;
  function bumpCart(n = 1) {
    cartCount += n;
    cartBadge.textContent = String(cartCount);
  }

  function setCtaX(progress) {
    const styles = getComputedStyle(cta);
    const leftStart = parseFloat(styles.left) || 0;
    const rightMargin = 16;
    const maxX = Math.max(
      0,
      window.innerWidth - rightMargin - cta.offsetWidth - leftStart,
    );
    gsap.set(cta, { x: maxX * progress });
  }

  ScrollTrigger.create({
    start: 0,
    end: () => ScrollTrigger.maxScroll(window),
    scrub: true,
    invalidateOnRefresh: true,
    onUpdate(self) {
      setCtaX(self.progress);
    },
  });

  new ResizeObserver(() => ScrollTrigger.refresh()).observe(cta);
  gsap.delayedCall(0, () => ScrollTrigger.refresh());

  const circleSize = () => {
    const v = getComputedStyle(document.documentElement)
      .getPropertyValue("--ctaSize")
      .trim();
    const px =
      parseFloat(v) || Math.max(44, Math.min(56, window.innerWidth * 0.065));
    return px;
  };

  const ctaMorphTl = gsap
    .timeline({ paused: true })
    .set(cta, { gap: 0, justifyContent: "center", overflow: "hidden" }, 0)
    .to(ctaLabel, { opacity: 0, x: 6, duration: 0.15, ease: "power1.out" }, 0)
    .to(
      cta,
      {
        width: () => circleSize(),
        height: () => circleSize(),
        padding: 0,
        borderRadius: "9999px",
        duration: 0.28,
        ease: "power2.inOut",
      },
      0,
    )
    .to(
      ctaIcon,
      { opacity: 1, width: "auto", duration: 0.2, ease: "power1.out" },
      0.08,
    )
    .set(ctaLabel, { display: "none" });

  ScrollTrigger.create({
    trigger: "#shop",
    start: "top bottom",
    end: "top center",
    scrub: true,
    onUpdate(self) {
      ctaMorphTl.progress(self.progress);
    },
  });

  function bindBuyButtons() {
    document.querySelectorAll(".shop [data-buy]").forEach((btn) => {
      if (btn.dataset.ctaBound) return;
      btn.dataset.ctaBound = "1";
      btn.addEventListener("click", () => bumpCart(1));
    });
  }

  // cta click does nothing
  cta.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
  });

  // expose binder so boot can call after render
  window.__bindBuyButtons = bindBuyButtons;
})();

/* boot */
(async function boot() {
  resizeCanvas();
  await renderShop();
  window.__bindBuyButtons && window.__bindBuyButtons();
  await imagesReady(document.getElementById("shop"));
  buildShop();
  ScrollTrigger.refresh();
})();
