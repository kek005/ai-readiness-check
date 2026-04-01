import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CheckCircle2, AlertTriangle, Sparkles, ArrowRight, ArrowUp, RotateCcw, Building2, ShieldCheck, Database, Users, Target, Cpu, ClipboardList } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Question {
  id: string;
  text: string;
  help: string;
}

interface Section {
  id: string;
  title: string;
  icon: LucideIcon;
  description: string;
  questions: Question[];
}

interface ReadinessBand {
  min: number;
  max: number;
  label: string;
  tone: string;
  priorities: string[];
}

const sections: Section[] = [
  {
    id: "strategy",
    title: "Strategy & Leadership",
    icon: Target,
    description: "Do you have executive alignment, ownership, and clear business goals for AI?",
    questions: [
      {
        id: "s1",
        text: "We have defined business goals for AI tied to measurable outcomes.",
        help: "Examples: cost savings, turnaround time, productivity, revenue, compliance."
      },
      {
        id: "s2",
        text: "Executive leadership actively sponsors AI initiatives.",
        help: "There is visible buy-in from decision-makers, not just experimentation."
      },
      {
        id: "s3",
        text: "We have identified the top 2\u20133 AI use cases worth prioritizing first.",
        help: "Prioritization matters more than doing everything at once."
      }
    ]
  },
  {
    id: "data",
    title: "Data & Infrastructure",
    icon: Database,
    description: "Can your data, systems, and architecture support reliable AI deployment?",
    questions: [
      {
        id: "d1",
        text: "The data needed for our AI use cases is accessible and reasonably well organized.",
        help: "This includes internal documents, systems, and source quality."
      },
      {
        id: "d2",
        text: "We understand where sensitive data lives and how it should be handled.",
        help: "This is critical for security, privacy, and compliance."
      },
      {
        id: "d3",
        text: "Our current systems can integrate with AI tools without major disruption.",
        help: "Think APIs, workflows, identity access, and basic technical fit."
      }
    ]
  },
  {
    id: "governance",
    title: "Governance & Risk",
    icon: ShieldCheck,
    description: "Have you put guardrails in place for safe, accountable AI use?",
    questions: [
      {
        id: "g1",
        text: "We have policies or draft guidance for acceptable AI usage.",
        help: "Even lightweight guidance is better than informal usage."
      },
      {
        id: "g2",
        text: "We know how AI decisions or outputs will be reviewed, approved, or challenged.",
        help: "This covers human oversight and accountability."
      },
      {
        id: "g3",
        text: "We assess AI risks such as bias, privacy, hallucination, and regulatory exposure.",
        help: "Readiness includes risk recognition, not just enthusiasm."
      }
    ]
  },
  {
    id: "operations",
    title: "Operations & Process",
    icon: ClipboardList,
    description: "Can your organization operationalize AI consistently, not just test it?",
    questions: [
      {
        id: "o1",
        text: "We have repeatable workflows for testing, approving, and monitoring AI solutions.",
        help: "This includes quality checks, signoff, and post-launch monitoring."
      },
      {
        id: "o2",
        text: "We know which teams own implementation, validation, and support.",
        help: "Ownership gaps cause slowdowns and risk."
      },
      {
        id: "o3",
        text: "We can measure whether an AI pilot is succeeding or failing.",
        help: "Examples: KPI baseline, adoption rate, productivity gains, error rate."
      }
    ]
  },
  {
    id: "people",
    title: "People & Change Management",
    icon: Users,
    description: "Are your teams prepared to adopt AI effectively and responsibly?",
    questions: [
      {
        id: "p1",
        text: "Employees understand the opportunities and limits of AI in their roles.",
        help: "Awareness reduces misuse and unrealistic expectations."
      },
      {
        id: "p2",
        text: "We provide or plan to provide training for teams using AI tools.",
        help: "Training is often the difference between novelty and adoption."
      },
      {
        id: "p3",
        text: "There is a plan to manage resistance, confusion, or role changes caused by AI adoption.",
        help: "Change management is essential for real-world rollout."
      }
    ]
  },
  {
    id: "technology",
    title: "Use Case Execution",
    icon: Cpu,
    description: "Can you move from interest to a high-value first implementation?",
    questions: [
      {
        id: "t1",
        text: "We have at least one use case where AI can deliver value within 90 days.",
        help: "A focused quick win builds internal momentum."
      },
      {
        id: "t2",
        text: "We understand whether our first use case needs automation, copilots, analytics, or generative AI.",
        help: "Different use cases need different solution patterns."
      },
      {
        id: "t3",
        text: "We can start small without exposing the organization to unnecessary risk.",
        help: "A contained pilot is usually the best first move."
      }
    ]
  }
];

