import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Eye,
  GitPullRequest,
  LineChart,
  Play,
  Radio,
  RefreshCw,
  Server,
  Shield,
  ShieldCheck,
  Terminal,
  X,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const pipelineNodes = [
  {
    id: "observability",
    title: "Observability Tools",
    subtitle: "Signals, traces, logs, anomalies",
    phaseLabel: "Signal Detection",
    icon: Activity,
    color: "from-emerald-500/25 to-emerald-400/5",
    glowColor: "bg-emerald-400/8",
    activeGlow: "shadow-emerald-500/30",
    governance: false,
    detail: {
      what: "Signals are generated across services, infrastructure, and applications through logs, traces, and metrics. Anomalies and thresholds are detected continuously.",
      cognition:
        "Cognition does not replace observability. It consumes structured signals as triggers for downstream reasoning and action.",
      matters: [
        { label: "Speed", text: "Incidents surface faster through existing tooling" },
        { label: "Cost", text: "No disruption to existing observability investment" },
        { label: "Risk", text: "Ensures Devin is only activated on real, qualified events" },
      ],
    },
  },
  {
    id: "servicenow",
    title: "ServiceNow",
    subtitle: "Correlation, prioritisation, incident workflow",
    phaseLabel: "Incident Orchestration",
    icon: ClipboardCheck,
    color: "from-cyan-500/25 to-cyan-400/5",
    glowColor: "bg-cyan-400/8",
    activeGlow: "shadow-cyan-500/30",
    governance: true,
    governanceLabel: "Policy gate",
    detail: {
      what: "Event correlation and incident workflows determine priority, impact, owning service, and whether the incident class qualifies for autonomous action.",
      cognition:
        "Cognition integrates at the workflow layer. Only incidents matching qualification policies are forwarded to Devin — maintaining ServiceNow as the system of record.",
      matters: [
        { label: "Speed", text: "Qualified incidents reach Devin in seconds, not hours" },
        { label: "Cost", text: "Engineers are only interrupted for work that requires human judgement" },
        { label: "Risk", text: "Policy-based qualification prevents premature automation" },
      ],
    },
  },
  {
    id: "trigger",
    title: "Devin Trigger Layer",
    subtitle: "Policy-based invocation",
    phaseLabel: "Autonomous Execution",
    icon: Zap,
    color: "from-sky-500/25 to-sky-400/5",
    glowColor: "bg-sky-400/8",
    activeGlow: "shadow-sky-500/30",
    governance: true,
    governanceLabel: "Policy gate",
    detail: {
      what: "A governed trigger evaluates whether Devin should act. Policies define which repo, environment, incident class, and scope are permitted.",
      cognition:
        "Devin is invoked via API or CLI with structured context from the incident ticket, including repo reference, error signature, and priority classification.",
      matters: [
        { label: "Speed", text: "Eliminates manual triage-to-assignment handoff" },
        { label: "Cost", text: "Scoped invocation avoids wasted compute on unqualified work" },
        { label: "Risk", text: "Policy boundaries prevent Devin from acting outside defined scope" },
      ],
    },
  },
  {
    id: "deepwiki",
    title: "DeepWiki",
    subtitle: "Codebase + architecture context",
    phaseLabel: null,
    icon: BookOpen,
    color: "from-blue-500/25 to-blue-400/5",
    glowColor: "bg-blue-400/8",
    activeGlow: "shadow-blue-500/30",
    governance: false,
    detail: {
      what: "Architecture, dependency graphs, business logic lineage, and data relationships are retrieved to anchor the investigation in the actual estate.",
      cognition:
        "Devin queries DeepWiki to understand blast radius, upstream and downstream dependencies, and safe-change boundaries before making any edit.",
      matters: [
        { label: "Speed", text: "Eliminates hours of manual code archaeology" },
        { label: "Cost", text: "Context retrieval replaces senior engineer investigation time" },
        { label: "Risk", text: "Changes are anchored in real architecture, not isolated file edits" },
      ],
    },
  },
  {
    id: "execution",
    title: "Devin Execution",
    subtitle: "Isolated investigation + patch + validation",
    phaseLabel: null,
    icon: Terminal,
    color: "from-indigo-500/25 to-indigo-400/5",
    glowColor: "bg-indigo-400/8",
    activeGlow: "shadow-indigo-500/30",
    governance: false,
    detail: {
      what: "The issue is reproduced, investigated, and resolved inside an isolated micro-VM environment. Code or configuration is edited, tests run, and evidence packaged.",
      cognition:
        "Devin pulls context from DeepWiki, edits code or configuration, runs tests and validations, and generates a structured PR with rationale and evidence attached.",
      matters: [
        { label: "Speed", text: "Investigation-to-PR in minutes instead of days" },
        { label: "Cost", text: "Removes manual toil from engineers for repeatable fix patterns" },
        { label: "Risk", text: "Isolated execution keeps changes deterministic and auditable" },
      ],
    },
  },
  {
    id: "prreview",
    title: "PR Review",
    subtitle: "Governance checkpoint + approval",
    phaseLabel: "Governed Change",
    icon: GitPullRequest,
    color: "from-violet-500/25 to-violet-400/5",
    glowColor: "bg-violet-400/8",
    activeGlow: "shadow-violet-500/30",
    governance: true,
    governanceLabel: "Human approval",
    detail: {
      what: "The change arrives as a pull request with rationale, evidence, impact notes, and test results. Automated review adds another quality checkpoint before human sign-off.",
      cognition:
        "Devin PR Review analyses the change for regressions, pattern violations, and migration consistency. Bank engineers retain final approval authority.",
      matters: [
        { label: "Speed", text: "Review is pre-prepared with context, reducing cycle time" },
        { label: "Cost", text: "Reduces senior engineer review burden on routine changes" },
        { label: "Risk", text: "Human approval maintained on every critical-path merge" },
      ],
    },
  },
  {
    id: "dana",
    title: "Dana",
    subtitle: "Insights, trends, optimisation loop",
    phaseLabel: "Continuous Learning",
    icon: LineChart,
    color: "from-amber-500/25 to-amber-400/5",
    glowColor: "bg-amber-400/8",
    activeGlow: "shadow-amber-500/30",
    governance: false,
    governanceLabel: "Audit trail generated",
    detail: {
      what: "Incident classes, fix success rates, recurrence patterns, review load, and elapsed time are analysed to identify where autonomy should expand or contract.",
      cognition:
        "Dana provides engineering operations insight that lets the bank tune policies, expand automation scope for high-confidence patterns, and report delivery quality improvements.",
      matters: [
        { label: "Speed", text: "Identifies bottlenecks and where automation saves the most time" },
        { label: "Cost", text: "Quantifies return on autonomous execution investment" },
        { label: "Risk", text: "Tracks recurrence and failure rates to inform governance decisions" },
      ],
    },
  },
];

