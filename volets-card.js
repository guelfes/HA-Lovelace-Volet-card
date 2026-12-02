/*
 * Carte Volets — custom:volets-card
 *
 * Volets de Home Assistant rangés par pièce, dans le style des cartes MyElectricalData :
 * ouverture, arrêt, fermeture et position directe.
 * Sans configuration, la carte trouve seule les volets et leurs pièces (zones de Home Assistant).
 */
(() => {
const CARD_VERSION = "0.2.2";

const DEFAULTS = {
  title: "",
  icon: "mdi:window-shutter",
  areas: [],
  exclude: [],
  order: [],
  area_order: [],
  position_entities: [],
  action_entities: [],
  show_position: true,
  show_global_controls: true,
  layout: "list",
  show_header: true,
  theme: "v2",
  language: "auto",
};

/* ---------------------------------------------------------------- textes */

const I18N = {
  fr: {
    title: "Volets", open_all: "Ouvrir tout", stop_all: "Tout arrêter", close_all: "Fermer tout",
    room_open: "Ouvrir", room_stop: "Arrêter", room_close: "Fermer",
    open: "Ouvert", closed: "Fermé", opening: "En ouverture", closing: "En fermeture", stopped: "Arrêté", unavailable: "Indisponible",
    n_open: { one: "{n} volet ouvert", other: "{n} volets ouverts" }, all_closed: "Tous les volets sont fermés",
    room_count: "{open}/{n}", other_room: "Autres volets", position: "Position",
    details: "Plus de réglages", more: "Fiche complète",
    none: "Aucun volet trouvé", none_hint: "Ajoutez des volets dans Home Assistant, ou vérifiez les options areas et exclude de la carte.",
    toggle: "Ouvrir ou fermer", hold: "Appui : ouvrir ou fermer ; appui long : fiche du volet", collapse: "Replier ou déplier la pièce",
    open_action: "Ouvrir", stop_action: "Arrêter", close_action: "Fermer",
  },
  en: {
    title: "Shutters", open_all: "Open all", stop_all: "Stop all", close_all: "Close all",
    room_open: "Open", room_stop: "Stop", room_close: "Close",
    open: "Open", closed: "Closed", opening: "Opening", closing: "Closing", stopped: "Stopped", unavailable: "Unavailable",
    n_open: { one: "{n} shutter open", other: "{n} shutters open" }, all_closed: "All shutters are closed",
    room_count: "{open}/{n}", other_room: "Other shutters", position: "Position",
    details: "More settings", more: "Full details",
    none: "No shutters found", none_hint: "Add shutters to Home Assistant, or check the card's areas and exclude options.",
    toggle: "Open or close", hold: "Tap: open or close; long press: shutter details", collapse: "Collapse or expand the room",
    open_action: "Open", stop_action: "Stop", close_action: "Close",
  },
  pl: {
    title: "Rolety", open_all: "Otwórz wszystko", stop_all: "Zatrzymaj wszystko", close_all: "Zamknij wszystko",
    room_open: "Otwórz", room_stop: "Zatrzymaj", room_close: "Zamknij",
    open: "Otwarte", closed: "Zamknięte", opening: "Otwarcie", closing: "Zamykanie", stopped: "Zatrzymane", unavailable: "Niedostępne",
    n_open: { one: "{n} rolety otwarte", few: "{n} rolety otwarte", many: "{n} rolet otwartych", other: "{n} rolet otwartych" },
    all_closed: "Wszystkie rolety są zamknięte", room_count: "{open}/{n}", other_room: "Inne rolety", position: "Pozycja",
    details: "Więcej ustawień", more: "Szczegóły",
    none: "Nie znaleziono rolet", none_hint: "Dodaj rolety w Home Assistant lub sprawdź opcje areas i exclude karty.",
    toggle: "Otwórz lub zamknij", hold: "Dotknij: otwórz lub zamknij; przytrzymaj: szczegóły", collapse: "Zwiń lub rozwiń pomieszczenie",
    open_action: "Otwórz", stop_action: "Zatrzymaj", close_action: "Zamknij",
  },
};

const EDITOR_LABELS = {
  fr: { title: "Titre (Volets par défaut)", icon: "Icône", areas: "Pièces affichées (toutes si vide)", exclude: "Volets à masquer",
    order: "Ordre des volets", area_order: "Ordre des pièces", position_entities: "Volets avec réglage de position", action_entities: "Volets avec boutons uniquement",
    layout: "Affichage", show_header: "Afficher l'en-tête (titre et icône)", show_position: "Afficher la position", show_global_controls: "Afficher les commandes globales",
    theme: "Couleurs de la carte", language: "Langue" },
  en: { title: "Title (Shutters by default)", icon: "Icon", areas: "Rooms shown (all if empty)", exclude: "Shutters to hide",
    order: "Shutter order", area_order: "Room order", position_entities: "Shutters with position control", action_entities: "Shutters with buttons only",
    layout: "Layout", show_header: "Show the header (title and icon)", show_position: "Show position", show_global_controls: "Show global controls",
    theme: "Card colours", language: "Language" },
  pl: { title: "Tytuł (domyślnie Rolety)", icon: "Ikona", areas: "Pokazane pomieszczenia (wszystkie, jeśli puste)", exclude: "Ukryte rolety",
    order: "Kolejność rolet", area_order: "Kolejność pomieszczeń", position_entities: "Rolety z regulacją pozycji", action_entities: "Rolety tylko z przyciskami",
    layout: "Układ", show_header: "Pokaż nagłówek (tytuł i ikona)", show_position: "Pokaż pozycję", show_global_controls: "Pokaż globalne sterowanie",
    theme: "Kolory karty", language: "Język" },
};

const EDITOR_HELP = {
  fr: { layout: "Par défaut : liste. Boutons : appui pour ouvrir ou fermer.",
    order: "Liste les volets dans l'ordre souhaité; les autres suivent par ordre alphabétique.",
    area_order: "Liste les pièces dans l'ordre souhaité.",
    position_entities: "Liste les volets pour lesquels le curseur de position doit être affiché.",
    action_entities: "Liste les volets sans réglage de position: seulement ouvrir, arrêter et fermer.",
    theme: "Par défaut : bleu nuit.", language: "Par défaut : langue de Home Assistant.",
    show_position: "Affiche le pourcentage d'ouverture.", show_global_controls: "Ouvre, arrête ou ferme tous les volets.",
    show_header: "Décoché : une ligne discrète à la place, pour poser la carte sous une autre." },
  en: { layout: "Default: list. Buttons: tap to open or close.",
    order: "Lists shutters in the desired order; remaining shutters follow alphabetically.",
    area_order: "Lists rooms in the desired order.",
    position_entities: "Lists shutters that should display a position slider.",
    action_entities: "Lists shutters without position control: open, stop and close only.",
    theme: "Default: night blue.", language: "Default: Home Assistant language.",
    show_position: "Shows the opening percentage.", show_global_controls: "Opens, stops or closes all shutters.",
    show_header: "Unchecked: a discreet line instead, to place the card under another one." },
  pl: { layout: "Domyślnie: lista. Przyciski: dotknij, aby otworzyć lub zamknąć.",
    theme: "Domyślnie: granatowy.", language: "Domyślnie: język Home Assistant.",
    show_position: "Pokazuje procent otwarcia.", show_global_controls: "Otwiera, zatrzymuje lub zamyka wszystkie rolety.",
    show_header: "Odznaczone: dyskretna linia, aby umieścić kartę pod inną." },
};
/** Langue de l'interface pour l'éditeur (Home Assistant ne lui passe pas toujours hass). */
const uiLang = () => String(document.querySelector("home-assistant")?.hass?.locale?.language || navigator.language || "fr").slice(0, 2);

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
/**
 * Nom court : sans le nom de la pièce ni le mot du type d'appareil, où qu'ils soient
 * (« Volet Salon Centre » dans la pièce Salon → « Centre »). Nom complet si rien ne reste.
 */
const KIND_WORDS = new Set(["volet", "volets", "cover", "shutter", "shutters", "store", "stores", "rolety", "roleta"]);
const LINK_WORDS = new Set(["de", "du", "des", "d", "la", "le", "les", "l", "of", "the", "w", "na"]);
const fold = (w) => w.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
const shortName = (name, area, kinds) => {
  const words = String(name).split(/\s+/).filter(Boolean);
  const keep = words.map(() => true);
  // la pièce entière, puis chacune de ses parties (« Salle de bain & WC » → « Salle de bain », « WC »)
  const areas = [String(area || ""), ...String(area || "").split(/\s*(?:&|\/|\+|,|\bet\b|\band\b|\bi\b)\s*/i)];
  for (const part of areas) {
    const areaW = part.split(/\s+/).map(fold).filter(Boolean);
    if (!areaW.length) continue;
    for (let i = 0; i + areaW.length <= words.length; i++) {
      if (areaW.every((a, j) => keep[i + j] && fold(words[i + j]) === a)) for (let j = 0; j < areaW.length; j++) keep[i + j] = false;
    }
  }
  words.forEach((w, i) => { if (kinds.has(fold(w))) keep[i] = false; });
  let out = words.filter((w, i) => keep[i]);
  while (out.length && LINK_WORDS.has(fold(out[0]))) out.shift();
  while (out.length && LINK_WORDS.has(fold(out[out.length - 1]))) out.pop();
  if (!out.length) return String(name);
  const s = out.join(" ");
  return s.charAt(0).toUpperCase() + s.slice(1);
};
const store = {
  get(k, d) { try { const v = JSON.parse(window.localStorage.getItem(k)); return v ?? d; } catch (e) { return d; } },
  set(k, v) { try { window.localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } },
};
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const rgbCss = (c) => (Array.isArray(c) && c.length >= 3 ? `rgb(${c.slice(0, 3).map((x) => clamp(Number(x) || 0, 0, 255)).join(",")})` : null);
/** Couleur approximative d'un blanc (Kelvin) pour l'icône et le curseur. */
const kelvinCss = (k) => {
  const t = clamp((Number(k) - 2000) / 4500, 0, 1);
  const mix = (a, b) => Math.round(a + (b - a) * t);
  return `rgb(${mix(255, 220)},${mix(176, 234)},${mix(92, 255)})`;
};

class VoletsCard extends HTMLElement {
  constructor() {
    super();
    // fin d'un glissement de curseur : la carte se remet à jour
    this._release = () => { if (this._dragging) { this._dragging = false; this._sig = null; this._render(); } };
  }

  static getStubConfig() {
    return {};
  }

  /** Éditeur visuel : formulaire de Home Assistant. */
  static getConfigForm() {
    return {
      schema: [
        { type: "grid", name: "", schema: [
          { name: "title", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } },
        ] },
        { name: "areas", selector: { area: { multiple: true, entity: { domain: "cover" } } } },
        { name: "area_order", selector: { area: { multiple: true, entity: { domain: "cover" } } } },
        { name: "exclude", selector: { entity: { multiple: true, filter: { domain: "cover" } } } },
        { name: "order", selector: { entity: { multiple: true, filter: { domain: "cover" } } } },
        { name: "position_entities", selector: { entity: { multiple: true, filter: { domain: "cover" } } } },
        { name: "action_entities", selector: { entity: { multiple: true, filter: { domain: "cover" } } } },
        { type: "grid", name: "", schema: [
          { name: "show_position", selector: { boolean: {} } },
          { name: "show_global_controls", selector: { boolean: {} } },
        ] },
        { name: "layout", selector: { select: { mode: "dropdown", options: [
          { value: "list", label: "Liste" }, { value: "buttons", label: "Boutons" }] } } },
        { name: "show_header", selector: { boolean: {} } },
        { name: "theme", selector: { select: { mode: "dropdown", options: [
          { value: "v2", label: "Bleu nuit (style MyElectricalData)" },
          { value: "auto", label: "Bleu nuit, clair si Home Assistant est en mode clair" },
          { value: "ha", label: "Thème de Home Assistant" }] } } },
        { name: "language", selector: { select: { mode: "dropdown", options: [
          { value: "auto", label: "Langue de Home Assistant" }, { value: "fr", label: "Français" },
          { value: "en", label: "English" }, { value: "pl", label: "Polski" }] } } },
      ],
      computeLabel: (s) => (EDITOR_LABELS[uiLang()] || EDITOR_LABELS.fr)[s.name] || s.name,
      computeHelper: (s) => (EDITOR_HELP[uiLang()] || EDITOR_HELP.fr)[s.name],
    };
  }

  setConfig(config) {
    this._config = { ...DEFAULTS, ...(config || {}) };
    for (const k of ["areas", "exclude", "order", "entity_order", "area_order", "room_order", "position_entities", "positionable_entities", "action_entities", "basic_entities"]) {
      const v = this._config[k];
      this._config[k] = Array.isArray(v) ? v : v ? [v] : [];
    }
    if (!this._config.order.length && this._config.entity_order.length) this._config.order = this._config.entity_order;
    if (!this._config.area_order.length) {
      this._config.area_order = this._config.room_order.length ? this._config.room_order : [];
    }
    if (!this._config.position_entities.length && this._config.positionable_entities.length) {
      this._config.position_entities = this._config.positionable_entities;
    }
    if (!this._config.action_entities.length && this._config.basic_entities.length) {
      this._config.action_entities = this._config.basic_entities;
    }
    this._sig = null;
    if (!this.shadowRoot) this._init();
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  getCardSize() {
    return 6;
  }

  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 6 };
  }

  /* -------------------------------------------------------- événements */

  _init() {
    this.attachShadow({ mode: "open" });
    this._open = new Set();
    this._collapsed = new Set(store.get("volets-card:collapsed", []));
    const root = this.shadowRoot;
    root.addEventListener("click", (ev) => {
      if (this._held) { this._held = false; ev.stopPropagation(); return; } // appui long : la fiche est déjà ouverte
      if (ev.target.matches?.("input[type=range]")) return; // curseur dans un bouton : pas de bascule
      const el = ev.target.closest?.("[data-act]");
      if (!el) return;
      const { act, id } = el.dataset;
      if (act === "toggle") this._toggle(id);
      else if (act === "open") this._call("cover", "open_cover", { entity_id: id });
      else if (act === "stop") this._call("cover", "stop_cover", { entity_id: id });
      else if (act === "close") this._call("cover", "close_cover", { entity_id: id });
      else if (act === "open_all") this._call("cover", "open_cover", { entity_id: JSON.parse(el.dataset.ids) });
      else if (act === "stop_all") this._call("cover", "stop_cover", { entity_id: JSON.parse(el.dataset.ids) });
      else if (act === "close_all") this._call("cover", "close_cover", { entity_id: JSON.parse(el.dataset.ids) });
      else if (act === "info") this._moreInfo(id);
      else if (act === "open") { this._open.has(id) ? this._open.delete(id) : this._open.add(id); this._sig = null; this._render(); }
      else if (act === "room") {
        this._collapsed.has(id) ? this._collapsed.delete(id) : this._collapsed.add(id);
        store.set("volets-card:collapsed", [...this._collapsed]);
        this._sig = null; this._render();
      }
    });
    // curseurs : affichage pendant le glissement, envoi au relâchement, pas de rafraîchissement entre-temps
    root.addEventListener("pointerdown", (ev) => { if (ev.target.matches?.("input[type=range]")) this._dragging = true; });
    root.addEventListener("input", (ev) => {
      const r = ev.target;
      if (!r.matches?.("input[type=range]")) return;
      this._dragging = true;
      r.style.setProperty("--p", `${this._pct(r)}%`);
      const out = r.closest(".lc-slider")?.querySelector("output") || r.closest(".lc-bt")?.querySelector("span");
      if (out && r.dataset.kind === "position") out.textContent = `${r.value} %`;
    });
    root.addEventListener("change", (ev) => {
      const r = ev.target;
      if (!r.matches?.("input[type=range]")) return;
      this._dragging = false;
      const v = Number(r.value);
      if (r.dataset.kind === "position") this._call("cover", "set_cover_position", { entity_id: r.dataset.id, position: v });
    });
    // appui long sur un bouton (affichage « boutons ») : fiche de Home Assistant
    root.addEventListener("pointerdown", (ev) => {
      clearTimeout(this._holdTimer);
      this._held = false;
      const el = ev.target.closest?.("[data-hold]");
      if (el && !ev.target.matches?.("input[type=range]")) this._holdTimer = setTimeout(() => { this._held = true; this._moreInfo(el.dataset.hold); }, 550);
    });
    for (const t of ["pointerup", "pointercancel", "pointerleave"]) root.addEventListener(t, () => clearTimeout(this._holdTimer), true);
    root.addEventListener("contextmenu", (ev) => { if (ev.target.closest?.("[data-hold]")) ev.preventDefault(); });
    root.addEventListener("keydown", (ev) => {
      if ((ev.key === "Enter" || ev.key === " ") && ev.target.matches?.("[data-act]:not(button)")) { ev.preventDefault(); ev.target.click(); }
    });
  }

  connectedCallback() {
    window.addEventListener("pointerup", this._release);
  }

  disconnectedCallback() {
    window.removeEventListener("pointerup", this._release);
  }

  _pct(r) {
    const min = Number(r.min), max = Number(r.max);
    return max > min ? ((Number(r.value) - min) / (max - min)) * 100 : 0;
  }

  _call(domain, service, data) {
    this._hass?.callService(domain, service, data);
  }

  _toggle(id) {
    const s = this._hass.states[id];
    if (!s) return;
    if (s.state === "open" || s.state === "opening") {
      if (this._canAction(id, 2)) this._call("cover", "close_cover", { entity_id: id });
    } else if (this._canAction(id, 1)) {
      this._call("cover", "open_cover", { entity_id: id });
    }
  }

  _moreInfo(entityId) {
    const ev = new Event("hass-more-info", { bubbles: true, composed: true });
    ev.detail = { entityId };
    this.dispatchEvent(ev);
  }

  _flash(el) {
    el.classList.add("lc-done");
    setTimeout(() => el.classList.remove("lc-done"), 900);
  }

  /* ------------------------------------------------------------ données */

  _t() {
    const want = this._config.language === "auto" ? String(this._hass?.locale?.language || this._hass?.language || "fr").slice(0, 2) : this._config.language;
    this._lang = I18N[want] ? want : "fr";
    return I18N[this._lang];
  }

  _fmt(key, vars = {}) {
    let s = this._t()[key] ?? key;
    if (typeof s === "object") s = s[new Intl.PluralRules(this._lang).select(Number(vars.n))] ?? s.other;
    return s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
  }

  _areaOf(id) {
    const e = this._hass.entities?.[id];
    if (!e) return null;
    return e.area_id || this._hass.devices?.[e.device_id]?.area_id || null;
  }

  _visible(id) {
    const e = this._hass.entities?.[id];
    return !(e && (e.hidden || e.entity_category));
  }

  _canSetPosition(id) {
    const c = this._config;
    if (c.action_entities.includes(id)) return false;
    if (c.position_entities.includes(id)) return true;
    const s = this._hass.states[id];
    const f = Number(s?.attributes?.supported_features);
    if (Number.isFinite(f) && f > 0) return (f & 4) !== 0;
    return s?.attributes?.current_position != null;
  }

  _canAction(id, feature) {
    const c = this._config;
    if (c.action_entities.includes(id) && [1, 2, 8].includes(feature)) return true;
    const s = this._hass.states[id];
    const f = Number(s?.attributes?.supported_features);
    if (!Number.isFinite(f) || f === 0) return s?.state !== "unavailable";
    return (f & feature) !== 0;
  }

  _controlIds(ids, feature) {
    return ids.filter((id) => this._canAction(id, feature));
  }

  _name(id) {
    const st = this._hass.states[id];
    const e = this._hass.entities?.[id];
    const name = e?.name || st?.attributes?.friendly_name || id;
    // sans le nom de la pièce ni le type d'appareil (« Lumière Salon Centre » → « Centre »)
    return shortName(name, this._hass.areas?.[this._areaOf(id)]?.name, KIND_WORDS);
  }

  /** Pièces avec leurs volets, dans l'ordre des étages puis des noms. */
  _rooms() {
    const c = this._config, hass = this._hass;
    const exclude = new Set(c.exclude);
    const only = new Set(c.areas);
    const groups = new Map();
    for (const id of Object.keys(hass.states)) {
      if (!id.startsWith("cover.") || exclude.has(id) || !this._visible(id)) continue;
      const area = this._areaOf(id) || "";
      if (only.size && !only.has(area)) continue;
      if (!groups.has(area)) groups.set(area, []);
      groups.get(area).push(id);
    }
    const floors = hass.floors || {};
    const level = (a) => floors[hass.areas?.[a]?.floor_id]?.level ?? 999;
    const areaOrder = c.area_order.length ? c.area_order : (only.size ? [...only] : null);
    const coverOrder = c.order || [];
    const rooms = [...groups.entries()].map(([area, ids]) => ({
      area,
      name: hass.areas?.[area]?.name || this._t().other_room,
      icon: hass.areas?.[area]?.icon || (area ? "mdi:door" : "mdi:window-shutter"),
      ids: ids.sort((a, b) => {
        const ai = coverOrder.indexOf(a), bi = coverOrder.indexOf(b);
        if (ai >= 0 || bi >= 0) {
          if (ai < 0) return 1;
          if (bi < 0) return -1;
          return ai - bi;
        }
        return this._name(a).localeCompare(this._name(b), this._lang);
      }),
    }));
    rooms.sort((a, b) => {
      if (!a.area !== !b.area) return a.area ? -1 : 1;
      if (areaOrder) {
        const ai = areaOrder.indexOf(a.area), bi = areaOrder.indexOf(b.area);
        if (ai >= 0 || bi >= 0) {
          if (ai < 0) return 1;
          if (bi < 0) return -1;
          return ai - bi;
        }
      }
      return level(a.area) - level(b.area) || a.name.localeCompare(b.name, this._lang);
    });
    return rooms;
  }

  /* ---------------------------------------------------------- affichage */

  _themeClass() {
    const light = this._hass?.themes?.darkMode === false, th = this._config.theme;
    if (th === "ha") return `th-ha${light ? " light" : ""}`;
    if (th === "auto" && light) return "light";
    return "";
  }

  _render() {
    if (!this._config || !this._hass || !this.shadowRoot || this._dragging) return;
    const T = this._t(), c = this._config;
    const rooms = this._rooms();
    const ids = rooms.flatMap((r) => r.ids);
    const sig = JSON.stringify([c, this._lang, this._hass.themes?.darkMode, [...this._open], [...this._collapsed],
      ids.map((id) => { const s = this._hass.states[id]; return [id, s.state, s.attributes.current_position, s.attributes.icon, s.attributes.supported_features]; })]);
    if (sig === this._sig) return;
    this._sig = sig;

    const open = ids.filter((id) => ["open", "opening"].includes(this._hass.states[id].state));
    const openIds = this._controlIds(ids, 1);
    const stopIds = this._controlIds(ids, 8);
    const closeIds = this._controlIds(ids, 2);
    const globalControls = c.show_global_controls && ids.length
      ? `<div class="lc-global">${openIds.length ? `<button data-act="open_all" data-ids="${esc(JSON.stringify(openIds))}"><ha-icon icon="mdi:arrow-up-bold"></ha-icon>${esc(T.open_all)}</button>` : ""}
      ${stopIds.length ? `<button data-act="stop_all" data-ids="${esc(JSON.stringify(stopIds))}"><ha-icon icon="mdi:pause"></ha-icon>${esc(T.stop_all)}</button>` : ""}
      ${closeIds.length ? `<button data-act="close_all" data-ids="${esc(JSON.stringify(closeIds))}"><ha-icon icon="mdi:arrow-down-bold"></ha-icon>${esc(T.close_all)}</button>` : ""}</div>` : "";
    // sans en-tête (show_header: false) : une ligne discrète, pour une carte posée sous une autre
    const head = c.show_header === false
      ? `<div class="mini"><span>${esc(open.length ? this._fmt("n_open", { n: open.length }) : T.all_closed)}</span></div>`
      : `<header><div class="brand"><span class="logo${open.length ? " on" : ""}"><ha-icon icon="${esc(c.icon || DEFAULTS.icon)}"></ha-icon></span>
        <div><div class="title">${esc(c.title || T.title)}</div>
        <div class="sub">${esc(open.length ? this._fmt("n_open", { n: open.length }) : T.all_closed)}</div></div></div></header>`;

    let body;
    if (!ids.length) {
      body = `<div class="empty"><b>${esc(T.none)}</b><span>${esc(T.none_hint)}</span></div>`;
    } else {
      // une seule pièce : pas de cadre de pièce, le titre de la carte suffit
      body = rooms.length === 1 ? this._room(rooms[0], true) : rooms.map((r) => this._room(r)).filter(Boolean).join("");
    }

    this.shadowRoot.innerHTML = `${STYLE}<ha-card class="${this._themeClass()}">${head}${globalControls}<div class="lc-rooms">${body}</div></ha-card>`;
    for (const r of this.shadowRoot.querySelectorAll("input[type=range]")) r.style.setProperty("--p", `${this._pct(r)}%`);
  }

  _room(r, solo = false) {
    const T = this._t(), c = this._config;
    const open = r.ids.filter((id) => ["open", "opening"].includes(this._hass.states[id].state));
    const shown = r.ids;
    const openIds = this._controlIds(r.ids, 1);
    const stopIds = this._controlIds(r.ids, 8);
    const closeIds = this._controlIds(r.ids, 2);
    const key = r.area || "_other";
    if (solo) {
      return c.layout === "buttons"
        ? `<div class="lc-grid lc-solo">${shown.map((id) => this._tile(id)).join("")}</div>`
        : `<div class="lc-list lc-solo">${shown.map((id) => this._cover(id)).join("")}</div>`;
    }
    const closed = this._collapsed.has(key);
    return `<section class="lc-room${open.length ? " on" : ""}">
      <div class="lc-rh">
        <div class="lc-rt" data-act="room" data-id="${esc(key)}" role="button" tabindex="0" aria-expanded="${!closed}" title="${esc(T.collapse)}">
          <ha-icon icon="${esc(r.icon)}"></ha-icon><b>${esc(r.name)}</b>
          <span class="lc-count">${esc(this._fmt("room_count", { open: open.length, n: r.ids.length }))}</span>
          <ha-icon class="lc-chev" icon="${closed ? "mdi:chevron-down" : "mdi:chevron-up"}"></ha-icon>
        </div>
        <div class="lc-room-actions">
          ${openIds.length ? `<button class="lc-roff" data-act="open_all" data-ids="${esc(JSON.stringify(openIds))}" title="${esc(T.open_action)}"><ha-icon icon="mdi:arrow-up-bold"></ha-icon></button>` : ""}
          ${stopIds.length ? `<button class="lc-roff" data-act="stop_all" data-ids="${esc(JSON.stringify(stopIds))}" title="${esc(T.stop_action)}"><ha-icon icon="mdi:pause"></ha-icon></button>` : ""}
          ${closeIds.length ? `<button class="lc-roff" data-act="close_all" data-ids="${esc(JSON.stringify(closeIds))}" title="${esc(T.close_action)}"><ha-icon icon="mdi:arrow-down-bold"></ha-icon></button>` : ""}
        </div>
      </div>
      ${closed ? "" : c.layout === "buttons"
        ? `<div class="lc-grid">${shown.map((id) => this._tile(id)).join("")}</div>`
        : `<div class="lc-list">${shown.map((id) => this._cover(id)).join("")}</div>`}
    </section>`;
  }

  /** Affichage « boutons » : un appui ouvre ou ferme, un appui long ouvre la fiche. */
  _tile(id) {
    const T = this._t();
    const s = this._hass.states[id], a = s.attributes || {};
    const stateKey = s.state === "closed" ? "closed" : s.state === "opening" ? "opening" : s.state === "closing" ? "closing" : s.state === "open" ? "open" : "stopped";
    const pct = a.current_position != null ? Number(a.current_position) : s.state === "closed" ? 0 : s.state === "open" ? 100 : null;
    const canPosition = this._canSetPosition(id);
    const state = pct != null && this._config.show_position && canPosition ? `${Math.round(pct)} %` : T[stateKey] || T.unavailable;
    const on = s.state === "open" || s.state === "opening";
    const icon = a.icon || (on ? "mdi:window-shutter-open" : "mdi:window-shutter");
    const canToggle = this._canAction(id, on ? 2 : 1);
    const act = s.state !== "unavailable" && canToggle ? ` data-act="toggle" data-id="${esc(id)}" role="switch" aria-checked="${on}" tabindex="0"` : "";
    return `<div class="lc-bt lc-light${on ? " on" : ""}${s.state === "unavailable" ? " na" : ""}"${act} data-hold="${esc(id)}" title="${esc(T.hold)}">
      <ha-icon icon="${esc(icon)}"></ha-icon>
      <b>${esc(this._name(id))}</b>
      <span>${esc(state)}</span>
      ${this._config.show_position && canPosition && pct != null ? `<input class="lc-bt-r" type="range" min="0" max="100" step="1" value="${Math.round(pct)}" data-kind="position" data-id="${esc(id)}" aria-label="${esc(T.position)}">` : ""}
    </div>`;
  }

  _cover(id) {
    const T = this._t();
    const s = this._hass.states[id], a = s.attributes || {};
    const on = s.state === "open" || s.state === "opening";
    const unavailable = s.state === "unavailable" || s.state === "unknown";
    const pct = a.current_position != null ? Number(a.current_position) : s.state === "closed" ? 0 : s.state === "open" ? 100 : null;
    const stateKey = s.state === "closed" ? "closed" : s.state === "opening" ? "opening" : s.state === "closing" ? "closing" : s.state === "open" ? "open" : s.state === "stopped" ? "stopped" : "unavailable";
    const canPosition = this._canSetPosition(id);
    const state = unavailable ? T.unavailable : pct != null && this._config.show_position && canPosition ? `${Math.round(pct)} % · ${T[stateKey]}` : T[stateKey];
    const icon = a.icon || (on ? "mdi:window-shutter-open" : "mdi:window-shutter");
    const canOpen = this._canAction(id, 1);
    const canStop = this._canAction(id, 8);
    const canClose = this._canAction(id, 2);
    const canToggle = this._canAction(id, on ? 2 : 1);
    return `<div class="lc-light${on ? " on" : ""}${unavailable ? " na" : ""}">
      <div class="lc-row">
        <button class="lc-bulb" data-act="toggle" data-id="${esc(id)}" aria-label="${esc(T.toggle)}" ${unavailable || !canToggle ? "disabled" : ""}><ha-icon icon="${esc(icon)}"></ha-icon></button>
        <div class="lc-name" data-act="info" data-id="${esc(id)}" role="button" tabindex="0" title="${esc(T.more)}">
          <b>${esc(this._name(id))}</b><span>${esc(state)}</span>
        </div>
        <div class="lc-cover-actions">
          ${canOpen ? `<button data-act="open" data-id="${esc(id)}" title="${esc(T.open_action)}" ${unavailable ? "disabled" : ""}><ha-icon icon="mdi:arrow-up-bold"></ha-icon></button>` : ""}
          ${canStop ? `<button data-act="stop" data-id="${esc(id)}" title="${esc(T.stop_action)}" ${unavailable ? "disabled" : ""}><ha-icon icon="mdi:pause"></ha-icon></button>` : ""}
          ${canClose ? `<button data-act="close" data-id="${esc(id)}" title="${esc(T.close_action)}" ${unavailable ? "disabled" : ""}><ha-icon icon="mdi:arrow-down-bold"></ha-icon></button>` : ""}
        </div>
      </div>
      ${this._config.show_position && canPosition && pct != null ? `<div class="lc-slider bri"><ha-icon icon="mdi:percent"></ha-icon>
        <input type="range" min="0" max="100" step="1" value="${Math.round(pct)}" data-kind="position" data-id="${esc(id)}" aria-label="${esc(T.position)}">
        <output>${Math.round(pct)} %</output></div>` : ""}
    </div>`;
  }
}

