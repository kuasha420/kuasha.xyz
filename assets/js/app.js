// # agyis: allow-shrink
// Main Interactive Controller — kuasha.xyz (2026)

const RESUME_TRACKS = {
  ai: {
    title: "AI & Agentic Systems Engineer",
    tagline: "Making autonomous coding agents reliable, observable, and cost-predictable in production.",
    points: [
      "Agyis Harness: deterministic runtime hooks that cut noisy output by over half while keeping error traces intact.",
      "Cost-efficient delegation: diagnosed a 2.6x to 4x custom-agent quota penalty upstream and replaced it with reusable role playbooks at 1x cost.",
      "Purrmission & Pawthy CLI: Discord human-in-the-loop approval gate and encrypted secret sync for automated services.",
      "Google Site Kit technical lead (3M+ websites, 236 merged upstream PRs) and 6+ years of production engineering."
    ],
    spec: "2 pages · A4 vector PDF",
    pdf: "assets/pdf/Arafat_Zahan_AI_Engineer_CV.pdf",
    md: "https://github.com/kuasha420/cv-monorepo/blob/main/Arafat_Zahan_AI_Engineer_CV.md"
  },
  fullstack_ai: {
    title: "Full-Stack AI Engineer",
    tagline: "Bridging TypeScript, Next.js, and React Native product delivery with reliable AI agent tooling and MCP servers.",
    points: [
      "Agyis Harness & Purrmission: deterministic agent runtime controls paired with a Fastify/Prisma human-in-the-loop approval API.",
      "End-to-end web and mobile products: Hosted Jasper SaaS control plane, real-time Next.js media player, and bilingual Sunshine Physio apps.",
      "Google Site Kit technical lead (3M+ websites, 236 merged upstream PRs) and maintained React Native npm libraries (10k+ monthly downloads).",
      "Full-stack ownership across PostgreSQL, tRPC, Drizzle ORM, Playwright verification, and Linux automation."
    ],
    spec: "2 pages · A4 vector PDF",
    pdf: "assets/pdf/Arafat_Zahan_FullStack_AI_Engineer_CV.pdf",
    md: "https://github.com/kuasha420/cv-monorepo/blob/main/Arafat_Zahan_FullStack_AI_Engineer_CV.md"
  },
  systems: {
    title: "Principal Systems Architect",
    tagline: "Large-scale web platforms, distributed media engines, multi-tenant SaaS control planes, and Linux internals.",
    points: [
      "Jasper Media Platform: isolated yt-dlp and FFmpeg streaming daemon (>90% dropout reduction) and Hosted Jasper SaaS control plane.",
      "Google Site Kit Lead: 3M+ active websites, 236 merged upstream PRs, and 3 canonical design documents.",
      "Project Immortal (cleanroom Rust server), Knot Mesh (multi-node Wayland workspace), and MisLTy (Qualcomm 4G LTE Linux daemon).",
      "Motion Mechanics & Sunshine Physio: paperless clinical operations platforms built on Next.js, tRPC, and PostgreSQL."
    ],
    spec: "2 pages · A4 vector PDF",
    pdf: "assets/pdf/Arafat_Zahan_Systems_Architect_CV.pdf",
    md: "https://github.com/kuasha420/cv-monorepo/blob/main/Arafat_Zahan_Systems_Architect_CV.md"
  },
  staff: {
    title: "Staff Full-Stack & Web Platform Engineer",
    tagline: "Delivering TypeScript, React, Next.js, and React Native products at scale.",
    points: [
      "Google Site Kit (3M+ sites, 236 PRs): Analytics, AdSense, Reader Revenue Manager, visual regression testing, and TypeScript training.",
      "Sunshine Physio & Motion Mechanics: bilingual web and mobile clinical platforms using Next.js, React Native / Expo, and PostgreSQL.",
      "Maintained open-source React Native UI libraries generating 10k+ monthly npm downloads.",
      "Cross-platform desktop apps built with Tauri, Svelte, and Next.js (jimha, purrfect-download-manager)."
    ],
    spec: "2 pages · A4 vector PDF",
    pdf: "assets/pdf/Arafat_Zahan_Staff_FullStack_CV.pdf",
    md: "https://github.com/kuasha420/cv-monorepo/blob/main/Arafat_Zahan_Staff_FullStack_CV.md"
  },
  founding: {
    title: "Founding Engineer & Head of Engineering",
    tagline: "Taking products and operations from blank page to production across software and physical teams.",
    points: [
      "Co-Founder & Head of Engineering at Purrfect Software Limited leading an 18-person cross-disciplinary team.",
      "Co-founded Motion Mechanics outpatient clinic on CRP Road: lease, buildout, medical hardware, 3 specialties, and paperless software.",
      "Hosted Jasper multi-tenant SaaS control plane alongside managed client delivery on Sunshine Physio.",
      "10up Summit Uppie Award (Reykjavik, 2023) and team-wide Mid-Point Review process on Google Site Kit."
    ],
    spec: "2 pages · A4 vector PDF",
    pdf: "assets/pdf/Arafat_Zahan_Founding_Engineer_CV.pdf",
    md: "https://github.com/kuasha420/cv-monorepo/blob/main/Arafat_Zahan_Founding_Engineer_CV.md"
  },
  executive: {
    title: "Executive 1-Page ATS Resume",
    tagline: "Single-page summary built for rapid executive, founder, and technical recruiter screening.",
    points: [
      "Covers Purrfect Software Limited, Motion Mechanics, Google Site Kit (3M+ sites, 236 PRs), and Star IT on one crisp page.",
      "Highlights Agyis Harness, Jasper (>90% dropout reduction), and 10k+ monthly npm downloads.",
      "Clean single-column Swiss typography engineered for effortless ATS parsing and quick human review."
    ],
    spec: "1 page · A4 vector PDF",
    pdf: "assets/pdf/Arafat_Zahan_Executive_Resume.pdf",
    md: "https://github.com/kuasha420/cv-monorepo/blob/main/Arafat_Zahan_Executive_Resume.md"
  },
  cv: {
    title: "Comprehensive Curriculum Vitae",
    tagline: "Complete 2012-to-Present engineering chronicle covering every system, design document, and training.",
    points: [
      "Full record of 6+ years of professional software engineering (building software since 2012).",
      "Includes all 3 Google Site Kit design docs/epics, Savar Digital Polytechnic instruction, and 2024-2025 R&D break.",
      "Complete open-source inventory, RHCE/CCNA curriculum training, and formal education history."
    ],
    spec: "3 pages · A4 vector PDF",
    pdf: "assets/pdf/Arafat_Zahan_Curriculum_Vitae.pdf",
    md: "https://github.com/kuasha420/cv-monorepo/blob/main/Arafat_Zahan_Curriculum_Vitae.md"
  }
};

