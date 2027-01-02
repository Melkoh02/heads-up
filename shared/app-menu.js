// The menu that links Melkoh's apps together: <app-menu current="swap"></app-menu>
// The original is app-menu/ in github.com/Melkoh02/melkoh.dev. Change it there, then run
// "node app-menu/share.js" to copy it into every app.
//
// Colors: --app-menu-ground, --app-menu-ink, --app-menu-hover. Sizes: --app-menu-height, --app-menu-logo.
// --app-menu-dots: none shows the logo alone. free-space leaves the space bar to the app while the menu is closed.

/** Each icon is drawn on a 32 by 32 tile. */
export const APPS = [
  {
    id: "snip",
    name: "Snip",
    url: "https://snip.melkoh.dev/",
    tile: "#1b1b1b",
    art: '<rect x="5" y="17" width="12" height="8" rx="1.5" fill="#74b8ee"/><rect x="18.5" y="17" width="8.5" height="8" rx="1.5" fill="#f0c64a"/><rect x="10" y="7" width="12" height="8" rx="1.5" fill="#79cf9f"/>',
  },
  {
    id: "snap",
    name: "Snap",
    url: "https://snap.melkoh.dev/",
    tile: "#1b1b1b",
    art: '<rect x="5" y="5" width="15" height="15" rx="1.5" fill="#f0c64a"/><g stroke="#1b1b1b" stroke-width="1.5"><rect x="8.5" y="8.5" width="15" height="15" rx="1.5" fill="#79cf9f"/><rect x="12" y="12" width="15" height="15" rx="1.5" fill="#74b8ee"/></g>',
  },
  {
    id: "swap",
    name: "Swap",
    url: "https://swap.melkoh.dev/",
    tile: "#1b1b1b",
    art: '<path d="M7 5h11.5a1.5 1.5 0 0 1 1.5 1.5V13h-6a2 2 0 0 0-2 2v6H7a1.5 1.5 0 0 1-1.5-1.5v-13A1.5 1.5 0 0 1 7 5z" fill="#f0c64a"/><rect x="13.5" y="14.5" width="13" height="12.5" rx="1.5" fill="#74b8ee"/><path d="M22.5 6.5a4 4 0 0 1 3 3.8v1.2m-1.9-1.6 1.9 1.9 1.9-1.9M9.5 25.5a4 4 0 0 1-2-3" fill="none" stroke="#79cf9f" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  {
    id: "step",
    name: "Step",
    url: "https://step.melkoh.dev/",
    tile: "#1b1b1b",
    art: '<rect x="5.5" y="19" width="6" height="7.5" rx="1.5" fill="#79cf9f"/><rect x="13" y="12.5" width="6" height="14" rx="1.5" fill="#74b8ee"/><rect x="20.5" y="6" width="6" height="20.5" rx="1.5" fill="#f0c64a"/>',
  },
  {
    id: "skip",
    name: "Skip",
    url: "https://skip.melkoh.dev/",
    tile: "#1b1b1b",
    art: '<rect x="4.5" y="18.5" width="7" height="7" rx="2" fill="#79cf9f"/><rect x="20.5" y="18.5" width="7" height="7" rx="2" fill="#74b8ee"/><rect x="12.5" y="7.5" width="7" height="7" rx="2" fill="#f0c64a"/>',
  },
  {
    id: "games",
    name: "Games",
    url: "https://games.melkoh.dev/",
    tile: "#f9b9d4",
    art: '<g transform="translate(-4.86 .71) scale(.0745)"><path d="M90 420V270C90 130 175 60 280 60s190 70 190 210v150Z" fill="#f0502b"/><path d="M84 250C70 110 165 28 280 28s210 82 196 222c-36-80-96-100-196-100S120 170 84 250Z" fill="#1c1022"/><g transform="rotate(-4 280 170)"><rect x="92" y="82" width="376" height="176" rx="26" fill="#1c1022"/><rect x="106" y="96" width="348" height="148" rx="14" fill="#fff"/><path d="M178 218L178 218Q207 218 219 206Q231 195 231 181L231 181L197 181Q197 189 192 192Q186 196 177 196L177 196Q168 196 162 191Q156 187 156 173L156 173Q156 159 162 155Q168 150 177 150L177 150Q187 150 192 154Q197 157 197 165L197 165L231 165Q231 151 219 140Q207 129 178 129L178 129Q149 129 136 140Q122 152 122 173L122 173Q122 194 136 206Q149 218 178 218M279 218L279 218Q285 218 290 217Q295 216 300 215Q304 214 308 212Q311 210 312 208L312 208L315 217L343 217L343 172Q343 161 337 154Q331 147 320 143Q308 140 292 140L292 140Q284 140 276 141Q268 142 261 144Q254 145 249 148Q243 151 241 155L241 155L272 167Q274 165 277 164Q280 162 284 161Q288 161 292 161L292 161Q298 161 302 161Q306 162 308 164Q310 166 310 169L310 169L310 170L281 170Q271 170 263 171Q255 173 250 176Q245 178 242 183Q239 187 239 193L239 193Q239 200 242 204Q245 209 250 212Q255 215 262 217Q270 218 279 218M286 198L286 198Q283 198 280 198Q278 198 276 197Q274 196 273 195Q272 194 272 192L272 192Q272 191 273 189Q274 188 276 188Q277 187 280 187Q282 187 286 187L286 187L310 187L310 191Q308 193 304 195Q300 196 295 197Q291 198 286 198M409 218L409 218Q422 218 433 216L433 216L433 195Q426 197 420 197L420 197Q415 197 411 196Q408 194 408 188L408 188L408 162L438 162L438 141L408 141L408 122L375 122L375 141L352 141L352 162L375 162L375 195Q375 208 386 213Q396 218 409 218" fill="#1c1022"/></g><circle cx="205" cy="318" r="38" fill="#fff"/><circle cx="355" cy="318" r="38" fill="#fff"/><circle cx="211" cy="302" r="18" fill="#1c1022"/><circle cx="349" cy="302" r="18" fill="#1c1022"/><path d="M238 380c24 20 60 20 84 0" fill="none" stroke="#1c1022" stroke-width="13" stroke-linecap="round"/></g>',
  },
  {
    id: "self-tracker",
    name: "Self Tracker",
    url: "https://selftrack.melkoh.dev/",
    tile: "#2a6a6d",
    art: '<path d="M6.4 16h4.8l3.2-6.4 3.2 12.8 3.2-6.4h4.8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  {
    id: "froggy",
    name: "Froggy",
    url: "https://froggy.melkoh.dev/",
    tile: "#ffe5a8",
    art: '<g transform="translate(16 16) scale(.0594) translate(-256 -256)"><circle cx="256" cy="268" r="160" fill="#5bae3f"/><ellipse cx="256" cy="348" rx="120" ry="44" fill="#87d86b" opacity=".55"/><circle cx="190" cy="146" r="62" fill="#5bae3f"/><circle cx="322" cy="146" r="62" fill="#5bae3f"/><circle cx="190" cy="146" r="44" fill="#fff"/><circle cx="322" cy="146" r="44" fill="#fff"/><circle cx="190" cy="152" r="22" fill="#1a1a1a"/><circle cx="322" cy="152" r="22" fill="#1a1a1a"/><path d="M188 286Q256 342 324 286" fill="none" stroke="#1f4513" stroke-width="12" stroke-linecap="round"/><ellipse cx="148" cy="288" rx="22" ry="14" fill="#f47a85" opacity=".55"/><ellipse cx="364" cy="288" rx="22" ry="14" fill="#f47a85" opacity=".55"/></g>',
  },
  {
    id: "kin",
    name: "Kin",
    url: "https://kin.melkoh.dev/",
    tile: "#7b2d26",
    art: '<path d="M4 6h12v2h-2v7.5L21 8h-2V6h9v2h-2.5l-6.7 7L26 24h2v2H18v-2h2l-4.8-6.4L14 19v5h2v2H4v-2h4V8H4z" fill="#f6eddc"/>',
  },
];

