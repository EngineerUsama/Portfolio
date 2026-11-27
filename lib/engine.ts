/*
 * Build engine: robot cursors "construct" the page live.
 *
 * - Every element marked data-build="type" | "pop" | "wipe" starts hidden
 *   (CSS: html.build-mode [data-build]:not(.is-built) { visibility: hidden }).
 * - One requestAnimationFrame loop drives cursors, wireframe boxes, reveals
 *   and the guided tour. One IntersectionObserver decides what is eligible.
 * - Anything scrolled past before it was built appears instantly.
 */

export type EngineState = {
  agentsOn: boolean;
  paused: boolean;
  touring: boolean;
  ready: boolean;
};

type Kind = "type" | "pop" | "wipe" | "count";

type Item = {
  el: HTMLElement;
  kind: Kind;
  parent: Item | null;
  eligible: boolean;
  built: boolean;
  active: boolean;
};

type Job = {
  item: Item;
  phase: "glide" | "drag" | "reveal";
  t: number;
  dur: number;
  sx: number;
  sy: number;
  box: HTMLElement | null;
  text: string;
  chars: string[];
  shown: number;
  done: HTMLElement | null;
  rest: HTMLElement | null;
  caret: HTMLElement | null;
};

type Idle = {
  fx: number;
  fy: number;
  tx: number;
  ty: number;
  t: number;
  dur: number;
  wait: number;
};

type Cursor = {
  name: string;
  color: string;
  el: HTMLElement;
  x: number;
  y: number;
  job: Job | null;
  idle: Idle;
  idleSince: number;
};

const AGENTS = [
  { name: "Scout", color: "#38bdf8" },
  { name: "Layout", color: "#a3e635" },
  { name: "Typeset", color: "#fbbf24" },
  { name: "Motion", color: "#c084fc" },
  { name: "QA", color: "#34d399" },
  { name: "Deploy", color: "#fb923c" },
  { name: "Copy", color: "#f472b6" },
  { name: "Lint", color: "#2dd4bf" },
  { name: "Index", color: "#818cf8" },
  { name: "Render", color: "#facc15" },
  { name: "Palette", color: "#4ade80" },
  { name: "Review", color: "#7dd3fc" },
];

const ROBOT_SVG =
  '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">' +
  '<line x1="8" y1="1.6" x2="8" y2="3.6" stroke="#09090b" stroke-width="1.2"/>' +
  '<circle class="ant" cx="8" cy="1.5" r="1.2" fill="#ff3b2f"/>' +
  '<rect x="2" y="3.8" width="12" height="9.6" rx="2.6" fill="#09090b"/>' +
  '<circle class="led" cx="5.7" cy="8.3" r="1.35" fill="#f4f4f5"/>' +
  '<circle class="led" cx="10.3" cy="8.3" r="1.35" fill="#f4f4f5"/>' +
  "</svg>";

const BOOT_SECONDS = 1.5;
const MAX_ACTIVE = 6;
const TOUR_SPEED = 95; // px per second when nothing is waiting to be built
const BOT_SPEED = 1.3; // normal bot working speed
const TOUR_BOT_SPEED = 2.4; // bots work much faster during the tour
const TOUR_KEY = "portfolio-tour";
const AGENTS_KEY = "agents";

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
const rand = (a: number, b: number) => a + Math.random() * (b - a);

const DEFAULT_STATE: EngineState = {
  agentsOn: false,
  paused: false,
  touring: false,
  ready: false,
};

type Tour = { y: number; f: number; stall: number };

class Engine {
  private state: EngineState = DEFAULT_STATE;
  private listeners = new Set<() => void>();

  private inited = false;
  private items: Item[] = [];
  private map = new Map<HTMLElement, Item>();
  private heroItems: Item[] = [];
  private cursors: Cursor[] = [];
  private layer: HTMLElement | null = null;
  private io: IntersectionObserver | null = null;
  private raf = 0;
  private last = 0;
  private clock = 0;
  private booted = false;
  private timers: number[] = [];
  private dirty = true;

  private tourPending = false;
  private autoPending = false;
  private tour: Tour | null = null;

  /* ---------- store API (useSyncExternalStore) ---------- */

