"use client";

import {
  BrainCircuitIcon,
  LineChartIcon,
  ListTodoIcon,
  TrendingUpIcon,
} from "lucide-react";

import CTA from "../components/sections/cta/default";
import Footer from "../components/sections/footer/default";
import Hero from "../components/sections/hero/default";
import Items from "../components/sections/items/default";
import RotatingLogos from "../components/sections/logos/rotating";
import Navbar from "../components/sections/navbar/default";
import Pricing from "../components/sections/pricing/default";
import Stats from "../components/sections/stats/default";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { LayoutLines } from "../components/ui/layout-lines";
import { Section } from "../components/ui/section";
import ThemeLogo from "../components/ui/theme-logo";
import { WaitlistForm } from "../components/ui/waitlist-form";

export default function Home() {
  return (
    <main className="bg-background text-foreground min-h-screen w-full">
      <LayoutLines />
      <Navbar
        logo={<ThemeLogo srcLight="/pulse-black.svg" srcDark="/pulse-white.svg" alt="VCPulse" />}
        name=""
        actions={[]}
        showNavigation={false}
        customActions={
          <WaitlistForm>
            <Button variant="default">Join Waitlist Now</Button>
          </WaitlistForm>
        }
      />
      <Hero
        title={
          <>
            The AI <span className="text-brand">Intelligence</span> Layer for Private Markets<span className="text-brand">.</span>
          </>
        }
        description="Turning portfolio data into your competitive edge"
        badge={false}
        buttons={false}
        customButtons={
          <WaitlistForm>
            <Button variant="default" size="lg">Join Waitlist Now</Button>
          </WaitlistForm>
        }
      />
      <RotatingLogos />
      <Items
        title={
          <>
            What Makes Pulse Different<span className="text-brand">.</span>
          </>
        }
        items={[
          {
            title: "One System. Total Portfolio Intelligence.",
            description:
              "Stay on top of your portfolio's performance with seamless, automated insights. Don't just monitor your portfolio, understand what's driving performance.",
            icon: <LineChartIcon className="size-5 stroke-1" />,
          },
          {
            title: "AI Agents That Think Like Operators",
            description:
              "Financial health, hiring, strategy, and risk - analysed automatically across your entire portfolio.",
            icon: <BrainCircuitIcon className="size-5 stroke-1" />,
          },
          {
            title: "From Insight to Execution",
            description:
              "Turn any AI insight into a task, assign it, and track its impact.",
            icon: <ListTodoIcon className="size-5 stroke-1" />,
          },
          {
            title: "Compounding Intelligence",
            description:
              "Every action improves Pulse's understanding of what works, building your fund's AI brain.",
            icon: <TrendingUpIcon className="size-5 stroke-1" />,
          },
        ]}
      />
      {/* <Items
        title={
          <>
            Why <span className="text-brand">Pulse</span> Matters
          </>
        }
        items={[
          {
            title: "Most private investments underperform.",
            description:
              "Without clear visibility and structured follow-up, critical issues go unnoticed until it's too late. Pulse helps funds intervene earlier, and smarter.",
            icon: <AlertCircleIcon className="size-5 stroke-1" />,
          },
          {
            title: "Top firms win by operating, not just investing.",
            description:
              "Funds that invest in platform and post-deployment support consistently outperform peers. Pulse brings that level of operational intelligence to any fund, no matter the size.",
            icon: <TargetIcon className="size-5 stroke-1" />,
          },
          {
            title: "Manual workflows don't scale.",
            description:
              "Updates live in inboxes. Tasks get lost in spreadsheets. Pulse connects the dots, from insight to execution, so nothing gets missed.",
            icon: <Workflow className="size-5 stroke-1" />,
          },
          {
            title: "LPs want proof of value, not just strategy.",
            description:
              "As capital allocators face more scrutiny, showing real operational impact is a competitive edge. Pulse gives you the data to back it up.",
            icon: <BadgeCheckIcon className="size-5 stroke-1" />,
          },
        ]}
      /> */}
      <Stats
        items={[
          {
            label: "Tier 1 Financial CVC Case Study",
            value: ">85",
            suffix: "%",
            description: "Insight Accuracy & Risk Tagging",
          },
          {
            value: "8/10",
            description: "For Surfacing Non-Obvious Insights",
          },
          {
            value: "4+",
            suffix: "hours",
            description: "Saved Per Team member Per Month Conservatively",
          },
        ]}
      />
      <Pricing
        title={false}
        description={false}
        plans={[
          {
            name: "Growth",
            description: "For funds scaling their portfolio operations",
            price: 275,
            priceNote: "Try our 30 day free trial.",
            cta: {
              variant: "default",
              label: "Get Started",
              href: "https://app.vcpulse.io/",
            },
            features: [
              "Data Aggregation",
              "Email Bot",
              "Portfolio Agents",
              "Portfolio Query",
              "AI Insights",
              "Task Tracking",
              "Unlimited Users",
            ],
            variant: "glow-brand",
          },
          {
            name: "Enterprise",
            description: "Custom-tailored solutions for your fund",
            price: 0,
            priceNote: "Contact us for custom pricing.",
            cta: {
              variant: "default",
              label: "Contact Us",
              href: "linkedin.com/company/vcpulse-io",
            },
            features: [
              "All Growth Features",
              "Premium Integrations",
              "Unlimited Users",
              "Custom-Tailored Solutions for Your Fund",
            ],
            variant: "glow-brand",
          },
        ]}
      />
      <Section>
        <div className="max-w-container mx-auto flex flex-col items-center gap-12">
          <h2 className="text-center text-3xl font-semibold sm:text-5xl">
            How It Works<span className="text-brand">.</span>
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 w-full max-w-6xl">
            <div className="glass-1 to-transparent dark:glass-3 relative flex flex-col gap-6 overflow-hidden rounded-2xl p-8 shadow-xl">
              <hr className="via-foreground/60 absolute top-0 left-[10%] h-[1px] w-[80%] border-0 bg-linear-to-r from-transparent to-transparent" />
              <div className="flex flex-col gap-4">
                <Badge variant="outline" className="w-fit border-brand/30 text-brand text-sm px-3 py-1">
                  Step 1
                </Badge>
                <h3 className="text-xl font-semibold leading-tight">
                  Consolidate all Portfolio Data.
                </h3>
              </div>
            </div>

            <div className="glass-1 to-transparent dark:glass-3 relative flex flex-col gap-6 overflow-hidden rounded-2xl p-8 shadow-xl">
              <hr className="via-foreground/60 absolute top-0 left-[10%] h-[1px] w-[80%] border-0 bg-linear-to-r from-transparent to-transparent" />
              <div className="flex flex-col gap-4">
                <Badge variant="outline" className="w-fit border-brand/30 text-brand text-sm px-3 py-1">
                  Step 2
                </Badge>
                <h3 className="text-xl font-semibold leading-tight">
                  Activate an AI Intelligence Layer surfacing critical signals.
                </h3>
              </div>
            </div>

            <div className="glass-1 to-transparent dark:glass-3 relative flex flex-col gap-6 overflow-hidden rounded-2xl p-8 shadow-xl">
              <hr className="via-foreground/60 absolute top-0 left-[10%] h-[1px] w-[80%] border-0 bg-linear-to-r from-transparent to-transparent" />
              <div className="flex flex-col gap-4">
                <Badge variant="outline" className="w-fit border-brand/30 text-brand text-sm px-3 py-1">
                  Step 3
                </Badge>
                <h3 className="text-xl font-semibold leading-tight">
                  Track actions and outcomes of portfolio interventions.
                </h3>
              </div>
            </div>
          </div>
        </div>
      </Section>
      <CTA
        title={
          <>
            Ready to Build Your Fund&apos;s AI Brain<span className="text-brand">?</span>
          </>
        }
        buttons={false}
        customButtons={
          <WaitlistForm>
            <Button variant="default" size="lg">Join Waitlist Now</Button>
          </WaitlistForm>
        }
      />
      <Footer
        logo={<ThemeLogo srcLight="/pulse-black.svg" srcDark="/pulse-white.svg" alt="VCPulse" />}
        name=""
        columns={[]}
        copyright="© 2025 vcpulse.io. All rights reserved."
        policies={[]}
      />
    </main>
  );
}
