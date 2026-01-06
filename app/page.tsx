import {
  BarChart3,
  MessageSquareHeart,
  Radar,
  ShieldCheck,
  Sparkles,
  Zap,
  type LucideIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface PricingPlan {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlight?: boolean;
}

const features: Feature[] = [
  {
    icon: Radar,
    title: "Real-time sentiment radar",
    description:
      "Stream reviews, chats, and tickets into a live dashboard that updates every few seconds."
  },
  {
    icon: Sparkles,
    title: "Emotion-rich insights",
    description:
      "Detect joy, frustration, and urgency with confidence scoring across every channel."
  },
  {
    icon: BarChart3,
    title: "Trend and cohort analysis",
    description:
      "Compare sentiment by product, region, or plan to isolate what's driving NPS changes."
  },
  {
    icon: MessageSquareHeart,
    title: "Voice of customer summary",
    description:
      "Auto-generate executive-ready digests that highlight what customers love and hate."
  },
  {
    icon: Zap,
    title: "Instant alerts",
    description:
      "Trigger Slack or email alerts when negative sentiment spikes or churn risk rises."
  },
  {
    icon: ShieldCheck,
    title: "Privacy-first AI",
    description:
      "PII redaction and secure processing keep your customer data protected end-to-end."
  }
];

const pricing: PricingPlan[] = [
  {
    name: "Starter",
    price: "49",
    description: "For early-stage teams validating customer fit.",
    features: [
      "Up to 5k messages/month",
      "Real-time dashboard",
      "Basic alerts",
      "14-day data retention"
    ]
  },
  {
    name: "Growth",
    price: "99",
    highlight: true,
    description: "For scaling teams that need deeper trends.",
    features: [
      "Up to 50k messages/month",
      "Emotion and topic tagging",
      "Slack + email alerts",
      "90-day data retention"
    ]
  },
  {
    name: "Pro",
    price: "199",
    description: "For companies that operationalize sentiment.",
    features: [
      "Unlimited messages",
      "Custom models + keywords",
      "Advanced cohorts",
      "Priority support"
    ]
  }
];

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary opacity-90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.25),transparent_50%)]" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 text-white">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.2em] text-white/80">
              SentimentPulse
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-6xl">
              Turn Customer Feedback Into Actionable Insights in Minutes
            </h1>
            <p className="mt-6 text-lg text-white/85">
              SentimentPulse analyzes support tickets, reviews, and chat logs in
              real time so you can spot churn risks, celebrate wins, and act on
              what customers actually feel.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button className="bg-white text-slate-900 hover:bg-white/90">
                Start free trial
              </Button>
              <Button
                variant="outline"
                className="border-white/50 text-white hover:bg-white/10"
              >
                Book a demo
              </Button>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-6 text-sm text-white/85 md:grid-cols-3">
              <div>
                <p className="text-2xl font-semibold">92%</p>
                <p>Sentiment accuracy</p>
              </div>
              <div>
                <p className="text-2xl font-semibold">3 min</p>
                <p>Time to insight</p>
              </div>
              <div>
                <p className="text-2xl font-semibold">24/7</p>
                <p>Live monitoring</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Features
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-900 md:text-4xl">
            Real-time sentiment analysis that scales with your growth.
          </h2>
          <p className="mt-4 text-slate-600">
            SentimentPulse connects to your stack and keeps an always-on pulse
            of customer emotion so every team can act faster.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-slate-600">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
              Pricing
            </p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
              Plans for every stage of growth.
            </h2>
            <p className="mt-4 text-slate-600">
              Upgrade when you need deeper analysis, more volume, or custom
              models.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {pricing.map((plan) => (
              <Card
                key={plan.name}
                className={`flex h-full flex-col p-6 ${
                  plan.highlight
                    ? "border-primary shadow-lg shadow-primary/10"
                    : ""
                }`}
              >
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{plan.description}</p>
                <div className="mt-6 flex items-end gap-2">
                  <span className="text-4xl font-semibold">${plan.price}</span>
                  <span className="text-sm text-slate-500">/ month</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-slate-600">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-positive" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className={`mt-8 ${
                    plan.highlight
                      ? "bg-primary text-white hover:bg-primary/90"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`}
                >
                  Choose {plan.name}
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Contact
            </p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
              Ready to hear what your customers feel?
            </h2>
            <p className="mt-4 text-slate-600">
              Tell us about your data sources and goals. We will map out a
              SentimentPulse pilot tailored to your team.
            </p>
            <div className="mt-8 grid gap-4 text-sm text-slate-600">
              <div>
                <p className="font-semibold text-slate-900">Email</p>
                <p>hello@sentimentpulse.ai</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Support</p>
                <p>24/7 response for Growth and Pro customers</p>
              </div>
            </div>
          </div>
          <Card className="p-6">
            <form className="space-y-4">
              <div>
                <label htmlFor="fullName" className="text-sm font-semibold text-slate-700">
                  Full name
                </label>
                <Input id="fullName" placeholder="Alex Morgan" className="mt-2" />
              </div>
              <div>
                <label htmlFor="workEmail" className="text-sm font-semibold text-slate-700">
                  Work email
                </label>
                <Input id="workEmail" type="email" placeholder="alex@company.com" className="mt-2" />
              </div>
              <div>
                <label htmlFor="companySize" className="text-sm font-semibold text-slate-700">
                  Company size
                </label>
                <Input id="companySize" placeholder="e.g. 25-50" className="mt-2" />
              </div>
              <div>
                <label htmlFor="message" className="text-sm font-semibold text-slate-700">
                  How can we help?
                </label>
                <Textarea
                  id="message"
                  placeholder="We want to monitor sentiment across Zendesk and App Store reviews."
                  className="mt-2 min-h-[120px]"
                />
              </div>
              <Button type="submit" className="w-full bg-primary text-white hover:bg-primary/90">
                Request a demo
              </Button>
            </form>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-lg font-semibold">SentimentPulse</p>
            <p className="text-sm text-slate-600">
              AI sentiment intelligence for modern customer teams.
            </p>
          </div>
          <nav className="flex flex-wrap gap-6 text-sm text-slate-600" aria-label="Footer navigation">
            <a href="#features" className="hover:text-slate-900">
              Product
            </a>
            <a href="#pricing" className="hover:text-slate-900">
              Pricing
            </a>
            <a href="#" className="hover:text-slate-900">
              Security
            </a>
            <a href="#contact" className="hover:text-slate-900">
              Contact
            </a>
          </nav>
        </div>
      </footer>
    </main>
  );
}
