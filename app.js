(() => {
  "use strict";
  const data = window.portfolio;
  const $ = (selector) => document.querySelector(selector);
  const all = (selector) => [...document.querySelectorAll(selector)];
  const icons = {
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    close: '<path d="M5 5l14 14M19 5L5 19"/>',
    external: '<path d="M5 19 19 5M5 5h14v14"/>',
    down: '<path d="M12 3v18M5 14l7 7 7-7"/>',
    up: '<path d="M12 21V3M5 10l7-7 7 7"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
    pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0"/><circle cx="12" cy="10" r="2.7"/>',
    pause: '<path d="M9 5v14M15 5v14" stroke-width="3"/>',
    play: '<path d="M6 4v16l13-8z" fill="currentColor"/>',
    code: '<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18"/>',
    analysis: '<path d="M3 17l6-6 5 3 7-9m-6 0h6v6"/>',
    bars: '<path d="M4 20v-7h4v7zm6 0V8h4v12zm6 0V3h4v17z"/>',
    tools: '<rect x="2" y="4" width="20" height="15" rx="2"/><path d="M2 9h20M6 6.5h.2M9 6.5h.2m-4 6h7"/>',
    school: '<path d="m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v8"/>',
    medal: '<circle cx="12" cy="9" r="7"/><path d="m8 15-2 7 6-3 6 3-2-7M9 9l2 2 4-4"/>',
    file: '<path d="M5 2h9l5 5v15H5zm9 0v6h5M9 12h6m-6 4h6"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V3H3v13h2"/>',
    email: '<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
    linkedin:
      '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM5 9v10h3V9Zm1.5-4.8a1.7 1.7 0 1 0 .01 3.4 1.7 1.7 0 0 0-.01-3.4ZM10 9v10h3v-5.5c0-2.6 3.3-2.9 3.3 0V19h3v-6.3c0-4.9-4.6-4.9-6.3-2.4V9Z"/>',
    github:
      '<path fill="currentColor" stroke="none" d="M12 .9a11.3 11.3 0 0 0-3.57 22c.57.1.77-.25.77-.55v-2.2c-3.14.69-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.03-.7.08-.69.08-.69 1.13.08 1.73 1.17 1.73 1.17 1.01 1.72 2.64 1.22 3.28.94.1-.73.39-1.22.72-1.5-2.5-.29-5.14-1.26-5.14-5.6 0-1.24.44-2.25 1.16-3.04-.12-.29-.5-1.44.11-3 0 0 .95-.3 3.11 1.16a10.9 10.9 0 0 1 5.67 0c2.16-1.46 3.11-1.16 3.11-1.16.61 1.56.23 2.71.11 3 .73.79 1.17 1.8 1.17 3.04 0 4.35-2.65 5.3-5.17 5.58.41.36.77 1.04.77 2.1v3.17c0 .3.21.66.78.55A11.3 11.3 0 0 0 12 .9Z"/>',
  };
  const icon = (name) => '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">' + icons[name] + "</svg>";
  const escape = (value) =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  const tags = (tools) =>
    '<div class="tags">' + tools.map((t) => "<span>" + escape(t) + "</span>").join("") + "</div>";
  all("[data-icon]").forEach((el) => (el.outerHTML = icon(el.dataset.icon)));
  const mail = "mailto:" + data.email;
  all("[data-to]").forEach((el) => {
    const key = el.dataset.to;
    el.href = key === "email" ? mail : data[key];
    if (key === "email") el.textContent = data.email;
  });
  const blank = ' target="_blank" rel="noopener noreferrer"';
  all(".socials").forEach(
    (el) =>
      (el.innerHTML = [
        ["github", "GitHub"],
        ["linkedin", "LinkedIn"],
        ["email", "Email Shadab"],
      ]
        .map(
          ([key, label]) =>
            '<a href="' +
            escape(key === "email" ? mail : data[key]) +
            '" aria-label="' +
            label +
            '"' +
            (key === "email" ? "" : blank) +
            ">" +
            icon(key) +
            "</a>",
        )
        .join("")),
  );

  const edu = data.education;
  $("#education").innerHTML =
    '<p class="kicker">' +
    icon("school") +
    "Education</p><h3>" +
    escape(edu.degree) +
    "</h3><p>" +
    escape(edu.school) +
    "</p><div><span>" +
    escape(edu.dates) +
    "</span><b>" +
    escape(edu.grade) +
    "</b></div>";
  $("#cases").innerHTML = data.projects
    .map(
      (p) => `
    <article class="card"><div class="cover"><img loading="lazy" src="${escape(p.image)}" alt="" width="1024" height="512"></div>
    <div class="card-info"><p class="category">${escape(p.category)}</p><h3>${escape(p.title)}</h3>
    <p class="summary">${escape(p.summary)}</p>${tags(p.tools.slice(0, 3))}
    <button data-project="${escape(p.id)}" aria-haspopup="dialog" aria-label="View case study for ${escape(p.title)}">View case study ${icon("external")}</button></div></article>`,
    )
    .join("");
  $(".skills").innerHTML = data.skills
    .map((s) => `<article><h3>${icon(s.icon)}${escape(s.name)}</h3>${tags(s.tools)}</article>`)
    .join("");
  $(".timeline").innerHTML = data.experience
    .map(
      (e) =>
        `<article><span>${escape(e.time)}</span><h3>${escape(e.role)}</h3><b>${escape(e.organization)} · ${escape(e.label)}</b><p>${escape(e.detail)}</p></article>`,
    )
    .join("");
  $(".certs").innerHTML = data.certifications
    .map(
      (c) =>
        `<a href="${escape(c.href)}" ${blank} aria-label="${escape(c.name)} by ${escape(c.issuer)} on LinkedIn">${icon("medal")}<span><small>${escape(c.issuer)}</small><strong>${escape(c.name)}</strong></span>${icon("external")}</a>`,
    )
    .join("");

  // Both the visual chart and the accessible values table read the same series.
  function chart(c) {
    const max = Math.max(...c.values);
    const dense = c.values.length > 8;
    const selector = dense
      ? '<div class="picker"><output for="reading"></output><input type="range" aria-label="Select a point on the chart" id="reading" min="0" max="' +
        (c.values.length - 1) +
        '"></div>'
      : "";
    const bars = c.values
      .map(
        (v, i) =>
          `<div class="column" title="${escape(c.labels[i])}${c.suffix || ""} · ${v}${escape(c.unit)}"><i style="height:${(v / max) * 100}%"><b>${v.toFixed(2)}</b></i><small>${escape(c.labels[i])}</small></div>`,
      )
      .join("");
    const rows = c.values
      .map(
        (v, i) =>
          `<tr><th scope="row">${escape(c.labels[i])}${c.suffix || ""}</th><td>${v}${escape(c.unit)}</td></tr>`,
      )
      .join("");
    return `<figure class="chart"><strong>${escape(c.label)}</strong><div class="plot ${dense ? "dense" : ""}" aria-hidden="true">${bars}</div>${selector}<figcaption>${escape(c.caption)}</figcaption><details><summary>View chart data</summary><table aria-label="${escape(c.label)}"><tbody>${rows}</tbody></table></details></figure>`;
  }
  const study = $("#study");
  function openCase(p) {
    const section = (title, text) => "<h3>" + title + "</h3><p>" + escape(text) + "</p>";
    $("#story").innerHTML = `<h2 id="caseTitle">${escape(p.title)}</h2>${tags(p.tools)}
      <p class="question">${escape(p.question)}</p><p>${escape(p.objective)}</p>
      <div class="metrics">${p.metrics.map(([value, label]) => "<p><b>" + escape(value) + "</b>" + escape(label) + "</p>").join("")}</div>
      ${chart(p.chart)}${section("What I found", p.findings)}${section("Dataset", p.dataset)}${section("How I analyzed it", p.method)}
      ${p.dashboard ? '<details><summary>View Power BI dashboard</summary><img loading="lazy" src="' + escape(p.dashboard) + '" alt="Power BI report of 653 forecasts, including 38 high-demand predictions, forecast errors and hourly usage."></details>' : ""}
      ${section("Business application", p.application)}${section("Limitations", p.limit)}
      <a class="btn primary" href="${escape(data.github + "/" + p.repo)}" ${blank}>${icon("github")} GitHub repository ${icon("external")}</a>`;
    const slider = $("#reading");
    if (slider) {
      const columns = all(".plot .column"),
        chart = p.chart;
      function selectPoint(i) {
        slider.value = String(i);
        const text = chart.labels[i] + (chart.suffix || "") + " · " + chart.values[i].toFixed(2) + chart.unit;
        $(".picker output").textContent = text;
        slider.setAttribute("aria-valuetext", text);
        columns.forEach((el, j) => el.classList.toggle("selected", i === j));
      }
      slider.oninput = () => selectPoint(Number(slider.value));
      columns.forEach((el, i) => {
        el.onclick = () => selectPoint(i);
        el.onpointerenter = (e) => {
          if (e.pointerType === "mouse") selectPoint(i);
        };
      });
      selectPoint(chart.values.indexOf(Math.max(...chart.values)));
    }
    study.showModal();
    study.scrollTop = 0;
  }
  all("[data-project]").forEach(
    (b) => (b.onclick = () => openCase(data.projects.find((p) => p.id === b.dataset.project))),
  );
  $(".dialog-top button").onclick = () => study.close();
  study.onclick = (e) => {
    const r = study.getBoundingClientRect();
    if (
      e.target === study &&
      (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
    )
      study.close();
  };

  const menu = $(".menu"),
    nav = $("nav");
  function toggleMenu(open) {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    menu.innerHTML = icon(open ? "close" : "menu");
  }
  menu.onclick = () => {
    const open = !nav.classList.contains("open");
    toggleMenu(open);
    if (open) nav.querySelector("a").focus({ preventScroll: true });
  };
  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target) && nav.classList.contains("open")) toggleMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      toggleMenu(false);
      menu.focus();
    }
  });
  document.addEventListener("focusin", (e) => {
    if (nav.classList.contains("open") && !$("header").contains(e.target)) toggleMenu(false);
  });
  matchMedia("(max-width:760px)").addEventListener("change", () => toggleMenu(false));
  const links = all("nav a,.talk");
  const sections = links.map((a) => $(a.hash));
  function activeSection() {
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 5;
    let idx = sections.findLastIndex(
      (el) => el.getBoundingClientRect().top <= Math.max(120, innerHeight * 0.29),
    );
    if (atEnd) idx = sections.length - 1;
    if (innerWidth > 760 && sections[idx]?.id === "certifications")
      idx = sections.findIndex((s) => s.id === "experience");
    links.forEach((a, i) =>
      i === idx ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current"),
    );
  }
  addEventListener("scroll", activeSection, { passive: true });
  activeSection();
  let clearMessage;
  $("#copy").onclick = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(data.email);
      ok = true;
    } catch {
      const range = document.createRange();
      range.selectNodeContents($(".email a"));
      const sel = getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      try {
        ok = document.execCommand("copy");
      } catch {}
      if (ok) sel.removeAllRanges();
    }
    $("#message").textContent = ok ? "Email copied" : "Email selected. Copy it using your device.";
    clearTimeout(clearMessage);
    clearMessage = setTimeout(() => ($("#message").textContent = ""), 3200);
  };

  // Decorative motion sleeps off-screen and respects both OS and page controls.
  const hero = $("#home"),
    canvas = $("#dust"),
    ctx = canvas.getContext("2d");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const motion = $(".motion"),
    tiles = all(".widget");
  let paused = false,
    visible = true,
    frame = 0,
    clock = 0,
    last = 0;
  let w = 0,
    h = 0;
  const dots = Array.from({ length: 85 }, () => [
    Math.random(),
    Math.random(),
    Math.random() * 1.4 + 0.45,
    Math.random() * 6.28,
  ]);
  function resize() {
    const scale = Math.min(2, devicePixelRatio);
    w = hero.offsetWidth;
    h = hero.offsetHeight;
    canvas.width = w * scale;
    canvas.height = h * scale;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
  }
  function paint(time) {
    frame = requestAnimationFrame(paint);
    if (time - last < 40) return;
    clock += Math.min(time - last, 55) * 0.001;
    last = time;
    ctx.clearRect(0, 0, w, h);
    for (const [x, y, r, t] of dots) {
      const alpha = (0.55 + 0.32 * Math.sin(t + clock)) * (x < 0.47 ? 0.3 : 0.85);
      ctx.fillStyle = "rgba(104,189,255," + alpha + ")";
      ctx.beginPath();
      ctx.arc(
        w * x + 7 * Math.sin(t + clock * 0.33),
        h * y + 12 * Math.cos(t + clock * 0.52),
        r,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
  }
  function resetTiles() {
    tiles.forEach((el) => {
      for (const key of ["--tx", "--ty", "--spin"]) el.style.removeProperty(key);
    });
  }
  function updateMotion() {
    const allowed = !paused && !reduced.matches;
    document.body.classList.toggle("animate", allowed);
    cancelAnimationFrame(frame);
    if (allowed && visible && !document.hidden && !study.open) frame = requestAnimationFrame(paint);
    else resetTiles();
    motion.innerHTML = icon(paused ? "play" : "pause");
    motion.title = paused ? "Play animation" : "Pause animation";
    motion.setAttribute("aria-label", motion.title);
  }
  motion.onclick = () => {
    paused = !paused;
    updateMotion();
  };
  reduced.addEventListener("change", updateMotion);
  new ResizeObserver(resize).observe(hero);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updateMotion();
  }).observe(hero);
  document.addEventListener("visibilitychange", updateMotion);
  new MutationObserver(updateMotion).observe(study, { attributes: true, attributeFilter: ["open"] });
  hero.addEventListener("pointermove", (e) => {
    if (paused || reduced.matches || e.pointerType !== "mouse") return;
    const x = e.clientX / w - 0.5,
      y = (e.clientY - hero.getBoundingClientRect().top) / h - 0.5;
    tiles.forEach((el, i) => {
      el.style.setProperty("--tx", x * (14 + i * 7) + "px");
      el.style.setProperty("--ty", y * (18 + i * 7) + "px");
      el.style.setProperty("--spin", x * 35 + "deg");
    });
  });
  hero.addEventListener("pointerleave", resetTiles);
  resize();
  updateMotion();
  // Flagship project. Display only published metrics and two synthetic profiles.
  function initChurnClock(cc) {
    const winner = cc.models.reduce((a, b) => (a.validation < b.validation ? a : b));
    const fixed = (n) => n.toFixed(4);
    const count = (n) => Math.round(n).toLocaleString("en-US");
    const pct = (p) => (100 * p).toFixed(1) + "%";
    const metrics = [
      [cc.customers, "Subscribers", count],
      [winner.c, "Test C-index", fixed],
      [winner.ibs, "Test IBS", fixed],
    ];
    $("#cc-numbers").innerHTML = metrics
      .map(
        ([value, label, fmt]) =>
          "<div><dt>" +
          label +
          '</dt><dd><span aria-hidden="true">' +
          fmt(value) +
          '</span><span class="cc-sr">' +
          fmt(value) +
          "</span></dd></div>",
      )
      .join("");
    $("#cc-score").textContent = "C-index " + fixed(cc.demoC);
    function connect(parent) {
      parent.querySelectorAll("[data-cc-url]").forEach((el) => (el.href = cc[el.dataset.ccUrl]));
      parent.querySelectorAll("[data-icon]").forEach((el) => (el.outerHTML = icon(el.dataset.icon)));
    }
    connect($("#churnclock"));

    const tenure = $("#cc-tenure"),
      paths = $("#cc-curves"),
      cursor = $(".cc-cursor");
    const horizons = all(".cc-days button");
    let days = 30;
    function draw() {
      paths.innerHTML = cc.curves[tenure.value]
        .map((series, i) => {
          const d =
            "M0 0" +
            series
              .slice(1)
              .map((v, j) => "H" + 4 * (j + 1) + "V" + (180 * (1 - v)).toFixed(3))
              .join("");
          return (
            '<path d="' +
            d +
            'V180H0Z" fill="url(#cc-' +
            (i ? "peach" : "mint") +
            ')" /><path class="cc-line" d="' +
            d +
            '" stroke="' +
            (i ? "#ffb471" : "#49e7cf") +
            '" fill="none" stroke-width="2.3" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>'
          );
        })
        .join("");
      updateForecast();
    }
    function updateForecast() {
      const series = cc.curves[tenure.value];
      horizons.forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.day) === days)));
      cursor.style.left = (days / 120) * 100 + "%";
      const rows = series
        .map((s, i) => {
          const risk = 1 - s[days];
          cursor.children[i].style.top = risk * 100 + "%";
          return "<span><i></i>Auto-renew " + (i ? "off" : "on") + "<b>" + pct(risk) + "</b></span>";
        })
        .join("");
      $("#cc-risks").innerHTML = "<strong>" + days + "-day churn risk</strong>" + rows;
    }
    draw();
    horizons.forEach(
      (b) =>
        (b.onclick = () => {
          days = Number(b.dataset.day);
          updateForecast();
        }),
    );
    tenure.onchange = draw;
    $("#cc-explore").onclick = () => {
      const story = $("#story");
      story.replaceChildren($("#cc-details").content.cloneNode(true));
      connect(story);
      $("#cc-demo-info").textContent =
        "The live app uses " +
        count(cc.demoStarts) +
        " simulated subscription starts. Its test C-index is " +
        fixed(cc.demoC) +
        ". The KKBox results below come from a separate research study.";
      $("#cc-before").textContent = pct(1 - cc.curves[0][1][30]);
      $("#cc-after").textContent = pct(1 - cc.curves[90][1][30]);
      $("#cc-stack").innerHTML = tags(cc.tools);
      $("#cc-rows").innerHTML = cc.models
        .map(
          (m) =>
            "<tr" +
            (m === winner ? ' class="cc-winner"' : "") +
            '><th scope="row">' +
            escape(m.name) +
            "</th><td>" +
            fixed(m.validation) +
            "</td><td>" +
            fixed(m.ibs) +
            "</td><td>" +
            fixed(m.c) +
            "</td></tr>",
        )
        .join("");
      $("#cc-pages").innerHTML = cc.pages
        .map(([title, text]) => "<li><strong>" + escape(title) + "</strong> " + escape(text) + "</li>")
        .join("");
      study.showModal();
      study.scrollTop = 0;
    };

    // Start once when in view. Leave final values in place when motion is off.
    const counters = all("#cc-numbers [aria-hidden]");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (!document.body.classList.contains("animate")) return;
        const svg = $(".cc-chart svg");
        const start = performance.now();
        const run = (time) => {
          const t = document.body.classList.contains("animate")
            ? Math.min(1, Math.max(0, (time - start) / 1000))
            : 1;
          // Reveal the lines and marker together, including on slower displays.
          const progress = 1 - (1 - t) ** 2;
          svg.style.clipPath = t === 1 ? "" : "inset(-5% " + (98 - 100 * progress) + "% -5% -2%)";
          cursor.style.opacity = t === 1 ? "" : String(Math.max(0, Math.min(1, (progress - days / 120) * 6)));
          counters.forEach((el, i) => {
            const [value, , fmt] = metrics[i];
            el.textContent = fmt(value * (1 - (1 - t) ** 3));
          });
          if (t < 1) requestAnimationFrame(run);
        };
        requestAnimationFrame(run);
      },
      { threshold: 0.12 },
    );
    observer.observe($("#churnclock"));
  }
  initChurnClock(data.churnclock);

  const reveal = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal");
          reveal.unobserve(entry.target);
        }
      }),
    { threshold: 0.08 },
  );
  all(".block").forEach((el) => reveal.observe(el));
})();
