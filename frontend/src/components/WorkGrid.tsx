"use client";

import { useState, useEffect } from "react";
import { Project } from "@/lib/api";
import MaknaMoodboardPreview from "@/components/previews/MaknaMoodboardPreview";
import CaseStudyModal from "@/components/CaseStudyModal";

// ─── Core Showcase Projects ────────────────────────────────────────────────
const CORE_PROJECTS: Project[] = [
  {
    id: 1,
    title: "Industrial K3 Compliance Engine",
    category: "Enterprise Workflow",
    subtitle: "Laravel 11 · React 19 Inertia · PostgreSQL · Statutory SLA Pipeline",
    outcome_metric: "270+ Passing Tests · Zero-Downtime Releases",
    image_url: null,
    link: null,
    year: "2025",
    sort_order: 0,
    is_featured: true,
    case_study: {
      problem: "Manual K3 inspection workflows suffered from 30-day statutory SLA calculation bugs, unhandled job errors, and silent failure states across 15 stages.",
      thinking: "Re-architected pipeline around official submission timestamps, enforced strict RBAC authorization, and automated zero-downtime atomic symlink deployments.",
      execution: "Laravel 11, PostgreSQL, React 19 Inertia, DocumentPreviewModal with inspector locks, DailyDigestService, and automated deploy scripts.",
      result: "270+ passing automated tests, 100% eliminated silent errors, zero-downtime releases, and automated daily dispatching for 5 roles.",
    },
  },
  {
    id: 2,
    title: "Indonesian 3D Material Studies",
    category: "3D WebGL & Shaders",
    subtitle: "Three.js · Raja Ampat Coral Reef & Ulun Danu Meru Temple · Realtime GLSL",
    outcome_metric: "60 FPS GLSL · Zero-RAM Static Export",
    image_url: null,
    link: "/raja_ampat_snorkel_day.html",
    year: "2026",
    sort_order: 1,
    is_featured: true,
    case_study: {
      problem: "Heavy gigabyte 3D models and server-side rendering pipelines exhaust VPS resources and lag client GPUs on mobile devices.",
      thinking: "Built procedural WebGL dioramas for Raja Ampat's marine ecosystem and Bali's Meru temple in pure Three.js and GLSL shaders with click-to-load gating.",
      execution: "Algorithmic coral reefs, realtime caustic refractions, 11-tier parametric Meru roofs, dynamic GLSL waves, and single-context lifecycle gating.",
      result: "0 MB server RAM overhead (static Nginx export), stable 60fps orbit controls, and zero client GPU context exhaustion.",
    },
  },
  {
    id: 3,
    title: "TATA$",
    category: "3D Web & Interactive Landing Page",
    subtitle: "Vue 3 · Three.js · Interactive 3D Bag Showcase Landing Page · RoomEnvironment IBL",
    outcome_metric: "360° Studio Orbit · Instant 3D Staging",
    image_url: null,
    link: null,
    year: "2026",
    sort_order: 2,
    is_featured: true,
    case_study: {
      problem: "Flat 2D photography fails to convey structural silhouettes, luxury leather textures, and hardware reflections in e-commerce.",
      thinking: "Engineered an interactive 3D showcase landing page staging compressed GLTF models with studio image-based lighting and smooth 360° bag orbit interaction.",
      execution: "Three.js perspective staging, RoomEnvironment HDR reflections, multi-bag model switching, and on-demand GPU gating.",
      result: "Smooth 60fps browser 3D inspection, instant leather grain rendering, and luxury brand fidelity.",
    },
  },
  {
    id: 4,
    title: "Academic Thesis Docket",
    category: "Systems & Algorithms",
    subtitle: "Laravel REST API · MySQL · Gale-Shapley & Hungarian Matching",
    outcome_metric: "88 Passing Tests · Zero Deadlocks",
    image_url: null,
    link: null,
    year: "2026",
    sort_order: 3,
    is_featured: true,
    case_study: {
      problem: "University thesis administration faced advisor assignment deadlocks, examiner scheduling conflicts, and manual progression bottlenecks.",
      thinking: "Modeled advisor matching via Gale-Shapley, defense scheduling via Hungarian cost-optimization, and graduation velocity via Markov chains.",
      execution: "Laravel REST API, MySQL, React 19/TS, LiveCohortSeeder (20 student dossiers), and Department Algorithm Center.",
      result: "88 automated tests passing (100%), verified 9-stage academic progression, and zero scheduling deadlocks.",
    },
  },
  {
    id: 5,
    title: "MaknaWorks ERP",
    category: "Enterprise PPIC",
    subtitle: "React 19 · TypeScript · NestJS · PostgreSQL 16 · Google Sheets API v4",
    outcome_metric: "Multi-Site PPIC · Production & Inventory",
    image_url: null,
    link: null,
    year: "2025",
    sort_order: 4,
    is_featured: false,
    case_study: {
      problem: "Multi-site manufacturing across multiple facilities lacked unified Bill of Materials tracking, stock opname verification, and real-time PPIC visibility.",
      thinking: "Architected an integrated PPIC ERP platform with role-based permissions, append-only audit logs, and automated Google Sheets synchronization.",
      execution: "React 19, TypeScript, Tailwind CSS, NestJS/Laravel ERP modules, PostgreSQL 16, and multi-facility inventory dashboards.",
      result: "Unified multi-facility PPIC planning, verified stock opname ledgers, and automated low-stock threshold alerts.",
    },
  },
  /* Commented out Delta IT Helpdesk per user request
  {
    id: 5,
    title: "Delta IT Helpdesk",
    category: "Enterprise Support",
    subtitle: "Next.js 16 · Laravel 11 · Meta WhatsApp Cloud API · Soketi WebSockets",
    outcome_metric: "94% Sub-2h SLA · WhatsApp Webhooks",
    image_url: null,
    link: null,
    year: "2025",
    sort_order: 4,
    is_featured: false,
    case_study: {
      problem: "Critical support tickets were delayed because field technicians missed web portal alerts.",
      thinking: "Connected ticket dispatching with live WebSocket queues and automated WhatsApp Cloud API escalation webhooks.",
      execution: "Next.js 16, Laravel 11, MariaDB, Soketi WebSockets, and Meta WhatsApp Cloud API webhooks.",
      result: "Sub-2h SLA compliance reached 94%, zero missed alerts, and realtime bidirectional field communication.",
    },
  },
  */
  {
    id: 6,
    title: "Geopetak Web",
    category: "Spatial AI & GIS",
    subtitle: "Vue 3 · Three.js Canvas · 3-Layer Spatial X-Ray · GSAP (Aerial Photo Sample)",
    outcome_metric: "3-Layer X-Ray · Cadastre Calibrated",
    image_url: null,
    link: null,
    year: "2025",
    sort_order: 5,
    is_featured: false,
    case_study: {
      problem: "Traditional tabular real estate data conceals structural, underground, and valuation risks from property analysts.",
      thinking: "Designed a 3-layer spatial X-Ray interface revealing aerial satellite, monochrome infrastructure, and vector cadastral mesh layers, using a real-world Aerial Photo case study as the primary sample dataset.",
      execution: "Vue 3, Three.js canvas, GSAP interactive reveal, and custom GIS coordinate shaders calibrated against high-resolution Aerial Photo samples.",
      result: "Sub-second multi-layer inspection, clear infrastructure visibility, and streamlined spatial analysis verified across municipal cadastre data.",
    },
  },
  {
    id: 7,
    title: "VAULTR",
    category: "3D Web & Interactive Vault",
    subtitle: "Vue 3 · Three.js · GSAP · Lenis Smooth Scroll",
    outcome_metric: "60 FPS WebGL · Interactive 3D Vault",
    image_url: null,
    link: null,
    year: "2026",
    sort_order: 6,
    is_featured: false,
    case_study: {
      problem: "Digital asset showcases often feel flat and static without tactile 3D depth or responsive motion choreography.",
      thinking: "Combined a custom Three.js 3D vault stage with GSAP scroll triggers and Lenis smooth-scroll physics in Vue 3.",
      execution: "Vue 3, Three.js WebGL scene, GSAP timeline orchestration, and Lenis inertia scrolling.",
      result: "Fluid 60fps interactive 3D vault experience with synchronized scroll-driven camera motion.",
    },
  },
];