  subscribe = (l: () => void) => {
    this.listeners.add(l);
    return () => {
      this.listeners.delete(l);
    };
  };
  getSnapshot = () => this.state;
  getServerSnapshot = () => DEFAULT_STATE;

  private set(patch: Partial<EngineState>) {
    this.state = { ...this.state, ...patch };
    this.listeners.forEach((l) => l());
  }

  /* ---------- lifecycle ---------- */

  init() {
    if (this.inited) return;
    this.inited = true;

    const root = document.documentElement;
    const agentsOn = root.classList.contains("build-mode");

    try {
      this.tourPending = sessionStorage.getItem(TOUR_KEY) === "1";
      if (this.tourPending) sessionStorage.removeItem(TOUR_KEY);
    } catch {
      this.tourPending = false;
    }

    // The tour starts by itself on every visit (unless ?tour=off). Any scroll,
    // touch, key press or click from the visitor cancels it.
    let tourOff = false;
    try {
      tourOff = new URLSearchParams(window.location.search).get("tour") === "off";
    } catch {
      tourOff = false;
    }
    this.autoPending = agentsOn && !tourOff && !this.tourPending;
    if (this.autoPending) this.addAutoCancel();

    this.set({ agentsOn, paused: false, touring: false, ready: !agentsOn });
    window.addEventListener("keydown", this.onKey);
    (window as unknown as { __engineReady?: boolean }).__engineReady = true;

    if (this.tourPending) window.scrollTo(0, 0);

    if (agentsOn) {
      this.startAgents();
    } else if (this.tourPending) {
      this.tourPending = false;
      this.timers.push(window.setTimeout(() => this.beginTour(), 700));
    }
  }

  destroy() {
    if (!this.inited) return;
    this.inited = false;
    window.removeEventListener("keydown", this.onKey);
    window.removeEventListener("scroll", this.onScroll);
    this.removeAutoCancel();
    this.timers.forEach((id) => window.clearTimeout(id));
    this.timers = [];
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.stopTour();
    this.io?.disconnect();
    this.io = null;
    for (const c of this.cursors) if (c.job) this.completeJob(c, true);
    this.cursors = [];
    this.layer?.remove();
    this.layer = null;
    this.booted = false;
    this.clock = 0;
  }

  /* ---------- agents ---------- */

  private startAgents() {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-build]"));
    this.map = new Map();
    this.items = els.map((el) => {
      const raw = el.dataset.build;
      const kind: Kind =
        raw === "type" || raw === "wipe" || raw === "count" ? raw : "pop";
      const item: Item = {
        el,
        kind,
        parent: null,
        eligible: false,
        built: el.classList.contains("is-built"),
        active: false,
      };
      this.map.set(el, item);
      return item;
    });
    for (const item of this.items) {
      const p = item.el.parentElement?.closest<HTMLElement>("[data-build]");
      item.parent = p ? (this.map.get(p) ?? null) : null;
    }

    const layer = document.createElement("div");
    layer.className = "agent-layer";
    layer.setAttribute("aria-hidden", "true");
    document.body.appendChild(layer);
    this.layer = layer;

    const count = window.matchMedia("(max-width: 767px)").matches ? 6 : AGENTS.length;
    this.cursors = AGENTS.slice(0, count).map((a) => this.makeCursor(a, layer));

    this.io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const it = this.map.get(e.target as HTMLElement);
          if (!it || it.built) continue;
          if (e.isIntersecting) {
            it.eligible = true;
          } else {
            it.eligible = false;
            if (e.boundingClientRect.top < 0 && !it.active) this.instant(it);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );
    for (const it of this.items) if (!it.built) this.io.observe(it.el);

