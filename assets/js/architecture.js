// # agyis: allow-shrink
// Production Systems Blueprints & Interactive Inspector — kuasha.xyz (2026)

window.SYSTEM_BLUEPRINTS = {
  agyis: {
    name: "Agyis Agent Harness",
    role: "Author & Architect",
    summary: "Deterministic execution harness for Google Antigravity that keeps autonomous coding agents reliable, observable, and cost-predictable.",
    repoUrl: "https://github.com/kuasha420/agyis-harness",
    repoLabel: "kuasha420/agyis-harness",
    nodes: [
      {
        id: "quota",
        label: "Role Pinning",
        detail: "Diagnosed a 2.6x to 4x custom-agent token-quota penalty upstream and replaced custom agent files with reusable role playbooks running at standard 1x cost.",
        metrics: [
          { k: "Quota rate", v: "Standard 1x cost" },
          { k: "Role model", v: "Reusable playbooks" },
          { k: "License", v: "Apache-2.0" }
        ]
      },
      {
        id: "loop",
        label: "Loop Guard",
        detail: "Intercepts repeated failing tool calls, normalizes terminal pagers, and blocks read-only roles from mutating files through shell commands.",
        metrics: [
          { k: "Enforcement", v: "Deterministic code" },
          { k: "Shell safety", v: "Pager & probe guards" },
          { k: "Role boundary", v: "Read-only fenced" }
        ]
      },
      {
        id: "compact",
        label: "Output Compactor",
        detail: "Audited real agent sessions to cut noisy command output by more than half while preserving failing error traces and stack dumps verbatim.",
        metrics: [
          { k: "Noise reduction", v: ">50% smaller dumps" },
          { k: "Error traces", v: "Kept 100% verbatim" },
          { k: "Goal", v: "Avoid context cliffs" }
        ]
      },
      {
        id: "hud",
        label: "HUD & Completion",
        detail: "Live trajectory debugger, cross-session handoff protocol, and completion checks that prevent agents from declaring work done until project tests pass.",
        metrics: [
          { k: "Completion", v: "Test-gated exit" },
          { k: "Observability", v: "Live trajectory HUD" },
          { k: "Handoffs", v: "Cross-session state" }
        ]
      }
    ]
  },
  sitekit: {
    name: "Google Site Kit",
    role: "Senior JavaScript Engineer & Tech Lead (via 10up)",
    summary: "Official Google WordPress plugin active on 3M+ production websites across Analytics, Reader Revenue Manager, AdSense, and Search Console.",
    repoUrl: "https://github.com/google/site-kit-wp",
    repoLabel: "google/site-kit-wp",
    nodes: [
      {
        id: "ui-v2",
        label: "User Input v2",
        detail: "Approved by Google Tech Lead Felix Arntz, Lead PM Mariya Moeva, and 10up leadership. Redesigned questionnaire state persistence and Key Metrics integration.",
        metrics: [
          { k: "Active sites", v: "3M+ websites" },
          { k: "Upstream PRs", v: "236 merged PRs" },
          { k: "Approval", v: "Google Tech Lead & PM" }
        ]
      },
      {
        id: "abr",
        label: "Ad Blocking Recovery",
        detail: "Architected AdSense recovery tag placement, automated snippet injection, publisher onboarding, and visual regression testing.",
        metrics: [
          { k: "Scope", v: "End-to-end feature" },
          { k: "Verification", v: "Visual regression" },
          { k: "Surface", v: "AdSense & Tagging" }
        ]
      },
      {
        id: "ets",
        label: "Existing Tags Epic",
        detail: "Unified tag detection across Google Analytics, Tag Manager, and AdSense using reusable store factories.",
        metrics: [
          { k: "Design docs", v: "3 canonical epics" },
          { k: "Modules", v: "GA4, GTM, AdSense" },
          { k: "Pattern", v: "Shared store factory" }
        ]
      },
      {
        id: "process",
        label: "Mid-Point Review",
        detail: "Instituted the team-wide Mid-Point Review checkpoint to eliminate late architectural surprises; won the 10up Summit Uppie Award (Reykjavik, May 2023).",
        metrics: [
          { k: "Award", v: "10up Uppie (2023)" },
          { k: "Process", v: "Mid-Point Review" },
          { k: "Tenure", v: "Aug 2021 to Sep 2024" }
        ]
      }
    ]
  },
  jasper: {
    name: "Jasper Media & SaaS",
    role: "Lead Systems Architect & Co-Founder",
    summary: "Discord audio streaming platform and Hosted Jasper multi-tenant SaaS control plane with zero-DevOps community onboarding.",
    repoUrl: "https://github.com/sakibtamim/Jasper",
    repoLabel: "sakibtamim/Jasper",
    nodes: [
      {
        id: "daemon",
        label: "Streaming Daemon",
        detail: "Rebuilt audio extraction around an isolated yt-dlp and FFmpeg daemon, eliminating stream dropouts caused by upstream rate-limiting.",
        metrics: [
          { k: "Reliability", v: ">90% fewer dropouts" },
          { k: "Pipeline", v: "yt-dlp + FFmpeg" },
          { k: "Isolation", v: "Dedicated daemon" }
        ]
      },
      {
        id: "leases",
        label: "Worker Sharding",
        detail: "Per-guild concurrency leases and multi-worker coordination so bot instances stream across voice channels without colliding.",
        metrics: [
          { k: "Coordination", v: "Multi-worker pool" },
          { k: "Deployments", v: "Zero-drop drain" },
          { k: "State", v: "Redis + PostgreSQL" }
        ]
      },
      {
        id: "saas",
        label: "Hosted Control Plane",
        detail: "Logically multi-tenant SaaS control plane allowing Discord communities to self-onboard with zero DevOps configuration.",
        metrics: [
          { k: "Onboarding", v: "Zero-DevOps SaaS" },
          { k: "Extensibility", v: "Typed Plugin SDK" },
          { k: "Model", v: "Open core + SaaS" }
        ]
      },
      {
        id: "web",
        label: "Next.js Web Player",
        detail: "Real-time Next.js web application with synchronized seek bars, track scrubbing, and live queue control.",
        metrics: [
          { k: "Web app", v: "Next.js + TypeScript" },
          { k: "Sync", v: "Live seek & queues" },
          { k: "API", v: "Fastify + WebSockets" }
        ]
      }
    ]
  },
  clinical: {
    name: "Clinical Platforms",
    role: "Co-Founder (Motion Mechanics) & Lead Frontend (PSL)",
    summary: "Paperless clinical operations for Motion Mechanics Hub alongside the Sunshine Physio bilingual web and mobile platform.",
    repoUrl: "https://kuasha420.github.io/#systems",
    repoLabel: "Portfolio Dossier",
    nodes: [
      {
        id: "mm-ops",
        label: "Clinic Launch",
        detail: "Co-founded an outpatient physical rehabilitation clinic on CRP Road, Savar across Neurology, MSK, and Paediatrics with an 18-person team.",
        metrics: [
          { k: "Specialties", v: "Neuro, MSK, Paeds" },
          { k: "Team scale", v: "18-person org" },
          { k: "Operations", v: "100% paperless" }
        ]
      },
      {
        id: "mm-web",
        label: "Clinic Web Platform",
        detail: "Proprietary scheduling, patient records, and operations platform built with Next.js, tRPC, Prisma, and PostgreSQL.",
        metrics: [
          { k: "Stack", v: "Next.js + tRPC" },
          { k: "Data", v: "Prisma + PostgreSQL" },
          { k: "Cloud", v: "Google Cloud" }
        ]
      },
      {
        id: "sunshine-web",
        label: "Sunshine Web",
        detail: "Managed client engagement via Purrfect Software Limited: clinical triage, role-based access, and bilingual English/Bengali booking.",
        metrics: [
          { k: "Web", v: "Next.js + Drizzle" },
          { k: "Languages", v: "English & Bengali" },
          { k: "Client", v: "Managed PSL project" }
        ]
      },
      {
        id: "sunshine-app",
        label: "Sunshine Mobile",
        detail: "Cross-platform React Native / Expo mobile companion sharing typed clinical contracts for appointment booking and treatment tracking.",
        metrics: [
          { k: "Mobile", v: "React Native / Expo" },
          { k: "Tenure", v: "Sep 2026 to Present" },
          { k: "Parity", v: "Shared type contracts" }
        ]
      }
    ]
  },
  linux: {
    name: "Linux, Rust & Baseband",
    role: "Systems Author & Reverse Engineer",
    summary: "Low-level systems spanning multi-node Wayland workspaces, Rust cleanroom game emulation, Qualcomm LTE hardware daemons, and Arch packaging.",
    repoUrl: "https://github.com/kuasha420/knot-mesh",
    repoLabel: "kuasha420/knot-mesh",
    nodes: [
      {
        id: "knot",
        label: "Knot Mesh",
        detail: "Distributed Arch Linux and KDE Plasma Wayland workspace mesh linking desktop, laptop, and Steam Deck via virtual displays and remote commands.",
        metrics: [
          { k: "Platform", v: "Arch Linux + Plasma" },
          { k: "Display", v: "Wayland virtual screens" },
          { k: "Execution", v: "Multi-node fabric" }
        ]
      },
      {
        id: "immortal",
        label: "Project Immortal",
        detail: "Cleanroom reimplementation and server emulator of Paladins: Champions of the Realm written in Rust.",
        metrics: [
          { k: "Language", v: "Rust" },
          { k: "Approach", v: "Cleanroom preservation" },
          { k: "Scope", v: "Protocol & server" }
        ]
      },
      {
        id: "mislty",
        label: "MisLTy Modem",
        detail: "Reverse-engineered Linux desktop suite and daemon for Qualcomm 4G LTE modems with fast mode switching and a PipeWire baseband voice bridge.",
        metrics: [
          { k: "Hardware", v: "Qualcomm MDM9600" },
          { k: "Audio", v: "PipeWire voice bridge" },
          { k: "Desktop", v: "Qt6 / D-Bus IPC" }
        ]
      },
      {
        id: "arch",
        label: "Arch & Desktop",
        detail: "Native Arch packaging and local repo sync for Google Antigravity, Purr unified app installer, KDE multi-seat module, and JimHa sensory playground.",
        metrics: [
          { k: "Packaging", v: "Native Arch repos" },
          { k: "Desktop", v: "Tauri + Svelte + QML" },
          { k: "Focus", v: "Zero-friction Linux" }
        ]
      }
    ]
  }
};
