"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const KEYS = {
    flight: "aero_saved_flight",
    seat: "aero_saved_seat",
    services: "aero_saved_services",
    miles: "aero_user_miles",
    gifts: "aero_claimed_gifts",
    adminAuth: "aero_admin_session",
    adminFails: "aero_admin_fails",
    adminLock: "aero_admin_lock"
  };

  const clockEl = document.querySelector("[data-hub-clock]");
  const updateClock = () => {
    if (!clockEl) return;
    clockEl.textContent = new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
  };
  updateClock();
  setInterval(updateClock, 15000);

  const syncSavedBadge = () => {
    const hasFlight = Boolean(localStorage.getItem(KEYS.flight));
    document.querySelectorAll("[data-saved-badge]").forEach((b) => {
      b.hidden = !hasFlight;
    });
  };
  syncSavedBadge();

  const quickSearch = document.querySelector("[data-quick-search]");
  if (quickSearch) {
    quickSearch.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = quickSearch.querySelector("input[name='query']");
      const val = input ? input.value.trim() : "";
      window.location.href = val ? `flights.html?q=${encodeURIComponent(val)}` : "flights.html";
    });
  }

  const sectorInfo = {
    A: { code: "СЕКТОР А · МЕЖДУНАРОДНЫЙ", gates: "Выходы А1–А18 · Досмотр 6 мин" },
    B: { code: "СЕКТОР Б · ВНУТРЕННИЕ ЛИНИИ", gates: "Выходы Б1–Б24 · Ускоренный коридор 3 мин" },
    VIP: { code: "VIP-ТЕРМИНАЛ · БИЗНЕС-АВИАЦИЯ", gates: "Перрон С · Таможня и подача авто за 4 мин" }
  };

  document.querySelectorAll("[data-sector]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const info = sectorInfo[chip.dataset.sector];
      if (!info) return;
      document.querySelectorAll("[data-sector]").forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      const codeEl = document.querySelector("[data-sector-code]");
      const gatesEl = document.querySelector("[data-sector-gates]");
      if (codeEl) codeEl.textContent = info.code;
      if (gatesEl) gatesEl.textContent = info.gates;
    });
  });

  const routeCatalog = {
    dxb: { code: "МАРШРУТ: ХАБ 173 → ДУБАЙ", plane: "Boeing 777-300ER", time: "5 ч 15 мин", alt: "11 300 м", speed: "905 км/ч", next: "14:25 · СУ-520" },
    hnd: { code: "МАРШРУТ: ХАБ 173 → ТОКИО", plane: "Airbus A350-900", time: "9 ч 40 мин", alt: "11 900 м", speed: "915 км/ч", next: "16:40 · ДЛ-042" },
    lhr: { code: "МАРШРУТ: ХАБ 173 → ЛОНДОН", plane: "Boeing 787-9 Dreamliner", time: "4 ч 10 мин", alt: "11 000 м", speed: "895 км/ч", next: "13:50 · БА-234" },
    mle: { code: "МАРШРУТ: ХАБ 173 → МАЛЬДИВЫ", plane: "Airbus A350-900", time: "8 ч 50 мин", alt: "11 600 м", speed: "910 км/ч", next: "21:15 · СУ-320" },
    ist: { code: "МАРШРУТ: ХАБ 173 → СТАМБУЛ", plane: "Airbus A330-300", time: "3 ч 45 мин", alt: "10 700 м", speed: "870 км/ч", next: "17:15 · ТК-416" }
  };

  const selectRoute = (key) => {
    const data = routeCatalog[key];
    if (!data) return;
    document.querySelectorAll("[data-route-btn]").forEach((b) => b.classList.toggle("is-active", b.dataset.routeBtn === key));
    document.querySelectorAll("[data-route-city]").forEach((g) => g.classList.toggle("is-active", g.dataset.routeCity === key));
    document.querySelectorAll("[data-arc]").forEach((p) => p.classList.toggle("is-active", p.dataset.arc === key));

    const setTxt = (sel, val) => {
      const el = document.querySelector(sel);
      if (el) el.textContent = val;
    };
    setTxt("[data-route-code]", data.code);
    setTxt("[data-route-plane]", data.plane);
    setTxt("[data-route-time]", data.time);
    setTxt("[data-route-alt]", data.alt);
    setTxt("[data-route-speed]", data.speed);
    setTxt("[data-route-next]", data.next);
  };

  document.querySelectorAll("[data-route-btn]").forEach((btn) => {
    btn.addEventListener("click", () => selectRoute(btn.dataset.routeBtn));
  });
  document.querySelectorAll("[data-route-city]").forEach((node) => {
    node.addEventListener("click", () => selectRoute(node.dataset.routeCity));
  });

  const routeCaptions = {
    depart: "ВРЕМЯ В ПУТИ ПО МАРШРУТУ: 11 МИНУТ · БЕЗ ОЧЕРЕДЕЙ",
    arrive: "ОТ ТЕЛЕТРАПА ДО ВЫЕЗДА С ПАРКИНГА: 9 МИНУТ",
    vip: "ИНДИВИДУАЛЬНОЕ СОПРОВОЖДЕНИЕ ДО ТРАПА: 4 МИНУТЫ"
  };

  document.querySelectorAll("[data-map-route]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.mapRoute;
      document.querySelectorAll("[data-map-route]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      document.querySelectorAll("[data-plan-path]").forEach((p) => {
        p.classList.toggle("is-visible", p.dataset.planPath === mode);
      });
      const cap = document.querySelector("[data-map-caption]");
      if (cap && routeCaptions[mode]) cap.textContent = routeCaptions[mode];
    });
  });
  const flightsDB = [
    { id: "СУ-520", dir: "dep", time: "14:25", city: "Дубай", code: "ДХБ", gate: "Терминал А · А12", status: "boarding", statusText: "Идёт посадка", weather: "+31°C · Ясно" },
    { id: "СУ-1402", dir: "dep", time: "15:10", city: "Екатеринбург", code: "ЕКБ", gate: "Терминал Б · Б04", status: "ontime", statusText: "По расписанию", weather: "+14°C · Облачно" },
    { id: "ДЛ-042", dir: "dep", time: "16:40", city: "Токио", code: "ТКМ", gate: "Терминал А · А08", status: "ontime", statusText: "По расписанию", weather: "+19°C · Малооблачно" },
    { id: "ТК-416", dir: "dep", time: "17:15", city: "Стамбул", code: "СТМ", gate: "Терминал А · А15", status: "delayed", statusText: "Задержан до 18:00", weather: "+22°C · Ветер" },
    { id: "СУ-320", dir: "dep", time: "21:15", city: "Мальдивы", code: "МЛВ", gate: "Терминал А · А02", status: "ontime", statusText: "По расписанию", weather: "+29°C · Штиль" },
    { id: "БА-234", dir: "arr", time: "14:50", city: "Лондон", code: "ЛНД", gate: "Терминал А · Выход 3", status: "boarding", statusText: "Приземлился", weather: "+16°C · Ясно" },
    { id: "СУ-1215", dir: "arr", time: "15:35", city: "Санкт-Петербург", code: "СПБ", gate: "Терминал Б · Выход 2", status: "ontime", statusText: "По расписанию", weather: "+15°C · Облачно" },
    { id: "СА-909", dir: "arr", time: "16:20", city: "Пекин", code: "ПКН", gate: "Терминал А · Выход 10", status: "ontime", statusText: "Ожидается", weather: "+21°C · Ясно" }
  ];

  const flightListEl = document.querySelector("[data-flight-list]");
  const searchInput = document.querySelector("[data-board-search]");
  let activeDir = "dep";
  let activeStatus = "all";

  const updateBoardingPass = (flight) => {
    if (!flight) return;
    const savedSeat = localStorage.getItem(KEYS.seat) || "1А · У левого иллюминатора";
    const setTxt = (sel, val) => {
      const el = document.querySelector(sel);
      if (el) el.textContent = val;
    };
    setTxt("[data-pass-flight]", flight.id);
    setTxt("[data-pass-from-city]", flight.dir === "dep" ? "ХАБ 173" : flight.city.toUpperCase());
    setTxt("[data-pass-from]", flight.dir === "dep" ? "АЭР" : flight.code);
    setTxt("[data-pass-to-city]", flight.dir === "dep" ? flight.city.toUpperCase() : "ХАБ 173");
    setTxt("[data-pass-to]", flight.dir === "dep" ? flight.code : "АЭР");
    setTxt("[data-pass-time]", flight.time);
    setTxt("[data-pass-gate]", flight.gate);
    setTxt("[data-pass-seat]", savedSeat);
    setTxt("[data-pass-weather]", flight.weather);
  };

  const renderFlights = () => {
    if (!flightListEl) return;
    const q = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const savedId = localStorage.getItem(KEYS.flight) || "СУ-520";

    const list = flightsDB.filter((f) => {
      const matchDir = f.dir === activeDir;
      const matchSt = activeStatus === "all" || f.status === activeStatus;
      const matchQ = !q || f.city.toLowerCase().includes(q) || f.id.toLowerCase().includes(q) || f.code.toLowerCase().includes(q);
      return matchDir && matchSt && matchQ;
    });

    flightListEl.replaceChildren();
    if (list.length === 0) {
      const empty = document.createElement("div");
      empty.className = "flight-row glass-panel";
      empty.textContent = "По вашему запросу рейсов не найдено.";
      flightListEl.appendChild(empty);
      return;
    }

    list.forEach((f) => {
      const row = document.createElement("div");
      row.className = "flight-row glass-panel";

      const tEl = document.createElement("span");
      tEl.className = "flight-time";
      tEl.textContent = f.time;

      const cBox = document.createElement("div");
      cBox.className = "flight-city";
      const cName = document.createElement("strong");
      cName.textContent = `${f.city} (${f.code})`;
      const cId = document.createElement("small");
      cId.textContent = `${f.id} · ${f.weather}`;
      cBox.append(cName, cId);

      const gEl = document.createElement("span");
      gEl.className = "flight-gate";
      gEl.textContent = f.gate;

      const sEl = document.createElement("span");
      sEl.className = `status-pill st-${f.status}`;
      sEl.textContent = f.statusText;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = f.id === savedId ? "btn-primary btn-sm" : "btn-glass btn-sm";
      btn.textContent = f.id === savedId ? "В талоне ✓" : "В талон";
      btn.addEventListener("click", () => {
        localStorage.setItem(KEYS.flight, f.id);
        syncSavedBadge();
        updateBoardingPass(f);
        renderFlights();
      });

      row.append(tEl, cBox, gEl, sEl, btn);
      flightListEl.appendChild(row);
    });
  };
  if (flightListEl) {
    const qParam = new URLSearchParams(window.location.search).get("q");
    if (qParam && searchInput) searchInput.value = qParam.slice(0, 40);
    const savedId = localStorage.getItem(KEYS.flight) || "СУ-520";
    updateBoardingPass(flightsDB.find((f) => f.id === savedId) || flightsDB[0]);
    renderFlights();

    if (searchInput) searchInput.addEventListener("input", renderFlights);
    document.querySelectorAll("[data-status-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-status-filter]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        activeStatus = btn.dataset.statusFilter || "all";
        renderFlights();
      });
    });
  }

  document.querySelectorAll("[data-liquid-switch]").forEach((box) => {
    const ind = box.querySelector(".liquid-indicator");
    const btns = box.querySelectorAll(".switch-btn");
    const move = (b) => {
      if (!ind || !b) return;
      ind.style.width = `${b.offsetWidth}px`;
      ind.style.transform = `translateX(${b.offsetLeft - 4}px)`;
    };
    const act = box.querySelector(".switch-btn.is-active");
    if (act) move(act);
    btns.forEach((b) => {
      b.addEventListener("click", () => {
        if (b.classList.contains("is-active")) return;
        btns.forEach((x) => { x.classList.remove("is-active"); x.setAttribute("aria-selected", "false"); });
        b.classList.add("is-active");
        b.setAttribute("aria-selected", "true");
        move(b);
        if (b.dataset.dir) { activeDir = b.dataset.dir; renderFlights(); }
      });
    });
  });

  const bagForm = document.querySelector("[data-baggage-form]");
  if (bagForm) {
    bagForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const tag = String(new FormData(bagForm).get("tag") || "").trim().toUpperCase().replace(/[^А-ЯA-Z0-9-]/g, "");
      if (tag.length < 4) return;
      const st = document.querySelector("[data-baggage-status]");
      if (st) st.textContent = `БИРКА ${tag} · БАГАЖ ПРОШЁЛ КОНТРОЛЬ И ЗАГРУЖЕН В КОНТЕЙНЕР`;
      document.querySelectorAll("[data-baggage-steps] .bag-step").forEach((s, idx) => s.classList.toggle("is-done", idx < 4));
    });
  }
  const seatBtns = document.querySelectorAll("[data-seat]");
  if (seatBtns.length > 0) {
    let selectedSeatLabel = "1А · У левого иллюминатора";
    const paxMap = { "1": [false, false, true, false], "2": [false, false, true, false], "3": [false, true, false, false], "4": [false, true, false, false] };

    seatBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        seatBtns.forEach((b) => b.classList.remove("is-selected"));
        btn.classList.add("is-selected");
        const code = btn.dataset.seat || "1А";
        const rowNum = code.charAt(0);
        const letter = code.charAt(1);
        const camMap = { "А": "left-win", "В": "left-aisle", "Г": "right-aisle", "Е": "right-win" };
        const posNames = { "А": "У левого иллюминатора", "В": "Слева у прохода", "Г": "Справа у прохода", "Е": "У правого иллюминатора" };

        selectedSeatLabel = `${code} · ${posNames[letter] || "В салоне"}`;
        const stage = document.querySelector(".cabin-forward-stage");
        if (stage) stage.dataset.camPos = camMap[letter] || "left-win";

        const rowPax = paxMap[rowNum] || [false, false, false, false];
        document.querySelectorAll(".front-seats-row .seat-back-unit").forEach((u, idx) => u.classList.toggle("has-passenger", Boolean(rowPax[idx])));

        const setT = (s, v) => { const el = document.querySelector(s); if (el) el.textContent = v; };
        setT("[data-cabin-class]", (btn.dataset.class || "Первый класс").toUpperCase());
        setT("[data-cabin-seat-title]", `Место ${code} · Вид вперёд по курсу полёта`);
        setT("[data-cabin-pos]", posNames[letter] || "В салоне");
        setT("[data-cabin-view]", rowNum === "1" ? "Первый ряд · Перегородка сьюта" : `Ряд ${rowNum} · Экран и кресла впереди`);
      });
    });

    const saveSeatBtn = document.querySelector("[data-save-seat]");
    if (saveSeatBtn) {
      saveSeatBtn.addEventListener("click", () => {
        localStorage.setItem(KEYS.seat, selectedSeatLabel);
        const fb = document.querySelector("[data-seat-feedback]");
        if (fb) fb.textContent = `МЕСТО ${selectedSeatLabel.toUpperCase()} ЗАКРЕПЛЕНО В ПОСАДОЧНОМ ТАЛОНЕ`;
      });
    }
  }

  const parkDays = document.querySelector("[data-park-days]");
  if (parkDays) {
    let parkRate = 2500;
    let parkName = "Уровень П1 · VIP";
    const calcPark = () => {
      const days = Number(parkDays.value) || 5;
      let extra = 0;
      document.querySelectorAll("[data-transfer-opt].is-active").forEach((o) => { extra += Number(o.dataset.optPrice) || 0; });
      const setT = (s, v) => { const el = document.querySelector(s); if (el) el.textContent = v; };
      setT("[data-park-days-val]", `${days} суток`);
      setT("[data-park-label]", parkName);
      setT("[data-park-total]", `${(days * parkRate + extra).toLocaleString("ru-RU")} ₽`);
    };
    document.querySelectorAll("[data-park-rate]").forEach((b) => {
      b.addEventListener("click", () => {
        document.querySelectorAll("[data-park-rate]").forEach((x) => x.classList.remove("is-active"));
        b.classList.add("is-active");
        parkRate = Number(b.dataset.parkRate) || 2500;
        parkName = b.dataset.parkName || "Уровень П1";
        calcPark();
      });
    });
    document.querySelectorAll("[data-transfer-opt]").forEach((o) => o.addEventListener("click", () => { o.classList.toggle("is-active"); calcPark(); }));
    parkDays.addEventListener("input", calcPark);
    calcPark();

    const bookPark = document.querySelector("[data-book-parking]");
    if (bookPark) {
      bookPark.addEventListener("click", () => {
        const res = `${parkName} (${parkDays.value} сут.)`;
        localStorage.setItem(KEYS.services, res);
        const st = document.querySelector("[data-park-status]");
        if (st) st.textContent = `БРОНЬ ОФОРМЛЕНА: ${res.toUpperCase()}`;
      });
    }
  }

  document.querySelectorAll("[data-book-lounge]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.bookLounge || "Бизнес-зал";
      localStorage.setItem(KEYS.services, name);
      const st = document.querySelector("[data-lounge-status]");
      if (st) st.textContent = `QR-ПРОПУСК СФОРМИРОВАН: ${name.toUpperCase()}`;
    });
  });
  const milesEl = document.querySelector("[data-miles-count]");
  if (milesEl) {
    let miles = Number(localStorage.getItem(KEYS.miles)) || 34200;
    const claimed = JSON.parse(localStorage.getItem(KEYS.gifts) || "[]");
    const renderProfile = () => {
      milesEl.textContent = `${miles.toLocaleString("ru-RU")} МИЛЬ`;
      const bar = document.querySelector("[data-miles-bar]");
      if (bar) bar.style.width = `${Math.min(100, Math.round((miles / 40000) * 100))}%`;
      const pf = document.querySelector("[data-profile-flight]");
      const ps = document.querySelector("[data-profile-services]");
      if (pf) pf.textContent = `Рейс ${localStorage.getItem(KEYS.flight) || "СУ-520"} · Место ${localStorage.getItem(KEYS.seat) || "1А · У левого иллюминатора"}`;
      if (ps) ps.textContent = localStorage.getItem(KEYS.services) || "Бронирования пока не оформлены";
      claimed.forEach((id) => {
        const card = document.querySelector(`[data-gift-id="${id}"]`);
        const btn = document.querySelector(`[data-claim-gift="${id}"]`);
        if (card) card.classList.add("is-claimed");
        if (btn) { btn.textContent = "Активировано ✓"; btn.disabled = true; }
      });
    };
    renderProfile();

    document.querySelectorAll("[data-claim-gift]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.claimGift;
        if (!id || claimed.includes(id)) return;
        const cost = Number(btn.dataset.giftMiles) || 0;
        const st = document.querySelector("[data-gift-status]");
        if (cost > 0 && miles < cost) { if (st) st.textContent = "НЕДОСТАТОЧНО МИЛЬ ДЛЯ ОБМЕНА"; return; }
        miles -= cost;
        claimed.push(id);
        localStorage.setItem(KEYS.miles, String(miles));
        localStorage.setItem(KEYS.gifts, JSON.stringify(claimed));
        if (st) st.textContent = `ПОДАРОК АКТИВИРОВАН! ПРОМОКОД: ${btn.dataset.giftCode || "AERO-VIP"}`;
        renderProfile();
      });
    });
  }

  const adminForm = document.querySelector("[data-admin-login]");
  const adminPanel = document.querySelector("[data-admin-panel]");
  if (adminForm && adminPanel) {
    const showAdmin = () => { adminPanel.hidden = false; adminForm.hidden = true; };
    if (sessionStorage.getItem(KEYS.adminAuth) === "1") showAdmin();

    adminForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = document.querySelector("[data-admin-msg]");
      if (Date.now() < (Number(sessionStorage.getItem(KEYS.adminLock)) || 0)) {
        if (msg) msg.textContent = "ДОСТУП ВРЕМЕННО ЗАБЛОКИРОВАН (ЗАЩИТА ОТ ПЕРЕБОРА). ПОДОЖДИТЕ 30 СЕК.";
        return;
      }
      const fd = new FormData(adminForm);
      if (String(fd.get("trap") || "").trim() !== "") return;
      if (String(fd.get("pin") || "").trim() === "1730") {
        sessionStorage.setItem(KEYS.adminAuth, "1");
        sessionStorage.removeItem(KEYS.adminFails);
        if (msg) msg.textContent = "";
        showAdmin();
      } else {
        const fails = (Number(sessionStorage.getItem(KEYS.adminFails)) || 0) + 1;
        sessionStorage.setItem(KEYS.adminFails, String(fails));
        if (fails >= 3) {
          sessionStorage.setItem(KEYS.adminLock, String(Date.now() + 30000));
          sessionStorage.setItem(KEYS.adminFails, "0");
          if (msg) msg.textContent = "ПРЕВЫШЕН ЛИМИТ ПОПЫТОК. БЛОКИРОВКА НА 30 СЕКУНД.";
        } else if (msg) {
          msg.textContent = `НЕВЕРНЫЙ ПИН-КОД. ОСТАЛОСЬ ПОПЫТОК: ${3 - fails}`;
        }
      }
    });

    const logoutBtn = document.querySelector("[data-admin-logout]");
    if (logoutBtn) logoutBtn.addEventListener("click", () => { sessionStorage.removeItem(KEYS.adminAuth); adminPanel.hidden = true; adminForm.hidden = false; adminForm.reset(); });

    document.querySelectorAll("[data-runway-mode]").forEach((b) => {
      b.addEventListener("click", () => {
        document.querySelectorAll("[data-runway-mode]").forEach((x) => x.classList.remove("is-active"));
        b.classList.add("is-active");
        const rs = document.querySelector("[data-runway-status]");
        if (rs) rs.textContent = `ТЕКУЩИЙ СТАТУС: ${b.dataset.runwayMode}`;
      });
    });
  }

  const revealItems = document.querySelectorAll("[data-reveal]");
  if (revealItems.length > 0 && !reducedMotion) {
    const obs = new IntersectionObserver((entries, o) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); o.unobserve(en.target); } });
    }, { threshold: 0.12 });
    revealItems.forEach((el) => obs.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  if (!reducedMotion) {
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - r.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - r.top}px`);
        const rx = ((e.clientY - r.top - r.height / 2) / (r.height / 2)) * -4;
        const ry = ((e.clientX - r.left - r.width / 2) / (r.width / 2)) * 4;
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      });
      card.addEventListener("mouseleave", () => { card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)"; });
    });
  }
});