/** What the button is called, and the link to the rest. */
const WORDS = {
  en: ["All apps", "More on melkoh.dev"],
  es: ["Todas las apps", "Más en melkoh.dev"],
  pt: ["Todos os apps", "Mais em melkoh.dev"],
  fr: ["Toutes les applis", "Plus sur melkoh.dev"],
  de: ["Alle Apps", "Mehr auf melkoh.dev"],
  it: ["Tutte le app", "Altro su melkoh.dev"],
  zh: ["所有应用", "更多内容见 melkoh.dev"],
  hi: ["सभी ऐप", "melkoh.dev पर और देखें"],
  ar: ["كل التطبيقات", "المزيد على melkoh.dev"],
  ja: ["すべてのアプリ", "melkoh.dev でもっと見る"],
};

const STYLES = `
:host { display: inline-flex; flex: none; }
:host([hidden]) { display: none; }
button, a { color: inherit; font: inherit; text-decoration: none; -webkit-tap-highlight-color: transparent; }
button { display: flex; align-items: center; gap: 6px; height: var(--app-menu-height, 36px); margin: 0; padding: 0 6px; border: 0; border-radius: 10px; background: none; cursor: pointer; touch-action: manipulation; }
button.open { background: var(--app-menu-hover, #3a3a3a); }
:focus-visible { outline: 2px solid currentColor; outline-offset: 1px; }
svg { display: block; flex: none; }
.app { border-radius: 24%; }
button .app { width: var(--app-menu-logo, 28px); height: var(--app-menu-logo, 28px); }
.dots { display: var(--app-menu-dots, block); width: max(12px, var(--app-menu-logo, 28px) * .3); aspect-ratio: 1; fill: currentColor; opacity: .65; }
.menu { display: none; }
.menu:popover-open { display: block; }
.menu { position: fixed; inset: auto; box-sizing: border-box; width: min(304px, calc(100vw - 16px)); margin: 0; padding: 12px; overflow: auto; overscroll-behavior: contain; border: 0; border-radius: 20px; outline: 0; background: var(--app-menu-ground, #262626); color: var(--app-menu-ink, #f2f2f2); box-shadow: 0 10px 36px #0006, 0 0 0 1px #8883; font-size: 13.5px; font-weight: 600; line-height: 1.3; letter-spacing: normal; text-align: center; }
ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; margin: 0; padding: 0; list-style: none; }
li a { display: grid; justify-items: center; gap: 7px; padding: 10px 2px 8px; border-radius: 14px; }
li .app { width: 50px; height: 50px; }
[aria-current] { background: var(--app-menu-hover, #3a3a3a); }
.more { display: block; margin-top: 8px; padding: 13px 0; border-radius: 14px; font-size: 14px; }
@media (max-height: 440px) { .menu { width: min(460px, calc(100vw - 16px)); } ul { grid-template-columns: repeat(5, minmax(0, 1fr)); } }
@media (hover: hover) { button:hover, a[href]:hover { background: var(--app-menu-hover, #3a3a3a); } }
@media (prefers-reduced-motion: no-preference) {
  button, a { transition: background .15s; }
  .menu:popover-open { animation: open .32s cubic-bezier(.3, 1.3, .5, 1); }
  li .app { transition: transform .3s cubic-bezier(.3, 1.6, .5, 1); }
  @media (hover: hover) { a[href]:hover .app { transform: translateY(-3px) scale(1.06); } }
  a[href]:active .app, button:active .app { transform: scale(.94); }
}
@keyframes open { from { opacity: 0; transform: scale(.88); } }
`;

