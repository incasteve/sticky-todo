
    const STORAGE_KEY = "sticky_todo_html5_v1";
    const SNAPSHOTS_KEY = "sticky_todo_snapshots_v1";
    const THEME_STORAGE_KEY = "sticky_todo_theme_v1";
    const MAX_SNAPSHOTS = 5;
    const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;
    const PRIO_LABELS = { 0: "·", 1: "P3", 2: "P2", 3: "P1" };
    const EFFORT_LABELS = { 0: "Non valorizzato", 1: "Basso", 2: "Medio", 3: "Alto" };

    // Iconografia locale coerente: contorni arrotondati, nessuna dipendenza da font/CDN.
    const ICONS = {
  "add": "<path d=\"M12 5v14M5 12h14\"/>",
  "check": "<path d=\"m5 12 4 4L19 6\"/>",
  "close": "<path d=\"m6 6 12 12M18 6 6 18\"/>",
  "search": "<circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m16 16 4 4\"/>",
  "flag": "<path d=\"M5 21V4m0 1h8l2 2h5v10h-6l-2-2H5\"/>",
  "effort": "<rect x=\"4\" y=\"15\" width=\"3\" height=\"5\" rx=\".8\" fill=\"currentColor\" stroke=\"none\"/><rect x=\"10.5\" y=\"9\" width=\"3\" height=\"11\" rx=\".8\" fill=\"currentColor\" stroke=\"none\"/><rect x=\"17\" y=\"3\" width=\"3\" height=\"17\" rx=\".8\" fill=\"currentColor\" stroke=\"none\"/>",
  "archive": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"5\" rx=\"1.5\"/><path d=\"M5 9v10h14V9M9 13h6\"/>",
  "archive-down": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"5\" rx=\"1.5\"/><path d=\"M5 9v10h14V9m-7 1v6m-3-3 3 3 3-3\"/>",
  "palette": "<path d=\"M20.5 12a8.6 8.6 0 1 0-8.5 8.5h1.7a2 2 0 0 0 1.4-3.4 1.4 1.4 0 0 1 1-2.4h2.1a2.5 2.5 0 0 0 2.3-2.7Z\"/><circle cx=\"7.5\" cy=\"11.5\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"10\" cy=\"7.5\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"14.5\" cy=\"7.5\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"17.5\" cy=\"11\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/>",
  "history": "<path d=\"M3.3 11.5a8.7 8.7 0 1 1 2.4 6.4M3 5v7h7m2-5v5l3 2\"/>",
  "download": "<path d=\"M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4\"/>",
  "upload": "<path d=\"M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4\"/>",
  "settings": "<circle cx=\"12\" cy=\"12\" r=\"3.1\"/><path d=\"m9.3 3-.7 2.2-2 .9-2.1-1L3 7.7l1.5 1.7-.2 2.3-2.1 1.3 1 3 2.4.1 1.6 1.7.1 2.4 3 1 1.2-2.1 2.3-.2 1.8 1.5 2.6-1.6-.9-2.2.9-2.1 2.3-.6.1-3.1-2.2-.8-.8-2.1 1-2.1-2.5-1.8-1.8 1.5-2.3-.3L12.4 3Z\"/>",
  "sun": "<circle cx=\"12\" cy=\"12\" r=\"4.3\"/><path d=\"M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2\"/>",
  "moon": "<path d=\"M20.5 13.2A8.8 8.8 0 1 1 10.8 3.5a7.3 7.3 0 0 0 9.7 9.7Z\"/>",
  "sliders": "<path d=\"M4 6h4m4 0h8M4 12h9m4 0h3M4 18h3m4 0h9\"/><circle cx=\"10\" cy=\"6\" r=\"2\"/><circle cx=\"15\" cy=\"12\" r=\"2\"/><circle cx=\"9\" cy=\"18\" r=\"2\"/>",
  "save": "<path d=\"M4 4h13l3 3v13H4zM8 4v6h8V4M8 20v-6h8v6\"/>",
  "package": "<path d=\"m4 7 8-4 8 4v11l-8 4-8-4Zm0 0 8 4 8-4m-8 4v11M8 5l8 4v4\"/>",
  "link": "<path d=\"m10 14 4-4M7.5 16.5l-1 1a3.5 3.5 0 0 1-5-5l4-4a3.5 3.5 0 0 1 5-.1m6 0 1-1a3.5 3.5 0 1 1 5 5l-4 4a3.5 3.5 0 0 1-5 .1\" transform=\"translate(0 -.5) scale(.97)\"/>",
  "unlink": "<path d=\"m3 3 18 18m-14-8-2 2a3.5 3.5 0 0 0 5 5l2-2m0-12 2-2a3.5 3.5 0 0 1 5 5l-2 2M4 9H1m8-5V1m6 22v-3m5-5h3\"/>",
  "snapshot": "<rect x=\"3.5\" y=\"6\" width=\"17\" height=\"14\" rx=\"2\"/><path d=\"m8 6 1.5-3h5L16 6\"/><circle cx=\"12\" cy=\"13\" r=\"3.5\"/>",
  "restore": "<path d=\"M5 5v6h6M5 11l4-4a7 7 0 1 1-1 11\"/>",
  "trash": "<path d=\"M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5\"/>",
  "pause": "<rect x=\"6\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/><rect x=\"14\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/>",
  "play": "<path d=\"m8 5 12 7-12 7Z\"/>",
  "note": "<path d=\"M5 3.5h9l5 5V20H5Zm9 0v5h5M8.5 12h7m-7 4h7\"/>",
  "calendar-off": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"15\" rx=\"2\"/><path d=\"M7 3v4m10-4v4M3 10h18m-12 3 6 5m0-5-6 5\"/>",
  "chevron-right": "<path d=\"m9 6 6 6-6 6\"/>",
  "chevron-down": "<path d=\"m6 9 6 6 6-6\"/>",
  "back": "<path d=\"m10 5-7 7 7 7M3 12h18\"/>",
  "outdent": "<path d=\"M12 5h8M12 10h8m-8 5h8m-8 5h8M9 8l-5 4 5 4\"/>",
  "folder": "<path d=\"M3 6h7l2 2h9v12H3Z\"/>",
  "reset": "<path d=\"M4 4v6h6M4 10l3-3a7.5 7.5 0 1 1-.7 11\"/>"
};

    function iconSvg(name) {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "md-icon");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "1.85");
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
      svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("focusable", "false");
      svg.innerHTML = ICONS[name] || "";
      return svg;
    }

    function iconButton(button, name, label = "", accessibleLabel = "") {
      if (button.dataset.renderedIcon !== name || button.dataset.renderedLabel !== label) {
        const icon = iconSvg(name);
        button.replaceChildren(icon);
        if (label) {
          const caption = document.createElement("span");
          caption.className = "button-label";
          caption.textContent = label;
          button.appendChild(caption);
        }
        button.dataset.renderedIcon = name;
        button.dataset.renderedLabel = label;
      }
      if (accessibleLabel) button.setAttribute("aria-label", accessibleLabel);
      button.classList.toggle("icon-only", !label);
      return button;
    }

    function initializeIcons() {
      document.querySelectorAll("button[data-icon]").forEach(button => {
        iconButton(button, button.dataset.icon, button.textContent.trim(), button.getAttribute("aria-label") || "");
      });
      const searchRow = document.querySelector(".search-row");
      if (searchRow) searchRow.prepend(iconSvg("search"));
    }

    function normalizeEffort(value) {
      const level = Number(value);
      return [1, 2, 3].includes(level) ? level : 0;
    }

    // --- Definizione Temi & Variabili Colore ---
    const THEME_FIELDS = [
      { key: "--bg", label: "Sfondo principale" },
      { key: "--surface", label: "Barre e pannelli" },
      { key: "--fg", label: "Testo voci" },
      { key: "--root-fg", label: "Testo categorie" },
      { key: "--muted", label: "Testo secondario" },
      { key: "--border", label: "Bordi" },
      { key: "--hover", label: "Sfondo passaggio mouse" },
      { key: "--accent", label: "Colore accento" },
      { key: "--accent-soft", label: "Accento tenue" },
      { key: "--note-bg", label: "Sfondo note" },
      { key: "--note-fg", label: "Testo note" },
      { key: "--tag-bg", label: "Sfondo tag" },
      { key: "--tag-fg", label: "Testo tag" },
      { key: "--p3", label: "Priorità P1 (testo)" },
      { key: "--p3-bg", label: "Priorità P1 (sfondo)" },
      { key: "--p2", label: "Priorità P2 (testo)" },
      { key: "--p2-bg", label: "Priorità P2 (sfondo)" },
      { key: "--p1", label: "Priorità P3 (testo)" },
      { key: "--p1-bg", label: "Priorità P3 (sfondo)" },
      { key: "--scroll-track", label: "Scrollbar sfondo" },
      { key: "--scroll-thumb", label: "Scrollbar cursore" },
      { key: "--scroll-thumb-hover", label: "Scrollbar cursore hover" },
    ];

    const PRESET_THEMES = {
      light: {
        "--bg": "#F5F1F8",
        "--surface": "#FFFBFE",
        "--fg": "#1D1B20",
        "--root-fg": "#1D1B20",
        "--muted": "#49454F",
        "--border": "#CAC4D0",
        "--hover": "#EEE8F4",
        "--accent": "#6750A4",
        "--accent-soft": "#E8DEF8",
        "--note-bg": "#F3EDF7",
        "--note-fg": "#49454F",
        "--tag-bg": "#E7E0EC",
        "--tag-fg": "#4A4458",
        "--p3": "#9C263D",
        "--p3-bg": "#FCE0E5",
        "--p2": "#775400",
        "--p2-bg": "#FFDEA6",
        "--p1": "#266B45",
        "--p1-bg": "#D7F2DF",
        "--scroll-track": "#F5F1F8",
        "--scroll-thumb": "#C3BACB",
        "--scroll-thumb-hover": "#8A8098",
      },
      dark: {
        "--bg": "#141218",
        "--surface": "#211F26",
        "--fg": "#E6E0E9",
        "--root-fg": "#F4EEF8",
        "--muted": "#CAC4D0",
        "--border": "#49454F",
        "--hover": "#302D38",
        "--accent": "#D0BCFF",
        "--accent-soft": "#4A4458",
        "--note-bg": "#2B2831",
        "--note-fg": "#CAC4D0",
        "--tag-bg": "#393443",
        "--tag-fg": "#E8DEF8",
        "--p3": "#FFB3C0",
        "--p3-bg": "#5C2031",
        "--p2": "#F9D289",
        "--p2-bg": "#4E390C",
        "--p1": "#93D6AA",
        "--p1-bg": "#244736",
        "--scroll-track": "#141218",
        "--scroll-thumb": "#625C70",
        "--scroll-thumb-hover": "#938BA1",
      },
    };

    const DEFAULT_TASKS = [];

    let state = {
      view: "tasks",
      sortByPriority: false,
      sortByEffort: false,
      archiveFilter: "",
      searchQuery: "",
      filterStatus: "all", // all | active_all | suspended
      filteredCollapsed: new Set(),
      openNoteIds: new Set(),
      openSuspendIds: new Set(),
      mobileSettingsOpen: false,
      backupDrawerOpen: false,
      themeDrawerOpen: false,
      theme: {
        mode: "light", // 'light' | 'dark' | 'custom'
        customColors: { ...PRESET_THEMES.light },
        savedPresets: [],
      },
      tasks: [],
      archive: [],
      snapshots: [],
    };

    let draggedId = null;
    let toastTimer = null;

    // File System Access API state
    let autoBackupFileHandle = null;
    let autoBackupTimer = null;
    let lastAutoBackupTime = null;

    // --- Feedback Visivo Non Invasivo (Toast) ---
    function showToast(message, isError = false) {
      const el = document.getElementById("toast-banner");
      el.textContent = message;
      el.classList.toggle("error", isError);
      el.classList.add("visible");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        el.classList.remove("visible");
      }, 3400);
    }

    // --- Gestione Date De-sospensione ---
    function parseDateInputToTimestamp(dateStr) {
      if (!dateStr || typeof dateStr !== "string") return null;
      const parts = dateStr.split("-");
      if (parts.length !== 3) return null;
      const year = Number(parts[0]);
      const month = Number(parts[1]) - 1;
      const day = Number(parts[2]);
      if (!year || month < 0 || month > 11 || day < 1 || day > 31) return null;
      const dt = new Date(year, month, day, 0, 0, 0, 0);
      return Number.isNaN(dt.getTime()) ? null : dt.getTime();
    }

    function formatDateInputValue(ts) {
      if (!ts) return "";
      const dt = new Date(ts);
      if (Number.isNaN(dt.getTime())) return "";
      const y = dt.getFullYear();
      const m = String(dt.getMonth() + 1).padStart(2, "0");
      const d = String(dt.getDate()).padStart(2, "0");
      return `${y}-${m}-${d}`;
    }

    function formatShortDay(ts) {
      if (!ts) return "";
      return new Date(ts).toLocaleDateString("it-IT", {
        day: "2-digit",
        month: "2-digit",
        year: "2-digit",
      });
    }

    function processSuspendedNodes(nodes = state.tasks, now = Date.now()) {
      let changed = false;
      for (const node of nodes) {
        if (node.suspended && typeof node.unsuspendAt === "number" && now >= node.unsuspendAt) {
          node.suspended = false;
          node.unsuspendAt = null;
          state.openSuspendIds.delete(node.id);
          changed = true;
        }
        if (node.children?.length) {
          if (processSuspendedNodes(node.children, now)) {
            changed = true;
          }
        }
      }
      return changed;
    }

    function toggleSuspendNode(id) {
      const ctx = findNodeContext(id);
      if (!ctx) return;
      const node = ctx.node;

      if (node.suspended) {
        node.suspended = false;
        node.unsuspendAt = null;
        state.openSuspendIds.delete(node.id);
        saveState();
        render();
        showToast("Voce riattivata");
      } else {
        node.suspended = true;
        state.openSuspendIds.clear();
        state.openSuspendIds.add(node.id);
        saveState();
        render();
      }
    }

    function sanitizeEmptyOpenNotes() {
      let changed = false;
      for (const noteId of [...state.openNoteIds]) {
        const ctx = findNodeContext(noteId);
        if (!ctx) {
          state.openNoteIds.delete(noteId);
          continue;
        }
        if (ctx.node.note && ctx.node.note.trim() === "") {
          ctx.node.note = "";
          changed = true;
        }
      }
      if (changed) saveState();
      return changed;
    }

    // Close only the open controls in place: do not rebuild the clicked row before its click.
    document.addEventListener("click", (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      if (!target.closest(".suspend-bar, .suspend-btn, .suspended-pill")) {
        state.openSuspendIds.clear();
        document.querySelectorAll(".suspend-bar").forEach(el => el.remove());
        document.querySelectorAll(".suspend-btn.is-open").forEach(el => el.classList.remove("is-open"));
      }
      if (!target.closest(".node-note-box, .note-btn")) {
        sanitizeEmptyOpenNotes();
        state.openNoteIds.clear();
        document.querySelectorAll(".node-note-box").forEach(el => el.remove());
        document.querySelectorAll(".note-btn.is-open").forEach(el => {
          el.classList.remove("is-open");
          const node = findNodeContext(el.closest(".node-row")?.dataset.id)?.node;
          if (node) { el.title = getNoteButtonTitle(node, false); el.setAttribute("aria-label", node.note?.trim() ? "Mostra nota" : "Aggiungi nota"); }
        });
      }
    }, true);

    // --- Gestione Tema & Live Preview ---
    function applyThemeColors(colors) {
      const root = document.documentElement;
      const merged = { ...PRESET_THEMES.light, ...colors };
      for (const [varName, hex] of Object.entries(merged)) {
        root.style.setProperty(varName, hex);
      }
    }

    function applyCurrentTheme() {
      let activeColors = PRESET_THEMES.light;
      if (state.theme.mode === "dark") {
        activeColors = PRESET_THEMES.dark;
        applyThemeColors(PRESET_THEMES.dark);
      } else if (state.theme.mode === "custom") {
        activeColors = state.theme.customColors;
        applyThemeColors(state.theme.customColors);
      } else {
        applyThemeColors(PRESET_THEMES.light);
      }
      const topBarColor = activeColors["--bg"] || "#F5F1F8";
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute("content", topBarColor);
      }
      const luminance = hex => {
        if (!/^#[0-9a-f]{6}$/i.test(hex || "")) return 0.5;
        const rgb = hex.slice(1).match(/../g).map(v => {
          const c = parseInt(v, 16) / 255;
          return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
        });
        return .2126 * rgb[0] + .7152 * rgb[1] + .0722 * rgb[2];
      };
      const root = document.documentElement;
      root.style.colorScheme = luminance(activeColors["--bg"]) < .18 ? "dark" : "light";
      root.style.setProperty("--on-primary", luminance(activeColors["--accent"]) > .179 ? "#141218" : "#FFFFFF");
    }

    function normalizeThemeObject(rawTheme) {
      if (!rawTheme || typeof rawTheme !== "object") {
        return {
          mode: "light",
          customColors: { ...PRESET_THEMES.light },
          savedPresets: [],
        };
      }
      const mode = ["light", "dark", "custom"].includes(rawTheme.mode)
        ? rawTheme.mode
        : "light";
      const customColors = {
        ...PRESET_THEMES.light,
        ...(rawTheme.customColors && typeof rawTheme.customColors === "object"
          ? rawTheme.customColors
          : {}),
      };
      const savedPresets = Array.isArray(rawTheme.savedPresets)
        ? rawTheme.savedPresets
            .filter((p) => p && typeof p.name === "string" && p.colors && typeof p.colors === "object")
            .map((p) => ({
              id: typeof p.id === "string" && p.id ? p.id : crypto.randomUUID(),
              name: p.name.slice(0, 28),
              colors: { ...PRESET_THEMES.light, ...p.colors },
            }))
        : [];
      return { mode, customColors, savedPresets };
    }

    function saveThemeState() {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(state.theme));
      } catch (e) {
        console.error("Errore salvataggio tema:", e);
      }
    }

    function loadThemeState() {
      try {
        const raw = localStorage.getItem(THEME_STORAGE_KEY);
        if (raw) {
          state.theme = normalizeThemeObject(JSON.parse(raw));
        }
      } catch (e) {
        state.theme = normalizeThemeObject(null);
      }
      applyCurrentTheme();
    }

    function buildColorGrid() {
      const grid = document.getElementById("color-grid");
      grid.innerHTML = "";
      THEME_FIELDS.forEach(({ key, label }) => {
        const field = document.createElement("div");
        field.className = "color-field";

        const lbl = document.createElement("label");
        lbl.textContent = label;
        lbl.htmlFor = `picker-${key}`;

        const wrap = document.createElement("div");
        wrap.className = "color-input-wrap";

        const hexSpan = document.createElement("span");
        hexSpan.className = "color-hex";
        hexSpan.id = `hex-${key}`;
        hexSpan.textContent = state.theme.customColors[key] || "#000000";

        const input = document.createElement("input");
        input.type = "color";
        input.className = "color-picker";
        input.id = `picker-${key}`;
        input.value = state.theme.customColors[key] || "#000000";

        input.oninput = (e) => {
          const val = e.target.value;
          state.theme.mode = "custom";
          state.theme.customColors[key] = val;
          hexSpan.textContent = val;
          applyCurrentTheme();
          saveThemeState();
        };

        wrap.append(hexSpan, input);
        field.append(lbl, wrap);
        grid.appendChild(field);
      });
    }

    function syncColorGridValues() {
      THEME_FIELDS.forEach(({ key }) => {
        const val = state.theme.customColors[key] || PRESET_THEMES.light[key];
        const picker = document.getElementById(`picker-${key}`);
        const hexSpan = document.getElementById(`hex-${key}`);
        if (picker) picker.value = val;
        if (hexSpan) hexSpan.textContent = val;
      });
    }

    function renderSavedPresets() {
      const container = document.getElementById("saved-presets-row");
      container.innerHTML = "";
      if (!state.theme.savedPresets.length) return;

      state.theme.savedPresets.forEach((preset) => {
        const pill = document.createElement("div");
        pill.className = "preset-pill";
        pill.title = `Applica tema "${preset.name}"`;

        const swatch = document.createElement("span");
        swatch.className = "preset-swatch";
        swatch.style.background = `linear-gradient(135deg, ${preset.colors["--bg"] || "#fff"} 50%, ${preset.colors["--accent"] || "#0969da"} 50%)`;

        const nameSpan = document.createElement("span");
        nameSpan.textContent = preset.name;

        const delBtn = document.createElement("button");
        delBtn.className = "preset-del";
        iconButton(delBtn, "trash", "", "Elimina");
        delBtn.title = "Elimina tema salvato";
        delBtn.onclick = (e) => {
          e.stopPropagation();
          state.theme.savedPresets = state.theme.savedPresets.filter((p) => p.id !== preset.id);
          saveThemeState();
          renderSavedPresets();
        };

        pill.onclick = () => {
          state.theme.mode = "custom";
          state.theme.customColors = { ...PRESET_THEMES.light, ...preset.colors };
          applyCurrentTheme();
          saveThemeState();
          updateThemeDrawerUI();
          showToast(`Tema "${preset.name}" applicato`);
        };

        pill.append(swatch, nameSpan, delBtn);
        container.appendChild(pill);
      });
    }

    function updateThemeDrawerUI() {
      const themeBtn = document.getElementById("btn-theme");
      themeBtn.classList.toggle("active", state.themeDrawerOpen);

      const drawer = document.getElementById("theme-drawer");
      drawer.classList.toggle("open", state.themeDrawerOpen);

      document.querySelectorAll("[data-theme-mode]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.themeMode === state.theme.mode);
      });

      const editor = document.getElementById("custom-theme-editor");
      const isCustom = state.theme.mode === "custom";
      editor.classList.toggle("open", isCustom);
      if (isCustom && state.themeDrawerOpen) {
        syncColorGridValues();
        renderSavedPresets();
      }
    }

    // --- Normalizzazione Sicura & Conteggio ---
    function normalizeNodes(nodes, isRootLevel = true) {
      if (!Array.isArray(nodes)) return [];
      return nodes.map((n) => {
        let parsedUnsuspend = null;
        if (typeof n.unsuspendAt === "number" && Number.isFinite(n.unsuspendAt)) {
          parsedUnsuspend = n.unsuspendAt;
        } else if (typeof n.unsuspendAt === "string" && n.unsuspendAt.trim() !== "") {
          const fromIso = parseDateInputToTimestamp(n.unsuspendAt.trim());
          parsedUnsuspend = fromIso ?? (Number.isNaN(Date.parse(n.unsuspendAt)) ? null : Date.parse(n.unsuspendAt));
        }

        const isSuspended = Boolean(n.suspended);

        return {
          id: typeof n.id === "string" && n.id ? n.id : crypto.randomUUID(),
          text: typeof n.text === "string" ? n.text : "",
          note: typeof n.note === "string" ? n.note : "",
          done: Boolean(n.done),
          completedAt: typeof n.completedAt === "number" ? n.completedAt : null,
          suspended: isSuspended,
          unsuspendAt: isSuspended ? parsedUnsuspend : null,
          priority: isRootLevel
            ? 0
            : [0, 1, 2, 3].includes(Number(n.priority))
            ? Number(n.priority)
            : 0,
          effort: normalizeEffort(n.effort),
          collapsed: Boolean(n.collapsed),
          children: normalizeNodes(n.children, false),
        };
      });
    }

    function normalizeArchive(items) {
      if (!Array.isArray(items)) return [];
      return items.map((item) => ({
        id: typeof item.id === "string" && item.id ? item.id : crypto.randomUUID(),
        text: typeof item.text === "string" ? item.text : "",
        note: typeof item.note === "string" ? item.note : "",
        priority: [0, 1, 2, 3].includes(Number(item.priority)) ? Number(item.priority) : 0,
        effort: normalizeEffort(item.effort),
        rootCategory: typeof item.rootCategory === "string" ? item.rootCategory : "Livello principale",
        categoryPath: typeof item.categoryPath === "string" ? item.categoryPath : "Livello principale",
        completedAt: typeof item.completedAt === "number" ? item.completedAt : Date.now(),
        archivedAt: typeof item.archivedAt === "number" ? item.archivedAt : Date.now(),
      }));
    }

    function normalizeSnapshotsList(rawSnaps) {
      if (!Array.isArray(rawSnaps)) return [];
      return rawSnaps
        .filter((s) => s && s.data && Array.isArray(s.data.tasks))
        .slice(0, MAX_SNAPSHOTS)
        .map((s) => {
          const normTasks = normalizeNodes(s.data.tasks, true);
          const normArchive = normalizeArchive(s.data.archive || []);
          return {
            id: typeof s.id === "string" && s.id ? s.id : crypto.randomUUID(),
            createdAt: typeof s.createdAt === "number" ? s.createdAt : Date.now(),
            reason: typeof s.reason === "string" ? s.reason : "Istantanea importata",
            taskCount: countTotalNodes(normTasks),
            archiveCount: normArchive.length,
            data: {
              tasks: normTasks,
              archive: normArchive,
            },
          };
        });
    }

    function countTotalNodes(nodes) {
      let count = 0;
      for (const n of nodes) {
        count += 1 + countTotalNodes(n.children || []);
      }
      return count;
    }

    // --- Snapshot Locali (ultimi 5 in localStorage) ---
    function loadSnapshots() {
      try {
        const raw = localStorage.getItem(SNAPSHOTS_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        state.snapshots = normalizeSnapshotsList(parsed);
      } catch (e) {
        state.snapshots = [];
      }
    }

    function saveSnapshots() {
      try {
        localStorage.setItem(SNAPSHOTS_KEY, JSON.stringify(state.snapshots));
      } catch (e) {
        console.error("Errore salvataggio snapshot:", e);
      }
    }

    function createSnapshot(reason = "Istantanea manuale", silent = false) {
      const taskCount = countTotalNodes(state.tasks);
      const archiveCount = state.archive.length;
      const snap = {
        id: crypto.randomUUID(),
        createdAt: Date.now(),
        reason,
        taskCount,
        archiveCount,
        data: {
          tasks: structuredClone(state.tasks),
          archive: structuredClone(state.archive),
        },
      };
      state.snapshots.unshift(snap);
      if (state.snapshots.length > MAX_SNAPSHOTS) {
        state.snapshots = state.snapshots.slice(0, MAX_SNAPSHOTS);
      }
      saveSnapshots();
      updateBackupDrawerUI();
      if (!silent) {
        showToast(`Istantanea salvata (${taskCount} voci)`);
      }
    }

    function restoreSnapshot(snapId) {
      const snap = state.snapshots.find((s) => s.id === snapId);
      if (!snap || !snap.data) return;
      createSnapshot("Prima del ripristino istantanea", true);
      state.tasks = normalizeNodes(snap.data.tasks || [], true);
      state.archive = normalizeArchive(snap.data.archive || []);
      state.openNoteIds.clear();
      state.openSuspendIds.clear();
      processSuspendedNodes(state.tasks);
      saveState();
      render();
      showToast(`Istantanea ripristinata: ${countTotalNodes(state.tasks)} voci`);
    }

    function deleteSnapshot(snapId) {
      state.snapshots = state.snapshots.filter((s) => s.id !== snapId);
      saveSnapshots();
      updateBackupDrawerUI();
    }

    // --- Auto-backup su file (File System Access API) ---
    async function writeAutoBackupFile() {
      if (!autoBackupFileHandle) return;
      try {
        const writable = await autoBackupFileHandle.createWritable();
        const payload = JSON.stringify({ tasks: state.tasks, archive: state.archive }, null, 2);
        await writable.write(payload);
        await writable.close();
        lastAutoBackupTime = Date.now();
        updateBackupDrawerUI();
      } catch (err) {
        console.warn("Auto-backup su file interrotto:", err);
        autoBackupFileHandle = null;
        lastAutoBackupTime = null;
        updateBackupDrawerUI();
        showToast("Connessione al file di auto-backup interrotta", true);
      }
    }

    function scheduleAutoBackup() {
      if (!autoBackupFileHandle) return;
      clearTimeout(autoBackupTimer);
      autoBackupTimer = setTimeout(() => {
        writeAutoBackupFile();
      }, 900);
    }

    async function linkAutoBackupFile() {
      if (!("showSaveFilePicker" in window)) {
        showToast("File System Access API non supportata da questo browser", true);
        return;
      }
      try {
        const handle = await window.showSaveFilePicker({
          suggestedName: `sticky-todo-autobackup.json`,
          types: [
            {
              description: "File di backup JSON",
              accept: { "application/json": [".json"] },
            },
          ],
        });
        autoBackupFileHandle = handle;
        await writeAutoBackupFile();
        showToast(`Auto-backup collegato: ${handle.name}`);
      } catch (err) {
        if (err.name !== "AbortError") {
          showToast("Impossibile collegare il file di backup", true);
        }
      }
    }

    function unlinkAutoBackupFile() {
      autoBackupFileHandle = null;
      lastAutoBackupTime = null;
      clearTimeout(autoBackupTimer);
      updateBackupDrawerUI();
      showToast("Auto-backup su file scollegato");
    }

    // --- Persistenza immediata in localStorage ---
    function saveState() {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ tasks: state.tasks, archive: state.archive })
        );
        scheduleAutoBackup();
      } catch (e) {
        console.error("Errore salvataggio localStorage:", e);
      }
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          state.tasks = normalizeNodes(parsed.tasks || [], true);
          state.archive = normalizeArchive(parsed.archive || []);
        } else {
          state.tasks = normalizeNodes(DEFAULT_TASKS, true);
          state.archive = [];
          saveState();
        }
      } catch (e) {
        state.tasks = normalizeNodes(DEFAULT_TASKS, true);
        state.archive = [];
      }
    }

    window.addEventListener("beforeunload", () => {
      saveState();
      if (autoBackupFileHandle) {
        writeAutoBackupFile();
      }
    });

    // --- Logica Ricerca & Filtri ---
    function isFilterActive() {
      return (
        state.searchQuery.trim() !== "" ||
        state.filterStatus !== "all"
      );
    }

    function nodeMatchesFilter(node) {
      const q = state.searchQuery.trim().toLowerCase();
      if (q) {
        const inText = (node.text || "").toLowerCase().includes(q);
        const inNote = (node.note || "").toLowerCase().includes(q);
        if (!inText && !inNote) return false;
      }

      if (state.filterStatus === "active_all" && node.suspended) return false;
      if (state.filterStatus === "suspended" && !node.suspended) return false;

      return true;
    }

    function filterTreeForDisplay(nodes) {
      const result = [];
      for (const node of nodes) {
        const selfMatches = nodeMatchesFilter(node);
        const filteredChildren = node.children?.length
          ? filterTreeForDisplay(node.children)
          : [];

        if (selfMatches || filteredChildren.length > 0) {
          result.push({
            node,
            selfMatches,
            children: filteredChildren,
          });
        }
      }
      return result;
    }

    // --- Logica Archivio (3 giorni o manuale) ---
    function archiveCompletedTasks({ manual = false } = {}) {
      const now = Date.now();
      let movedCount = 0;

      function sweep(list, ancestors = []) {
        const remaining = [];
        for (const node of list) {
          const isExpired =
            node.done &&
            (manual || (node.completedAt && now - node.completedAt >= THREE_DAYS_MS));

          if (isExpired) {
            const rootCategory = ancestors[0]?.text || "Livello principale";
            const fullPath =
              ancestors.map((a) => a.text || "(Senza nome)").join(" · ") ||
              "Livello principale";

            const pendingChildren = [];
            function collectChildren(children, subAncestors) {
              for (const child of children) {
                if (child.done || manual) {
                  const childFullPath = subAncestors
                    .map((a) => a.text || "(Senza nome)")
                    .join(" · ");
                  state.archive.unshift({
                    id: child.id,
                    text: child.text,
                    note: child.note || "",
                    priority: child.priority || 0,
                    effort: normalizeEffort(child.effort),
                    rootCategory: subAncestors[0]?.text || rootCategory,
                    categoryPath: childFullPath || fullPath,
                    completedAt: child.completedAt || now,
                    archivedAt: now,
                  });
                  movedCount++;
                  if (child.children?.length) {
                    collectChildren(child.children, [...subAncestors, child]);
                  }
                } else {
                  pendingChildren.push(child);
                }
              }
            }

            if (node.children?.length) {
              collectChildren(node.children, [...ancestors, node]);
            }

            state.archive.unshift({
              id: node.id,
              text: node.text,
              note: node.note || "",
              priority: node.priority || 0,
              effort: normalizeEffort(node.effort),
              rootCategory,
              categoryPath: fullPath,
              completedAt: node.completedAt || now,
              archivedAt: now,
            });
            movedCount++;
            remaining.push(...pendingChildren);
          } else {
            if (node.children?.length) {
              node.children = sweep(node.children, [...ancestors, node]);
            }
            remaining.push(node);
          }
        }
        return remaining;
      }

      state.tasks = sweep(state.tasks, []);
      if (movedCount > 0) saveState();
      return movedCount;
    }

    function hasAnyCompletedTask(nodes = state.tasks) {
      for (const n of nodes) {
        if (n.done) return true;
        if (n.children?.length && hasAnyCompletedTask(n.children)) return true;
      }
      return false;
    }

    function restoreArchivedItem(archiveId) {
      const idx = state.archive.findIndex((item) => item.id === archiveId);
      if (idx === -1) return;
      const [item] = state.archive.splice(idx, 1);

      const hasRootCategory = Boolean(
        item.rootCategory && item.rootCategory !== "Livello principale"
      );

      const restoredNode = {
        id: item.id,
        text: item.text,
        note: item.note || "",
        done: false,
        completedAt: null,
        suspended: false,
        unsuspendAt: null,
        priority: hasRootCategory ? item.priority || 0 : 0,
        effort: normalizeEffort(item.effort),
        collapsed: false,
        children: [],
      };

      if (hasRootCategory) {
        let rootCat = state.tasks.find(
          (t) => t.text.trim().toLowerCase() === item.rootCategory.trim().toLowerCase()
        );
        if (!rootCat) {
          rootCat = {
            id: crypto.randomUUID(),
            text: item.rootCategory,
            note: "",
            done: false,
            completedAt: null,
            suspended: false,
            unsuspendAt: null,
            priority: 0,
            effort: 0,
            collapsed: false,
            children: [],
          };
          state.tasks.push(rootCat);
        }
        rootCat.collapsed = false;
        rootCat.children.push(restoredNode);
      } else {
        state.tasks.push(restoredNode);
      }

      saveState();
      render();
    }

    // --- Ricerca & Manipolazione Albero ---
    function findNodeContext(id, list = state.tasks, parent = null, depth = 0) {
      for (let i = 0; i < list.length; i++) {
        if (list[i].id === id) {
          return { node: list[i], list, index: i, parent, depth };
        }
        if (list[i].children?.length) {
          const found = findNodeContext(id, list[i].children, list[i], depth + 1);
          if (found) return found;
        }
      }
      return null;
    }

    function isDescendant(parentNode, targetId) {
      if (!parentNode?.children?.length) return false;
      for (const child of parentNode.children) {
        if (child.id === targetId || isDescendant(child, targetId)) return true;
      }
      return false;
    }

    function getDropPosition(e, rowEl) {
      const rect = rowEl.getBoundingClientRect();
      const ratio = (e.clientY - rect.top) / rect.height;
      if (ratio < 0.25) return "top";
      if (ratio > 0.75) return "bottom";
      return "inside";
    }

    function clearDragClasses() {
      document.body.classList.remove("is-dragging");
      document
        .querySelectorAll(".drag-over-top, .drag-over-bottom, .drag-over-inside, .dragging, .drag-over")
        .forEach((el) =>
          el.classList.remove("drag-over-top", "drag-over-bottom", "drag-over-inside", "dragging", "drag-over")
        );
    }

    function moveNodeToRoot(sourceId, position = "end") {
      if (!sourceId) return;
      const sourceCtx = findNodeContext(sourceId);
      if (!sourceCtx || !sourceCtx.parent) return;

      const [movedNode] = sourceCtx.list.splice(sourceCtx.index, 1);
      movedNode.priority = 0;
      if (position === "start") state.tasks.unshift(movedNode);
      else state.tasks.push(movedNode);
      saveState();
      render();
    }

    function outdentNode(id) {
      const ctx = findNodeContext(id);
      if (!ctx || !ctx.parent) return;
      const parentCtx = findNodeContext(ctx.parent.id);
      if (!parentCtx) return;

      ctx.list.splice(ctx.index, 1);
      if (parentCtx.depth === 0) {
        ctx.node.priority = 0;
      }
      parentCtx.list.splice(parentCtx.index + 1, 0, ctx.node);
      saveState();
      render();
      focusNode(ctx.node.id);
    }

    function moveNode(sourceId, targetId, position) {
      if (!sourceId || !targetId || sourceId === targetId) return;
      const sourceCtx = findNodeContext(sourceId);
      const targetCtx = findNodeContext(targetId);
      if (!sourceCtx || !targetCtx) return;
      if (isDescendant(sourceCtx.node, targetId)) return;

      const [movedNode] = sourceCtx.list.splice(sourceCtx.index, 1);
      const updatedTargetCtx = findNodeContext(targetId);
      if (!updatedTargetCtx) return;

      if (position === "inside") {
        updatedTargetCtx.node.collapsed = false;
        updatedTargetCtx.node.children.push(movedNode);
      } else {
        const insertIndex = position === "top" ? updatedTargetCtx.index : updatedTargetCtx.index + 1;
        if (updatedTargetCtx.depth === 0) {
          movedNode.priority = 0;
        }
        updatedTargetCtx.list.splice(insertIndex, 0, movedNode);
      }

      saveState();
      render();
    }

    function flattenTasks(nodes = state.tasks, ancestors = [], acc = []) {
      for (const node of nodes) {
        const depth = ancestors.length;
        const categoryPath = ancestors.map((a) => a.text || "(Senza nome)").join(" · ");
        acc.push({ node, categoryPath, depth });
        if (node.children?.length) {
          flattenTasks(node.children, [...ancestors, node], acc);
        }
      }
      return acc;
    }

    function focusNode(id, atEnd = true) {
      requestAnimationFrame(() => {
        const el = document.querySelector(`[data-id="${CSS.escape(id)}"] .node-text`);
        if (!el) return;
        el.focus();
        if (atEnd && el.childNodes.length > 0) {
          const range = document.createRange();
          const sel = window.getSelection();
          range.selectNodeContents(el);
          range.collapse(false);
          sel.removeAllRanges();
          sel.addRange(range);
        }
      });
    }

    function focusNote(id) {
      requestAnimationFrame(() => {
        const el = document.querySelector(`[data-id="${CSS.escape(id)}"] .node-note-box`);
        if (!el) return;
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      });
    }

    function formatDate(ts) {
      if (!ts) return "";
      return new Date(ts).toLocaleDateString("it-IT", {
        day: "2-digit",
        month: "2-digit",
        year: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      });
    }

    function formatTime(ts) {
      if (!ts) return "";
      return new Date(ts).toLocaleTimeString("it-IT", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    }

    function updateBackupDrawerUI() {
      const snapBtn = document.getElementById("btn-snapshots");
      iconButton(snapBtn, "history", `Backup · ${state.snapshots.length}`);
      snapBtn.classList.toggle("active", state.backupDrawerOpen);
      snapBtn.classList.toggle("auto-linked", Boolean(autoBackupFileHandle) && !state.backupDrawerOpen);

      const drawer = document.getElementById("backup-drawer");
      drawer.classList.toggle("open", state.backupDrawerOpen);

      const fullInfoEl = document.getElementById("full-export-info");
      if (fullInfoEl) {
        const presetCount = state.theme.savedPresets.length;
        fullInfoEl.textContent = `${countTotalNodes(state.tasks)} task, ${state.archive.length} archivio, ${state.snapshots.length} snapshot, ${presetCount} temi`;
      }

      const autoSection = document.getElementById("autobackup-section");
      if (!("showSaveFilePicker" in window)) {
        autoSection.style.display = "none";
      } else {
        autoSection.style.display = "flex";
        const statusEl = document.getElementById("autobackup-status");
        const linkBtn = document.getElementById("btn-link-file");
        const unlinkBtn = document.getElementById("btn-unlink-file");

        if (autoBackupFileHandle) {
          const timeStr = lastAutoBackupTime ? ` · salvato alle ${formatTime(lastAutoBackupTime)}` : "";
          const linked = document.createElement("strong");
          linked.textContent = `● ${autoBackupFileHandle.name}`;
          statusEl.replaceChildren(linked, timeStr);
          iconButton(linkBtn, "link", "Cambia file");
          unlinkBtn.style.display = "inline-flex";
        } else {
          statusEl.textContent = "Nessun file collegato (salva su disco ad ogni modifica)";
          iconButton(linkBtn, "link", "Collega file");
          unlinkBtn.style.display = "none";
        }
      }

      if (!state.backupDrawerOpen) return;
      const listEl = document.getElementById("snapshot-list");
      listEl.replaceChildren();
      if (!state.snapshots.length) {
        const empty = document.createElement("div");
        empty.className = "snapshot-empty";
        empty.textContent = "Nessuna istantanea salvata. Vengono create automaticamente prima di importazioni o svuotamenti.";
        listEl.appendChild(empty);
        return;
      }

      state.snapshots.forEach((snap) => {
        const item = document.createElement("div");
        item.className = "snapshot-item";

        const meta = document.createElement("div");
        meta.className = "snapshot-meta";

        const reason = document.createElement("div");
        reason.className = "snapshot-reason";
        reason.textContent = snap.reason;
        reason.title = snap.reason;

        const sub = document.createElement("div");
        sub.className = "snapshot-sub";
        sub.textContent = `${formatDate(snap.createdAt)} · ${snap.taskCount} voci, ${snap.archiveCount} archiviate`;

        meta.append(reason, sub);

        const actions = document.createElement("div");
        actions.className = "snapshot-actions";

        const restoreBtn = document.createElement("button");
        iconButton(restoreBtn, "restore", "Ripristina");
        restoreBtn.title = "Ripristina questa istantanea";
        restoreBtn.onclick = () => restoreSnapshot(snap.id);

        const delBtn = document.createElement("button");
        iconButton(delBtn, "trash", "", "Elimina");
        delBtn.title = "Elimina istantanea";
        delBtn.onclick = () => deleteSnapshot(snap.id);

        actions.append(restoreBtn, delBtn);
        item.append(meta, actions);
        listEl.appendChild(item);
      });
    }

    function updateToolbarState() {
      const isArchive = state.view === "archive";
      document.getElementById("btn-add-root").style.display = isArchive ? "none" : "";
      const priorityBtn = document.getElementById("btn-sort-priority");
      priorityBtn.style.display = isArchive ? "none" : "";
      iconButton(priorityBtn, "flag", "Priorità");
      priorityBtn.classList.toggle("active", state.sortByPriority);
      priorityBtn.setAttribute("aria-pressed", String(state.sortByPriority));
      const effortBtn = document.getElementById("btn-sort-effort");
      effortBtn.style.display = isArchive ? "none" : "";
      effortBtn.classList.toggle("active", state.sortByEffort);
      effortBtn.setAttribute("aria-pressed", String(state.sortByEffort));
      effortBtn.title = state.sortByEffort ? "Torna alla vista manuale" : "Ordina per effort crescente";
      document.getElementById("filter-bar").style.display = isArchive ? "none" : "flex";
      document.getElementById("hint-bar").hidden = isArchive;

      const archiveNowBtn = document.getElementById("btn-archive-now");
      archiveNowBtn.style.display = isArchive ? "none" : "";
      archiveNowBtn.disabled = !hasAnyCompletedTask();

      const viewArchiveBtn = document.getElementById("btn-view-archive");
      iconButton(viewArchiveBtn, isArchive ? "back" : "archive",
        isArchive ? "Attività" : `Archivio · ${state.archive.length}`);
      viewArchiveBtn.classList.toggle("active", isArchive);

      updateThemeDrawerUI();
      updateBackupDrawerUI();
      syncMobileSettingsUI();

      // Aggiorna stato UI filtri
      const searchInput = document.getElementById("task-search");
      if (searchInput.value !== state.searchQuery) {
        searchInput.value = state.searchQuery;
      }
      document
        .getElementById("btn-clear-search")
        .classList.toggle("visible", state.searchQuery.length > 0);

      document.querySelectorAll("[data-filter-status]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset.filterStatus === state.filterStatus));
        btn.classList.toggle("active", btn.dataset.filterStatus === state.filterStatus);
      });

      document.getElementById("btn-reset-filters").style.display = isFilterActive()
        ? "inline-flex"
        : "none";
    }

    function getNoteButtonTitle(node, isOpen) {
      const text = (node.note || "").trim();
      if (isOpen) return "Chiudi nota (Esc)";
      if (text) return `Mostra nota: ${text.length > 80 ? text.slice(0, 80) + "…" : text}`;
      return "Aggiungi nota (Alt+N)";
    }

    function getSuspendButtonTitle(node, isOpen) {
      if (isOpen) return "Chiudi impostazioni sospensione";
      if (node.suspended) {
        return node.unsuspendAt
          ? `Sospesa fino al ${formatShortDay(node.unsuspendAt)} — clicca per gestire`
          : "Sospesa — clicca per gestire";
      }
      return "Metti in sospeso";
    }

    // --- Costruzione componente Sospensione per riga ---
    function createSuspendBar(node) {
      const bar = document.createElement("div");
      bar.className = "suspend-bar";

      const label = document.createElement("span");
      label.textContent = "De-sospensione:";

      const dateInput = document.createElement("input");
      dateInput.type = "date";
      dateInput.className = "suspend-date-input";
      dateInput.value = formatDateInputValue(node.unsuspendAt);
      dateInput.title = "Data opzionale di riattivazione automatica";
      dateInput.onchange = (e) => {
        const ts = parseDateInputToTimestamp(e.target.value);
        node.unsuspendAt = ts;
        saveState();
        render();
        if (ts) {
          showToast(`De-sospensione impostata al ${formatShortDay(ts)}`);
        }
      };

      const clearDateBtn = document.createElement("button");
      iconButton(clearDateBtn, "calendar-off", "Senza data");
      clearDateBtn.title = "Lascia sospesa senza data automatica";
      clearDateBtn.disabled = !node.unsuspendAt;
      clearDateBtn.onclick = () => {
        node.unsuspendAt = null;
        saveState();
        render();
      };

      const resumeBtn = document.createElement("button");
      iconButton(resumeBtn, "play", "Riattiva");
      resumeBtn.title = "Riattiva subito la voce";
      resumeBtn.onclick = () => {
        node.suspended = false;
        node.unsuspendAt = null;
        state.openSuspendIds.delete(node.id);
        saveState();
        render();
        showToast("Voce riattivata");
      };

      const closeBtn = document.createElement("button");
      iconButton(closeBtn, "close", "", "Chiudi pannello sospensione");
      closeBtn.title = "Chiudi pannello sospensione";
      closeBtn.onclick = () => {
        state.openSuspendIds.delete(node.id);
        render();
      };

      bar.append(label, dateInput, clearDateBtn, resumeBtn, closeBtn);
      return bar;
    }

    function appendSuspendControls(actionsEl, node, isSuspendOpen) {
      if (node.suspended) {
        const pill = document.createElement("button");
        pill.className = "suspended-pill";
        iconButton(pill, "pause", node.unsuspendAt
          ? `Fino al ${formatShortDay(node.unsuspendAt)}`
          : "Sospeso");
        pill.title = "Clicca per modificare data o riattivare";
        pill.onclick = (e) => {
          e.stopPropagation();
          if (state.openSuspendIds.has(node.id)) {
            state.openSuspendIds.delete(node.id);
          } else {
            state.openSuspendIds.clear();
            state.openSuspendIds.add(node.id);
          }
          render();
        };
        actionsEl.appendChild(pill);
        return;
      }

      const suspBtn = document.createElement("button");
      suspBtn.className = `suspend-btn ${isSuspendOpen ? "is-open" : ""}`;
      iconButton(suspBtn, "pause", "", "Metti in sospeso");
      suspBtn.title = getSuspendButtonTitle(node, isSuspendOpen);
      suspBtn.onclick = (e) => {
        e.stopPropagation();
        toggleSuspendNode(node.id);
      };
      actionsEl.appendChild(suspBtn);
    }

    function createNoteBox(node) {
      const noteEl = document.createElement("textarea");
      noteEl.className = "node-note-box";
      noteEl.placeholder = "Scrivi una nota… (Esc per chiudere)";
      noteEl.setAttribute("aria-label", "Nota");
      noteEl.rows = 2;
      noteEl.value = node.note || "";
      noteEl.oninput = () => {
        node.note = noteEl.value;
        noteEl.closest(".node-row")?.querySelector(".note-btn")
          ?.classList.toggle("has-note", Boolean(node.note.trim()));
        saveState();
      };
      noteEl.onkeydown = (e) => {
        if (e.key === "Escape" || (e.key === "Enter" && (e.ctrlKey || e.metaKey))) {
          e.preventDefault();
          e.stopPropagation();
          if (!node.note.trim()) node.note = "";
          state.openNoteIds.delete(node.id);
          saveState();
          render();
          focusNode(node.id);
        }
      };
      return noteEl;
    }

    // --- Rendering ---
    function render() {
      if (processSuspendedNodes(state.tasks)) {
        saveState();
      }
      updateToolbarState();
      const container = document.getElementById("tree-container");
      container.innerHTML = "";

      if (state.view === "archive") {
        renderArchiveView(container);
      } else if (state.sortByPriority || state.sortByEffort) {
        renderPrioritySections(container, state.sortByEffort);
      } else {
        const filtering = isFilterActive();
        if (filtering) {
          const filteredTree = filterTreeForDisplay(state.tasks);
          if (!filteredTree.length) {
            const empty = document.createElement("div");
            empty.className = "archive-empty";
            empty.textContent = "Nessuna voce corrisponde ai filtri selezionati.";
            container.appendChild(empty);
          } else {
            renderFilteredTreeNodes(filteredTree, container, 0);
          }
        } else {
          container.appendChild(createRootDropzone("↑ Rilascia qui per livello principale (inizio)", "start"));
          renderTreeNodes(state.tasks, container, 0);
          if (!state.tasks.length) {
            const empty = document.createElement("div");
            empty.className = "archive-empty";
            empty.textContent = "Nessuna attività. Usa Voce per iniziare.";
            container.appendChild(empty);
          }
          container.appendChild(createRootDropzone("↓ Rilascia qui per livello principale (fine)", "end"));
        }
      }
      if (state.view !== "archive" && state.searchQuery.trim()) {
        const matches = matchingArchivedItems(state.searchQuery);
        const section = document.createElement("section");
        section.className = "search-archive-section";
        const title = document.createElement("h2");
        title.className = "section-label";
        title.textContent = `Archivio · ${matches.length}`;
        section.appendChild(title);
        const list = document.createElement("div");
        section.appendChild(list);
        renderArchiveList(list, matches, true);
        container.appendChild(section);
      }
    }

    function renderArchiveView(container) {
      const header = document.createElement("div");
      header.className = "archive-header";

      const search = document.createElement("input");
      search.type = "search";
      search.setAttribute("aria-label", "Cerca nell’archivio");
      search.className = "archive-search";
      search.placeholder = "Filtra archivio per testo, nota o categoria...";
      search.value = state.archiveFilter;
      search.oninput = (e) => {
        state.archiveFilter = e.target.value;
        renderArchiveList(listContainer);
      };

      const clearBtn = document.createElement("button");
      iconButton(clearBtn, "trash", "Svuota");
      clearBtn.title = "Elimina definitivamente tutto l'archivio";
      clearBtn.onclick = () => {
        if (!state.archive.length) return;
        const count = state.archive.length;
        createSnapshot(`Prima di svuotare archivio (${count} voci)`, true);
        state.archive = [];
        saveState();
        render();
        showToast(`Archivio svuotato (istantanea creata)`);
      };

      const searchRow = document.createElement("div");
      searchRow.className = "search-row archive-search-row";
      searchRow.append(iconSvg("search"), search);
      header.append(searchRow, clearBtn);
      container.appendChild(header);

      const listContainer = document.createElement("div");
      container.appendChild(listContainer);
      renderArchiveList(listContainer);
    }

    function matchingArchivedItems(query) {
      const q = query.trim().toLocaleLowerCase("it");
      return state.archive.filter(item => !q ||
        [item.text, item.note, item.categoryPath, item.rootCategory]
          .some(value => (value || "").toLocaleLowerCase("it").includes(q)));
    }

    function renderArchiveList(container, filtered = matchingArchivedItems(state.archiveFilter), fromSearch = false) {
      container.replaceChildren();
      if (!filtered.length) {
        const empty = document.createElement("div");
        empty.className = "archive-empty";
        empty.textContent = fromSearch ? "Nessuna voce archiviata corrispondente." : state.archive.length
          ? "Nessun risultato trovato."
          : "L'archivio è vuoto.\nLe voci spuntate passano qui dopo 3 giorni oppure subito premendo «Archivia».";
        container.appendChild(empty);
        return;
      }

      filtered.forEach((item) => {
        const card = document.createElement("div");
        card.className = "archive-item";

        const top = document.createElement("div");
        top.className = "archive-item-top";

        const text = document.createElement("div");
        text.className = "archive-item-text";
        text.textContent = item.text || "(Senza titolo)";

        const actions = document.createElement("div");
        actions.className = "archive-actions";

        const restoreBtn = document.createElement("button");
        iconButton(restoreBtn, "restore", "", "Ripristina nei task attivi");
        restoreBtn.title = "Ripristina nei task attivi";
        restoreBtn.onclick = () => restoreArchivedItem(item.id);

        const delBtn = document.createElement("button");
        iconButton(delBtn, "trash", "", "Elimina definitivamente");
        delBtn.title = "Elimina definitivamente";
        delBtn.onclick = () => {
          state.archive = state.archive.filter((a) => a.id !== item.id);
          saveState();
          render();
        };

        actions.append(restoreBtn, delBtn);
        top.append(text, actions);
        card.appendChild(top);

        if (item.note && item.note.trim() !== "") {
          const noteEl = document.createElement("div");
          noteEl.className = "archive-item-note";
          noteEl.textContent = item.note;
          card.appendChild(noteEl);
        }

        const meta = document.createElement("div");
        meta.className = "archive-item-meta";

        const badges = document.createElement("div");
        badges.className = "archive-badges";

        if (item.priority > 0) {
          const prio = document.createElement("span");
          prio.className = "prio-badge";
          prio.style.opacity = "1";
          prio.dataset.prio = item.priority;
          prio.textContent = PRIO_LABELS[item.priority];
          badges.appendChild(prio);
        }

        const cat = document.createElement("span");
        cat.className = "category-tag";
        cat.textContent = item.categoryPath || item.rootCategory || "Livello principale";
        cat.title = `Categoria: ${cat.textContent}`;
        badges.appendChild(cat);

        const dateEl = document.createElement("span");
        dateEl.className = "archive-date";
        dateEl.textContent = formatDate(item.completedAt);

        meta.append(badges, dateEl);
        card.appendChild(meta);
        container.appendChild(card);
      });
    }

    function createRootDropzone(label, position) {
      const zone = document.createElement("div");
      zone.className = "root-dropzone";
      zone.textContent = label;
      zone.ondragover = (e) => {
        e.preventDefault();
        if (!draggedId) return;
        e.dataTransfer.dropEffect = "move";
        zone.classList.add("drag-over");
      };
      zone.ondragleave = () => zone.classList.remove("drag-over");
      zone.ondrop = (e) => {
        e.preventDefault();
        const sourceId = draggedId || e.dataTransfer.getData("text/plain");
        clearDragClasses();
        draggedId = null;
        moveNodeToRoot(sourceId, position);
      };
      return zone;
    }

    function createEffortSlot(node) {
      const slot = document.createElement("div");
      slot.className = "slot-effort";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "effort-btn";

      function updateButton() {
        const level = normalizeEffort(node.effort);
        const next = (level + 1) % 4;
        btn.dataset.effort = String(level);
        btn.title = `Effort: ${EFFORT_LABELS[level]} — Clicca per impostare: ${EFFORT_LABELS[next]}`;
        btn.setAttribute("aria-label", btn.title);
        const svg = iconSvg("effort");
        Array.from(svg.children).forEach((bar, index) => {
          bar.setAttribute("opacity", String(index < level ? 1 : 0.28));
        });
        btn.replaceChildren(svg);
      };
      updateButton();
      slot.appendChild(btn);
      return slot;
    }

    function renderPrioritySections(container, byEffort = false) {
      const filtering = isFilterActive();
      const flat = flattenTasks()
        .filter(({ depth }) => byEffort || depth > 0 || state.searchQuery.trim())
        .filter(({ node }) => !filtering || nodeMatchesFilter(node));

      if (!flat.length) {
        const empty = document.createElement("div");
        empty.className = "archive-empty";
        empty.textContent = "Nessuna voce corrisponde ai filtri selezionati.";
        container.appendChild(empty);
        return;
      }

      const sections = byEffort ? [
        { key: "p1", label: "Effort — Basso", match: (n) => !n.done && normalizeEffort(n.effort) === 1 },
        { key: "p2", label: "Effort — Medio", match: (n) => !n.done && normalizeEffort(n.effort) === 2 },
        { key: "p3", label: "Effort — Alto", match: (n) => !n.done && normalizeEffort(n.effort) === 3 },
        { key: "p0", label: "Effort non valorizzato", match: (n) => !n.done && normalizeEffort(n.effort) === 0 },
        { key: "done", label: "Completate (in attesa di archivio)", match: (n) => n.done },
      ] : [
        { key: "p3", label: "Priorità P1 — Alta", match: (n) => !n.done && (n.priority || 0) === 3 },
        { key: "p2", label: "Priorità P2 — Media", match: (n) => !n.done && (n.priority || 0) === 2 },
        { key: "p1", label: "Priorità P3 — Bassa", match: (n) => !n.done && (n.priority || 0) === 1 },
        { key: "p0", label: "Senza priorità", match: (n) => !n.done && (n.priority || 0) === 0 },
        { key: "done", label: "Completate (in attesa di archivio)", match: (n) => n.done },
      ];

      sections.forEach((sec) => {
        const items = flat.filter(({ node }) => sec.match(node));
        if (!items.length) return;

        const sectionEl = document.createElement("div");
        sectionEl.className = "prio-section";

        const titleEl = document.createElement("div");
        titleEl.className = `prio-section-title ${sec.key}`;
        titleEl.innerHTML = `<span>${sec.label}</span><span>${items.length}</span>`;
        sectionEl.appendChild(titleEl);

        items.forEach(({ node, categoryPath, depth }) => {
          const row = buildNodeRow(node, depth, { isFiltered: true, flat: true });
          const catTag = document.createElement("button");
          catTag.className = "category-tag clickable";
          catTag.textContent = categoryPath || "Livello principale";
          catTag.title = "Torna alla vista gerarchica";
          catTag.onclick = () => {
            state.sortByPriority = state.sortByEffort = false;
            state.filteredCollapsed.clear();
            const ctx = findNodeContext(node.id);
            let parent = ctx?.parent;
            while (parent) {
              parent.collapsed = false;
              parent = findNodeContext(parent.id)?.parent;
            }
            render();
            focusNode(node.id);
          };
          row.querySelector(".row-actions").appendChild(catTag);
          sectionEl.appendChild(row);
        });

        container.appendChild(sectionEl);
      });
    }

    function buildNodeRow(node, depth, { isFiltered = false, selfMatches = true, hasFilteredChildren = false, flat = false } = {}) {
      const isRoot = depth === 0;
      const row = document.createElement("div");
      row.className = `node-row ${isRoot ? "is-root" : ""} ${node.done ? "is-done" : ""} ${
        node.suspended ? "is-suspended" : ""
      } ${isFiltered && !selfMatches ? "is-context-only" : ""}`;
      row.dataset.id = node.id;

      if (!isFiltered) {
        row.draggable = true;

        row.ondragstart = (e) => {
          if (
            document.activeElement === textEl ||
            document.activeElement?.classList.contains("node-note-box") ||
            document.activeElement?.classList.contains("suspend-date-input")
          ) {
            e.preventDefault();
            return;
          }
          draggedId = node.id;
          e.dataTransfer.effectAllowed = "move";
          e.dataTransfer.setData("text/plain", node.id);
          requestAnimationFrame(() => {
            document.body.classList.add("is-dragging");
            row.classList.add("dragging");
          });
        };

        row.ondragover = (e) => {
          e.preventDefault();
          if (!draggedId || draggedId === node.id) return;
          e.dataTransfer.dropEffect = "move";
          const pos = getDropPosition(e, row);
          row.classList.remove("drag-over-top", "drag-over-bottom", "drag-over-inside");
          if (pos === "top") row.classList.add("drag-over-top");
          else if (pos === "bottom") row.classList.add("drag-over-bottom");
          else row.classList.add("drag-over-inside");
        };

        row.ondragleave = (e) => {
          if (!row.contains(e.relatedTarget)) {
            row.classList.remove("drag-over-top", "drag-over-bottom", "drag-over-inside");
          }
        };

        row.ondrop = (e) => {
          e.preventDefault();
          const pos = getDropPosition(e, row);
          const sourceId = draggedId || e.dataTransfer.getData("text/plain");
          clearDragClasses();
          draggedId = null;
          moveNode(sourceId, node.id, pos);
        };

        row.ondragend = () => {
          draggedId = null;
          clearDragClasses();
        };
      }

      const hasKids = isFiltered ? hasFilteredChildren : node.children.length > 0;
      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = `toggle-btn ${hasKids ? "" : "empty"}`;
      const collapsed = isFiltered ? state.filteredCollapsed.has(node.id) : node.collapsed;
      iconButton(toggle, collapsed ? "chevron-right" : "chevron-down");
      toggle.disabled = !hasKids;
      toggle.setAttribute("aria-expanded", String(!collapsed));
      toggle.setAttribute("aria-label", collapsed ? "Espandi sottovoci" : "Chiudi sottovoci");
      toggle.onclick = () => {
        if (isFiltered) {
          if (collapsed) state.filteredCollapsed.delete(node.id);
          else state.filteredCollapsed.add(node.id);
        } else {
          node.collapsed = !node.collapsed;
          saveState();
        }
        render();
        document.querySelector(`[data-id="${CSS.escape(node.id)}"] .toggle-btn`)?.focus({preventScroll: true});
      };

      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.className = "checkbox";
      cb.setAttribute("aria-label", node.done ? "Segna come non completata" : "Segna come completata");
      cb.checked = node.done;
      cb.onchange = () => {
        node.done = cb.checked;
        node.completedAt = cb.checked ? Date.now() : null;
        if (cb.checked) {
          node.suspended = false;
          node.unsuspendAt = null;
          state.openSuspendIds.delete(node.id);
        }
        saveState();
        render();
      };

      const contentEl = document.createElement("div");
      contentEl.className = "node-content";

      const textEl = document.createElement("div");
      textEl.className = "node-text";
      textEl.contentEditable = "plaintext-only";
      textEl.setAttribute("aria-label", "Testo attività");
      textEl.spellcheck = false;
      textEl.textContent = node.text;
      textEl.oninput = () => {
        node.text = textEl.textContent;
        saveState();
      };
      textEl.onkeydown = (e) => handleKeyDown(e, node.id);

      contentEl.appendChild(textEl);

      const isSuspendOpen = state.openSuspendIds.has(node.id) && node.suspended;
      if (isSuspendOpen) {
        contentEl.appendChild(createSuspendBar(node));
      }

      const hasNote = Boolean(node.note && node.note.trim() !== "");
      const isNoteOpen = state.openNoteIds.has(node.id);
      if (isNoteOpen) {
        contentEl.appendChild(createNoteBox(node));
      }

      const actionsEl = document.createElement("div");
      actionsEl.className = "row-actions";

      const outdentSlot = document.createElement("div");
      outdentSlot.className = "slot-outdent";
      if (depth > 0 && !isFiltered) {
        const outdentBtn = document.createElement("button");
        outdentBtn.className = "outdent-btn";
        iconButton(outdentBtn, "outdent", "", "Sposta a livello superiore");
        outdentBtn.title = "Sposta a livello superiore (Shift+Tab)";
        outdentBtn.onclick = (e) => {
          e.stopPropagation();
          outdentNode(node.id);
        };
        outdentSlot.appendChild(outdentBtn);
      }
      actionsEl.appendChild(outdentSlot);

      const suspSlot = document.createElement("div");
      suspSlot.className = "slot-suspend";
      appendSuspendControls(suspSlot, node, isSuspendOpen);
      actionsEl.appendChild(suspSlot);

      const noteSlot = document.createElement("div");
      noteSlot.className = "slot-note";
      const noteBtn = document.createElement("button");
      noteBtn.className = `note-btn ${hasNote ? "has-note" : ""} ${isNoteOpen ? "is-open" : ""}`;
      iconButton(noteBtn, "note", "", isNoteOpen ? "Chiudi nota" : hasNote ? "Mostra nota" : "Aggiungi nota");
      noteBtn.title = getNoteButtonTitle(node, isNoteOpen);
      noteBtn.onclick = (e) => {
        e.stopPropagation();
        if (state.openNoteIds.has(node.id)) {
          sanitizeEmptyOpenNotes();
          state.openNoteIds.delete(node.id);
          render();
        } else {
          state.openNoteIds.add(node.id);
          render();
          focusNote(node.id);
        }
      };
      noteSlot.appendChild(noteBtn);
      actionsEl.appendChild(noteSlot);

      const prioSlot = document.createElement("div");
      prioSlot.className = "slot-prio";
      if (!isRoot) {
        const prio = document.createElement("button");
        prio.className = "prio-badge";
        prio.dataset.prio = node.priority || 0;
        if (node.priority) prio.textContent = PRIO_LABELS[node.priority];
        else iconButton(prio, "flag", "", "Imposta priorità");
        prio.title = "Clicca per cambiare priorità (P1 Alta, P2 Media, P3 Bassa)";
        prio.onclick = () => {
          const order = [0, 3, 2, 1];
          node.priority = order[(order.indexOf(node.priority || 0) + 1) % order.length];
          saveState();
          render();
        };
        prioSlot.appendChild(prio);
      }
      actionsEl.appendChild(createEffortSlot(node));
      actionsEl.appendChild(prioSlot);

      const checkboxField = document.createElement("label");
      checkboxField.className = "checkbox-field";
      const checkboxVisual = document.createElement("span");
      checkboxVisual.className = "checkbox-visual";
      checkboxVisual.setAttribute("aria-hidden", "true");
      checkboxField.append(cb, checkboxVisual);
      if (flat) row.append(checkboxField, contentEl, actionsEl);
      else row.append(toggle, checkboxField, contentEl, actionsEl);
      return row;
    }

    function renderTreeNodes(nodes, container, depth) {
      nodes.forEach((node) => {
        const wrapper = document.createElement("div");
        wrapper.className = "node-wrapper";

        const row = buildNodeRow(node, depth);
        wrapper.appendChild(row);

        if (node.children?.length) {
          const childrenBox = document.createElement("div");
          childrenBox.className = `children-container ${node.collapsed ? "collapsed" : ""}`;
          if (!node.collapsed) renderTreeNodes(node.children, childrenBox, depth + 1);
          wrapper.appendChild(childrenBox);
        }

        container.appendChild(wrapper);
      });
    }

    function renderFilteredTreeNodes(filteredItems, container, depth) {
      filteredItems.forEach(({ node, selfMatches, children }) => {
        const wrapper = document.createElement("div");
        wrapper.className = "node-wrapper";

        const row = buildNodeRow(node, depth, {
          isFiltered: true,
          selfMatches,
          hasFilteredChildren: children.length > 0,
        });
        wrapper.appendChild(row);

        if (children.length > 0) {
          const childrenBox = document.createElement("div");
          const collapsed = state.filteredCollapsed.has(node.id);
          childrenBox.className = `children-container ${collapsed ? "collapsed" : ""}`;
          if (!collapsed) renderFilteredTreeNodes(children, childrenBox, depth + 1);
          wrapper.appendChild(childrenBox);
        }

        container.appendChild(wrapper);
      });
    }

    // --- Controllo da Tastiera ---
    function handleKeyDown(e, id) {
      const ctx = findNodeContext(id);
      if (!ctx) return;

      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        const newNode = {
          id: crypto.randomUUID(),
          text: "",
          note: "",
          done: false,
          completedAt: null,
          suspended: false,
          unsuspendAt: null,
          priority: 0,
          effort: 0,
          collapsed: false,
          children: [],
        };
        ctx.list.splice(ctx.index + 1, 0, newNode);
        saveState();
        render();
        focusNode(newNode.id);
      } else if (e.key === "Tab" && !e.shiftKey) {
        e.preventDefault();
        if (ctx.index > 0) {
          const prevSibling = ctx.list[ctx.index - 1];
          ctx.list.splice(ctx.index, 1);
          prevSibling.collapsed = false;
          prevSibling.children.push(ctx.node);
          saveState();
          render();
          focusNode(ctx.node.id);
        }
      } else if (e.key === "Tab" && e.shiftKey) {
        e.preventDefault();
        outdentNode(id);
      } else if (
        e.key === "Backspace" &&
        ctx.node.text.trim() === "" &&
        (!ctx.node.note || ctx.node.note.trim() === "") &&
        ctx.node.children.length === 0
      ) {
        e.preventDefault();
        const allRows = [...document.querySelectorAll(".node-row")];
        const currentPos = allRows.findIndex((r) => r.dataset.id === id);
        const prevId = currentPos > 0 ? allRows[currentPos - 1].dataset.id : null;
        ctx.list.splice(ctx.index, 1);
        saveState();
        render();
        if (prevId) focusNode(prevId);
      } else if (e.altKey && e.key.toLowerCase() === "n") {
        e.preventDefault();
        if (state.openNoteIds.has(ctx.node.id)) {
          sanitizeEmptyOpenNotes();
          state.openNoteIds.delete(ctx.node.id);
          render();
          focusNode(ctx.node.id);
        } else {
          state.openNoteIds.add(ctx.node.id);
          render();
          focusNote(ctx.node.id);
        }
      } else if (e.altKey && ["0", "1", "2", "3"].includes(e.key)) {
        e.preventDefault();
        if (ctx.depth === 0) {
          focusNode(ctx.node.id);
          return;
        }
        const map = { "1": 3, "2": 2, "3": 1, "0": 0 };
        ctx.node.priority = map[e.key];
        saveState();
        render();
        focusNode(ctx.node.id);
      }
    }

    window.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      if (state.openNoteIds.size || state.openSuspendIds.size) {
        sanitizeEmptyOpenNotes();
        state.openNoteIds.clear();
        state.openSuspendIds.clear();
        render();
      } else if (state.themeDrawerOpen || state.backupDrawerOpen || state.mobileSettingsOpen) {
        state.themeDrawerOpen = state.backupDrawerOpen = state.mobileSettingsOpen = false;
        updateThemeDrawerUI();
        updateBackupDrawerUI();
        syncMobileSettingsUI();
      }
    });

    // Scorciatoia globale Ctrl+F / Cmd+F per ricerca rapida
    window.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f") {
        e.preventDefault();
        if (state.view === "archive") {
          document.querySelector(".archive-search")?.focus();
        } else {
          const searchEl = document.getElementById("task-search");
          searchEl.focus();
          searchEl.select();
        }
      }
    });

    // --- Eventi Ricerca & Filtri ---
    document.getElementById("task-search").oninput = (e) => {
      state.searchQuery = e.target.value;
      state.filteredCollapsed.clear();
      render();
    };

    document.getElementById("btn-clear-search").onclick = () => {
      state.searchQuery = "";
      state.filteredCollapsed.clear();
      render();
      document.getElementById("task-search").focus();
    };

    document.getElementById("filter-chips").onclick = (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;

      if (btn.dataset.filterStatus) {
        if (state.filterStatus === btn.dataset.filterStatus) return;
        state.filterStatus = btn.dataset.filterStatus;
        state.filteredCollapsed.clear();
        render();
      } else if (btn.id === "btn-reset-filters") {
        state.searchQuery = "";
        state.filterStatus = "all";
        state.filteredCollapsed.clear();
        render();
      }
    };

    // --- Eventi Selettore Tema & Editor Colori ---
    document.getElementById("btn-theme").onclick = () => {
      state.themeDrawerOpen = !state.themeDrawerOpen;
      if (state.themeDrawerOpen) {
        state.backupDrawerOpen = false;
      }
      updateThemeDrawerUI();
      updateBackupDrawerUI();
    };

    document.getElementById("theme-mode-bar").onclick = (e) => {
      const btn = e.target.closest("[data-theme-mode]");
      if (!btn) return;
      state.theme.mode = btn.dataset.themeMode;
      applyCurrentTheme();
      saveThemeState();
      updateThemeDrawerUI();
    };

    document.getElementById("btn-clone-light").onclick = () => {
      state.theme.mode = "custom";
      state.theme.customColors = { ...PRESET_THEMES.light };
      applyCurrentTheme();
      saveThemeState();
      updateThemeDrawerUI();
    };

    document.getElementById("btn-clone-dark").onclick = () => {
      state.theme.mode = "custom";
      state.theme.customColors = { ...PRESET_THEMES.dark };
      applyCurrentTheme();
      saveThemeState();
      updateThemeDrawerUI();
    };

    document.getElementById("btn-save-preset").onclick = () => {
      const nameInput = document.getElementById("preset-name-input");
      const rawName = nameInput.value.trim();
      const name = rawName || `Tema ${state.theme.savedPresets.length + 1}`;

      const existingIdx = state.theme.savedPresets.findIndex(
        (p) => p.name.toLowerCase() === name.toLowerCase()
      );
      const presetObj = {
        id: existingIdx !== -1 ? state.theme.savedPresets[existingIdx].id : crypto.randomUUID(),
        name,
        colors: { ...state.theme.customColors },
      };

      if (existingIdx !== -1) {
        state.theme.savedPresets[existingIdx] = presetObj;
      } else {
        state.theme.savedPresets.unshift(presetObj);
      }

      nameInput.value = "";
      saveThemeState();
      renderSavedPresets();
      updateBackupDrawerUI();
      showToast(`Tema "${name}" salvato`);
    };

    // --- Pulsanti Toolbar & Snapshot ---
    document.getElementById("btn-add-root").onclick = () => {
      if (isFilterActive()) {
        state.searchQuery = "";
        state.filterStatus = "all";
        state.filteredCollapsed.clear();
      }
      const newNode = {
        id: crypto.randomUUID(),
        text: "",
        note: "",
        done: false,
        completedAt: null,
        suspended: false,
        unsuspendAt: null,
        priority: 0,
        effort: 0,
        collapsed: false,
        children: [],
      };
      state.tasks.push(newNode);
      state.sortByPriority = false;
      state.sortByEffort = false;
      saveState();
      render();
      focusNode(newNode.id);
    };

    document.getElementById("btn-sort-priority").onclick = () => {
      state.sortByPriority = !state.sortByPriority;
      state.sortByEffort = false;
      render();
    };

    document.getElementById("btn-sort-effort").onclick = () => {
      state.sortByEffort = !state.sortByEffort;
      state.sortByPriority = false;
      render();
    };

    document.getElementById("btn-archive-now").onclick = () => {
      const count = archiveCompletedTasks({ manual: true });
      if (count > 0) {
        render();
        showToast(`${count} ${count === 1 ? "voce archiviata" : "voci archiviate"}`);
      }
    };

    document.getElementById("btn-view-archive").onclick = () => {
      state.view = state.view === "archive" ? "tasks" : "archive";
      if (state.view === "archive") state.archiveFilter = state.searchQuery;
      render();
    };

    document.getElementById("btn-snapshots").onclick = () => {
      state.backupDrawerOpen = !state.backupDrawerOpen;
      if (state.backupDrawerOpen) {
        state.themeDrawerOpen = false;
      }
      updateThemeDrawerUI();
      updateBackupDrawerUI();
    };

    document.getElementById("btn-create-snapshot").onclick = () => {
      createSnapshot("Istantanea manuale", false);
    };

    document.getElementById("btn-link-file").onclick = linkAutoBackupFile;
    document.getElementById("btn-unlink-file").onclick = unlinkAutoBackupFile;

    // Export standard (task + archivio)
    document.getElementById("btn-export").onclick = () => {
      const blob = new Blob(
        [JSON.stringify({ tasks: state.tasks, archive: state.archive }, null, 2)],
        { type: "application/json" }
      );
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `sticky-todo-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(`Backup esportato (${countTotalNodes(state.tasks)} voci)`);
    };

    // Export completo (task + archivio + snapshot + temi)
    document.getElementById("btn-export-full").onclick = () => {
      const fullPayload = {
        format: "sticky-todo-full-v1",
        exportedAt: Date.now(),
        tasks: state.tasks,
        archive: state.archive,
        snapshots: state.snapshots,
        theme: state.theme,
      };
      const blob = new Blob([JSON.stringify(fullPayload, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `sticky-todo-completo-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(
        `Esportazione completa: ${countTotalNodes(state.tasks)} task, ${state.archive.length} archivio, ${state.snapshots.length} snapshot, ${state.theme.savedPresets.length} temi`
      );
    };

    document.getElementById("btn-import").onclick = () => {
      document.getElementById("file-import").click();
    };

    document.getElementById("file-import").onchange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      (async () => {
        try {
          const parsed = JSON.parse(await file.text());
          const rawTasks = Array.isArray(parsed)
            ? parsed
            : Array.isArray(parsed?.tasks)
            ? parsed.tasks
            : null;

          if (!rawTasks) {
            throw new Error("Formato non riconosciuto");
          }

          // Crea istantanea di sicurezza dello stato attuale prima di importare
          createSnapshot(`Prima di importare "${file.name}"`, true);

          const normalizedTasks = normalizeNodes(rawTasks, true);
          const normalizedArchive = normalizeArchive(
            Array.isArray(parsed?.archive) ? parsed.archive : []
          );

          state.tasks = normalizedTasks;
          state.archive = normalizedArchive;
          state.openNoteIds.clear();
          state.openSuspendIds.clear();
          processSuspendedNodes(state.tasks);
          saveState();

          const extras = [];

          // Se il file contiene snapshot (esportazione completa), li integra preservando l'istantanea pre-import appena creata
          if (Array.isArray(parsed?.snapshots) && parsed.snapshots.length > 0) {
            const importedSnaps = normalizeSnapshotsList(parsed.snapshots);
            const preImportSnap = state.snapshots[0];
            state.snapshots = [preImportSnap, ...importedSnaps].slice(0, MAX_SNAPSHOTS);
            saveSnapshots();
            extras.push(`${importedSnaps.length} snapshot`);
          }

          // Se il file contiene impostazioni tema / preset salvati, li applica e salva
          if (parsed?.theme && typeof parsed.theme === "object") {
            state.theme = normalizeThemeObject(parsed.theme);
            applyCurrentTheme();
            saveThemeState();
            extras.push(
              state.theme.savedPresets.length
                ? `tema + ${state.theme.savedPresets.length} preset`
                : "tema"
            );
          }

          render();

          const totalImported = countTotalNodes(normalizedTasks);
          const archivePart = normalizedArchive.length
            ? ` + ${normalizedArchive.length} archivio`
            : "";
          const extrasPart = extras.length ? ` (${extras.join(", ")})` : "";
          showToast(`Backup importato: ${totalImported} voci${archivePart}${extrasPart}`);
        } catch (err) {
          showToast("Errore: file JSON non valido o struttura incompatibile", true);
        }
      })();
      e.target.value = "";
    };

    // Controllo archivio automatico e de-sospensioni ogni 30 minuti
    setInterval(() => {
      const unsuspended = processSuspendedNodes(state.tasks);
      const archived = archiveCompletedTasks({ manual: false });
      if (unsuspended) saveState();
      if (unsuspended || archived > 0) render();
    }, 30 * 60 * 1000);

