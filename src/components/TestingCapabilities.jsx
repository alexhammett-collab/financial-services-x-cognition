import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Monitor,
  Globe,
  Database,
  Plug,
  Video,
  RotateCcw,
  Calendar,
  GitBranch,
  Code2,
  BookOpen,
  Lock,
  ChevronDown,
  CheckCircle2,
  ArrowRight,
  Layers,
  Play,
  ShieldCheck,
  X,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const coreCapabilities = [
  {
    id: "desktop",
    title: "Full Desktop Environment",
    subtitle: "Shell + Browser + IDE",
    icon: Monitor,
    color: "from-emerald-500/25 to-emerald-400/5",
    glowColor: "bg-emerald-400/8",
    summary:
      "Every Devin session runs on a dedicated VM with full shell, Playwright-based browser, and computer use — testing any application a human can test.",
    details: [
      "Run any CLI tool, test runner, or script — Jest, Pytest, Cypress, Playwright, Selenium, cURL",
      "Navigate real web UIs, fill forms, click buttons, assert page state — exactly like a human tester",
      "Handle complex GUI interactions: drag-and-drop, multi-window workflows, keyboard shortcuts, desktop applications",
    ],
  },
  {
    id: "mcp",
    title: "Cross-System Integration",
    subtitle: "Model Context Protocol (MCP)",
    icon: Plug,
    color: "from-cyan-500/25 to-cyan-400/5",
    glowColor: "bg-cyan-400/8",
    summary:
      "Devin connects to external systems through the MCP Marketplace — an open protocol with hundreds of integrations across databases, project management, cloud providers, and more.",
    details: [
      "Databases: PostgreSQL, MongoDB, MySQL, Snowflake, BigQuery",
      "Source control: GitHub, GitLab, Bitbucket, Azure DevOps",
      "Monitoring: Datadog, Coralogix — Security: Snyk, SonarQube",
      "Cloud providers: AWS, Azure, GCP — plus any REST/GraphQL endpoint",
    ],
  },
  {
    id: "api",
    title: "API Testing",
    subtitle: "REST, GraphQL, and chained calls",
    icon: Globe,
    color: "from-sky-500/25 to-sky-400/5",
    glowColor: "bg-sky-400/8",
    summary:
      "Devin integrates, configures, and tests third-party APIs directly — calling endpoints, validating responses, and chaining calls across systems.",
    details: [
      "Call REST/GraphQL endpoints using cURL, Postman CLI, or any HTTP client",
      "Validate response payloads, status codes, and headers",
      "Chain API calls across systems: create in System A → verify webhook to System B → check database in System C",
    ],
  },
  {
    id: "video",
    title: "Video Recordings & Visual Proof",
    subtitle: "Annotated screen recordings",
    icon: Video,
    color: "from-violet-500/25 to-violet-400/5",
    glowColor: "bg-violet-400/8",
    summary:
      "Devin records its screen while testing, producing annotated video recordings that serve as proof of testing, bug reproduction artefacts, and regression evidence.",
    details: [
      "Structured annotations: setup steps, test start markers, pass/fail assertions",
      "Recordings slow down at key moments for reviewability",
      "Serves as proof of testing for stakeholders and compliance",
    ],
  },
  {
    id: "selfdriven",
    title: "Self-Driven Test Loops",
    subtitle: "Autonomous fix-and-rerun cycles",
    icon: RotateCcw,
    color: "from-amber-500/25 to-amber-400/5",
    glowColor: "bg-amber-400/8",
    summary:
      "Devin runs tests in its own environment and iterates autonomously until tests pass — running suites, fixing failures, and submitting PRs only when green.",
    details: [
      "Runs existing test suites: unit, integration, and E2E",
      "Linting, type checking, and automated fixes",
      "Submits PRs only when all tests pass — no broken builds",
    ],
  },
];

