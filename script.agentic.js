const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

/* animated cyber grid */
(() => {
  const canvas = document.getElementById("grid");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w, h, t = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw() {
    t += 0.004;
    ctx.clearRect(0, 0, w, h);
    const gap = 42;
    const offset = (t * 30) % gap;

    ctx.strokeStyle = "rgba(0, 229, 255, 0.06)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = -gap; x < w + gap; x += gap) {
      ctx.moveTo(x + offset, 0);
      ctx.lineTo(x + offset, h);
    }
    for (let y = -gap; y < h + gap; y += gap) {
      ctx.moveTo(0, y - offset * 0.6);
      ctx.lineTo(w, y - offset * 0.6);
    }
    ctx.stroke();

    // drifting nodes
    for (let i = 0; i < 18; i++) {
      const x = ((Math.sin(t + i) * 0.5 + 0.5) * w + i * 37) % w;
      const y = ((Math.cos(t * 0.8 + i * 0.7) * 0.5 + 0.5) * h) % h;
      ctx.fillStyle = i % 5 === 0 ? "rgba(103, 232, 249, 0.7)" : "rgba(0, 229, 255, 0.45)";
      ctx.beginPath();
      ctx.arc(x, y, i % 4 === 0 ? 2.2 : 1.3, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
})();

/* typing role */
(() => {
  const el = document.getElementById("typed-role");
  if (!el) return;
  const lines = [
    "TECH LEADER // SENIOR ENGINEER",
    "BACKEND JAVA · KAFKA · MICROSERVICES",
    "IA GENERATIVA & AGENTES DE SDLC",
    "MISSION-CRITICAL SYSTEMS",
  ];
  let li = 0;
  let ci = 0;
  let deleting = false;

  function tick() {
    const line = lines[li];
    el.textContent = line.slice(0, ci);
    if (!deleting && ci < line.length) {
      ci++;
      setTimeout(tick, 38);
    } else if (!deleting && ci === line.length) {
      deleting = true;
      setTimeout(tick, 1400);
    } else if (deleting && ci > 0) {
      ci--;
      setTimeout(tick, 18);
    } else {
      deleting = false;
      li = (li + 1) % lines.length;
      setTimeout(tick, 280);
    }
  }
  tick();
})();

/* terminal boot log */
(() => {
  const log = document.getElementById("term-log");
  if (!log) return;
  const lines = [
    "$ agents-kit boot --env=prod",
    "> loading domain graph .............. OK",
    "> spawn agent: Product-Owner ........ READY",
    "> spawn agent: Refinador ............ READY",
    "> spawn agent: Arquiteto ............ READY",
    "> spawn agent: QA-Testes ............ READY",
    "> spawn agent: Revisor-MR ........... READY",
    "> policy: merge = HUMAN_ONLY ........ ENFORCED",
    "> pipeline status ................... ONLINE",
  ];
  let i = 0;
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries[0].isIntersecting || log.dataset.started) return;
      log.dataset.started = "1";
      const run = () => {
        if (i >= lines.length) return;
        log.textContent += (i ? "\n" : "") + lines[i];
        i++;
        setTimeout(run, 220);
      };
      run();
    },
    { threshold: 0.35 }
  );
  observer.observe(log);
})();

/* reveal on scroll */
(() => {
  const reveals = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );
  reveals.forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i % 5, 4) * 70}ms`;
    io.observe(el);
  });
})();

/* interactive orchestrator hero diagram */
(() => {
  const nodes = document.querySelectorAll(".ahp-node[data-agent]");
  const eventText = document.querySelector("#ahp-event .ahp-event-text");
  if (!nodes.length || !eventText) return;

  const messages = {
    hub: "ORQUESTRADOR → coordenando 4 agentes com gates e aprovação humana",
    po: "ORQUESTRADOR → PO: história INVEST + critérios de aceite validados",
    arq: "ORQUESTRADOR → ARQUITETO: plano técnico, contratos e impacto multi-repo",
    qa: "ORQUESTRADOR → QA: 14 testes automatizados · cobertura 87% ✓",
    mr: "ORQUESTRADOR → MR: diff × card × checklist 12/12 · pronto para revisão",
  };

  const order = ["hub", "po", "arq", "qa", "mr"];
  let idx = 0;
  let paused = false;

  const links = document.querySelectorAll(".ahp-path[data-link]");
  const steps = document.querySelectorAll(".ahp-steps li[data-step]");
  const progress = document.getElementById("ahp-progress");
  const status = document.getElementById("ahp-status");

  const activate = (key) => {
    const pos = order.indexOf(key);
    nodes.forEach((n) => n.classList.toggle("is-active", n.dataset.agent === key));
    links.forEach((l) => l.classList.toggle("is-active", l.dataset.link === key));
    steps.forEach((s, i) => {
      s.classList.toggle("done", i < pos);
      s.classList.toggle("current", i === pos);
    });
    if (progress) progress.style.width = `${((pos + 1) / order.length) * 100}%`;
    if (status) {
      const last = pos === order.length - 1;
      status.classList.toggle("ready", last);
      status.lastChild.textContent = last ? "MR pronto" : "executando";
    }
    if (messages[key]) eventText.textContent = messages[key];
  };

  nodes.forEach((node) => {
    node.addEventListener("mouseenter", () => {
      paused = true;
      activate(node.dataset.agent);
    });
    node.addEventListener("click", () => {
      paused = true;
      activate(node.dataset.agent);
    });
    node.addEventListener("mouseleave", () => {
      paused = false;
    });
  });

  activate("hub");
  setInterval(() => {
    if (paused) return;
    idx = (idx + 1) % order.length;
    activate(order[idx]);
  }, 2600);
})();