function setupRovingTabs(tablist, onSelect) {
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const activate = (tab) => {
    tabs.forEach((t) => {
      const selected = t === tab;
      t.setAttribute("aria-selected", String(selected));
      t.toggleAttribute("focusgroupstart", selected);
    });
    tab.scrollIntoView({ block: "nearest", inline: "nearest" });
    onSelect(tab);
  };

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", (e) => {
      let nextIdx = null;
      if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
      else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = tabs.length - 1;
      if (nextIdx !== null) {
        e.preventDefault();
        tabs[nextIdx].focus();
        activate(tabs[nextIdx]);
      }
    });
  });

  return activate;
}

function renderArchitectureDiagram(system, activeNodeIndex) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 760 170");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", `${system.name} four-stage architecture flow diagram`);
  svg.style.width = "100%";
  svg.style.height = "auto";
  svg.style.display = "block";

  const positions = [20, 205, 390, 575];
  const boxW = 165;
  const boxH = 88;
  const y = 41;

  // Connector lines
  for (let i = 0; i < 3; i++) {
    const line = document.createElementNS(ns, "line");
    line.setAttribute("x1", String(positions[i] + boxW));
    line.setAttribute("y1", String(y + boxH / 2));
    line.setAttribute("x2", String(positions[i + 1]));
    line.setAttribute("y2", String(y + boxH / 2));
    line.setAttribute("stroke", i < activeNodeIndex ? "var(--accent)" : "var(--border-hairline)");
    line.setAttribute("stroke-width", i < activeNodeIndex ? "2.5" : "1.5");
    svg.appendChild(line);
  }

  system.nodes.forEach((node, idx) => {
    const active = idx === activeNodeIndex;
    const g = document.createElementNS(ns, "g");

    const rect = document.createElementNS(ns, "rect");
    rect.setAttribute("x", String(positions[idx]));
    rect.setAttribute("y", String(y));
    rect.setAttribute("width", String(boxW));
    rect.setAttribute("height", String(boxH));
    rect.setAttribute("rx", "4");
    rect.setAttribute("fill", active ? "var(--bg-subtle)" : "var(--bg-surface)");
    rect.setAttribute("stroke", active ? "var(--accent)" : "var(--border-hairline)");
    rect.setAttribute("stroke-width", active ? "2" : "1");

    const stepText = document.createElementNS(ns, "text");
    stepText.setAttribute("x", String(positions[idx] + 14));
    stepText.setAttribute("y", String(y + 28));
    stepText.setAttribute("fill", active ? "var(--accent)" : "var(--text-muted)");
    stepText.setAttribute("font-size", "12");
    stepText.setAttribute("font-weight", "700");
    stepText.textContent = `Stage ${idx + 1}`;

    const labelText = document.createElementNS(ns, "text");
    labelText.setAttribute("x", String(positions[idx] + 12));
    labelText.setAttribute("y", String(y + 56));
    labelText.setAttribute("fill", "var(--text-primary)");
    labelText.setAttribute("font-size", "12.5");
    labelText.setAttribute("font-weight", "700");
    labelText.textContent = node.label;

    g.append(rect, stepText, labelText);
    svg.appendChild(g);
  });

  return svg;
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Header scroll state
  const header = document.getElementById("site-header");
  const updateHeaderScroll = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  updateHeaderScroll();
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });

  // 2. Two-state Theme Toggle (Modern Web Guidance)
  const themeBtn = document.getElementById("theme-toggle");
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const darkMedia = window.matchMedia("(prefers-color-scheme: dark)");

  const getCurrentRenderedScheme = () => {
    const content = metaScheme?.content || "light dark";
    if (content === "light" || content === "dark") return content;
    return darkMedia.matches ? "dark" : "light";
  };

  themeBtn?.addEventListener("click", () => {
    const target = getCurrentRenderedScheme() === "dark" ? "light" : "dark";
    const system = darkMedia.matches ? "dark" : "light";
    try {
      if (target === system) {
        localStorage.removeItem("color-scheme");
        if (metaScheme) metaScheme.content = "light dark";
      } else {
        localStorage.setItem("color-scheme", target);
        if (metaScheme) metaScheme.content = target;
      }
    } catch (e) {
      if (metaScheme) metaScheme.content = target;
    }
  });

  window.addEventListener("storage", (e) => {
    if (e.key === "color-scheme" && metaScheme) {
      metaScheme.content = e.newValue === "light" || e.newValue === "dark" ? e.newValue : "light dark";
    }
  });

  // 3. Interactive Systems Blueprints
  const archTabs = document.getElementById("arch-tabs");
  const archPanel = document.getElementById("arch-panel");
  const diagramEl = document.getElementById("arch-diagram");
  const nodesRow = document.getElementById("arch-nodes");
  const inspectorEl = document.getElementById("arch-inspector");
  const simBtn = document.getElementById("arch-sim-btn");
  const simStatus = document.getElementById("arch-sim-status");

  let activeSystemKey = "agyis";
  let activeNodeIdx = 0;

  const renderArchitecture = () => {
    const sys = window.SYSTEM_BLUEPRINTS?.[activeSystemKey];
    if (!sys || !diagramEl || !nodesRow || !inspectorEl) return;

    diagramEl.innerHTML = "";
    diagramEl.appendChild(renderArchitectureDiagram(sys, activeNodeIdx));

    nodesRow.innerHTML = "";
    sys.nodes.forEach((node, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "arch-node-btn";
      btn.setAttribute("aria-pressed", String(idx === activeNodeIdx));
      btn.textContent = node.label;
      btn.addEventListener("click", () => {
        activeNodeIdx = idx;
        renderArchitecture();
        if (simStatus) simStatus.textContent = `Inspecting ${sys.name}: ${node.label}.`;
      });
      nodesRow.appendChild(btn);
    });

    const node = sys.nodes[activeNodeIdx] || sys.nodes[0];
    inspectorEl.innerHTML = "";

    const h3 = document.createElement("h3");
    h3.textContent = `${sys.name} / ${node.label}`;
    const role = document.createElement("div");
    role.className = "arch-inspector-role";
    role.textContent = sys.role;
    const p = document.createElement("p");
    p.textContent = node.detail;

    const ul = document.createElement("ul");
    ul.className = "arch-metrics-list";
    node.metrics.forEach((m) => {
      const li = document.createElement("li");
      const k = document.createElement("span");
      k.className = "k";
      k.textContent = m.k;
      const v = document.createElement("span");
      v.className = "v";
      v.textContent = m.v;
      li.append(k, v);
      ul.appendChild(li);
    });

    const repoLink = document.createElement("a");
    repoLink.href = sys.repoUrl;
    repoLink.target = "_blank";
    repoLink.rel = "noopener noreferrer";
    repoLink.textContent = `Inspect repository (${sys.repoLabel})`;

    inspectorEl.append(h3, role, p, ul, repoLink);
  };

  if (archTabs && archPanel) {
    const activateSystemTab = setupRovingTabs(archTabs, (tab) => {
      activeSystemKey = tab.dataset.system || "agyis";
      activeNodeIdx = 0;
      archPanel.setAttribute("aria-labelledby", tab.id);
      renderArchitecture();
    });

    window.selectSystemAndScroll = (key) => {
      const tab = archTabs.querySelector(`[data-system="${key}"]`);
      if (tab) activateSystemTab(tab);
      document.getElementById("architecture")?.scrollIntoView();
    };
  }

  simBtn?.addEventListener("click", () => {
    const sys = window.SYSTEM_BLUEPRINTS?.[activeSystemKey];
    if (!sys) return;
    activeNodeIdx = (activeNodeIdx + 1) % sys.nodes.length;
    renderArchitecture();
    if (simStatus) {
      simStatus.textContent = `Traced stage ${activeNodeIdx + 1} of ${sys.nodes.length}: ${sys.nodes[activeNodeIdx].label}.`;
    }
  });

  renderArchitecture();

  // 4. 7-Track Resume Studio
  const resumeTabs = document.getElementById("resume-tabs");
  const resumePanel = document.getElementById("resume-panel");
  const rTitle = document.getElementById("resume-track-title");
  const rTagline = document.getElementById("resume-track-tagline");
  const rPoints = document.getElementById("resume-track-points");
  const rSpec = document.getElementById("resume-track-spec");
  const rDownload = document.getElementById("resume-download-btn");
  const rView = document.getElementById("resume-view-link");
  const rMd = document.getElementById("resume-md-link");

  const renderResumeTrack = (key) => {
    const data = RESUME_TRACKS[key] || RESUME_TRACKS.ai;
    if (rTitle) rTitle.textContent = data.title;
    if (rTagline) rTagline.textContent = data.tagline;
    if (rSpec) rSpec.textContent = data.spec;
    if (rDownload) rDownload.href = data.pdf;
    if (rView) rView.href = data.pdf;
    if (rMd) rMd.href = data.md;
    if (rPoints) {
      rPoints.innerHTML = "";
      data.points.forEach((pt) => {
        const li = document.createElement("li");
        li.textContent = pt;
        rPoints.appendChild(li);
      });
    }
  };

  if (resumeTabs && resumePanel) {
    setupRovingTabs(resumeTabs, (tab) => {
      resumePanel.setAttribute("aria-labelledby", tab.id);
      renderResumeTrack(tab.dataset.track || "ai");
    });
  }
  renderResumeTrack("ai");

  // 5. Copy npm install command
  const copyFeedback = document.getElementById("copy-feedback");
  document.querySelectorAll(".copy-cmd").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const cmd = btn.getAttribute("data-copy");
      if (!cmd) return;
      try {
        await navigator.clipboard.writeText(cmd);
        const orig = btn.textContent;
        btn.textContent = "Copied";
        if (copyFeedback) copyFeedback.textContent = `Copied ${cmd}`;
        setTimeout(() => { btn.textContent = orig; }, 1600);
      } catch (e) {}
    });
  });
});
