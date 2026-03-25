import React, { useState, useCallback, useEffect, useRef } from "react";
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
  Terminal,
  Chrome,
  FileText,
  MessageSquare,
  BarChart3,
  Send,
  CircleDot,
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
  {
    step: "1",
    label: "Start web app",
    desc: "Launch locally on VM or connect to staging via VPN",
    icon: Terminal,
    system: "Shell",
    color: "emerald",
    visualType: "terminal",
    visual: {
      title: "devin@vm:~/project",
      lines: [
        { type: "cmd", text: "$ npm run dev" },
        { type: "out", text: "  VITE v5.4.1  ready in 340ms" },
        { type: "out", text: "  ➜  Local:   http://localhost:3000/" },
        { type: "out", text: "  ➜  Network: http://10.0.2.15:3000/" },
        { type: "success", text: "✓ Application server running" },
      ],
    },
  },
  {
    step: "2",
    label: "Browser login",
    desc: "Open browser, navigate, authenticate with test credentials",
    icon: Chrome,
    system: "Browser",
    color: "sky",
    visualType: "browser",
    visual: {
      url: "https://staging.orderapp.internal/login",
      content: [
        { type: "field", label: "Email", value: "qa-test@bank.internal" },
        { type: "field", label: "Password", value: "••••••••••••" },
        { type: "action", text: "→ Click \"Sign in\"" },
        { type: "assertion", text: "✓ Dashboard loaded — welcome banner visible" },
      ],
    },
  },
  {
    step: "3",
    label: "Submit form",
    desc: "Create a new order through the web UI",
    icon: Send,
    system: "Browser",
    color: "cyan",
    visualType: "browser",
    visual: {
      url: "https://staging.orderapp.internal/orders/new",
      content: [
        { type: "field", label: "Customer", value: "Acme Corp — ACC-2847" },
        { type: "field", label: "Product", value: "Enterprise Licence (Annual)" },
        { type: "field", label: "Amount", value: "£48,000.00" },
        { type: "action", text: "→ Click \"Create Order\"" },
        { type: "assertion", text: "✓ Order ORD-91204 created — confirmation page shown" },
      ],
    },
  },
  {
    step: "4",
    label: "API verification",
    desc: "Hit backend API to verify order was persisted",
    icon: Globe,
    system: "API",
    color: "blue",
    visualType: "api",
    visual: {
      method: "GET",
      endpoint: "/api/v2/orders/ORD-91204",
      status: "200 OK",
      response: `{
  "id": "ORD-91204",
  "customer": "ACC-2847",
  "product": "enterprise_annual",
  "amount": 48000.00,
  "currency": "GBP",
  "status": "confirmed",
  "created_at": "2025-03-25T14:02:31Z"
}`,
      assertions: ["✓ Status 200", "✓ Order status = confirmed", "✓ Amount matches submission"],
    },
  },
  {
    step: "5",
    label: "Database check",
    desc: "Query database via MCP to confirm record and fields",
    icon: Database,
    system: "MCP → PostgreSQL",
    color: "indigo",
    visualType: "database",
    visual: {
      query: "SELECT id, customer_id, status, amount FROM orders WHERE id = 'ORD-91204';",
      columns: ["id", "customer_id", "status", "amount"],
      rows: [["ORD-91204", "ACC-2847", "confirmed", "48000.00"]],
      assertions: ["✓ Record exists", "✓ Status = confirmed", "✓ Amount = £48,000.00"],
    },
  },
  {
    step: "6",
    label: "CRM validation",
    desc: "Check Salesforce via API or browser for corresponding record",
    icon: FileText,
    system: "Salesforce API",
    color: "violet",
    visualType: "api",
    visual: {
      method: "GET",
      endpoint: "/services/data/v59.0/sobjects/Opportunity/OPP-91204",
      status: "200 OK",
      response: `{
  "Id": "OPP-91204",
  "Name": "Acme Corp — Enterprise Licence",
  "StageName": "Closed Won",
  "Amount": 48000.00,
  "CloseDate": "2025-03-25",
  "AccountId": "ACC-2847"
}`,
      assertions: ["✓ Opportunity created", "✓ Stage = Closed Won", "✓ Amount synced correctly"],
    },
  },
  {
    step: "7",
    label: "Notification check",
    desc: "Monitor Slack via MCP for sales channel notification",
    icon: MessageSquare,
    system: "MCP → Slack",
    color: "amber",
    visualType: "slack",
    visual: {
      channel: "#sales-notifications",
      messages: [
        {
          bot: "OrderBot",
          time: "14:02",
          text: "🎉 New order confirmed: **ORD-91204** — Acme Corp, Enterprise Licence (Annual), £48,000.00",
        },
        {
          bot: "OrderBot",
          time: "14:02",
          text: "Salesforce opportunity OPP-91204 created and linked.",
        },
      ],
      assertion: "✓ Notification delivered to #sales-notifications",
    },
  },
  {
    step: "8",
    label: "Video recording",
    desc: "Capture annotated recording of the entire flow",
    icon: Video,
    system: "Screen capture",
    color: "rose",
    visualType: "video",
    visual: {
      duration: "2:14",
      annotations: [
        { time: "0:00", label: "Session start — environment setup" },
        { time: "0:18", label: "Browser login flow" },
        { time: "0:34", label: "Order form submission" },
        { time: "0:52", label: "API verification call" },
        { time: "1:08", label: "Database record check" },
        { time: "1:24", label: "CRM validation" },
        { time: "1:42", label: "Slack notification confirmed" },
        { time: "2:00", label: "All assertions passed" },
      ],
    },
  },
  {
    step: "9",
    label: "Results report",
    desc: "Pass/fail assertions, screenshots, and video evidence",
    icon: BarChart3,
    system: "Report",
    color: "emerald",
    visualType: "results",
    visual: {
      total: 9,
      passed: 9,
      failed: 0,
      duration: "2m 14s",
      systems: ["Web UI", "REST API", "PostgreSQL", "Salesforce", "Slack"],
      artefacts: ["Screen recording (annotated)", "12 screenshots", "API response logs", "Database query results"],
    },
  },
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