const triggerClasses = [
  { label: "Recurring Sev2 and Sev3 incidents", fit: "high" },
  { label: "Known error pattern remediation", fit: "high" },
  { label: "Config drift detection and correction", fit: "high" },
  { label: "Dependency version and vulnerability fixes", fit: "high" },
  { label: "Failed deployment rollback analysis", fit: "medium" },
  { label: "Test failure root-cause investigation", fit: "medium" },
  { label: "Documentation gap identification", fit: "medium" },
  { label: "Complex multi-service incident triage", fit: "advisory" },
];

const fitColors = {
  high: "bg-emerald-400/15 text-emerald-200 border-emerald-400/25",
  medium: "bg-amber-400/15 text-amber-200 border-amber-400/25",
  advisory: "bg-slate-400/15 text-slate-300 border-slate-400/25",
};

const fitLabels = {
  high: "High automation fit",
  medium: "Medium",
  advisory: "Advisory only",
};

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function PipelineNode({
  node,
  index,
  isActive,
  isSimulating,
  simulationStep,
  isGovernanceOn,
  onSelect,
  isSelected,
}) {
  const Icon = node.icon;
  const lit =
    isSimulating && simulationStep >= index;
  const dimmed =
    isGovernanceOn && !node.governance && node.id !== "dana";
  const governanceHighlight = isGovernanceOn && node.governance;

  return (
    <motion.button
      onClick={() => onSelect(node.id)}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.07, duration: 0.45 }}
      className={`
        group relative flex flex-col items-center gap-3 rounded-2xl border p-4 text-center
        transition-all duration-300 cursor-pointer
        min-w-[130px] w-full
        ${isSelected ? "border-cyan-400/50 bg-white/10 shadow-lg " + node.activeGlow : "border-white/10 bg-white/[0.04] hover:border-white/20 hover:bg-white/[0.06]"}
        ${lit ? "!border-cyan-400/60 !bg-cyan-400/10" : ""}
        ${dimmed ? "opacity-40" : ""}
        ${governanceHighlight ? "ring-1 ring-cyan-400/40" : ""}
      `}
    >
      {/* Governance badge */}
      {isGovernanceOn && node.governance && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute -top-3 left-1/2 -translate-x-1/2 z-10"
        >
          <Badge className="whitespace-nowrap rounded-full border border-cyan-400/30 bg-cyan-950 px-2 py-0.5 text-[10px] text-cyan-200">
            <Shield className="mr-1 h-3 w-3 inline" />
            {node.governanceLabel}
          </Badge>
        </motion.div>
      )}
      {isGovernanceOn && node.id === "dana" && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute -top-3 left-1/2 -translate-x-1/2 z-10"
        >
          <Badge className="whitespace-nowrap rounded-full border border-amber-400/30 bg-slate-950 px-2 py-0.5 text-[10px] text-amber-200">
            <Eye className="mr-1 h-3 w-3 inline" />
            {node.governanceLabel}
          </Badge>
        </motion.div>
      )}

      {/* Simulation pulse */}
      {lit && (
        <motion.div
          className="absolute inset-0 rounded-2xl bg-cyan-400/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.5, 0] }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
      )}

      <div
        className={`flex h-11 w-11 items-center justify-center rounded-xl ${node.glowColor} transition-colors duration-300 ${
          lit ? "!bg-cyan-400/20" : ""
        }`}
      >
        <Icon className={`h-5 w-5 ${lit ? "text-cyan-200" : "text-slate-300"} transition-colors`} />
      </div>
      <div>
        <div className="text-sm font-medium text-white leading-tight">{node.title}</div>
        <div className="mt-1 text-[11px] leading-snug text-slate-400">{node.subtitle}</div>
      </div>

      {/* Expand indicator */}
      <ChevronDown
        className={`h-3.5 w-3.5 text-slate-500 transition-transform duration-200 ${
          isSelected ? "rotate-180 text-cyan-300" : ""
        }`}
      />
    </motion.button>
  );
}