const ALL_PROJECTS = CORE_PROJECTS.map((p) => ({ ...p, coming_soon: false }));

interface WorkGridProps {
  projects?: Project[];
}

export default function WorkGrid({ projects }: WorkGridProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [otherWorkOpen, setOtherWorkOpen] = useState(false);

  const apiItems =
    projects && projects.length > 0
      ? projects.map((p) => ({ ...p, coming_soon: false }))
      : null;

  const items = apiItems ?? ALL_PROJECTS;
  const totalCount = items.length;
  const countLabel = String(totalCount).padStart(2, "0");

  // URL Deep-linking and Browser Back Button Support (?project=id)
  useEffect(() => {
    const handlePopState = () => {
      if (typeof window === "undefined") return;
      const params = new URLSearchParams(window.location.search);
      const projectId = params.get("project");
      if (projectId) {
        const found = items.find((p) => String(p.id) === projectId);
        if (found) {
          setSelectedProject(found);
          return;
        }
      }
      setSelectedProject(null);
    };

    handlePopState();
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [items]);

  const handleOpenProject = (project: Project) => {
    setSelectedProject(project);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("project", String(project.id));
      window.history.pushState({ projectId: project.id }, "", url.toString());
    } catch { }
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete("project");
      window.history.pushState({}, "", url.pathname + (url.hash || ""));
    } catch { }
  };

  const renderCardCover = (project: Project, index: number) => {
    // Chessboard pattern across grid:
    // Alternates between Maroon (#7a1525) and Cream (#f7f4ee)
    const isMaroon = index === 0 || index === 3 || index === 4 || index === 6;

    if (project.id === 1) {
      // 01: Moriku - Industrial K3 Compliance Engine (Maroon Square, TATA$ Cover Style)
      return (
        <div className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#7a1525] via-[#630f1c] to-[#4e0a15] flex flex-col items-center justify-center p-6 text-center select-none group-hover:scale-[1.01] transition-transform duration-500">
          <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-45 transition-opacity">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/moriku-cover.webp"
              alt="Moriku SLA Kanban Board"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover filter contrast-125"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#4e0a15]/90 via-transparent to-transparent"></div>
          <div className="relative z-10 flex flex-col items-center gap-3">
            <div className="font-serif text-3xl font-bold tracking-tight text-[#f7f4ee] drop-shadow-sm">MORIKU</div>
            <div className="font-mono text-xs text-[#f7f4ee]/85 tracking-widest uppercase">ENTERPRISE SLA PIPELINE · LARAVEL 11</div>
            <div className="px-3 py-1 rounded-[2px] bg-white/15 border border-white/35 text-[#f7f4ee] font-mono text-[11px] font-semibold tracking-wider flex items-center gap-1.5 shadow-sm backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f7f4ee]"></span>
              MORIKU RUNTIME ↗
            </div>
          </div>
        </div>
      );
    }

    if (project.id === 2) {
      // 02: Indonesian 3D Material Studies (Cream Square, TATA$ Cover Style)
      return (
        <div className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#f7f4ee] via-[#efece4] to-[#e5e0d5] flex flex-col items-center justify-center p-6 text-center select-none group-hover:scale-[1.01] transition-transform duration-500 border border-[var(--wire)]">
          <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-45 transition-opacity">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/3d-cover.webp"
              alt="Indonesian 3D Material Studies"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover filter contrast-125"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#efece4]/90 via-transparent to-transparent"></div>
          <div className="relative z-10 flex flex-col items-center gap-3">
            <div className="font-serif text-3xl font-bold tracking-tight text-[#161615] drop-shadow-sm">3D STUDIES</div>
            <div className="font-mono text-xs text-[#6e6a62] tracking-widest uppercase">RAJA AMPAT &amp; ULUN DANU · REALTIME GLSL</div>
            <div className="px-3 py-1 rounded-[2px] bg-[#7a1525]/10 border border-[#7a1525]/30 text-[#7a1525] font-mono text-[11px] font-semibold tracking-wider flex items-center gap-1.5 shadow-sm backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7a1525]"></span>
              SHADER DIORAMA ↗
            </div>
          </div>
        </div>
      );
    }

    if (project.id === 3) {
      // 03: TATA$ - Interactive 3D Bag Showcase Landing Page (Cream Square)
      return (
        <div className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#f7f4ee] via-[#efece4] to-[#e5e0d5] flex flex-col items-center justify-center p-6 text-center select-none group-hover:scale-[1.01] transition-transform duration-500 border border-[var(--wire)]">
          <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-45 transition-opacity">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/tata-cover.webp"
              alt="TATA$ 3D Bag"
              width={800}
              height={706}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover filter contrast-125"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#efece4]/90 via-transparent to-transparent"></div>
          <div className="relative z-10 flex flex-col items-center gap-3">
            <div className="font-serif text-3xl font-bold tracking-tight text-[#161615] drop-shadow-sm">TATA$</div>
            <div className="font-mono text-xs text-[#6e6a62] tracking-widest uppercase">VUE 3 · REALTIME THREE.JS GLTF STAGE</div>
            <div className="px-3 py-1 rounded-[2px] bg-[#7a1525]/10 border border-[#7a1525]/30 text-[#7a1525] font-mono text-[11px] font-semibold tracking-wider flex items-center gap-1.5 shadow-sm backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7a1525]"></span>
              3D SHOWCASE ↗
            </div>
          </div>
        </div>
      );
    }

    if (project.id === 4) {
      // 04: Academic Thesis Docket (Maroon Square, TATA$ Cover Style)
      return (
        <div className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#7a1525] via-[#630f1c] to-[#4e0a15] flex flex-col items-center justify-center p-6 text-center select-none group-hover:scale-[1.01] transition-transform duration-500">
          <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-45 transition-opacity">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/docket-cover.webp"
              alt="Academic Thesis Docket Optimization Board"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover filter contrast-125"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#4e0a15]/90 via-transparent to-transparent"></div>
          <div className="relative z-10 flex flex-col items-center gap-3">
            <div className="font-serif text-3xl font-bold tracking-tight text-[#f7f4ee] drop-shadow-sm">ACADEMIC DOCKET</div>
            <div className="font-mono text-xs text-[#f7f4ee]/85 tracking-widest uppercase">GALE-SHAPLEY · HUNGARIAN · LARAVEL</div>
            <div className="px-3 py-1 rounded-[2px] bg-white/15 border border-white/35 text-[#f7f4ee] font-mono text-[11px] font-semibold tracking-wider flex items-center gap-1.5 shadow-sm backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f7f4ee]"></span>
              DOCKET RUNTIME ↗
            </div>
          </div>
        </div>
      );
    }

    if (project.id === 5) {
      // 05: MaknaWorks ERP (Maroon Square, TATA$ Cover Style)
      return (
        <div className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#7a1525] via-[#630f1c] to-[#4e0a15] flex flex-col items-center justify-center p-6 text-center select-none group-hover:scale-[1.01] transition-transform duration-500">
          <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-45 transition-opacity">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/maknaworks-cover.webp"
              alt="MaknaWorks ERP PPIC Dashboard"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover filter contrast-125"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#4e0a15]/90 via-transparent to-transparent"></div>
          <div className="relative z-10 flex flex-col items-center gap-3">
            <div className="font-serif text-3xl font-bold tracking-tight text-[#f7f4ee] drop-shadow-sm">MAKNAWORKS</div>
            <div className="font-mono text-xs text-[#f7f4ee]/85 tracking-widest uppercase">REACT 19 · NESTJS · POSTGRESQL 16</div>
            <div className="px-3 py-1 rounded-[2px] bg-white/15 border border-white/35 text-[#f7f4ee] font-mono text-[11px] font-semibold tracking-wider flex items-center gap-1.5 shadow-sm backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f7f4ee]"></span>
              ERP RUNTIME ↗
            </div>
          </div>
        </div>
      );
    }

    if (project.id === 6) {
      // 06: Geopetak Web (Spatial AI & GIS) (Cream Square)
      return (
        <div className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#f7f4ee] via-[#efece4] to-[#e5e0d5] flex flex-col items-center justify-center p-6 text-center select-none group-hover:scale-[1.01] transition-transform duration-500 border border-[var(--wire)]">
          <div className="absolute inset-0 flex items-center justify-center opacity-35 group-hover:opacity-50 transition-opacity">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/geopetak-cover.webp"
              alt="Bekasi Aerial Photo Sample"
              width={960}
              height={586}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover filter contrast-125"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#efece4]/90 via-transparent to-transparent"></div>
          <div className="relative z-10 flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-[3px] bg-emerald-950/15 border border-emerald-700/30 flex items-center justify-center shadow-sm backdrop-blur-sm">
              <span className="font-mono text-sm font-bold text-emerald-800">GIS</span>
            </div>
            <div className="font-mono text-xs text-[#6e6a62] tracking-widest uppercase">BEKASI AERIAL PHOTO SAMPLE · 3-LAYER X-RAY</div>
            <div className="px-3 py-1 rounded-[2px] bg-emerald-800/10 border border-emerald-800/30 text-emerald-900 font-mono text-[11px] font-semibold tracking-wider flex items-center gap-1.5 shadow-sm backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-800"></span>
              SPATIAL VIEWER ↗
            </div>
          </div>
        </div>
      );
    }

    if (project.id === 7) {
      // 07: VAULTR - Interactive 3D Vault (Maroon Square, TATA$ Cover Style)
      return (
        <div className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#7a1525] via-[#630f1c] to-[#4e0a15] flex flex-col items-center justify-center p-6 text-center select-none group-hover:scale-[1.01] transition-transform duration-500">
          <div className="absolute inset-0 bg-[radial-gradient(rgba(247,244,238,0.14)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#4e0a15]/90 via-transparent to-transparent"></div>
          <div className="relative z-10 flex flex-col items-center gap-3">
            <div className="font-serif text-3xl font-bold tracking-tight text-[#f7f4ee] drop-shadow-sm">VAULTR</div>
            <div className="font-mono text-xs text-[#f7f4ee]/85 tracking-widest uppercase">VUE 3 · THREE.JS · GSAP · LENIS</div>
            <div className="px-3 py-1 rounded-[2px] bg-white/15 border border-white/35 text-[#f7f4ee] font-mono text-[11px] font-semibold tracking-wider flex items-center gap-1.5 shadow-sm backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f7f4ee]"></span>
              3D VAULT RUNTIME ↗
            </div>
          </div>
        </div>
      );
    }

    // Alternating Chessboard Cover for Academic Docket, Helpdesk, VAULTR
    if (isMaroon) {
      return (
        <div className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#7a1525] via-[#630f1c] to-[#4e0a15] flex flex-col items-center justify-center p-6 text-center select-none group-hover:scale-[1.01] transition-transform duration-500">
          <div className="absolute inset-0 bg-[radial-gradient(rgba(247,244,238,0.14)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"></div>
          <div className="relative z-10 flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-[3px] bg-white/10 border border-white/20 flex items-center justify-center shadow-sm group-hover:border-white/40 transition-colors">
              <span className="font-mono text-sm font-bold text-[#f7f4ee]">0{index + 1}</span>
            </div>
            <div className="font-mono text-xs text-[#f7f4ee]/85 tracking-widest uppercase">{project.category}</div>
            <div className="px-3 py-1 rounded-[2px] bg-white/15 border border-white/35 text-[#f7f4ee] font-mono text-[11px] font-semibold tracking-wider flex items-center gap-1.5 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f7f4ee]"></span>
              SYSTEM RUNTIME ↗
            </div>
          </div>
        </div>
      );
    }

    // Cream Square
    return (
      <div className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#f7f4ee] via-[#efece4] to-[#e5e0d5] flex flex-col items-center justify-center p-6 text-center select-none group-hover:scale-[1.01] transition-transform duration-500 border border-[var(--wire)]">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(122,21,37,0.08)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"></div>
        <div className="relative z-10 flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-[3px] bg-[#7a1525]/10 border border-[#7a1525]/30 flex items-center justify-center shadow-sm group-hover:border-[#7a1525] transition-colors">
            <span className="font-mono text-sm font-bold text-[#7a1525]">0{index + 1}</span>
          </div>
          <div className="font-mono text-xs text-[#6e6a62] tracking-widest uppercase">{project.category}</div>
          <div className="px-3 py-1 rounded-[2px] bg-[#7a1525]/10 border border-[#7a1525]/30 text-[#7a1525] font-mono text-[11px] font-semibold tracking-wider flex items-center gap-1.5 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7a1525]"></span>
            SYSTEM RUNTIME ↗
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="sec-hd" id="work">
        <span className="sec-lbl">Selected work</span>
        <span className="sec-ct">{countLabel} projects</span>
      </div>

      <div className="work-grid work-grid--8">
        {items.map((project, i) => {
          return (
            <div
              key={project.id}
              role="button"
              tabIndex={0}
              aria-haspopup="dialog"
              aria-label={`View project or case study for ${project.title}`}
              className="wc wc-interactive group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer"
              onClick={() => {
                handleOpenProject(project);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleOpenProject(project);
                }
              }}
            >
              {project.image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={project.image_url} alt={project.title} />
              ) : (
                renderCardCover(project, i)
              )}

              <div className="wo">
                <div className="w-bottom-bar flex items-end justify-between pointer-events-auto">
                  <div className="flex-1 pr-4">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="w-num-dock font-mono text-[11px] font-bold tracking-widest text-[var(--accent2)] bg-[var(--wire)] px-1.5 py-0.5 rounded-[2px]">
                        [{String(i + 1).padStart(2, "0")}]
                      </span>
                      <div className="w-cat text-[var(--accent2)] font-mono text-xs font-bold tracking-widest uppercase">{project.category}</div>
                      <span className="font-mono text-[9.5px] uppercase tracking-wider text-[var(--muted)] border border-[var(--wire)] px-1.5 py-0.5 rounded-[2px]">
                        {[1, 3].includes(project.id) ? "Enterprise Proprietary / NDA" : "GitHub Verified Repository"}
                      </span>
                    </div>
                    <div className="w-title text-2xl font-serif text-[var(--text)]">{project.title}</div>
                    {project.subtitle && (
                      <div className="w-sub text-[var(--muted)] font-mono text-[13px] mt-1 line-clamp-1">{project.subtitle}</div>
                    )}
                    {project.outcome_metric && (
                      <div className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-[var(--accent2)] font-semibold bg-[var(--wire)] px-2 py-0.5 rounded-[2px] mt-1.5 w-fit border border-[var(--wire)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0"></span>
                        <span className="truncate">{project.outcome_metric}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Other Work Section */}
      <section id="other-work" aria-label="Other work" className="border-b border-[var(--wire)]">
        <div className="sec-hd">
          <button
            type="button"
            onClick={() => setOtherWorkOpen((v) => !v)}
            aria-expanded={otherWorkOpen}
            className="inline-flex items-center gap-2.5 px-4 py-2 bg-[var(--s1)] hover:bg-[var(--wire)] border border-[var(--wire)] rounded-[3px] font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--text)] cursor-pointer transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]"></span>
            <span>Other work</span>
            <span className="text-[var(--accent)] text-xs leading-none">{otherWorkOpen ? "−" : "+"}</span>
          </button>
          <span className="sec-ct">3 Live Deployments</span>
        </div>
        {otherWorkOpen && (
          <div className="px-[18px] sm:px-[52px] py-6 border-t border-[var(--wire)] bg-[var(--s1)]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <a
                href="https://room-resv.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-4 p-6 bg-[var(--bg)] border border-[var(--wire)] hover:border-[var(--accent)] rounded-[4px] transition-all duration-200 hover:-translate-y-0.5 no-underline text-[var(--text)]"
              >
                <div className="space-y-2">
                  <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] text-[var(--accent2)]">
                    Web App · Vercel + Upstash Redis
                  </div>
                  <div className="font-serif text-[22px] font-semibold leading-snug">
                    Delta Indonesia Group — Sistem Reservasi Ruangan
                  </div>
                  <p className="text-[13px] text-[var(--muted)] leading-relaxed m-0">
                    Visual room &amp; training timeline with slot takeover requests, role tags, and reservation log export.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-[var(--wire)]">
                  <span className="font-mono text-[11px] text-[var(--muted)]">room-resv.vercel.app</span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[var(--s1)] border border-[var(--wire)] group-hover:border-[var(--accent)] font-mono text-[11px] font-semibold text-[var(--accent)]">
                    Visit Live ↗
                  </span>
                </div>
              </a>

              <a
                href="https://it-ticketing-delta.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-4 p-6 bg-[var(--bg)] border border-[var(--wire)] hover:border-[var(--accent)] rounded-[4px] transition-all duration-200 hover:-translate-y-0.5 no-underline text-[var(--text)]"
              >
                <div className="space-y-2">
                  <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] text-[var(--accent2)]">
                    Web App · Next.js 16 + Neon
                  </div>
                  <div className="font-serif text-[22px] font-semibold leading-snug">
                    Delta Ticketing — IT, UI/UX &amp; DKV Queue Portal
                  </div>
                  <p className="text-[13px] text-[var(--muted)] leading-relaxed m-0">
                    Internal ticketing on Neon PostgreSQL with K3 flyer briefs, 115 verified courses, and 3 team queues.
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--wire)]">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-[11px] text-[var(--muted)] truncate">it-ticketing-delta.vercel.app</span>
                    <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-wider text-[var(--muted)] border border-[var(--wire)] px-1.5 py-0.5 rounded-[2px]">
                      Login Required
                    </span>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[var(--s1)] border border-[var(--wire)] group-hover:border-[var(--accent)] font-mono text-[11px] font-semibold text-[var(--accent)]">
                    Visit Live ↗
                  </span>
                </div>
              </a>

              <a
                href="https://kopas-website.vercel.app/en"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-4 p-6 bg-[var(--bg)] border border-[var(--wire)] hover:border-[var(--accent)] rounded-[4px] transition-all duration-200 hover:-translate-y-0.5 no-underline text-[var(--text)]"
              >
                <div className="space-y-2">
                  <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] text-[var(--accent2)]">
                    Productized Agency · Storefront
                  </div>
                  <div className="font-serif text-[22px] font-semibold leading-snug">
                    Kode Pagi Studio — Fixed-Price Websites, Brands &amp; SaaS
                  </div>
                  <p className="text-[13px] text-[var(--muted)] leading-relaxed m-0">
                    Fixed-price digital studio storefront with interactive configurator and live quotation engine.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-[var(--wire)]">
                  <span className="font-mono text-[11px] text-[var(--muted)]">kopas-website.vercel.app</span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[var(--s1)] border border-[var(--wire)] group-hover:border-[var(--accent)] font-mono text-[11px] font-semibold text-[var(--accent)]">
                    Visit Live ↗
                  </span>
                </div>
              </a>
            </div>
          </div>
        )}
      </section>

      {/* Standalone Clickable Brand Guidelines Section */}
      <section id="brand-guidelines" aria-label="Makna Works Brand Guidelines">
        <div className="sec-hd">
          <span className="sec-lbl">Brand &amp; Design Systems</span>
          <span className="sec-ct">Makna Works Brand Guidelines</span>
        </div>
        <div className="w-full">
          <div className="w-full h-[240px] sm:h-[580px] overflow-hidden border-b border-[var(--wire)]">
            <MaknaMoodboardPreview />
          </div>
        </div>
      </section>

      {/* Case Study & Project Pop-Up Modal */}
      <CaseStudyModal
        key={selectedProject ? selectedProject.id : "none"}
        project={selectedProject}
        allProjects={items}
        onSelectProject={handleOpenProject}
        onClose={handleCloseProject}
      />
    </>
  );
}