// Registrazione Service Worker per PWA (offline + installabilità)
    if ("serviceWorker" in navigator && (window.location.protocol === "https:" || window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch((err) => {
          console.warn("Registrazione Service Worker non riuscita:", err);
        });
      });
    }

function syncMobileSettingsUI() {
      const drawer = document.getElementById("mobile-settings-drawer");
      const mBtn = document.getElementById("btn-mobile-settings");
      if (!drawer || !mBtn) return;

      drawer.classList.toggle("open", state.mobileSettingsOpen);
      mBtn.classList.toggle("active", state.mobileSettingsOpen);

      const mTheme = document.getElementById("m-btn-theme");
      const mSnap = document.getElementById("m-btn-snapshots");
      
      if (mTheme) mTheme.classList.toggle("active", Boolean(state.themeDrawerOpen));
      if (mSnap) {
        mSnap.classList.toggle("active", Boolean(state.backupDrawerOpen));
        mSnap.classList.toggle("auto-linked", Boolean(autoBackupFileHandle) && !state.backupDrawerOpen);
      }
      if (mSnap) iconButton(mSnap, "history", `Backup (${state.snapshots.length})`);

    }

    document.getElementById("btn-mobile-settings")?.addEventListener("click", () => {
      state.mobileSettingsOpen = !state.mobileSettingsOpen;
      if (!state.mobileSettingsOpen) {
        state.themeDrawerOpen = false;
        state.backupDrawerOpen = false;
        updateThemeDrawerUI();
        updateBackupDrawerUI();
      }
      syncMobileSettingsUI();
    });

    document.getElementById("m-btn-theme")?.addEventListener("click", () => {
      state.themeDrawerOpen = !state.themeDrawerOpen;
      if (state.themeDrawerOpen) state.backupDrawerOpen = false;
      updateThemeDrawerUI();
      updateBackupDrawerUI();
      syncMobileSettingsUI();
    });

    document.getElementById("m-btn-snapshots")?.addEventListener("click", () => {
      state.backupDrawerOpen = !state.backupDrawerOpen;
      if (state.backupDrawerOpen) state.themeDrawerOpen = false;
      updateThemeDrawerUI();
      updateBackupDrawerUI();
      syncMobileSettingsUI();
    });

    document.getElementById("m-btn-export")?.addEventListener("click", () => {
      document.getElementById("btn-export")?.click();
    });

    document.getElementById("m-btn-import")?.addEventListener("click", () => {
      document.getElementById("btn-import")?.click();
    });


    // Avvio
    initializeIcons();
    loadThemeState();
    buildColorGrid();
    loadSnapshots();
    loadState();
    processSuspendedNodes(state.tasks);
    archiveCompletedTasks({ manual: false });
    saveState();
    render();
  