// ---------------------------------------------------------------------------
// Visual panel renderers for each step type
// ---------------------------------------------------------------------------

function TerminalVisual({ visual }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#0d1117] overflow-hidden">
      <div className="flex items-center gap-2 border-b border-white/8 bg-white/[0.03] px-4 py-2.5">
        <div className="flex gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-red-400/60" />
          <div className="h-2.5 w-2.5 rounded-full bg-amber-400/60" />
          <div className="h-2.5 w-2.5 rounded-full bg-emerald-400/60" />
        </div>
        <span className="ml-2 text-[11px] font-mono text-slate-500">{visual.title}</span>
      </div>
      <div className="p-4 font-mono text-[12px] leading-6 space-y-0.5">
        {visual.lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15, duration: 0.3 }}
            className={
              line.type === "cmd"
                ? "text-cyan-300"
                : line.type === "success"
                ? "text-emerald-400"
                : "text-slate-400"
            }
          >
            {line.text}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function BrowserVisual({ visual }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#0d1117] overflow-hidden">
      <div className="flex items-center gap-3 border-b border-white/8 bg-white/[0.03] px-4 py-2.5">
        <div className="flex gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-red-400/60" />
          <div className="h-2.5 w-2.5 rounded-full bg-amber-400/60" />
          <div className="h-2.5 w-2.5 rounded-full bg-emerald-400/60" />
        </div>
        <div className="flex-1 rounded-md bg-slate-800/80 px-3 py-1 text-[11px] font-mono text-slate-400 truncate">
          {visual.url}
        </div>
      </div>
      <div className="p-4 space-y-3">
        {visual.content.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.12, duration: 0.3 }}
          >
            {item.type === "field" && (
              <div className="flex items-center gap-3">
                <span className="text-[11px] text-slate-500 w-20 shrink-0">{item.label}</span>
                <div className="flex-1 rounded-lg border border-white/10 bg-slate-800/50 px-3 py-1.5 text-[12px] font-mono text-slate-300">
                  {item.value}
                </div>
              </div>
            )}
            {item.type === "action" && (
              <div className="text-[12px] font-medium text-cyan-300 bg-cyan-400/5 rounded-lg px-3 py-2 border border-cyan-400/15">
                {item.text}
              </div>
            )}
            {item.type === "assertion" && (
              <div className="text-[12px] font-mono text-emerald-400">{item.text}</div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ApiVisual({ visual }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#0d1117] overflow-hidden">
      <div className="flex items-center gap-3 border-b border-white/8 bg-white/[0.03] px-4 py-2.5">
        <span className="rounded bg-blue-400/15 px-2 py-0.5 text-[10px] font-bold text-blue-300">
          {visual.method}
        </span>
        <span className="text-[11px] font-mono text-slate-400 truncate">{visual.endpoint}</span>
        <span className="ml-auto rounded bg-emerald-400/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
          {visual.status}
        </span>
      </div>
      <motion.div
        className="p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        <pre className="text-[11px] font-mono leading-5 text-slate-400 overflow-x-auto">
          {visual.response}
        </pre>
      </motion.div>
      <div className="border-t border-white/8 px-4 py-3 space-y-1">
        {visual.assertions.map((a, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.1, duration: 0.25 }}
            className="text-[11px] font-mono text-emerald-400"
          >
            {a}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function DatabaseVisual({ visual }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#0d1117] overflow-hidden">
      <div className="border-b border-white/8 bg-white/[0.03] px-4 py-2.5 flex items-center gap-2">
        <Database className="h-3.5 w-3.5 text-indigo-400" />
        <span className="text-[11px] font-mono text-slate-500">PostgreSQL query</span>
      </div>
      <motion.div
        className="px-4 py-3 border-b border-white/8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.3 }}
      >
        <pre className="text-[11px] font-mono text-cyan-300/80 whitespace-pre-wrap">{visual.query}</pre>
      </motion.div>
      <motion.div
        className="p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-[11px] font-mono">
            <thead>
              <tr className="border-b border-white/10">
                {visual.columns.map((col) => (
                  <th key={col} className="pb-2 pr-4 text-left font-semibold text-slate-400">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visual.rows.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci} className="py-2 pr-4 text-slate-300">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-3 text-[10px] text-slate-500">1 row returned</div>
      </motion.div>
      <div className="border-t border-white/8 px-4 py-3 space-y-1">
        {visual.assertions.map((a, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.1, duration: 0.25 }}
            className="text-[11px] font-mono text-emerald-400"
          >
            {a}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function SlackVisual({ visual }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#0d1117] overflow-hidden">
      <div className="border-b border-white/8 bg-white/[0.03] px-4 py-2.5 flex items-center gap-2">
        <MessageSquare className="h-3.5 w-3.5 text-amber-400" />
        <span className="text-[11px] font-semibold text-slate-400">{visual.channel}</span>
      </div>
      <div className="p-4 space-y-4">
        {visual.messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.25, duration: 0.35 }}
            className="flex gap-3"
          >
            <div className="h-8 w-8 shrink-0 rounded-lg bg-gradient-to-br from-amber-400/20 to-orange-400/10 flex items-center justify-center">
              <span className="text-[10px] font-bold text-amber-300">OB</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[12px] font-semibold text-white">{msg.bot}</span>
                <span className="text-[10px] text-slate-500">{msg.time}</span>
              </div>
              <div className="mt-0.5 text-[12px] leading-relaxed text-slate-300">{msg.text}</div>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="border-t border-white/8 px-4 py-3">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.3 }}
          className="text-[11px] font-mono text-emerald-400"
        >
          {visual.assertion}
        </motion.div>
      </div>
    </div>
  );
}

function VideoVisual({ visual }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#0d1117] overflow-hidden">
      <div className="border-b border-white/8 bg-white/[0.03] px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Video className="h-3.5 w-3.5 text-rose-400" />
          <span className="text-[11px] font-semibold text-slate-400">Session recording</span>
        </div>
        <span className="text-[11px] font-mono text-slate-500">{visual.duration}</span>
      </div>
      <div className="p-4">
        {/* Mock video player */}
        <div className="relative rounded-lg bg-slate-800/50 border border-white/5 aspect-video flex items-center justify-center mb-4">
          <div className="absolute inset-0 bg-gradient-to-br from-rose-500/5 to-violet-500/5 rounded-lg" />
          <motion.div
            className="flex items-center gap-3"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center">
              <Play className="h-5 w-5 text-white/60 ml-0.5" />
            </div>
            <div className="text-[11px] text-slate-400">Annotated recording — {visual.duration}</div>
          </motion.div>
          {/* Progress bar */}
          <div className="absolute bottom-3 left-3 right-3">
            <div className="h-1 rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-rose-400/60"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 8, ease: "linear" }}
              />
            </div>
          </div>
        </div>
        {/* Annotations timeline */}
        <div className="text-[11px] font-semibold text-slate-400 mb-2">Annotations</div>
        <div className="space-y-1.5">
          {visual.annotations.map((ann, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08, duration: 0.25 }}
              className="flex items-center gap-3 text-[11px]"
            >
              <span className="font-mono text-rose-300/70 w-10 shrink-0">{ann.time}</span>
              <div className="h-1.5 w-1.5 rounded-full bg-rose-400/40 shrink-0" />
              <span className="text-slate-400">{ann.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ResultsVisual({ visual }) {
  const percentage = Math.round((visual.passed / visual.total) * 100);
  return (
    <div className="rounded-xl border border-white/10 bg-[#0d1117] overflow-hidden">
      <div className="border-b border-white/8 bg-white/[0.03] px-4 py-2.5 flex items-center gap-2">
        <BarChart3 className="h-3.5 w-3.5 text-emerald-400" />
        <span className="text-[11px] font-semibold text-slate-400">Test results summary</span>
      </div>
      <div className="p-4 space-y-5">
        {/* Pass rate ring */}
        <motion.div
          className="flex items-center gap-6"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.4 }}
        >
          <div className="relative h-20 w-20 shrink-0">
            <svg viewBox="0 0 36 36" className="h-20 w-20 -rotate-90">
              <circle cx="18" cy="18" r="15.91" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="3" />
              <motion.circle
                cx="18" cy="18" r="15.91" fill="none" stroke="#34d399" strokeWidth="3"
                strokeDasharray="100"
                initial={{ strokeDashoffset: 100 }}
                animate={{ strokeDashoffset: 100 - percentage }}
                transition={{ delay: 0.3, duration: 1.2, ease: "easeOut" }}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-lg font-bold text-emerald-400">{percentage}%</span>
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[12px]">
              <div className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-white font-medium">{visual.passed} passed</span>
            </div>
            <div className="flex items-center gap-2 text-[12px]">
              <div className="h-2 w-2 rounded-full bg-red-400/50" />
              <span className="text-slate-400">{visual.failed} failed</span>
            </div>
            <div className="text-[11px] text-slate-500 mt-1">Duration: {visual.duration}</div>
          </div>
        </motion.div>

        {/* Systems tested */}
        <div>
          <div className="text-[11px] font-semibold text-slate-400 mb-2">Systems tested</div>
          <div className="flex flex-wrap gap-1.5">
            {visual.systems.map((sys, i) => (
              <motion.span
                key={sys}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.08, duration: 0.25 }}
                className="rounded-full bg-white/8 border border-white/10 px-2.5 py-1 text-[10px] text-slate-300"
              >
                {sys}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Artefacts */}
        <div>
          <div className="text-[11px] font-semibold text-slate-400 mb-2">Artefacts generated</div>
          <div className="space-y-1.5">
            {visual.artefacts.map((art, i) => (
              <motion.div
                key={art}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + i * 0.08, duration: 0.25 }}
                className="flex items-center gap-2 text-[11px] text-slate-400"
              >
                <CheckCircle2 className="h-3 w-3 text-emerald-400/60 shrink-0" />
                {art}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StepVisualPanel({ step }) {
  if (!step) return null;
  const renderers = {
    terminal: TerminalVisual,
    browser: BrowserVisual,
    api: ApiVisual,
    database: DatabaseVisual,
    slack: SlackVisual,
    video: VideoVisual,
    results: ResultsVisual,
  };
  const Renderer = renderers[step.visualType];
  if (!Renderer) return null;
  return <Renderer visual={step.visual} />;
}

// ---------------------------------------------------------------------------
// Color map helper
// ---------------------------------------------------------------------------

const colorMap = {
  emerald: { border: "border-emerald-400/30", bg: "bg-emerald-400/10", text: "text-emerald-300", dot: "bg-emerald-400" },
  sky: { border: "border-sky-400/30", bg: "bg-sky-400/10", text: "text-sky-300", dot: "bg-sky-400" },
  cyan: { border: "border-cyan-400/30", bg: "bg-cyan-400/10", text: "text-cyan-300", dot: "bg-cyan-400" },
  blue: { border: "border-blue-400/30", bg: "bg-blue-400/10", text: "text-blue-300", dot: "bg-blue-400" },
  indigo: { border: "border-indigo-400/30", bg: "bg-indigo-400/10", text: "text-indigo-300", dot: "bg-indigo-400" },
  violet: { border: "border-violet-400/30", bg: "bg-violet-400/10", text: "text-violet-300", dot: "bg-violet-400" },
  amber: { border: "border-amber-400/30", bg: "bg-amber-400/10", text: "text-amber-300", dot: "bg-amber-400" },
  rose: { border: "border-rose-400/30", bg: "bg-rose-400/10", text: "text-rose-300", dot: "bg-rose-400" },
};

// ---------------------------------------------------------------------------
// E2E Flow Visualization (redesigned)
// ---------------------------------------------------------------------------

function E2EFlowVisualization() {
  const [activeStep, setActiveStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const intervalRef = useRef(null);

  const runAnimation = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveStep(0);
    let step = 0;
    intervalRef.current = setInterval(() => {
      step += 1;
      if (step >= e2eFlowSteps.length) {
        clearInterval(intervalRef.current);
        setTimeout(() => {
          setIsAnimating(false);
        }, 2000);
        return;
      }
      setActiveStep(step);
    }, 1800);
  }, [isAnimating]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const currentStep = e2eFlowSteps[activeStep] ?? null;

  return (
    <div className="mt-8 rounded-2xl border border-white/10 bg-slate-950/60 overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/8 p-4 sm:p-5">
        <div>
          <div className="text-sm font-medium text-white">Multi-system E2E test flow</div>
          <div className="mt-1 text-xs text-slate-400">
            A single Devin session — click any step or run the full simulation
          </div>
        </div>
        <button
          onClick={runAnimation}
          disabled={isAnimating}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition shrink-0 ${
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
          {isAnimating ? "Running…" : "Simulate flow"}
        </button>
      </div>

      {/* Progress bar */}
      <div className="h-1 bg-white/5">
        <motion.div
          className="h-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400"
          initial={{ width: "0%" }}
          animate={{ width: `${((activeStep + 1) / e2eFlowSteps.length) * 100}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>

      <div className="grid lg:grid-cols-[320px_1fr]">
        {/* Timeline - left panel */}
        <div className="border-b lg:border-b-0 lg:border-r border-white/8 overflow-y-auto max-h-[600px]">
          {e2eFlowSteps.map((item, i) => {
            const Icon = item.icon;
            const colors = colorMap[item.color] ?? colorMap.cyan;
            const isActive = activeStep === i;
            const isPast = activeStep > i;

            return (
              <button
                key={item.step}
                onClick={() => { if (!isAnimating) setActiveStep(i); }}
                className={`w-full text-left flex items-center gap-3 px-4 py-3 border-b border-white/5 transition-all duration-300 ${
                  isActive
                    ? "bg-white/[0.06]"
                    : isPast
                    ? "bg-white/[0.02]"
                    : "hover:bg-white/[0.03]"
                }`}
              >
                {/* Step indicator */}
                <div className="relative shrink-0">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-300 ${
                      isActive
                        ? `${colors.bg} ${colors.border} border`
                        : isPast
                        ? "bg-emerald-400/10 border border-emerald-400/20"
                        : "bg-white/5 border border-white/8"
                    }`}
                  >
                    {isPast ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Icon
                        className={`h-4 w-4 transition-colors duration-300 ${
                          isActive ? colors.text : "text-slate-500"
                        }`}
                      />
                    )}
                  </div>
                  {isActive && (
                    <motion.div
                      className={`absolute -inset-1 rounded-xl ${colors.bg} opacity-40`}
                      animate={{ opacity: [0.2, 0.5, 0.2] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  )}
                </div>

                {/* Step text */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[12px] font-medium transition-colors duration-300 ${
                        isActive ? "text-white" : isPast ? "text-slate-300" : "text-slate-400"
                      }`}
                    >
                      {item.label}
                    </span>
                    <span
                      className={`text-[9px] rounded px-1.5 py-0.5 font-semibold uppercase tracking-wider ${
                        isActive ? `${colors.bg} ${colors.text}` : "bg-white/5 text-slate-500"
                      }`}
                    >
                      {item.system}
                    </span>
                  </div>
                  <div className="mt-0.5 text-[11px] leading-snug text-slate-500 truncate">
                    {item.desc}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Visual panel - right */}
        <div className="p-4 sm:p-5 min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              {currentStep && (
                <>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Step {currentStep.step} of {e2eFlowSteps.length}
                    </span>
                    <span className="text-[10px] text-slate-600">•</span>
                    <span className={`text-[10px] font-semibold uppercase tracking-wider ${colorMap[currentStep.color]?.text ?? "text-cyan-300"}`}>
                      {currentStep.system}
                    </span>
                  </div>
                  <StepVisualPanel step={currentStep} />
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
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
