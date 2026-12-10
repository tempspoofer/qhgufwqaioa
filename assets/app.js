/* ==========================================================================
   Marketplace dashboard logic. Needs USERNAMES and CONTACT_URL from
   assets/usernames.js. No frameworks, no build step.
   ========================================================================== */

(() => {
  "use strict";

  const PLATFORMS = {
    instagram: { label: "Instagram", icon: "fa-instagram" },
    tiktok:    { label: "TikTok",    icon: "fa-tiktok" },
    x:         { label: "Twitter / X", icon: "fa-x-twitter" },
    discord:   { label: "Discord",   icon: "fa-discord" },
    snapchat:  { label: "Snapchat",  icon: "fa-snapchat" }
  };

  const CATEGORIES = {
    "3c":  { label: "3-Character Mix", code: "3C",  group: "3" },
    "3l":  { label: "3-Letter",        code: "3L",  group: "3" },
    "3cr": { label: "3C Repeated",     code: "3CR", group: "3" },
    "3n":  { label: "3-Number",        code: "3N",  group: "3" },
    "3cs": { label: "3C Semi",         code: "3CS", group: "3" },
    "4c":  { label: "4-Character Mix", code: "4C",  group: "4" },
    "4l":  { label: "4-Letter",        code: "4L",  group: "4" },
    "4cr": { label: "4C Repeated",     code: "4CR", group: "4" },
    "4n":  { label: "4-Number",        code: "4N",  group: "4" },
    "4cs": { label: "4C Semi",         code: "4CS", group: "4" },
    "special": { label: "Special Handle", code: "SP", group: "sp" }
  };

  const TYPE_LABELS = {
    mix: "Mix", letters: "Letters", numbers: "Numbers",
    semi: "Semi", repeated: "Repeated"
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const items = (typeof USERNAMES !== "undefined" ? USERNAMES : [])
    .filter((item) => item && item.user && item.category && PLATFORMS[item.platform])
    .map((item, index) => ({
      ...item,
      user: String(item.user).replace(/^@/, ""),
      index,
      price: Number(item.price) || 0,
      url: item.url || (typeof CONTACT_URL !== "undefined" ? CONTACT_URL : "#"),
      type: typeOf(item.user)
    }));

  function typeOf(user) {
    const name = String(user).toLowerCase();
    if (/[._]/.test(name)) return "semi";
    if (/(.)\1/.test(name)) return "repeated";
    if (/^\d+$/.test(name)) return "numbers";
    if (/^[a-z]+$/.test(name)) return "letters";
    return "mix";
  }

  const state = {
    q: "",
    platform: "all",
    len: "any",
    type: "any",
    sort: "featured",
    min: null,
    max: null,
    cats: new Set(),
    groups: new Set(),
    view: "grid"
  };

  const SORT_LABELS = { featured: "Featured", low: "Lowest price", high: "Highest price" };

  const grid = $("#productGrid");
  const empty = $("#emptyState");
  const sidebar = $("#filterSidebar");
  const overlay = $("#overlay");
  const sortMenu = $("#sortMenu");
  const sortBtn = $("#sortBtn");
  const sortMenuList = $("#sortMenuList");

  /* ---------------------------------------------------------- helpers ---- */
  function money(value) {
    return "$" + value.toLocaleString("en-US");
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  function isNarrow() {
    return window.matchMedia("(max-width: 1023px)").matches;
  }

  /* ----------------------------------------------------------- filter ---- */
  function filtered() {
    const q = state.q.trim().toLowerCase();

    let list = items.filter((item) => {
      if (state.platform !== "all" && item.platform !== state.platform) return false;
      if (state.len !== "any" && item.user.length !== Number(state.len)) return false;
      if (state.type !== "any" && item.type !== state.type) return false;
      if (state.min !== null && item.price < state.min) return false;
      if (state.max !== null && item.price > state.max) return false;

      const cat = CATEGORIES[item.category];
      if (!cat) return false;
      const catPicked = state.cats.has(item.category) || state.groups.has(cat.group);
      if ((state.cats.size || state.groups.size) && !catPicked) return false;

      if (q) {
        const haystack = [
          item.user, cat.label, cat.code,
          PLATFORMS[item.platform].label, TYPE_LABELS[item.type] || "", money(item.price)
        ].join(" ").toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    list = list.slice().sort((a, b) => {
      if (state.sort === "low") return a.price - b.price || a.index - b.index;
      if (state.sort === "high") return b.price - a.price || a.index - b.index;
      return a.index - b.index;
    });

    return list;
  }

  /* ------------------------------------------------------------- card ---- */
  function cardHTML(item) {
    const platform = PLATFORMS[item.platform];
    const cat = CATEGORIES[item.category];
    const tag = cat.label !== "Special Handle" ? cat.label : cat.label;

    return `
      <article class="card" data-id="${item.index}">
        <div class="card__head">
          <span class="card__plat"><i class="fa-brands ${platform.icon}" aria-hidden="true"></i><span>${esc(platform.label)}</span></span>
          <button type="button" class="card__copy" data-copy="${esc(item.user)}" aria-label="Copy @${esc(item.user)}" title="Copy username">
            <i class="fa-regular fa-clone" aria-hidden="true"></i>
          </button>
        </div>

        <button type="button" class="plate" aria-pressed="false" aria-label="Preview @${esc(item.user)} on your profile">
          <span class="plate__inner">
            <span class="plate__face plate__front">
              <span class="plate__label" aria-hidden="true">OGE COLLECTIBLE</span>
              <span class="plate__code" aria-hidden="true">${cat.code}</span>
              <span class="plate__user" dir="ltr">@${esc(item.user)}</span>
              <span class="plate__hint" aria-hidden="true"><i class="fa-regular fa-eye"></i> PREVIEW</span>
            </span>
            <span class="plate__face plate__back">
              <span class="plate__label">ON YOUR PROFILE</span>
              <span class="prof">
                <span class="prof__avatar"><i class="fa-solid fa-user" aria-hidden="true"></i></span>
                <span class="prof__info">
                  <span class="prof__user" dir="ltr">${esc(item.user)} <i class="fa-solid fa-chevron-right" aria-hidden="true"></i></span>
                  <span class="prof__stats" dir="ltr"><b>128</b> posts&nbsp; <b>4.2K</b> followers&nbsp; <b>310</b> following</span>
                </span>
              </span>
              <span class="prof__btns" aria-hidden="true"><span>Edit profile</span><span>Share profile</span></span>
            </span>
          </span>
        </button>

        <span class="card__handle" dir="ltr">@${esc(item.user)}</span>

        <div class="card__meta">
          <span class="card__tag">${esc(tag)}</span>
          <span class="card__rule" aria-hidden="true"></span>
        </div>

        <div class="card__foot">
          <span class="card__price-wrap">
            <span class="card__price-l">PRICE</span>
            <span class="card__price">${money(item.price)}</span>
          </span>
          <a class="card__buy" href="${esc(item.url)}" aria-label="Buy @${esc(item.user)}">
            <span>Buy Now</span> <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
      </article>`;
  }

  /* ----------------------------------------------------------- render ---- */
  function render() {
    const list = filtered();

    $("#resultCount").textContent = list.length;
    $("#resultSub").textContent =
      (state.platform === "all" ? "All platforms" : PLATFORMS[state.platform].label) +
      " · " +
      (state.len === "any" ? "All usernames" : state.len + "-character usernames");

    grid.innerHTML = list.map(cardHTML).join("");
    grid.classList.toggle("is-list", state.view === "list");
    empty.hidden = list.length !== 0;

    const active = activeFilterCount();
    const badge = $("#filterBadge");
    badge.textContent = active;
    badge.hidden = active === 0;
    $("#activeCount").textContent = active;
    $("#activeCount").hidden = active === 0;
    $("#clearAll").disabled = active === 0;
    $("#applyFilters").textContent = `Show ${list.length} ${list.length === 1 ? "result" : "results"}`;

    $("#lengthVal").textContent = state.len === "any" ? "Any" : state.len;
    $("#typeVal").textContent = state.type === "any" ? "Any" : TYPE_LABELS[state.type];
    $("#sortVal").textContent = { featured: "Featured", low: "Lowest", high: "Highest" }[state.sort];
    $("#rangeVal").textContent =
      state.min === null && state.max === null ? "Any"
        : `${state.min === null ? "0" : state.min}–${state.max === null ? "∞" : state.max}`;
    $("#categoryVal").textContent =
      (state.cats.size + state.groups.size) ? `${state.cats.size + state.groups.size} on` : "All";

    $$("[data-len]").forEach((b) => b.classList.toggle("is-on", b.dataset.len === state.len));
    $$("[data-type]").forEach((b) => b.classList.toggle("is-on", b.dataset.type === state.type));
    $$("[data-sort]").forEach((b) => {
      const on = b.dataset.sort === state.sort;
      b.classList.toggle("is-on", on);
      if (b.hasAttribute("aria-checked")) b.setAttribute("aria-checked", String(on));
    });
    $("#sortBtnLabel").textContent = SORT_LABELS[state.sort];
    $("#sortBtn").setAttribute("aria-expanded", String(!sortMenuList.hidden));

    $$("[data-cat]").forEach((box) => { box.checked = state.cats.has(box.dataset.cat); });
    $$("[data-catgroup]").forEach((box) => { box.checked = state.groups.has(box.dataset.catgroup); });

    $$(".preset").forEach((btn) => {
      const min = btn.dataset.min === "" ? null : Number(btn.dataset.min);
      const max = btn.dataset.max === "" ? null : Number(btn.dataset.max);
      btn.classList.toggle("is-on", state.min === min && state.max === max);
    });

    $$("[data-view]").forEach((btn) => {
      const on = btn.dataset.view === state.view;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", String(on));
    });
  }

  function activeFilterCount() {
    let n = 0;
    if (state.len !== "any") n++;
    if (state.type !== "any") n++;
    if (state.min !== null || state.max !== null) n++;
    n += state.cats.size + state.groups.size;
    return n;
  }

  function setPlatform(platform) {
    state.platform = platform;
    $$(".tab").forEach((tab) => {
      const on = tab.dataset.platform === platform;
      tab.classList.toggle("is-active", on);
      tab.setAttribute("aria-selected", String(on));
    });
    render();
  }

  /* ------------------------------------------------------------- init ---- */
  function initCounts() {
    $("#liveCount").textContent = items.length.toLocaleString("en-US");
    $('[data-count="all"]').textContent = items.length;

    Object.keys(PLATFORMS).forEach((key) => {
      const total = items.filter((i) => i.platform === key).length;
      const el = $(`[data-count="${key}"]`);
      if (el) el.textContent = total;
    });

    $$("[data-n]").forEach((el) => {
      el.textContent = items.filter((i) => i.type === el.dataset.n).length;
    });

    $$("[data-cat-n]").forEach((el) => {
      el.textContent = items.filter((i) => i.category === el.dataset.catN).length;
    });

    $$("[data-group-n]").forEach((el) => {
      el.textContent = items.filter((i) => (CATEGORIES[i.category] || {}).group === el.dataset.groupN).length;
    });
  }

  function openFilters() {
    sidebar.classList.add("is-open");
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeFilters() {
    sidebar.classList.remove("is-open");
    overlay.hidden = true;
    document.body.style.overflow = "";
  }

  /* ----------------------------------------------------------- events ---- */
  $("#searchForm").addEventListener("submit", (event) => {
    event.preventDefault();
    state.q = $("#searchInput").value;
    render();
  });

  $("#searchInput").addEventListener("input", (event) => {
    state.q = event.target.value;
    render();
  });

  $("#platformTabs").addEventListener("click", (event) => {
    const tab = event.target.closest(".tab");
    if (tab) setPlatform(tab.dataset.platform);
  });

  $("#lengthSeg").addEventListener("click", (event) => {
    const btn = event.target.closest("[data-len]");
    if (!btn) return;
    state.len = btn.dataset.len;
    render();
  });

  $("#typeOpts").addEventListener("click", (event) => {
    const btn = event.target.closest("[data-type]");
    if (!btn) return;
    state.type = btn.dataset.type;
    render();
  });

  $("#sortOpts").addEventListener("click", (event) => {
    const btn = event.target.closest("[data-sort]");
    if (!btn) return;
    state.sort = btn.dataset.sort;
    render();
  });

  function setSortOpen(open) {
    sortMenuList.hidden = !open;
    sortBtn.setAttribute("aria-expanded", String(open));
  }

  sortBtn.addEventListener("click", () => {
    setSortOpen(sortMenuList.hidden);
  });

  sortMenuList.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-sort]");
    if (!btn) return;
    state.sort = btn.dataset.sort;
    setSortOpen(false);
    sortBtn.focus();
    render();
  });

  sortMenuList.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const opts = $$("[data-sort]", sortMenuList);
    const at = opts.indexOf(document.activeElement);
    const next = event.key === "ArrowDown" ? at + 1 : at - 1;
    opts[(next + opts.length) % opts.length].focus();
  });

  document.addEventListener("click", (event) => {
    if (!sortMenuList.hidden && !sortMenu.contains(event.target)) setSortOpen(false);
  });

  $("#filterSidebar").addEventListener("change", (event) => {
    const box = event.target;
    if (box.matches("[data-cat]")) {
      box.checked ? state.cats.add(box.dataset.cat) : state.cats.delete(box.dataset.cat);
      render();
    } else if (box.matches("[data-catgroup]")) {
      box.checked ? state.groups.add(box.dataset.catgroup) : state.groups.delete(box.dataset.catgroup);
      render();
    }
  });

  $("#minPrice").addEventListener("input", (event) => {
    const value = event.target.value;
    state.min = value === "" ? null : Math.max(0, Number(value));
    render();
  });

  $("#maxPrice").addEventListener("input", (event) => {
    const value = event.target.value;
    state.max = value === "" ? null : Math.max(0, Number(value));
    render();
  });

  $("#pricePresets").addEventListener("click", (event) => {
    const btn = event.target.closest(".preset");
    if (!btn) return;
    state.min = btn.dataset.min === "" ? null : Number(btn.dataset.min);
    state.max = btn.dataset.max === "" ? null : Number(btn.dataset.max);
    $("#minPrice").value = state.min === null ? "" : state.min;
    $("#maxPrice").value = state.max === null ? "" : state.max;
    render();
  });

  function resetFilters() {
    state.q = "";
    state.platform = "all";
    state.len = "any";
    state.type = "any";
    state.sort = "featured";
    state.min = null;
    state.max = null;
    state.cats.clear();
    state.groups.clear();
    $("#searchInput").value = "";
    $("#minPrice").value = "";
    $("#maxPrice").value = "";
    setPlatform("all");
  }

  $("#clearAll").addEventListener("click", resetFilters);
  $("#emptyReset").addEventListener("click", resetFilters);

  $$("[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.view = btn.dataset.view;
      render();
    });
  });

  $("#mobileFilterBtn").addEventListener("click", openFilters);
  $("#mobileFilterClose").addEventListener("click", closeFilters);
  overlay.addEventListener("click", closeFilters);
  $("#applyFilters").addEventListener("click", () => {
    if (isNarrow()) closeFilters();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeFilters();
      if (!sortMenuList.hidden) {
        setSortOpen(false);
        sortBtn.focus();
      }
    }
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if (event.key === "/" && !typing) {
      event.preventDefault();
      $("#searchInput").focus();
    }
  });

  grid.addEventListener("click", async (event) => {
    const copyBtn = event.target.closest("[data-copy]");
    if (copyBtn) {
      const value = "@" + copyBtn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        copyBtn.classList.add("is-copied");
        copyBtn.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i>';
        setTimeout(() => {
          copyBtn.classList.remove("is-copied");
          copyBtn.innerHTML = '<i class="fa-regular fa-clone" aria-hidden="true"></i>';
        }, 1200);
      } catch {
        copyBtn.title = value;
      }
      return;
    }

    const plate = event.target.closest(".plate");
    if (plate) {
      plate.setAttribute("aria-pressed", plate.getAttribute("aria-pressed") === "true" ? "false" : "true");
    }
  });

  /* ------------------------------------------------------------ theme ---- */
  const root = document.documentElement;
  const themeBtn = $("#themeToggle");

  function applyTheme(theme) {
    root.dataset.theme = theme;
    const light = theme === "light";
    themeBtn.innerHTML = `<i class="fa-solid fa-${light ? "moon" : "sun"}" aria-hidden="true"></i>`;
    themeBtn.setAttribute("aria-label", `Switch to ${light ? "dark" : "light"} mode`);
    themeBtn.title = themeBtn.getAttribute("aria-label");
  }

  const saved = localStorage.getItem("oge-theme");
  applyTheme(saved || "dark");

  themeBtn.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    applyTheme(next);
    localStorage.setItem("oge-theme", next);
  });

  /* --------------------------------------------------------- telegram ---- */
  const tgBtn = $("#tgBtn");
  if (tgBtn && typeof CONTACT_URL !== "undefined" && CONTACT_URL && CONTACT_URL !== "#") {
    tgBtn.href = CONTACT_URL;
  }

  initCounts();
  render();
})();
