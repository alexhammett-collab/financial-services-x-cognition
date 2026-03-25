import React, { useCallback, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  CircleDashed,
  CloudCog,
  FileCode2,
  GitPullRequest,
  LayoutDashboard,
  MonitorSmartphone,
  Radar,
  SearchCode,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  TimerReset,
  Wallet,
  Workflow,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import IncidentPipeline from "@/components/IncidentPipeline";
import TestingCapabilities from "@/components/TestingCapabilities";

const sectionFade = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const surfaces = [
  {
    name: "Windsurf",
    title: "Agentic IDE for modernisation squads",
    icon: MonitorSmartphone,
    value: "Use when bank engineers need guided change inside the flow of work.",
    detail:
      "Best for understanding large codebases, shaping migration plans, tracing logic across services, and executing tightly governed engineering work with a human in the loop.",
    leverage: "Speed with control",
  },
  {
    name: "Devin",
    title: "Autonomous background engineer for scoped execution",
    icon: Workflow,
    value: "Use when tasks should run asynchronously across the SDLC.",
    detail:
      "Best for remediation, dependency updates, test generation, documentation, refactors, and repeatable engineering work that can move from plan to PR with approvals in place.",
    leverage: "Cost and speed",
  },
  {
    name: "Dana",
    title: "Analytics and investigation agent for engineering operations",
    icon: LayoutDashboard,
    value: "Use when platform and engineering teams need answers from delivery, quality, and operational data.",
    detail:
      "Best for incident pattern analysis, release quality trends, defect hot spots, test coverage gaps, and engineering performance reporting across the programme.",
    leverage: "Lower risk through insight",
  },
  {
    name: "Devin CLI",
    title: "Automation surface for pipelines and internal tooling",
    icon: TerminalSquare,
    value: "Use when the bank wants Devin invoked from existing tooling and automation.",
    detail:
      "Best for CI and CD hooks, batch remediation, scripted migrations, and trigger-based workflows from platform tooling, release orchestration, or ticket systems.",
    leverage: "Scale without friction",
  },
  {
    name: "DeepWiki",
    title: "Live code intelligence layer for complex estates",
    icon: SearchCode,
    value: "Use when teams need lineage, dependency mapping, and architectural understanding before change.",
    detail:
      "Best for discovering business logic, stack topology, data relationships, repo documentation, and safe-change impact analysis across core banking domains.",
    leverage: "Lower change risk",
  },
  {
    name: "Devin PR Review",
    title: "Quality and governance checkpoint at the point of merge",
    icon: GitPullRequest,
    value: "Use when the bank wants more consistent review quality at scale.",
    detail:
      "Best for enforcing engineering standards, identifying regressions, checking migration patterns, and raising confidence before human approval and release.",
    leverage: "Quality at scale",
  },
];

const strategyPillars = [
  {
    title: "Multi-year core platform modernisation programmes",
    body:
      "Tier 1 banks are deep into decade-long programmes to replace mainframe and legacy middleware estates with modern, API-first architectures. The constraint is rarely strategy — it is safe engineering throughput across thousands of interdependent services.",
    icon: Sparkles,
  },
  {
    title: "AI investment shifting from experimentation to delivery",
    body:
      "Banks have moved past proof-of-concept AI. The priority now is embedding AI into engineering workflows where it produces measurable throughput, quality, and cost improvements — not isolated demos.",
    icon: CloudCog,
  },
  {
    title: "Platform consolidation and private cloud migration",
    body:
      "The sector is converging on platform operating models, reducing data-centre footprint, and building stronger engineering leverage across teams, journeys, and environments — all while meeting regulatory expectations for resilience and auditability.",
    icon: Radar,
  },
];

const valueModes = [
  {
    label: "Speed",
    icon: TimerReset,
    headline: "Accelerate modernisation where delay is most expensive",
    bullets: [
      "Use Windsurf and DeepWiki to compress understanding and planning time for legacy and integration-heavy systems.",
      "Use Devin to execute scoped tasks asynchronously from backlog item to PR with approvals in place.",
      "Use Devin CLI to wire autonomous execution into delivery pipelines and platform workflows.",
    ],
  },
  {
    label: "Cost",
    icon: Wallet,
    headline: "Shift engineering effort to higher-value work",
    bullets: [
      "Use Devin for repetitive remediation, testing, documentation, and migration tasks that otherwise consume senior engineering time.",
      "Use PR Review to reduce review burden while keeping human sign-off on critical changes.",
      "Use Dana to identify bottlenecks, quality leakage, and where autonomy is producing the highest return.",
    ],
  },
  {
    label: "Risk",
    icon: ShieldCheck,
    headline: "Increase change confidence before expanding autonomy",
    bullets: [
      "Start with understanding and advisory surfaces before moving to execution surfaces.",
      "Anchor every task in code intelligence, explicit approvals, and auditable outputs.",
      "Scale from non-production or representative repositories toward production-critical pathways once controls are proven.",
    ],
  },
];

const useCases = [
  "Core banking code and integration modernisation",
  "ABAP and CDS view documentation, lineage, and translation planning",
  "Defect remediation and backlog burn-down",
  "Test generation and coverage uplift",
  "Production incident investigation and repeatable fix delivery",
  "Repository documentation and architectural understanding",
];

function SectionHeader({ eyebrow, title, copy }) {
  return (
    <div className="max-w-3xl">
      <div className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
        {eyebrow}
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">{copy}</p>
    </div>
  );
}

export default function CognitionBankingMicrosite() {
  const [activeMode, setActiveMode] = useState("Speed");
  const currentMode = useMemo(
    () => valueModes.find((item) => item.label === activeMode) ?? valueModes[0],
    [activeMode]
  );

  const scrollTo = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 scroll-smooth">
      <div className="fixed inset-0 overflow-hidden pointer-events-none select-none z-0">
        <div className="absolute -top-24 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute right-0 top-96 h-[24rem] w-[24rem] rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute left-0 top-[70rem] h-[22rem] w-[22rem] rounded-full bg-indigo-500/10 blur-3xl" />
      </div>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
          <div className="min-w-0">
            <div className="text-[10px] uppercase tracking-[0.24em] text-slate-400 sm:text-xs">Cognition for Financial Services</div>
            <div className="hidden text-sm font-medium text-white sm:block">AI engineering infrastructure for core banking modernisation</div>
          </div>
          <div className="hidden items-center gap-2 md:flex">
            {[
              { label: 'Why now', id: 'strategy' },
              { label: 'Surfaces', id: 'surfaces' },
              { label: 'Control plane', id: 'demo-flow' },
              { label: 'Testing', id: 'testing' },
              { label: 'Use cases', id: 'use-cases' },
            ].map((nav) => (
              <button
                key={nav.id}
                onClick={() => scrollTo(nav.id)}
                className="rounded-full border border-white/10 px-3 py-2 text-xs text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
              >
                {nav.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-4 pb-24 pt-8 sm:px-6 sm:pt-10 lg:px-8 lg:pt-16">
        <motion.section
          initial="hidden"
          animate="show"
          variants={sectionFade}
          className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end"
        >
          <div>
            <Badge className="mb-5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-cyan-200 hover:bg-cyan-400/10">
              Executive microsite concept
            </Badge>
            <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              The engineering infrastructure layer for the next phase of core banking modernisation.
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
              Cognition as a governed execution platform that lets banks trade for speed or cost, while lowering delivery risk across the surfaces that matter most to modernisation programmes.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                onClick={() => scrollTo('surfaces')}
                className="rounded-full bg-white px-6 text-slate-950 hover:bg-slate-200"
              >
                Explore the platform surfaces
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                onClick={() => scrollTo('demo-flow')}
                variant="outline"
                className="rounded-full border-white/15 bg-white/5 px-6 text-white hover:bg-white/10"
              >
                See the control plane
              </Button>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                "Modernisation across the SDLC",
                "Human-governed autonomy",
                "Speed or cost at lower risk",
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.55 }}
          >
            <Card className="overflow-hidden rounded-[2rem] border-white/10 bg-white/5 shadow-2xl shadow-cyan-950/30">
              <CardHeader className="border-b border-white/10 pb-4">
                <CardTitle className="flex items-center justify-between text-white">
                  <span>Value architecture</span>
                  <Badge className="rounded-full bg-emerald-400/15 text-emerald-200">Exec view</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 p-6">
                {[
                  { label: "Understand", sub: "DeepWiki + Windsurf" },
                  { label: "Execute", sub: "Devin + Devin CLI" },
                  { label: "Assure", sub: "PR Review + human governance" },
                  { label: "Optimise", sub: "Dana insights loop" },
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.08 }}
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-950/60 p-4"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                      <CircleDashed className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white">{item.label}</div>
                      <div className="text-sm text-slate-400">{item.sub}</div>
                    </div>
                    {index < 3 && <ChevronRight className="ml-auto h-4 w-4 text-slate-500" />}
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </motion.section>

        <motion.section id="strategy" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} variants={sectionFade} className="mt-20">
          <SectionHeader
            eyebrow="Why now"
            title="Banking technology strategy is converging on the same constraint"
            copy="Across UK and global banking, the strategic direction is consistent: modernise core platforms, operationalise AI, consolidate infrastructure, and do it all under tighter regulatory scrutiny. The bottleneck is not ambition — it is the engineering capacity to move safely at the pace the business demands."
          />
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {strategyPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Card key={pillar.title} className="rounded-[1.75rem] border-white/10 bg-white/5">
                  <CardContent className="p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-medium text-white">{pillar.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-300">{pillar.body}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </motion.section>

        <motion.section id="surfaces" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} variants={sectionFade} className="mt-20">
          <SectionHeader
            eyebrow="Platform surfaces"
            title="Different surfaces for different points on the modernisation journey"
            copy="Banks do not need one monolithic AI motion. They need a strategic engineering platform and virtual resource extensions together with the right surface for the job, from understanding and planning through execution, quality, and operational feedback."
          />
          <p className="mt-4 text-sm font-semibold text-white sm:text-base sm:text-lg">It's AI-powered engineering infrastructure. PMO aligned.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {surfaces.map((surface, index) => {
              const Icon = surface.icon;
              return (
                <motion.div
                  key={surface.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ delay: index * 0.04, duration: 0.45 }}
                >
                  <Card className="h-full rounded-[1.75rem] border-white/10 bg-white/5 transition hover:border-cyan-400/30 hover:bg-white/[0.07]">
                    <CardContent className="flex h-full flex-col p-6">
                      <div className="mb-5 flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                          <Icon className="h-5 w-5" />
                        </div>
                        <Badge className="rounded-full bg-white/10 text-slate-200">{surface.leverage}</Badge>
                      </div>
                      <div className="text-lg font-medium text-white">{surface.name}</div>
                      <div className="mt-1 text-sm text-cyan-200">{surface.title}</div>
                      <p className="mt-4 text-sm leading-7 text-slate-200">{surface.value}</p>
                      <p className="mt-3 text-sm leading-7 text-slate-400">{surface.detail}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        <motion.section initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} variants={sectionFade} className="mt-20 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <SectionHeader
              eyebrow="Value logic"
              title="Choose the primary optimisation"
              copy="The proposition becomes stronger when framed as a deliberate trade space. The same platform can be deployed to maximise speed, improve cost-efficiency, or lower risk first, depending on where the programme starts."
            />
            <div className="mt-6 flex flex-wrap gap-3">
              {valueModes.map((mode) => {
                const Icon = mode.icon;
                const active = activeMode === mode.label;
                return (
                  <button
                    key={mode.label}
                    onClick={() => setActiveMode(mode.label)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${
                      active
                        ? "border-cyan-400/50 bg-cyan-400/10 text-white"
                        : "border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>

          <Card className="rounded-[2rem] border-white/10 bg-gradient-to-br from-white/8 to-white/[0.03]">
            <CardContent className="p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <currentMode.icon className="h-5 w-5 text-cyan-300" />
                <div className="text-xl font-medium text-white">{currentMode.headline}</div>
              </div>
              <div className="mt-6 space-y-4">
                {currentMode.bullets.map((bullet) => (
                  <div key={bullet} className="flex gap-3 rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                    <div className="text-sm leading-7 text-slate-200">{bullet}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.section>

        <motion.section id="demo-flow" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.08 }} variants={sectionFade} className="mt-20">
          <SectionHeader
            eyebrow="Engineering control plane"
            title="Observability → Incident → Devin → Governed Change"
            copy="An architectural view of how Cognition fits inside an existing enterprise control plane. Click any node for detail. Use the controls to explore governance, qualifying incident types, or simulate a live incident flow."
          />

          <div className="mt-10">
            <IncidentPipeline />
          </div>
        </motion.section>

        <motion.section id="testing" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.08 }} variants={sectionFade} className="mt-20">
          <div className="max-w-3xl">
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
              Testing capability
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Autonomous end-to-end testing across integrated systems
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
              Devin replaces hand-coded test scripts with autonomous, cross-system testing that spans UIs, APIs, databases, and third-party services. Explore the capabilities, see a live E2E flow, and compare against traditional frameworks.
            </p>
          </div>

          <div className="mt-10">
            <TestingCapabilities />
          </div>
        </motion.section>

        <motion.section id="use-cases" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} variants={sectionFade} className="mt-20 grid gap-6 md:grid-cols-[1fr_1fr]">
          <Card className="rounded-[2rem] border-white/10 bg-white/5">
            <CardContent className="p-7">
              <div className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Programme fit</div>
              <h3 className="text-2xl font-semibold text-white">Use cases signalled by banking clients</h3>
              <div className="mt-6 grid gap-3">
                {useCases.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-950/40 p-4 text-sm text-slate-200">
                    <FileCode2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                    {item}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border-white/10 bg-white/5">
            <CardContent className="p-7">
              <div className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Deployment posture</div>
              <h3 className="text-2xl font-semibold text-white">Built for regulated environments</h3>
              <div className="mt-6 grid gap-3">
                {[
                  { label: "Customer VPC deployment", desc: "Cognition runs inside your cloud tenancy. Code, context, and execution artefacts never leave your environment boundary." },
                  { label: "EU data residency", desc: "All processing and storage respects regional data residency requirements, including UK and EU sovereignty constraints." },
                  { label: "Approval-led execution", desc: "Every autonomous action flows through explicit policy gates. No code is merged without human sign-off on critical paths." },
                  { label: "Audit-ready output", desc: "Every change Devin produces includes rationale, evidence, test results, and traceability — ready for compliance and internal audit review." },
                  { label: "Phased rollout model", desc: "Start with understanding and advisory surfaces on non-production repositories, then expand to execution and production pathways once controls are proven." },
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                    <div className="text-sm font-medium text-white">{item.label}</div>
                    <div className="mt-1 text-sm text-slate-400">{item.desc}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.section>

        <motion.section initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} variants={sectionFade} className="mt-20">
          <Card className="rounded-[2rem] border-cyan-400/20 bg-gradient-to-br from-cyan-500/12 via-slate-900 to-slate-950">
            <CardContent className="p-8 sm:p-10">
              <div className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">Closing narrative</div>
              <h3 className="mt-3 max-w-4xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Cognition gives banks a flexible engineering infrastructure model: one platform, multiple surfaces, deliberate control over whether the programme optimises first for speed, cost, or risk.
              </h3>
              <p className="mt-5 max-w-4xl text-sm leading-8 text-slate-200 sm:text-base">
                The strongest message is not that AI can write code. It is that financial services organisations can industrialise understanding, execution, review, and operational learning across modernisation, while keeping governance where it matters most.
              </p>
            </CardContent>
          </Card>
        </motion.section>
      </main>
    </div>
  );
}