const answerLabels = [
  { value: 0, label: "Not at all" },
  { value: 1, label: "Partially" },
  { value: 2, label: "Mostly" },
  { value: 3, label: "Fully" }
];

const readinessBands: ReadinessBand[] = [
  {
    min: 0,
    max: 24,
    label: "Early Stage",
    tone: "You have interest, but the fundamentals still need to be built.",
    priorities: [
      "Define 2\u20133 business-focused AI use cases.",
      "Create basic AI usage guidance and ownership.",
      "Assess data access, risk, and implementation feasibility before buying tools."
    ]
  },
  {
    min: 25,
    max: 38,
    label: "Emerging",
    tone: "You have momentum, but your foundations are uneven.",
    priorities: [
      "Formalize governance, oversight, and approval workflows.",
      "Prioritize one fast, measurable pilot with low operational risk.",
      "Prepare teams with training and clear accountability."
    ]
  },
  {
    min: 39,
    max: 48,
    label: "Advancing",
    tone: "You are positioned to deploy AI, but scale will require discipline.",
    priorities: [
      "Strengthen monitoring, evaluation, and post-launch controls.",
      "Standardize cross-functional ownership and rollout processes.",
      "Expand from pilot success to a repeatable AI operating model."
    ]
  },
  {
    min: 49,
    max: 54,
    label: "Ready to Scale",
    tone: "Your organization appears capable of scaling AI responsibly.",
    priorities: [
      "Move from isolated wins to portfolio-level governance.",
      "Track measurable ROI and risk indicators across use cases.",
      "Refine governance continuously as tools, regulations, and usage evolve."
    ]
  }
];

function getBand(score: number): ReadinessBand {
  return readinessBands.find((band) => score >= band.min && score <= band.max) || readinessBands[0];
}

function getSectionScore(section: Section, answers: Record<string, number>): number {
  return section.questions.reduce((sum, q) => sum + (Number(answers[q.id]) || 0), 0);
}

function getSectionLevel(score: number): string {
  if (score <= 2) return "Weak";
  if (score <= 5) return "Developing";
  if (score <= 7) return "Solid";
  return "Strong";
}

interface SectionSummary {
  id: string;
  title: string;
  score: number;
  max: number;
  level: string;
}

function buildRecommendations(sectionSummaries: SectionSummary[]): string[] {
  const weakAreas = sectionSummaries
    .filter((item) => item.score <= 5)
    .sort((a, b) => a.score - b.score)
    .slice(0, 3);

  const playbook: Record<string, string[]> = {
    strategy: [
      "Align leadership around a small number of measurable AI outcomes.",
      "Choose one executive sponsor and one accountable owner for execution."
    ],
    data: [
      "Map the data needed for your first use case and identify access gaps.",
      "Separate sensitive data from acceptable pilot data before rollout."
    ],
    governance: [
      "Draft a lightweight AI policy covering usage, review, and accountability.",
      "Create a risk review checkpoint before production deployment."
    ],
    operations: [
      "Define a simple pilot lifecycle: intake, review, test, approve, monitor.",
      "Assign clear ownership for implementation and ongoing support."
    ],
    people: [
      "Train teams on when to trust AI, when to verify it, and when to escalate.",
      "Prepare managers to address adoption concerns and workflow changes."
    ],
    technology: [
      "Select one 90-day use case with clear ROI and low implementation friction.",
      "Start with a controlled pilot rather than a broad rollout."
    ]
  };

  return weakAreas.flatMap((area) => playbook[area.id] || []).slice(0, 6);
}