const icon = ({ tile, art }) =>
  `<svg class="app" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" fill="${tile}"/>${art}</svg>`;

const DOTS = [1.5, 6, 10.5]
  .flatMap(y =>
    [1.5, 6, 10.5].map(x => `<circle cx="${x}" cy="${y}" r="1.4"/>`),
  )
  .join("");

const EDGE = 8;

function define() {
  class AppMenu extends HTMLElement {
    connectedCallback() {
      if (!this.shadowRoot) this.build();
      this.translate();
      this.language = new MutationObserver(() => this.translate());
      this.language.observe(document.documentElement, {
        attributeFilter: ["lang"],
      });
    }

    disconnectedCallback() {
      this.language.disconnect();
      this.follow?.abort();
    }

    build() {
      const current = APPS.find(
        ({ id }) => id === this.getAttribute("current"),
      );
      const root = this.attachShadow({ mode: "open" });
      // The app you are in is shown, but leads nowhere: opening it again could lose work.
      root.innerHTML = `<style>${STYLES}</style>
        <button type="button" popovertarget="menu">${icon(current ?? APPS[0])}<svg class="dots" viewBox="0 0 12 12" aria-hidden="true">${DOTS}</svg></button>
        <nav class="menu" id="menu" popover tabindex="-1" autofocus>
          <ul>${APPS.map(app => `<li><a ${app === current ? 'aria-current="page"' : `href="${app.url}" target="_blank" rel="noopener"`}>${icon(app)}<span translate="no">${app.name}</span></a></li>`).join("")}</ul>
          <a class="more" href="https://melkoh.dev/" target="_blank" rel="noopener"></a>
        </nav>`;
      this.button = root.querySelector("button");
      this.menu = root.querySelector("nav");

      this.menu.addEventListener("toggle", () => this.toggled());
      this.menu.addEventListener("click", ({ target }) => {
        if (target.closest("a[href]")) this.menu.hidePopover();
      });
      this.button.addEventListener("click", () => {
        // Browsers from before 2024 may not know popovers. The website lists the same apps.
        if (!this.menu.showPopover)
          window.open("https://melkoh.dev/", "_blank", "noopener");
      });
      // The app's own shortcuts would act on keys meant for the menu.
      const stop = event => {
        const presses =
          (event.key === " " || event.key === "Enter") &&
          !this.hasAttribute("free-space") &&
          this.button.matches(":focus-visible");
        if (this.open || presses) event.stopPropagation();
      };
      this.addEventListener("keydown", stop);
      this.addEventListener("keyup", stop);
    }

    get open() {
      return this.button.classList.contains("open");
    }

    toggled() {
      const open = this.menu.matches(":popover-open");
      this.button.classList.toggle("open", open);
      this.follow?.abort();
      if (!open) {
        // Without this the focus is lost, unless something else has taken it.
        if ([this, document.body].includes(document.activeElement))
          this.button.focus({ preventScroll: true });
        return;
      }
      this.place();
      this.follow = new AbortController();
      const options = {
        signal: this.follow.signal,
        capture: true,
        passive: true,
      };
      window.addEventListener("resize", () => this.place(), options);
      window.addEventListener("scroll", () => this.place(), options);
    }

    /** Under the button, or above it where there is more room. Never past the edge of the screen. */
    place() {
      const at = this.button.getBoundingClientRect();
      const { clientWidth: width, clientHeight: height } =
        document.documentElement;
      const { style, offsetWidth, scrollHeight } = this.menu;
      const below = height - at.bottom - 6 - EDGE;
      const above = at.top - 6 - EDGE;
      const up = scrollHeight > below && above > below;
      const left = Math.max(
        EDGE,
        Math.min(at.left, width - offsetWidth - EDGE),
      );
      style.left = `${left}px`;
      style.top = up ? "auto" : `${at.bottom + 6}px`;
      style.bottom = up ? `${window.innerHeight - at.top + 6}px` : "auto";
      style.maxHeight = `${Math.max(up ? above : below, 120)}px`;
      style.transformOrigin = `${at.left - left + 20}px ${up ? "100%" : "0"}`;
    }

    translate() {
      const language = document.documentElement.lang.slice(0, 2);
      const [label, more] = WORDS[language] ?? WORDS.en;
      this.button.setAttribute("aria-label", label);
      this.button.title = label;
      this.menu.setAttribute("aria-label", label);
      this.menu.querySelector(".more").textContent = more;
    }
  }
  customElements.define("app-menu", AppMenu);
}

// Tests load the apps without a browser.
if (typeof customElements !== "undefined" && !customElements.get("app-menu"))
  define();
