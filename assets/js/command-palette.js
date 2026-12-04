// # agyis: allow-shrink
// Native <dialog> Command Palette — kuasha.xyz (2026)

window.PALETTE_ACTIONS = [
  { label: "Download AI Engineer CV (PDF)", category: "Resume", action: () => window.open("assets/pdf/Arafat_Zahan_AI_Engineer_CV.pdf", "_blank", "noopener"), keywords: ["ai", "agent", "harness", "resume", "cv", "pdf"] },
  { label: "Download Full-Stack AI Engineer CV (PDF)", category: "Resume", action: () => window.open("assets/pdf/Arafat_Zahan_FullStack_AI_Engineer_CV.pdf", "_blank", "noopener"), keywords: ["fullstack", "full-stack", "ai", "agent", "nextjs", "react", "resume", "cv", "pdf"] },
  { label: "Download Systems Architect CV (PDF)", category: "Resume", action: () => window.open("assets/pdf/Arafat_Zahan_Systems_Architect_CV.pdf", "_blank", "noopener"), keywords: ["systems", "architect", "resume", "cv", "pdf"] },
  { label: "Download Staff Full-Stack CV (PDF)", category: "Resume", action: () => window.open("assets/pdf/Arafat_Zahan_Staff_FullStack_CV.pdf", "_blank", "noopener"), keywords: ["staff", "fullstack", "react", "nextjs", "resume", "cv"] },
  { label: "Download Founding Engineer CV (PDF)", category: "Resume", action: () => window.open("assets/pdf/Arafat_Zahan_Founding_Engineer_CV.pdf", "_blank", "noopener"), keywords: ["founding", "startup", "head", "resume", "cv"] },
  { label: "Download Executive 1-Page Resume (PDF)", category: "Resume", action: () => window.open("assets/pdf/Arafat_Zahan_Executive_Resume.pdf", "_blank", "noopener"), keywords: ["executive", "1-page", "ats", "resume", "pdf"] },
  { label: "Download Full Curriculum Vitae (3p PDF)", category: "Resume", action: () => window.open("assets/pdf/Arafat_Zahan_Curriculum_Vitae.pdf", "_blank", "noopener"), keywords: ["curriculum", "vitae", "full", "cv", "pdf"] },
  { label: "Inspect Agyis Agent Harness", category: "Systems", action: () => window.selectSystemAndScroll("agyis"), keywords: ["agyis", "harness", "ai", "hooks", "antigravity"] },
  { label: "Inspect Google Site Kit", category: "Systems", action: () => window.selectSystemAndScroll("sitekit"), keywords: ["google", "sitekit", "10up", "236", "3m"] },
  { label: "Inspect Jasper Media & SaaS", category: "Systems", action: () => window.selectSystemAndScroll("jasper"), keywords: ["jasper", "yt-dlp", "ffmpeg", "saas", "streaming"] },
  { label: "Inspect Clinical Platforms", category: "Systems", action: () => window.selectSystemAndScroll("clinical"), keywords: ["clinic", "motion mechanics", "sunshine", "healthcare"] },
  { label: "Inspect Linux, Rust & Baseband", category: "Systems", action: () => window.selectSystemAndScroll("linux"), keywords: ["knot", "immortal", "mislty", "rust", "arch", "linux"] },
  { label: "Jump to Open Source & npm Packages", category: "Section", action: () => document.getElementById("opensource")?.scrollIntoView(), keywords: ["npm", "open source", "react native", "packages"] },
  { label: "Jump to Career Journey & ChickenTech", category: "Section", action: () => document.getElementById("journey")?.scrollIntoView(), keywords: ["journey", "experience", "chickentech", "story"] },
  { label: "Copy email address (kuasha420@gmail.com)", category: "Contact", action: () => navigator.clipboard?.writeText("kuasha420@gmail.com"), keywords: ["email", "contact", "mail"] },
  { label: "Toggle light / dark color scheme", category: "Theme", action: () => document.getElementById("theme-toggle")?.click(), keywords: ["theme", "dark", "light", "mode"] },
  { label: "Open GitHub (@kuasha420)", category: "External", action: () => window.open("https://github.com/kuasha420", "_blank", "noopener"), keywords: ["github", "code", "repos"] },
  { label: "Open LinkedIn Profile", category: "External", action: () => window.open("https://www.linkedin.com/in/arafat-zahan-a03502394/", "_blank", "noopener"), keywords: ["linkedin", "profile"] },
  { label: "Open Editorial Dossier (kuasha420.github.io)", category: "External", action: () => window.open("https://kuasha420.github.io", "_blank", "noopener"), keywords: ["portfolio", "dossier", "archive"] }
];

document.addEventListener("DOMContentLoaded", () => {
  const dialog = document.getElementById("command-palette");
  const trigger = document.getElementById("palette-trigger");
  const closeBtn = document.getElementById("palette-close");
  const input = document.getElementById("palette-input");
  const list = document.getElementById("palette-list");
  if (!dialog || !input || !list) return;

  let activeIndex = 0;
  let filtered = window.PALETTE_ACTIONS;

  const render = () => {
    list.innerHTML = "";
    filtered.forEach((item, idx) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "palette-item-btn";
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", String(idx === activeIndex));

      const labelSpan = document.createElement("span");
      labelSpan.textContent = item.label;
      const catSpan = document.createElement("span");
      catSpan.className = "palette-cat";
      catSpan.textContent = item.category;

      btn.append(labelSpan, catSpan);
      btn.addEventListener("click", () => {
        dialog.close();
        item.action();
      });
      li.appendChild(btn);
      list.appendChild(li);
    });
  };

  const openPalette = () => {
    input.value = "";
    filtered = window.PALETTE_ACTIONS;
    activeIndex = 0;
    render();
    dialog.showModal();
    input.focus();
  };

  trigger?.addEventListener("click", openPalette);
  closeBtn?.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    filtered = q
      ? window.PALETTE_ACTIONS.filter((a) =>
          a.label.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q) ||
          a.keywords.some((k) => k.includes(q))
        )
      : window.PALETTE_ACTIONS;
    activeIndex = 0;
    render();
  });

  input.addEventListener("keydown", (e) => {
    if (!filtered.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      activeIndex = (activeIndex + 1) % filtered.length;
      render();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      activeIndex = (activeIndex - 1 + filtered.length) % filtered.length;
      render();
    } else if (e.key === "Enter") {
      e.preventDefault();
      const chosen = filtered[activeIndex];
      if (chosen) {
        dialog.close();
        chosen.action();
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (dialog.open) dialog.close();
      else openPalette();
    }
  });
});