export default function AIReadinessCheckTool() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    notes: ""
  });

  const totalQuestions = sections.reduce((sum, section) => sum + section.questions.length, 0);
  const answeredCount = Object.keys(answers).length;
  const progress = Math.round((answeredCount / totalQuestions) * 100);

  const results = useMemo(() => {
    const totalScore = Object.values(answers).reduce((sum, value) => sum + Number(value || 0), 0);
    const maxScore = totalQuestions * 3;
    const percent = Math.round((totalScore / maxScore) * 100);
    const band = getBand(totalScore);

    const sectionSummaries: SectionSummary[] = sections.map((section) => {
      const score = getSectionScore(section, answers);
      return {
        id: section.id,
        title: section.title,
        score,
        max: section.questions.length * 3,
        level: getSectionLevel(score)
      };
    });

    const recommendations = buildRecommendations(sectionSummaries);

    return {
      totalScore,
      maxScore,
      percent,
      band,
      sectionSummaries,
      recommendations
    };
  }, [answers, totalQuestions]);

  const handleAnswer = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: Number(value) }));
  };

  const resetAssessment = () => {
    setAnswers({});
    setSubmitted(false);
    setForm({ name: "", email: "", company: "", notes: "" });
  };

  const isComplete = answeredCount === totalQuestions;

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]"
        >
          <Card className="rounded-3xl border-0 shadow-sm">
            <CardHeader className="pb-4">
              <div className="mb-3 flex items-center gap-3">
                <div className="rounded-2xl bg-slate-900 p-3 text-white">
                  <Sparkles className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="text-3xl">AI Readiness Check</CardTitle>
                  <CardDescription className="mt-1 text-base">
                    Evaluate how prepared your organization is to adopt AI responsibly, effectively, and at scale.
                  </CardDescription>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "Leadership", target: "strategy" },
                  { label: "Governance", target: "governance" },
                  { label: "Data", target: "data" },
                  { label: "Operations", target: "operations" },
                  { label: "Change Management", target: "people" },
                ].map((badge, i) => (
                  <Badge
                    key={badge.target}
                    variant={i === 0 ? "default" : "secondary"}
                    className="cursor-pointer rounded-full px-3 py-1 transition-all hover:scale-105 hover:shadow-md active:scale-95"
                    onClick={() =>
                      document.getElementById(`section-${badge.target}`)?.scrollIntoView({ behavior: "smooth", block: "start" })
                    }
                  >
                    {badge.label}
                  </Badge>
                ))}
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border bg-white p-4 transition-all hover:shadow-md hover:border-slate-300 hover:-translate-y-0.5">
                  <div className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-600">
                    <Building2 className="h-4 w-4" />
                    Best for
                  </div>
                  <p className="text-sm text-slate-700">Organizations exploring AI governance, pilot readiness, or advisory support.</p>
                </div>
                <div className="rounded-2xl border bg-white p-4 transition-all hover:shadow-md hover:border-slate-300 hover:-translate-y-0.5">
                  <div className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-600">
                    <CheckCircle2 className="h-4 w-4" />
                    Assessment size
                  </div>
                  <p className="text-sm text-slate-700">18 questions across 6 readiness dimensions.</p>
                </div>
                <div className="rounded-2xl border bg-white p-4 transition-all hover:shadow-md hover:border-slate-300 hover:-translate-y-0.5">
                  <div className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-600">
                    <ArrowRight className="h-4 w-4" />
                    Outcome
                  </div>
                  <p className="text-sm text-slate-700">A maturity score, readiness tier, and next-step recommendations.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">Your progress</CardTitle>
              <CardDescription>Complete the assessment to unlock your readiness profile.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="mb-2 flex items-center justify-between text-sm text-slate-600">
                  <span>{answeredCount} / {totalQuestions} answered</span>
                  <span>{progress}%</span>
                </div>
                <Progress value={progress} className="h-3" />
              </div>

              <div className="rounded-2xl bg-slate-100 p-4">
                <p className="text-sm font-medium text-slate-800">Scoring scale</p>
                <div className="mt-3 space-y-2 text-sm text-slate-700">
                  <div>0 — Not at all</div>
                  <div>1 — Partially</div>
                  <div>2 — Mostly</div>
                  <div>3 — Fully</div>
                </div>
              </div>

              <Button variant="outline" className="w-full rounded-2xl" onClick={resetAssessment}>
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset assessment
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Main content */}
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Questions */}
          <div className="space-y-6">
            {sections.map((section, index) => {
              const Icon = section.icon;
              return (
                <motion.div
                  key={section.id}
                  id={`section-${section.id}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  className="scroll-mt-6"
                >
                  <Card className="rounded-3xl border-0 shadow-sm">
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className="rounded-2xl bg-slate-900 p-3 text-white">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <CardTitle className="text-2xl">{section.title}</CardTitle>
                          <CardDescription className="mt-1 text-sm">{section.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {section.questions.map((question, qIndex) => (
                        <div key={question.id} className="rounded-2xl border border-slate-200 p-4">
                          <div className="mb-3">
                            <p className="font-medium text-slate-900">
                              {index + 1}.{qIndex + 1} {question.text}
                            </p>
                            <p className="mt-1 text-sm text-slate-500">{question.help}</p>
                          </div>
                          <RadioGroup
                            value={answers[question.id]?.toString()}
                            onValueChange={(value) => handleAnswer(question.id, value)}
                            className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
                          >
                            {answerLabels.map((option) => (
                              <Label
                                key={option.value}
                                htmlFor={`${question.id}-${option.value}`}
                                className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-3 transition ${
                                  Number(answers[question.id]) === option.value
                                    ? "border-slate-900 bg-slate-900 text-white"
                                    : "border-slate-200 bg-white hover:border-slate-400"
                                }`}
                              >
                                <RadioGroupItem value={String(option.value)} id={`${question.id}-${option.value}`} />
                                <span className="text-sm font-medium">{option.label}</span>
                              </Label>
                            ))}
                          </RadioGroup>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}

            {/* Bottom results summary + back to top */}
            <Card className="rounded-3xl border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="rounded-2xl bg-slate-900 p-5 text-white">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate-400">Your readiness score</p>
                      <p className="mt-1 text-3xl font-semibold">
                        {results.totalScore}<span className="text-lg text-slate-400">/{results.maxScore}</span>
                      </p>
                    </div>
                    <Badge className="rounded-full bg-white px-3 py-1 text-slate-900 hover:bg-white">
                      {results.band.label}
                    </Badge>
                  </div>
                  <div className="mt-3">
                    <div className="mb-1.5 flex items-center justify-between text-xs text-slate-400">
                      <span>Overall maturity</span>
                      <span>{results.percent}%</span>
                    </div>
                    <Progress value={results.percent} className="h-2.5 bg-slate-700" />
                  </div>
                  <p className="mt-3 text-sm text-slate-300">{results.band.tone}</p>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {results.sectionSummaries
                    .filter((s) => s.score <= 5)
                    .sort((a, b) => a.score - b.score)
                    .slice(0, 3)
                    .map((item) => (
                      <div key={item.id} className="rounded-2xl border border-slate-200 p-3">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-medium text-slate-900">{item.title}</p>
                          <Badge variant="secondary" className="rounded-full text-xs">{item.level}</Badge>
                        </div>
                        <Progress value={(item.score / item.max) * 100} className="mt-2 h-2" />
                      </div>
                    ))}
                </div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <Button
                    className="flex-1 rounded-2xl"
                    onClick={() => document.getElementById("top")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    <ArrowUp className="mr-2 h-4 w-4" />
                    View full results
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 rounded-2xl"
                    onClick={resetAssessment}
                  >
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Retake assessment
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results sidebar */}
          <div className="space-y-6 lg:sticky lg:top-4 lg:self-start lg:max-h-[calc(100vh-2rem)] lg:overflow-y-auto lg:scrollbar-thin">
            <Card className="rounded-3xl border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-2xl">Assessment results</CardTitle>
                <CardDescription>Your AI readiness profile updates as you answer.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                {/* Score card */}
                <div className="rounded-2xl bg-slate-900 p-5 text-white">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm text-slate-300">Readiness score</p>
                      <p className="mt-2 text-4xl font-semibold">{results.totalScore}<span className="text-xl text-slate-300">/{results.maxScore}</span></p>
                    </div>
                    <Badge className="rounded-full bg-white px-3 py-1 text-slate-900 hover:bg-white">
                      {results.band.label}
                    </Badge>
                  </div>
                  <p className="mt-4 text-sm text-slate-300">{results.band.tone}</p>
                  <div className="mt-4">
                    <div className="mb-2 flex items-center justify-between text-xs text-slate-300">
                      <span>Overall maturity</span>
                      <span>{results.percent}%</span>
                    </div>
                    <Progress value={results.percent} className="h-3 bg-slate-700" />
                  </div>
                </div>

                {/* Section breakdown */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Section breakdown</h3>
                  <div className="space-y-3">
                    {results.sectionSummaries.map((item) => (
                      <div key={item.id} className="rounded-2xl border border-slate-200 p-4">
                        <div className="mb-2 flex items-center justify-between gap-3">
                          <p className="font-medium text-slate-900">{item.title}</p>
                          <Badge variant="secondary" className="rounded-full">{item.level}</Badge>
                        </div>
                        <div className="mb-2 flex items-center justify-between text-sm text-slate-600">
                          <span>{item.score}/{item.max}</span>
                          <span>{Math.round((item.score / item.max) * 100)}%</span>
                        </div>
                        <Progress value={(item.score / item.max) * 100} className="h-2.5" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommendations */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Recommended next steps</h3>
                  <div className="space-y-3">
                    {results.recommendations.length > 0 ? (
                      results.recommendations.map((rec, idx) => (
                        <div key={idx} className="flex gap-3 rounded-2xl border border-slate-200 p-4">
                          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                          <p className="text-sm text-slate-700">{rec}</p>
                        </div>
                      ))
                    ) : (
                      <div className="rounded-2xl border border-dashed border-slate-300 p-4 text-sm text-slate-500">
                        Start answering questions to receive targeted recommendations.
                      </div>
                    )}
                  </div>
                </div>

                {/* Strategic priorities */}
                <div className="rounded-2xl bg-slate-100 p-4">
                  <p className="text-sm font-semibold text-slate-900">Strategic priorities for this maturity level</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700">
                    {results.band.priorities.map((item, idx) => (
                      <li key={idx} className="flex gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Lead capture */}
            <Card className="rounded-3xl border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl">Get your custom review</CardTitle>
                <CardDescription>Capture lead details so this can become a consulting funnel on your site.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Your name" value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} className="rounded-2xl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Company</Label>
                    <Input id="company" placeholder="Your company" value={form.company} onChange={(e) => setForm((prev) => ({ ...prev, company: e.target.value }))} className="rounded-2xl" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="name@company.com" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} className="rounded-2xl" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Biggest AI challenge</Label>
                  <Textarea
                    id="notes"
                    placeholder="What is your organization trying to solve with AI?"
                    value={form.notes}
                    onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                    className="min-h-[110px] rounded-2xl"
                  />
                </div>
                <Button
                  className="w-full rounded-2xl"
                  disabled={!isComplete || !form.name || !form.email || !form.company}
                  onClick={() => setSubmitted(true)}
                >
                  Request tailored AI readiness review
                </Button>
                <p className="text-xs text-slate-500">
                  Demo behavior: this button currently shows a confirmation state. It can later be connected to your CRM, email workflow, or consultation booking flow.
                </p>
                {submitted && (
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                    Thanks {form.name || "there"}. Your readiness profile is ready to be reviewed. Next, this can send the score, section breakdown, and your contact info to your intake workflow.
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