const orchestrationCapabilities = [
  {
    id: "scheduled",
    title: "Scheduled Sessions",
    subtitle: "Recurring test runs on a cron schedule",
    icon: Calendar,
    color: "from-teal-500/25 to-teal-400/5",
    glowColor: "bg-teal-400/8",
    summary:
      "Set up recurring or one-time Devin sessions — ideal for nightly regression suites, periodic health checks, and post-deployment smoke tests.",
    details: [
      "Nightly regression suites across integrated systems",
      "Periodic health checks — e.g., every 6 hours, verify the API → DB → notification pipeline",
      "Post-deployment smoke tests with playbooks attached for consistency",
    ],
  },
  {
    id: "child",
    title: "Child Sessions",
    subtitle: "Parallel test execution",
    icon: GitBranch,
    color: "from-blue-500/25 to-blue-400/5",
    glowColor: "bg-blue-400/8",
    summary:
      "A parent Devin session can spawn child sessions to run tests in parallel — testing multiple systems simultaneously across different environments.",
    details: [
      "Test multiple integrated systems simultaneously",
      "Fan out to different environments: staging, QA, production",
      "Collect structured results back from each child session",
    ],
  },
  {
    id: "api-automation",
    title: "Programmatic API",
    subtitle: "Full CI/CD automation",
    icon: Code2,
    color: "from-indigo-500/25 to-indigo-400/5",
    glowColor: "bg-indigo-400/8",
    summary:
      "The Devin API enables full automation — creating sessions from CI/CD pipelines, triggering tests on PR creation or deployment, and feeding results back into your workflow.",
    details: [
      "Create sessions programmatically from CI/CD pipelines",
      "Trigger tests on PR creation, deployment, or any webhook event",
      "Integrate into Jenkins, GitHub Actions, Azure DevOps pipelines",
    ],
  },
  {
    id: "playbooks",
    title: "Playbooks & Skills",
    subtitle: "Reusable test procedures",
    icon: BookOpen,
    color: "from-rose-500/25 to-rose-400/5",
    glowColor: "bg-rose-400/8",
    summary:
      "Encode specific test procedures as reusable playbooks and version-controlled skills. Persistent knowledge lets Devin remember test accounts, environment URLs, and system quirks across sessions.",
    details: [
      "Playbooks: reusable prompt templates for specific test procedures",
      "Skills: version-controlled SKILL.md files that Devin auto-discovers and follows as strict checklists",
      "Knowledge: persistent notes — test accounts, environment URLs, system quirks — remembered across sessions",
    ],
  },
  {
    id: "network",
    title: "Private Network Access",
    subtitle: "Enterprise connectivity and secrets",
    icon: Lock,
    color: "from-slate-500/25 to-slate-400/5",
    glowColor: "bg-slate-400/8",
    summary:
      "Devin supports enterprise connectivity with VPN access, dedicated SaaS networking, IP access lists, and encrypted secrets management with org, user, and repo scoping.",
    details: [
      "VPN (OpenVPN) for accessing internal staging/QA environments",
      "Dedicated SaaS with private networking for strict network requirements",
      "IP access lists and encrypted secrets management — credentials never exposed in logs",
    ],
  },
];

const e2eFlowSteps = [
  { step: "1", label: "Start web app", desc: "Launch locally on VM or connect to staging via VPN" },
  { step: "2", label: "Browser login", desc: "Open browser, navigate, authenticate with test credentials" },
  { step: "3", label: "Submit form", desc: "Create a new order through the web UI" },
  { step: "4", label: "API verification", desc: "Hit backend API to verify order was persisted" },
  { step: "5", label: "Database check", desc: "Query database via MCP to confirm record and fields" },
  { step: "6", label: "CRM validation", desc: "Check Salesforce via API or browser for corresponding record" },
  { step: "7", label: "Notification check", desc: "Monitor Slack via MCP for sales channel notification" },
  { step: "8", label: "Video recording", desc: "Capture annotated recording of the entire flow" },
  { step: "9", label: "Results report", desc: "Pass/fail assertions, screenshots, and video evidence" },
];