    this.clock = 0;
    this.booted = false;
    this.dirty = true;
    window.addEventListener("scroll", this.onScroll, { passive: true });
    this.ensureLoop();
  }

  private onScroll = () => {
    this.dirty = true;
  };

  /** Anything fully above the viewport that was never built appears instantly. */
  private sweep() {
    for (const it of this.items) {
      if (it.built || it.active) continue;
      if (it.el.getBoundingClientRect().bottom < 0) this.instant(it);
    }
  }

  private makeCursor(a: { name: string; color: string }, layer: HTMLElement): Cursor {
    const el = document.createElement("div");
    el.className = "agent";
    el.innerHTML =
      `<svg class="arrow" width="18" height="22" viewBox="0 0 18 22" aria-hidden="true">` +
      `<path d="M2 1.5V17.2L6.1 13.3L8.9 19.6L11.6 18.4L8.9 12.3H14.6Z" fill="${a.color}" stroke="#09090b" stroke-width="1.4" stroke-linejoin="round"/></svg>` +
      `<div class="agent-tag" style="background:${a.color}">${ROBOT_SVG}<span>${a.name}</span></div>`;
    layer.appendChild(el);

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const edge = Math.random() < 0.5;
    const x = edge ? rand(0, vw) : -40;
    const y = edge ? -40 : rand(0, vh);
    const c: Cursor = {
      name: a.name,
      color: a.color,
      el,
      x,
      y,
      job: null,
      idle: { fx: x, fy: y, tx: x, ty: y, t: 1, dur: 1, wait: 0 },
      idleSince: 0,
    };
    this.pickIdleTarget(c);
    this.place(c);
    return c;
  }

  private finishBoot() {
    this.booted = true;
    document.getElementById("boot")?.classList.add("boot-done");
    this.set({ ready: true });
    for (const c of this.cursors) {
      c.idleSince = this.clock;
      c.el.classList.add("on");
    }
    this.heroItems = this.items.filter(
      (it) => !it.built && it.el.getBoundingClientRect().top < window.innerHeight,
    );
  }

  /* ---------- loop ---------- */

  private ensureLoop() {
    if (this.raf) return;
    this.last = 0;
    this.raf = requestAnimationFrame(this.tick);
  }

  private tick = (ts: number) => {
    this.raf = 0;
    const raw = this.last ? Math.min(0.05, (ts - this.last) / 1000) : 0.016;
    this.last = ts;
    const dt = this.state.paused ? 0 : raw;
    this.clock += dt;

    if (this.state.agentsOn && this.cursors.length) {
      if (!this.booted && this.clock >= BOOT_SECONDS) this.finishBoot();
      if (this.dirty) {
        this.dirty = false;
        this.sweep();
      }
      if (this.booted) this.assign();
      for (const c of this.cursors) this.stepCursor(c, dt);

      if (
        (this.tourPending || this.autoPending) &&
        this.booted &&
        this.heroItems.every((i) => i.built)
      ) {
        const auto = !this.tourPending;
        this.tourPending = false;
        this.autoPending = false;
        this.removeAutoCancel();
        // An automatic tour never fights a visitor who is already scrolled down.
        if (!auto || window.scrollY < 40) {
          this.timers.push(window.setTimeout(() => this.beginTour(), 700));
        }
      }
    }

    if (this.tour) this.stepTour(dt);

    if ((this.state.agentsOn && this.cursors.length) || this.tour) {
      this.raf = requestAnimationFrame(this.tick);
    }
  };

  /* ---------- scheduling ---------- */

  private assign() {
    const max = Math.min(MAX_ACTIVE, this.cursors.length);
    let active = this.cursors.filter((c) => c.job).length;
    if (active >= max) return;
    for (const c of this.cursors) {
      if (active >= max) break;
      if (c.job) continue;
      const item = this.nextItem();
      if (!item) break;
      this.startJob(c, item);
      active++;
    }
  }

  private nextItem(): Item | null {
    for (const it of this.items) {
      if (it.built || it.active || !it.eligible) continue;
      if (it.parent && !it.parent.built) continue;
      return it;
    }
    return null;
  }

  private startJob(c: Cursor, item: Item) {
    item.active = true;
    const r = item.el.getBoundingClientRect();
    const tx = clamp(r.left, 8, window.innerWidth - 8);
    const ty = clamp(r.top, 8, window.innerHeight - 8);
    const dist = Math.hypot(tx - c.x, ty - c.y);
    c.job = {
      item,
      phase: "glide",
      t: 0,
      dur: clamp(dist / 2000, 0.3, 0.85),
      sx: c.x,
      sy: c.y,
      box: null,
      text: "",
      chars: [],
      shown: -1,
      done: null,
      rest: null,
      caret: null,
    };
    c.el.classList.add("on");
  }

  private stepCursor(c: Cursor, idleDt: number) {
    const job = c.job;
    if (!job) {
      this.stepIdle(c, idleDt);
      this.place(c);
      return;
    }
    const dt = idleDt * (this.tour ? TOUR_BOT_SPEED : BOT_SPEED);
    const el = job.item.el;
    const r = el.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    if (job.phase === "glide") {
      job.t = Math.min(1, job.t + dt / job.dur);
      const e = easeInOutCubic(job.t);
      c.x = lerp(job.sx, clamp(r.left, 8, vw - 8), e);
      c.y = lerp(job.sy, clamp(r.top, 8, vh - 8), e);
      if (job.t >= 1) this.beginDrag(c, job, r);
    } else if (job.phase === "drag") {
      job.t = Math.min(1, job.t + dt / job.dur);
      const e = easeInOutCubic(job.t);
      const w = r.width * e;
      const h = r.height * e;
      this.drawBox(job, r.left, r.top, w, h, 1);
      c.x = clamp(r.left + w, 8, vw - 8);
      c.y = clamp(r.top + h, 8, vh - 8);
      if (job.t >= 1) this.beginReveal(job);
    } else {
      job.t = Math.min(1, job.t + dt / job.dur);
      this.applyReveal(job);
      const fade = 1 - clamp((job.t - 0.3) / 0.7, 0, 1);
      this.drawBox(job, r.left, r.top, r.width, r.height, fade);
      c.x = clamp(r.right, 8, vw - 8);
      c.y = clamp(r.bottom, 8, vh - 8);
      if (job.t >= 1) this.completeJob(c, false);
    }
    this.place(c);
  }

  private beginDrag(c: Cursor, job: Job, r: DOMRect) {
    job.phase = "drag";
    job.t = 0;
    job.dur = clamp(0.2 + Math.hypot(r.width, r.height) / 3200, 0.25, 0.55);

    const box = document.createElement("div");
    box.className = "wire";
    box.innerHTML =
      '<i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i>' +
      `<b>${c.name} ${job.item.el.tagName.toLowerCase()} ${Math.round(r.width)}x${Math.round(r.height)}</b>`;
    this.layer?.appendChild(box);
    job.box = box;
  }

  private drawBox(job: Job, x: number, y: number, w: number, h: number, opacity: number) {
    const b = job.box;
    if (!b) return;
    b.style.transform = `translate3d(${x}px,${y}px,0)`;
    b.style.width = `${w}px`;
    b.style.height = `${h}px`;
    b.style.opacity = String(opacity);
  }

  private beginReveal(job: Job) {
    const { el, kind } = job.item;
    job.phase = "reveal";
    job.t = 0;
    el.style.visibility = "visible";

    if (kind === "type") {
      job.text = el.textContent ?? "";
      job.chars = Array.from(job.text);
      job.dur = clamp(job.chars.length / 100, 0.3, 1.5);
      el.textContent = "";
      const done = document.createElement("span");
      const caret = document.createElement("span");
      caret.className = "t-caret";
      const rest = document.createElement("span");
      rest.style.visibility = "hidden";
      rest.textContent = job.text;
      el.append(done, caret, rest);
      job.done = done;
      job.caret = caret;
      job.rest = rest;
      job.shown = 0;
    } else if (kind === "count") {
      job.text = el.textContent ?? "";
      job.dur = 1.5;
      el.textContent = `${el.dataset.prefix ?? ""}0${el.dataset.suffix ?? ""}`;
    } else if (kind === "pop") {
      job.dur = 0.4;
      el.style.opacity = "0";
    } else {
      job.dur = 0.65;
      el.style.clipPath = "inset(-10% 100% -10% -2%)";
    }
  }

  private applyReveal(job: Job) {
    const { el, kind } = job.item;
    const t = job.t;
    if (kind === "type") {
      const n = Math.floor(t * job.chars.length);
      if (n !== job.shown && job.done && job.rest) {
        job.shown = n;
        job.done.textContent = job.chars.slice(0, n).join("");
        job.rest.textContent = job.chars.slice(n).join("");
      }
    } else if (kind === "count") {
      const target = Number(el.dataset.count ?? "0");
      const n = Math.round(target * easeOutCubic(t));
      if (n !== job.shown) {
        job.shown = n;
        el.textContent = `${el.dataset.prefix ?? ""}${n}${el.dataset.suffix ?? ""}`;
      }
    } else if (kind === "pop") {
      const e = easeOutBack(t);
      el.style.opacity = String(Math.min(1, t * 2.2));
      el.style.transform = `scale(${0.9 + 0.1 * e})`;
    } else {
      const right = (1 - easeOutCubic(t)) * 100;
      el.style.clipPath = `inset(-10% ${right}% -10% -2%)`;
    }
  }

  private completeJob(c: Cursor, aborted: boolean) {
    const job = c.job;
    if (!job) return;
    const item = job.item;
    if ((job.item.kind === "type" || job.item.kind === "count") && job.phase === "reveal") {
      item.el.textContent = job.text;
    }
    this.markBuilt(item);
    job.box?.remove();
    c.job = null;
    if (!aborted) {
      c.idleSince = this.clock;
      c.idle.fx = c.x;
      c.idle.fy = c.y;
      this.pickIdleTarget(c);
    }
  }

  private markBuilt(item: Item) {
    const s = item.el.style;
    s.visibility = "";
    s.opacity = "";
    s.transform = "";
    s.clipPath = "";
    item.el.classList.add("is-built");
    item.built = true;
    item.active = false;
    item.eligible = false;
    this.io?.unobserve(item.el);
  }

  private instant(item: Item) {
    if (item.built || item.active) return;
    this.markBuilt(item);
  }

  /* ---------- idle wandering ---------- */

  private pickIdleTarget(c: Cursor) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const s = c.idle;
    s.fx = c.x;
    s.fy = c.y;
    s.tx = rand(40, Math.max(80, vw - 120));
    s.ty = rand(70, Math.max(120, vh - 80));
    s.t = 0;
    s.dur = rand(3, 6);
    s.wait = rand(0, 1.2);
  }

  private stepIdle(c: Cursor, dt: number) {
    const s = c.idle;
    if (this.booted) {
      c.el.classList.toggle("on", this.clock - c.idleSince < 6);
    }
    if (s.wait > 0) {
      s.wait -= dt;
      return;
    }
    s.t = Math.min(1, s.t + dt / s.dur);
    const e = easeInOutCubic(s.t);
    c.x = lerp(s.fx, s.tx, e);
    c.y = lerp(s.fy, s.ty, e);
    if (s.t >= 1) this.pickIdleTarget(c);
  }

  private place(c: Cursor) {
    c.el.style.transform = `translate3d(${c.x}px,${c.y}px,0)`;
  }

  /* ---------- controls ---------- */

  togglePause = () => {
    if (!this.state.agentsOn && !this.state.touring) return;
    this.set({ paused: !this.state.paused });
  };

  toggleAgents = () => {
    if (this.state.agentsOn) {
      try {
        localStorage.setItem(AGENTS_KEY, "off");
      } catch {
        /* storage unavailable */
      }
      this.disableAgents();
    } else {
      try {
        localStorage.setItem(AGENTS_KEY, "on");
      } catch {
        /* storage unavailable */
      }
      window.location.href = window.location.pathname;
    }
  };

  private disableAgents() {
    for (const c of this.cursors) if (c.job) this.completeJob(c, true);
    for (const it of this.items) if (!it.built) this.markBuilt(it);
    this.io?.disconnect();
    this.io = null;
    window.removeEventListener("scroll", this.onScroll);
    this.layer?.remove();
    this.layer = null;
    this.cursors = [];
    document.documentElement.classList.remove("build-mode");
    this.set({ agentsOn: false, paused: false, ready: true });
  }

  toggleTour = () => {
    if (this.state.touring) {
      this.stopTour();
      return;
    }
    try {
      sessionStorage.setItem(TOUR_KEY, "1");
    } catch {
      /* storage unavailable */
    }
    window.location.reload();
  };

  private beginTour() {
    const D = document.documentElement.scrollHeight - window.innerHeight;
    if (D <= 0) return;
    this.tour = { y: window.scrollY, f: 0, stall: 0 };
    document.documentElement.style.scrollBehavior = "auto";
    window.addEventListener("wheel", this.onTourInterrupt, { passive: true });
    window.addEventListener("touchmove", this.onTourInterrupt, { passive: true });
    window.addEventListener("keydown", this.onTourInterrupt);
    window.addEventListener("mousedown", this.onTourInterrupt);
    this.set({ touring: true });
    this.ensureLoop();
  }

  /** Content that is on screen (or being built) but not revealed yet. */
  private pendingCount(): number {
    let n = 0;
    for (const it of this.items) {
      if (!it.built && (it.eligible || it.active)) n++;
    }
    return n;
  }

  /**
   * The tour scrolls at a steady pace, but only as fast as the bots can keep
   * up: the more unbuilt content is on screen, the slower it goes (down to a
   * full stop), so the visitor never scrolls past blank space.
   */
  private stepTour(dt: number) {
    const tour = this.tour;
    if (!tour) return;
    const D = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    let pending = 0;
    let target = 1;
    if (this.state.agentsOn) {
      pending = this.pendingCount();
      if (pending === 0) target = 1;
      else if (pending <= 3) target = 0.6;
      else if (pending <= 6) target = 0.3;
      else if (pending <= 10) target = 0.12;
      else target = 0;
      tour.stall = pending > 0 ? tour.stall + dt : 0;
      if (tour.stall > 6) target = Math.max(target, 0.3); // failsafe, never freeze
    }

    // smooth ease in, ease out and speed changes
    tour.f += (target - tour.f) * Math.min(1, dt * 2.2);
    const remaining = D - tour.y;
    const edge = clamp(remaining / 500, 0.06, 1);
    tour.y = Math.min(D, tour.y + TOUR_SPEED * tour.f * edge * dt);
    window.scrollTo(0, tour.y);

    if (D - tour.y < 1 && pending === 0) this.stopTour();
  }

  private addAutoCancel() {
    window.addEventListener("wheel", this.onAutoCancel, { passive: true });
    window.addEventListener("touchmove", this.onAutoCancel, { passive: true });
    window.addEventListener("keydown", this.onAutoCancel);
    window.addEventListener("mousedown", this.onAutoCancel);
  }

  private removeAutoCancel() {
    window.removeEventListener("wheel", this.onAutoCancel);
    window.removeEventListener("touchmove", this.onAutoCancel);
    window.removeEventListener("keydown", this.onAutoCancel);
    window.removeEventListener("mousedown", this.onAutoCancel);
  }

  private onAutoCancel = (e: Event) => {
    if (e.type === "keydown") {
      const k = (e as KeyboardEvent).key;
      const nav = ["Escape", "ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "];
      if (!nav.includes(k)) return;
    }
    if (e.type === "mousedown") {
      const t = e.target as HTMLElement | null;
      if (t && typeof t.closest === "function" && t.closest("[data-dock]")) return;
    }
    this.autoPending = false;
    this.removeAutoCancel();
  };

  private stopTour() {
    window.removeEventListener("wheel", this.onTourInterrupt);
    window.removeEventListener("touchmove", this.onTourInterrupt);
    window.removeEventListener("keydown", this.onTourInterrupt);
    window.removeEventListener("mousedown", this.onTourInterrupt);
    document.documentElement.style.scrollBehavior = "";
    if (this.tour || this.state.touring) {
      this.tour = null;
      this.set({ touring: false });
    }
  }

  private onTourInterrupt = (e: Event) => {
    if (e.type === "keydown") {
      const k = (e as KeyboardEvent).key;
      const stops = ["Escape", "ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "];
      if (!stops.includes(k)) return;
    }
    if (e.type === "mousedown") {
      const t = e.target as HTMLElement | null;
      if (t && typeof t.closest === "function" && t.closest("[data-dock]")) return;
    }
    this.stopTour();
  };

  private onKey = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target as HTMLElement | null;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
    const k = e.key.toLowerCase();
    if (k === "t") this.toggleTour();
    else if (k === "a") this.toggleAgents();
    else if (k === "p") this.togglePause();
  };
}

export const engine = new Engine();