function NodeDetail({ node, onClose }) {
  if (!node) return null;
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="overflow-hidden"
    >
      <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/80 backdrop-blur-sm p-6">
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${node.glowColor}`}>
              <node.icon className="h-5 w-5 text-slate-200" />
            </div>
            <div>
              <div className="text-base font-medium text-white">{node.title}</div>
              <div className="text-xs text-slate-400">{node.subtitle}</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg border border-white/10 p-1.5 text-slate-400 hover:bg-white/10 hover:text-white transition"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {/* What happens here */}
          <div className="rounded-xl border border-white/8 bg-white/[0.03] p-4">
            <div className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              What happens here
            </div>
            <p className="text-sm leading-7 text-slate-300">{node.detail.what}</p>
          </div>

          {/* What Cognition does */}
          <div className="rounded-xl border border-cyan-400/15 bg-cyan-400/[0.04] p-4">
            <div className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">
              What Cognition does
            </div>
            <p className="text-sm leading-7 text-slate-200">{node.detail.cognition}</p>
          </div>

          {/* Why it matters */}
          <div className="rounded-xl border border-white/8 bg-white/[0.03] p-4">
            <div className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Why it matters
            </div>
            <div className="space-y-2.5">
              {node.detail.matters.map((m) => (
                <div key={m.label} className="flex gap-2.5">
                  <Badge
                    className={`mt-0.5 shrink-0 rounded px-1.5 py-0 text-[10px] font-medium ${
                      m.label === "Speed"
                        ? "bg-emerald-400/15 text-emerald-200"
                        : m.label === "Cost"
                        ? "bg-amber-400/15 text-amber-200"
                        : "bg-sky-400/15 text-sky-200"
                    }`}
                  >
                    {m.label}
                  </Badge>
                  <span className="text-sm leading-relaxed text-slate-300">{m.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Mobile detail modal
function MobileDetailModal({ node, onClose }) {
  if (!node) return null;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm p-4 lg:hidden"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 28, stiffness: 300 }}
        className="w-full max-h-[85vh] overflow-y-auto rounded-t-3xl border border-white/10 bg-slate-950 p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/20" />
        <div className="flex items-center gap-3 mb-5">
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${node.glowColor}`}>
            <node.icon className="h-5 w-5 text-slate-200" />
          </div>
          <div>
            <div className="text-base font-medium text-white">{node.title}</div>
            <div className="text-xs text-slate-400">{node.subtitle}</div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-white/8 bg-white/[0.03] p-4">
            <div className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">What happens here</div>
            <p className="text-sm leading-7 text-slate-300">{node.detail.what}</p>
          </div>
          <div className="rounded-xl border border-cyan-400/15 bg-cyan-400/[0.04] p-4">
            <div className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">What Cognition does</div>
            <p className="text-sm leading-7 text-slate-200">{node.detail.cognition}</p>
          </div>
          <div className="rounded-xl border border-white/8 bg-white/[0.03] p-4">
            <div className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Why it matters</div>
            <div className="space-y-2.5">
              {node.detail.matters.map((m) => (
                <div key={m.label} className="flex gap-2.5">
                  <Badge
                    className={`mt-0.5 shrink-0 rounded px-1.5 py-0 text-[10px] font-medium ${
                      m.label === "Speed" ? "bg-emerald-400/15 text-emerald-200" : m.label === "Cost" ? "bg-amber-400/15 text-amber-200" : "bg-sky-400/15 text-sky-200"
                    }`}
                  >
                    {m.label}
                  </Badge>
                  <span className="text-sm leading-relaxed text-slate-300">{m.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Connector line (desktop) — animated SVG between nodes
// ---------------------------------------------------------------------------

function FlowConnectors({ nodeCount, isSimulating, simulationStep }) {
  return (
    <div className="hidden lg:flex items-center absolute inset-0 pointer-events-none z-0">
      {Array.from({ length: nodeCount - 1 }).map((_, i) => {
        const left = `calc(${((i + 1) / nodeCount) * 100}% - ${((i + 1) / nodeCount) * 8}px)`;
        return (
          <div
            key={i}
            className="absolute top-1/2 -translate-y-1/2 h-[2px] w-[calc(100%/7-16px)]"
            style={{
              left: `calc(${(i / nodeCount) * 100}% + ${100 / nodeCount / 2}% + 8px)`,
              width: `calc(${100 / nodeCount}% - 24px)`,
            }}
          >
            <div className="h-full w-full rounded-full bg-white/8" />
            {isSimulating && simulationStep > i && (
              <motion.div
                className="absolute inset-0 rounded-full bg-cyan-400/40"
                initial={{ scaleX: 0, originX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Dana loop-back arc (desktop)
// ---------------------------------------------------------------------------

function DanaLoopArc({ isSimulating, simulationStep, nodeCount }) {
  const show = !isSimulating || simulationStep >= nodeCount;
  return (
    <div className="hidden lg:block absolute -bottom-10 left-[7%] right-[7%] h-10 pointer-events-none">
      <svg
        viewBox="0 0 800 40"
        fill="none"
        className="w-full h-full"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M760 0 C760 35, 40 35, 40 0"
          stroke={show ? "rgba(251,191,36,0.25)" : "rgba(255,255,255,0.06)"}
          strokeWidth="2"
          strokeDasharray="6 4"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: show ? 1 : 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
        {show && (
          <motion.circle
            r="3"
            fill="rgba(251,191,36,0.6)"
            initial={{ offsetDistance: "0%" }}
            animate={{ offsetDistance: "100%" }}
          >
            <animateMotion
              dur="3s"
              repeatCount="indefinite"
              path="M760 0 C760 35, 40 35, 40 0"
            />
          </motion.circle>
        )}
      </svg>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[10px] tracking-wider uppercase text-amber-300/60 font-medium"
        >
          Continuous improvement loop
        </motion.div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Phase labels (desktop)
// ---------------------------------------------------------------------------

function PhaseLabels() {
  const phases = [
    { label: "Signal Detection", col: "1" },
    { label: "Incident Orchestration", col: "2 / 4" },
    { label: "Autonomous Execution", col: "4 / 6" },
    { label: "Governed Change", col: "6" },
    { label: "Continuous Learning", col: "7" },
  ];
  return (
    <div className="hidden lg:grid grid-cols-7 gap-3 mb-3">
      {phases.map((p) => (
        <div
          key={p.label}
          className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 text-center"
          style={{ gridColumn: p.col }}
        >
          {p.label}
        </div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Vertical progress indicator (mobile)
// ---------------------------------------------------------------------------

function MobileProgressBar({ nodeCount, simulationStep, isSimulating }) {
  return (
    <div className="lg:hidden absolute left-6 top-0 bottom-0 w-[2px] bg-white/8">
      {isSimulating && (
        <motion.div
          className="absolute top-0 left-0 w-full bg-cyan-400/50 origin-top"
          initial={{ scaleY: 0 }}
          animate={{
            scaleY: Math.min((simulationStep + 1) / nodeCount, 1),
          }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{ height: "100%" }}
        />
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------

export default function IncidentPipeline() {
  const [selectedNode, setSelectedNode] = useState(null);
  const [showTriggerClasses, setShowTriggerClasses] = useState(false);
  const [governanceOn, setGovernanceOn] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationStep, setSimulationStep] = useState(-1);
  const intervalRef = useRef(null);

  const selectedNodeData = pipelineNodes.find((n) => n.id === selectedNode) ?? null;

  const handleSelect = useCallback(
    (id) => {
      setSelectedNode((prev) => (prev === id ? null : id));
    },
    []
  );

  const startSimulation = useCallback(() => {
    if (isSimulating) return;
    setSelectedNode(null);
    setIsSimulating(true);
    setSimulationStep(-1);
    let step = -1;
    intervalRef.current = setInterval(() => {
      step += 1;
      if (step > pipelineNodes.length) {
        clearInterval(intervalRef.current);
        // Keep lit for a moment then reset
        setTimeout(() => {
          setIsSimulating(false);
          setSimulationStep(-1);
        }, 2000);
        return;
      }
      setSimulationStep(step);
    }, 700);
  }, [isSimulating]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={startSimulation}
          disabled={isSimulating}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
            isSimulating
              ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-200 cursor-wait"
              : "border-white/15 bg-white/5 text-white hover:border-cyan-400/40 hover:bg-cyan-400/10"
          }`}
        >
          {isSimulating ? (
            <>
              <RefreshCw className="h-4 w-4 animate-spin" />
              Simulating…
            </>
          ) : (
            <>
              <Play className="h-4 w-4" />
              Simulate incident
            </>
          )}
        </button>

        <button
          onClick={() => setGovernanceOn((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${
            governanceOn
              ? "border-cyan-400/50 bg-cyan-400/10 text-white"
              : "border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:text-white"
          }`}
        >
          <ShieldCheck className="h-4 w-4" />
          {governanceOn ? "Governance overlay on" : "Show governance controls"}
        </button>

        <button
          onClick={() => setShowTriggerClasses((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${
            showTriggerClasses
              ? "border-cyan-400/50 bg-cyan-400/10 text-white"
              : "border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:text-white"
          }`}
        >
          <AlertTriangle className="h-4 w-4" />
          {showTriggerClasses ? "Hide trigger classes" : "View qualifying incident types"}
        </button>
      </div>

      {/* Pipeline diagram */}
      <div className="relative pb-12">
        {/* Phase labels — desktop */}
        <PhaseLabels />

        {/* Desktop: horizontal grid */}
        <div className="hidden lg:grid lg:grid-cols-7 gap-3 relative">
          <FlowConnectors
            nodeCount={pipelineNodes.length}
            isSimulating={isSimulating}
            simulationStep={simulationStep}
          />
          {pipelineNodes.map((node, i) => (
            <PipelineNode
              key={node.id}
              node={node}
              index={i}
              isActive={false}
              isSimulating={isSimulating}
              simulationStep={simulationStep}
              isGovernanceOn={governanceOn}
              onSelect={handleSelect}
              isSelected={selectedNode === node.id}
            />
          ))}
        </div>

        {/* Mobile: vertical stack */}
        <div className="lg:hidden relative pl-10 space-y-3">
          <MobileProgressBar
            nodeCount={pipelineNodes.length}
            simulationStep={simulationStep}
            isSimulating={isSimulating}
          />
          {pipelineNodes.map((node, i) => (
            <PipelineNode
              key={node.id}
              node={node}
              index={i}
              isActive={false}
              isSimulating={isSimulating}
              simulationStep={simulationStep}
              isGovernanceOn={governanceOn}
              onSelect={handleSelect}
              isSelected={selectedNode === node.id}
            />
          ))}
        </div>

        {/* Dana loop-back arc */}
        <DanaLoopArc
          isSimulating={isSimulating}
          simulationStep={simulationStep}
          nodeCount={pipelineNodes.length}
        />
      </div>

      {/* Signal flow legend */}
      <div className="flex items-center gap-3 text-[11px] text-slate-500">
        <div className="flex items-center gap-1.5">
          <div className="h-[2px] w-5 rounded-full bg-white/15" />
          <span>Signal flow</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-[2px] w-5 rounded-full bg-cyan-400/40" />
          <span>Active signal</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-[2px] w-5 rounded-full bg-amber-400/30" style={{ borderStyle: "dashed" }} />
          <span>Feedback loop</span>
        </div>
      </div>

      {/* Desktop detail panel */}
      <div className="hidden lg:block">
        <AnimatePresence mode="wait">
          {selectedNodeData && (
            <NodeDetail
              key={selectedNodeData.id}
              node={selectedNodeData}
              onClose={() => setSelectedNode(null)}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Mobile detail modal */}
      <AnimatePresence>
        {selectedNodeData && (
          <MobileDetailModal
            key={selectedNodeData.id + "-mobile"}
            node={selectedNodeData}
            onClose={() => setSelectedNode(null)}
          />
        )}
      </AnimatePresence>

      {/* Trigger Classes Expansion */}
      <AnimatePresence>
        {showTriggerClasses && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Qualifying incident types
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {triggerClasses.map((tc) => (
                  <div
                    key={tc.label}
                    className="flex items-center justify-between rounded-xl border border-white/8 bg-slate-950/40 px-4 py-3"
                  >
                    <span className="text-sm text-slate-200">{tc.label}</span>
                    <Badge
                      className={`ml-3 shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium ${fitColors[tc.fit]}`}
                    >
                      {fitLabels[tc.fit]}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