const comparisonRows = [
  {
    capability: "Cross-system testing",
    traditional: "Requires custom integration code per system",
    devin: "Native via MCP + browser + shell",
  },
  {
    capability: "Setup and maintenance",
    traditional: "Significant scripting and CI config",
    devin: "Natural language instructions via playbooks",
  },
  {
    capability: "Adaptability",
    traditional: "Breaks on UI changes; needs selector updates",
    devin: "Visually navigates like a human; self-heals",
  },
  {
    capability: "Scope",
    traditional: "Typically limited to web UI or API",
    devin: "Web, desktop, API, database, third-party services",
  },
  {
    capability: "Video evidence",
    traditional: "Requires extra tooling",
    devin: "Built-in annotated recordings",
  },
  {
    capability: "Scheduling",
    traditional: "Requires CI/CD pipeline configuration",
    devin: "Built-in scheduled sessions",
  },
  {
    capability: "Parallelism",
    traditional: "Requires test runner config + infra",
    devin: "Child sessions with structured results",
  },
];

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function CapabilityCard({ cap, isExpanded, onToggle, index }) {
  const Icon = cap.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: index * 0.04, duration: 0.4 }}
    >
      <button
        onClick={() => onToggle(cap.id)}
        className={`w-full text-left rounded-2xl border transition-all duration-300 ${
          isExpanded
            ? "border-cyan-400/30 bg-white/[0.07] shadow-lg shadow-cyan-950/20"
            : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/[0.07]"
        }`}
      >
        <div className="p-5">
          <div className="flex items-start gap-4">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${cap.color}`}
            >
              <Icon className="h-5 w-5 text-slate-200" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-medium text-white">{cap.title}</div>
                  <div className="mt-0.5 text-[11px] text-slate-400">{cap.subtitle}</div>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                    isExpanded ? "rotate-180 text-cyan-300" : ""
                  }`}
                />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{cap.summary}</p>
            </div>
          </div>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  {cap.details.map((detail) => (
                    <div key={detail} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400/70" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </button>
    </motion.div>
  );
}

function E2EFlowVisualization() {
  const [activeStep, setActiveStep] = useState(-1);
  const [isAnimating, setIsAnimating] = useState(false);

  const runAnimation = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveStep(-1);
    let step = -1;
    const interval = setInterval(() => {
      step += 1;
      if (step >= e2eFlowSteps.length) {
        clearInterval(interval);
        setTimeout(() => {
          setIsAnimating(false);
        }, 2000);
        return;
      }
      setActiveStep(step);
    }, 600);
  }, [isAnimating]);

  return (
    <div className="mt-8 rounded-2xl border border-white/10 bg-slate-950/60 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <div className="text-sm font-medium text-white">Multi-system E2E test flow</div>
          <div className="mt-1 text-xs text-slate-400">
            A single Devin session — no hand-coded test scripts required
          </div>
        </div>
        <button
          onClick={runAnimation}
          disabled={isAnimating}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition ${
            isAnimating
              ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-200 cursor-wait"
              : "border-white/15 bg-white/5 text-white hover:border-cyan-400/40 hover:bg-cyan-400/10"
          }`}
        >
          {isAnimating ? (
            <RotateCcw className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Play className="h-3.5 w-3.5" />
          )}
          {isAnimating ? "Running…" : "Run flow"}
        </button>
      </div>

      <div className="grid gap-2 sm:grid-cols-3">
        {e2eFlowSteps.map((item, i) => {
          const isActive = activeStep >= i;
          return (
            <motion.div
              key={item.step}
              className={`relative rounded-xl border p-3 transition-all duration-300 ${
                isActive
                  ? "border-cyan-400/30 bg-cyan-400/5"
                  : "border-white/8 bg-white/[0.02]"
              }`}
              animate={
                activeStep === i
                  ? { scale: [1, 1.02, 1] }
                  : {}
              }
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold transition-colors duration-300 ${
                    isActive
                      ? "bg-cyan-400/20 text-cyan-200"
                      : "bg-white/8 text-slate-500"
                  }`}
                >
                  {item.step}
                </div>
                <div>
                  <div
                    className={`text-xs font-medium transition-colors duration-300 ${
                      isActive ? "text-white" : "text-slate-400"
                    }`}
                  >
                    {item.label}
                  </div>
                  <div className="mt-0.5 text-[11px] leading-snug text-slate-500">
                    {item.desc}
                  </div>
                </div>
              </div>
              {isActive && activeStep === i && (
                <motion.div
                  className="absolute inset-0 rounded-xl bg-cyan-400/5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.6, 0] }}
                  transition={{ duration: 0.8 }}
                />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function ComparisonTable() {
  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
      {/* Header - hidden on mobile, use card layout instead */}
      <div className="hidden sm:grid sm:grid-cols-3 bg-white/5 text-xs font-semibold uppercase tracking-wider">
        <div className="p-4 text-slate-400">Capability</div>
        <div className="p-4 text-slate-400">Traditional frameworks</div>
        <div className="p-4 text-cyan-300">Devin</div>
      </div>

      {/* Desktop rows */}
      <div className="hidden sm:block divide-y divide-white/8">
        {comparisonRows.map((row) => (
          <div key={row.capability} className="grid grid-cols-3 text-sm">
            <div className="p-4 font-medium text-white">{row.capability}</div>
            <div className="p-4 text-slate-400">{row.traditional}</div>
            <div className="p-4 text-emerald-300/90">{row.devin}</div>
          </div>
        ))}
      </div>

      {/* Mobile cards */}
      <div className="sm:hidden divide-y divide-white/8">
        {comparisonRows.map((row) => (
          <div key={row.capability} className="p-4 space-y-2">
            <div className="text-sm font-medium text-white">{row.capability}</div>
            <div className="flex gap-2 text-xs">
              <span className="shrink-0 rounded bg-white/8 px-1.5 py-0.5 text-slate-400">Traditional</span>
              <span className="text-slate-400">{row.traditional}</span>
            </div>
            <div className="flex gap-2 text-xs">
              <span className="shrink-0 rounded bg-cyan-400/10 px-1.5 py-0.5 text-cyan-300">Devin</span>
              <span className="text-emerald-300/90">{row.devin}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------

export default function TestingCapabilities() {
  const [expandedCore, setExpandedCore] = useState(null);
  const [expandedOrch, setExpandedOrch] = useState(null);
  const [activeTab, setActiveTab] = useState("core");

  const toggleCore = useCallback((id) => {
    setExpandedCore((prev) => (prev === id ? null : id));
  }, []);

  const toggleOrch = useCallback((id) => {
    setExpandedOrch((prev) => (prev === id ? null : id));
  }, []);

  const tabs = [
    { id: "core", label: "Core capabilities", count: coreCapabilities.length },
    { id: "orchestration", label: "Orchestration & automation", count: orchestrationCapabilities.length },
    { id: "e2e", label: "E2E flow example" },
    { id: "comparison", label: "vs. traditional frameworks" },
  ];

  return (
    <div className="space-y-8">
      {/* Executive summary */}
      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-500/8 via-slate-950 to-cyan-500/5 p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-400/10">
            <Layers className="h-6 w-6 text-emerald-300" />
          </div>
          <div>
            <div className="text-lg font-semibold text-white sm:text-xl">
              End-to-end testing across multiple integrated systems
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              Devin provides a full-stack, autonomous testing capability that drives end-to-end tests across UIs, APIs, databases, and third-party services — all from a single agent session. Unlike traditional test frameworks requiring hand-coded scripts, Devin operates interactively across systems using its own VM with shell, browser, and IDE, extended via MCP integrations and programmatic APIs.
            </p>
            <p className="mt-3 text-sm font-semibold text-white">
              Any application a human can test, Devin can test — web apps, desktop apps, APIs, CLIs, and more.
            </p>
          </div>
        </div>
      </div>

      {/* Tab navigation */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${
              activeTab === tab.id
                ? "border-cyan-400/50 bg-cyan-400/10 text-white"
                : "border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:text-white"
            }`}
          >
            {tab.label}
            {tab.count && (
              <span
                className={`text-[10px] font-bold rounded-full px-1.5 py-0.5 ${
                  activeTab === tab.id ? "bg-cyan-400/20 text-cyan-200" : "bg-white/10 text-slate-400"
                }`}
              >
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        {activeTab === "core" && (
          <motion.div
            key="core"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="grid gap-3 md:grid-cols-2"
          >
            {coreCapabilities.map((cap, i) => (
              <CapabilityCard
                key={cap.id}
                cap={cap}
                isExpanded={expandedCore === cap.id}
                onToggle={toggleCore}
                index={i}
              />
            ))}
          </motion.div>
        )}

        {activeTab === "orchestration" && (
          <motion.div
            key="orchestration"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="grid gap-3 md:grid-cols-2"
          >
            {orchestrationCapabilities.map((cap, i) => (
              <CapabilityCard
                key={cap.id}
                cap={cap}
                isExpanded={expandedOrch === cap.id}
                onToggle={toggleOrch}
                index={i}
              />
            ))}
          </motion.div>
        )}

        {activeTab === "e2e" && (
          <motion.div
            key="e2e"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            <E2EFlowVisualization />
          </motion.div>
        )}

        {activeTab === "comparison" && (
          <motion.div
            key="comparison"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            <ComparisonTable />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