const STYLE = `<style>
:host {
  --med-bg: #1a2434; --med-surface: #212d40; --med-line: #2f3d55; --med-text: #e7edf5; --med-muted: #8fa0b8;
  --med-accent: #1d93e3; --med-on-accent: #fff; --lc-warm: #f7c948; --lc-red: #ee4a4a;
}
ha-card { display: block; background: var(--med-bg); color: var(--med-text); border: 1px solid var(--med-line); border-radius: 18px;
  overflow: hidden; padding-bottom: 12px; container-type: inline-size; }
ha-card.light { --med-bg: #f4f6fa; --med-surface: #e8edf4; --med-line: #d3dbe6; --med-text: #1a2434; --med-muted: #5b6b82; --med-accent: #1673b8; --lc-warm: #b37a00; }
ha-card.th-ha { --med-bg: var(--ha-card-background, var(--card-background-color)); --med-surface: color-mix(in srgb, var(--primary-text-color, #000) 6%, transparent);
  --med-line: var(--divider-color, rgba(127,127,127,.25)); --med-text: var(--primary-text-color); --med-muted: var(--secondary-text-color);
  --med-accent: var(--primary-color, #1d93e3); --med-on-accent: var(--text-primary-color, #fff);
  --lc-warm: var(--primary-color, #1d93e3); border-radius: var(--ha-card-border-radius, 12px); }
header { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 16px 8px; flex-wrap: wrap; }
.brand { display: flex; align-items: center; gap: 10px; min-width: 0; }
.logo { display: grid; place-items: center; width: 38px; height: 38px; border-radius: 11px; background: var(--med-surface); flex: none; }
.logo ha-icon { --mdc-icon-size: 22px; color: var(--med-muted); }
.logo.on { background: color-mix(in srgb, var(--lc-warm) 20%, transparent); }
.logo.on ha-icon { color: var(--lc-warm); }
.title { font-size: 1.12rem; font-weight: 700; }
.mini { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 30px; padding: 10px 14px 8px; font-size: .78rem; color: var(--med-muted); }
.mini .lc-off { padding: 4px 10px; font-size: .76rem; }
.sub { font-size: .78rem; color: var(--med-muted); }
button { font: inherit; color: inherit; cursor: pointer; }
button:focus-visible, [role=button]:focus-visible, input:focus-visible { outline: 2px solid var(--med-accent); outline-offset: 2px; }
.lc-off, .lc-roff { display: inline-flex; align-items: center; gap: 6px; border-radius: 999px; border: 1px solid var(--med-line);
  background: var(--med-surface); padding: 6px 12px; font-size: .8rem; font-weight: 600; }
.lc-off ha-icon { --mdc-icon-size: 17px; color: var(--lc-warm); }
.lc-off:hover, .lc-roff:hover { border-color: var(--lc-warm); }
.lc-roff { padding: 3px 10px; font-size: .74rem; font-weight: 500; }
.lc-global { display: flex; flex-wrap: wrap; gap: 6px; padding: 2px 12px 8px; }
.lc-global button { display: inline-flex; align-items: center; gap: 6px; border-radius: 999px; border: 1px solid var(--med-line);
  background: var(--med-surface); padding: 6px 12px; font-size: .8rem; font-weight: 600; }
.lc-global ha-icon { --mdc-icon-size: 16px; color: var(--med-accent); }
.lc-room-actions, .lc-cover-actions { display: flex; align-items: center; gap: 4px; }
.lc-room-actions .lc-roff { width: 32px; height: 32px; justify-content: center; padding: 0; }
.lc-room-actions ha-icon, .lc-cover-actions ha-icon { --mdc-icon-size: 16px; }
.lc-cover-actions button { width: 32px; height: 32px; border-radius: 9px; border: 1px solid var(--med-line); background: var(--med-surface);
  display: grid; place-items: center; }
.lc-cover-actions button:disabled { opacity: .5; cursor: default; }
.lc-scenes { display: flex; flex-wrap: wrap; gap: 6px; padding: 2px 12px 8px; }
.lc-scene { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; border-radius: 999px; border: 1px solid var(--med-line);
  background: var(--med-surface); padding: 6px 12px; font-size: .8rem; transition: background .2s, border-color .2s; }
.lc-scene ha-icon { --mdc-icon-size: 16px; color: var(--med-accent); }
.lc-scene:hover { border-color: var(--med-accent); }
.lc-scene.lc-done { background: var(--med-accent); border-color: var(--med-accent); color: var(--med-on-accent); }
.lc-scene.lc-done ha-icon { color: var(--med-on-accent); }
.lc-rooms { display: flex; flex-direction: column; gap: 10px; padding: 0 12px; }
.lc-room { border: 1px solid var(--med-line); border-radius: 14px; padding: 8px; }
.lc-room.on { border-color: color-mix(in srgb, var(--lc-warm) 35%, var(--med-line)); }
.lc-rh { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 0 2px 0 4px; }
.lc-rt { display: flex; align-items: center; gap: 8px; min-width: 0; flex: 1; cursor: pointer; padding: 4px 0; border-radius: 8px; }
.lc-rt > ha-icon { --mdc-icon-size: 18px; color: var(--med-muted); }
.lc-room.on .lc-rt > ha-icon:first-child { color: var(--lc-warm); }
.lc-rt b { font-size: .92rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.lc-count { font-size: .74rem; color: var(--med-muted); }
.lc-chev { --mdc-icon-size: 18px; color: var(--med-muted); margin-left: auto; }
.lc-list { display: grid; grid-template-columns: 1fr; gap: 6px; margin-top: 6px; align-items: start; }
@container (min-width: 560px) { .lc-list { grid-template-columns: 1fr 1fr; } }
.lc-light { background: var(--med-surface); border-radius: 12px; padding: 8px 10px; border: 1px solid transparent; min-width: 0;
  /* --ink : couleur de la lumière pour l'icône et le curseur ; assombrie en thème clair pour rester visible (blanc froid) */
  --ink: var(--tint, var(--lc-warm)); }
ha-card.light .lc-light { --ink: color-mix(in srgb, var(--tint, var(--lc-warm)) 62%, #4a3b12); }
ha-card.th-ha .lc-light, ha-card.th-ha.light .lc-light { --ink: var(--lc-warm); }
.lc-light.on { border-color: color-mix(in srgb, var(--tint, var(--lc-warm)) 45%, transparent);
  background: color-mix(in srgb, var(--tint, var(--lc-warm)) 9%, var(--med-surface)); }
.lc-light.na { opacity: .55; }
.lc-row { display: flex; align-items: center; gap: 10px; min-width: 0; }
.lc-bulb { width: 38px; height: 38px; border-radius: 50%; border: 0; display: grid; place-items: center; flex: none;
  background: color-mix(in srgb, var(--med-text) 8%, transparent); }
.lc-bulb ha-icon { --mdc-icon-size: 21px; color: var(--med-muted); }
.lc-light.on .lc-bulb { background: color-mix(in srgb, var(--tint, var(--lc-warm)) 28%, transparent); }
.lc-light.on .lc-bulb ha-icon { color: var(--ink); filter: drop-shadow(0 0 6px color-mix(in srgb, var(--tint, var(--lc-warm)) 60%, transparent)); }
ha-card.light .lc-light.on .lc-bulb ha-icon, ha-card.th-ha.light .lc-light.on .lc-bulb ha-icon { filter: none; }
.lc-name { flex: 1; min-width: 0; display: flex; flex-direction: column; cursor: pointer; border-radius: 8px; }
.lc-name b { font-size: .88rem; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.lc-name span { font-size: .74rem; color: var(--med-muted); }
.lc-tune { width: 32px; height: 32px; border-radius: 10px; border: 1px solid var(--med-line); background: none; display: grid; place-items: center; flex: none; }
.lc-tune ha-icon { --mdc-icon-size: 17px; color: var(--med-muted); }
.lc-tune.open { border-color: var(--ink, var(--med-accent)); }
.lc-tune.open ha-icon { color: var(--ink, var(--med-accent)); }
.lc-sw-t { width: 42px; height: 24px; border-radius: 12px; border: 0; padding: 0; position: relative; flex: none;
  background: color-mix(in srgb, var(--med-text) 18%, transparent); transition: background .2s; }
.lc-sw-t i { position: absolute; top: 3px; left: 3px; width: 18px; height: 18px; border-radius: 50%; background: #fff; transition: transform .2s; box-shadow: 0 1px 2px rgba(0,0,0,.3); }
.lc-sw-t.on { background: var(--med-accent); }
.lc-sw-t.on i { transform: translateX(18px); }
.lc-sw-t:disabled, .lc-bulb:disabled { cursor: default; }
.lc-slider { display: flex; align-items: center; gap: 8px; margin-top: 8px; font-size: .74rem; color: var(--med-muted); }
.lc-slider ha-icon { --mdc-icon-size: 16px; color: var(--med-muted); flex: none; }
.lc-slider output { min-width: 42px; text-align: right; font-variant-numeric: tabular-nums; color: var(--med-text); font-weight: 600; }
input[type=range] { -webkit-appearance: none; appearance: none; flex: 1; min-width: 0; height: 22px; background: none; margin: 0; cursor: pointer; }
input[type=range]::-webkit-slider-runnable-track { height: 8px; border-radius: 5px;
  background: linear-gradient(90deg, var(--ink, var(--lc-warm)) var(--p, 50%), color-mix(in srgb, var(--med-text) 15%, transparent) var(--p, 50%)); }
input[type=range]::-moz-range-track { height: 8px; border-radius: 5px; background: color-mix(in srgb, var(--med-text) 15%, transparent); }
input[type=range]::-moz-range-progress { height: 8px; border-radius: 5px; background: var(--ink, var(--lc-warm)); }
input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 18px; height: 18px; border-radius: 50%; background: #fff; margin-top: -5px;
  border: 2px solid var(--ink, var(--lc-warm)); box-shadow: 0 1px 3px rgba(0,0,0,.35); }
input[type=range]::-moz-range-thumb { width: 14px; height: 14px; border-radius: 50%; background: #fff; border: 2px solid var(--ink, var(--lc-warm)); }
.lc-slider.ct input[type=range]::-webkit-slider-runnable-track { background: linear-gradient(90deg, var(--k1), var(--k2)); }
.lc-slider.ct input[type=range]::-moz-range-track { background: linear-gradient(90deg, var(--k1), var(--k2)); }
.lc-slider.ct input[type=range]::-moz-range-progress { background: transparent; }
.lc-slider.ct input[type=range]::-webkit-slider-thumb { border-color: var(--med-muted); }
.lc-more { display: flex; flex-direction: column; gap: 8px; margin-top: 4px; padding-top: 6px; border-top: 1px dashed var(--med-line); }
.lc-sw { display: flex; flex-wrap: wrap; gap: 8px; }
.lc-dot { width: 26px; height: 26px; border-radius: 50%; border: 2px solid color-mix(in srgb, var(--med-text) 25%, transparent); padding: 0; }
.lc-dot:hover { transform: scale(1.1); }
.lc-link { align-self: flex-start; display: inline-flex; align-items: center; gap: 5px; background: none; border: 0; padding: 2px 0; font-size: .78rem; color: var(--med-accent); }
.lc-link ha-icon { --mdc-icon-size: 16px; }
.empty { display: flex; flex-direction: column; gap: 6px; padding: 8px 4px 4px; font-size: .88rem; }
.empty span { color: var(--med-muted); }
.lc-solo { margin-top: 0; }
.lc-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(118px, 1fr)); gap: 8px; margin-top: 6px; }
.lc-bt { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; text-align: center; min-height: 96px;
  padding: 12px 8px; border-radius: 14px; border: 1px solid var(--med-line); cursor: pointer; user-select: none; -webkit-user-select: none;
  -webkit-touch-callout: none; transition: border-color .2s, background .2s; }
.lc-bt:hover { border-color: color-mix(in srgb, var(--ink, var(--lc-warm)) 50%, var(--med-line)); }
.lc-bt:focus-visible { outline: 2px solid var(--med-accent); outline-offset: 2px; }
.lc-bt ha-icon { --mdc-icon-size: 26px; color: var(--med-muted); }
.lc-bt b { font-size: .84rem; font-weight: 600; line-height: 1.2; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.lc-bt span { font-size: .78rem; color: var(--med-muted); font-weight: 600; }
.lc-bt.on ha-icon { color: var(--ink); filter: drop-shadow(0 0 6px color-mix(in srgb, var(--tint, var(--lc-warm)) 60%, transparent)); }
ha-card.light .lc-bt.on ha-icon, ha-card.th-ha.light .lc-bt.on ha-icon { filter: none; }
.lc-bt.on span { color: var(--ink); }
.lc-bt.na { cursor: default; }
.lc-bt .lc-bt-r { width: 100%; flex: none; margin-top: 2px; touch-action: pan-y; }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
</style>`;

if (!customElements.get("volets-card")) customElements.define("volets-card", VoletsCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "volets-card")) {
  window.customCards.push({
    type: "volets-card",
    name: "Volets",
    description: "Volets par pièce : ouverture, arrêt, fermeture et position (style MyElectricalData).",
    preview: true,
    documentationURL: "https://github.com/guelfes/HA-Lovelace-Volet-card",
  });
}
console.info(`%c VOLETS-CARD %c ${CARD_VERSION} `, "background:#1d93e3;color:#fff;font-weight:700", "background:#1d93e3;color:#fff");
})();
