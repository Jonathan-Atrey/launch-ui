import { type VariantProps } from "class-variance-authority";
import { ArrowRightIcon } from "lucide-react";
import { ReactNode } from "react";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

import Github from "../../logos/github";
import { Badge } from "../../ui/badge";
import { Button, buttonVariants } from "../../ui/button";
import Glow from "../../ui/glow";
import { Mockup, MockupFrame } from "../../ui/mockup";
import Screenshot from "../../ui/screenshot";
import { Section } from "../../ui/section";

interface HeroButtonProps {
  href: string;
  text: string;
  variant?: VariantProps<typeof buttonVariants>["variant"];
  icon?: ReactNode;
  iconRight?: ReactNode;
}

interface HeroProps {
  title?: string | ReactNode;
  description?: string;
  mockup?: ReactNode | false;
  badge?: ReactNode | false;
  buttons?: HeroButtonProps[] | false;
  customButtons?: ReactNode;
  className?: string;
  showMockupFrame?: boolean;
}

function LayeredMockup() {
  return (
    <div className="w-full">
      <div className="relative mx-auto hidden w-full max-w-6xl justify-center md:flex">
        <div className="pointer-events-none relative h-[520px] w-full">
          <div
            className="absolute bottom-0 left-0 w-[78%] -rotate-[8deg] transform-gpu"
            style={{ filter: "drop-shadow(0 40px 120px rgba(0,0,0,0.35))" }}
          >
            <Screenshot
              srcLight="/dashboard-light-bg.png"
              srcDark="/dashboard-dark-bg.png"
              alt="VCPulse Dashboard"
              width={1248}
              height={765}
              className="w-full rounded-3xl border border-white/5"
            />
          </div>

          <div
            className="absolute bottom-6 left-[12%] w-[78%] -rotate-[3deg] transform-gpu"
            style={{ filter: "drop-shadow(0 45px 120px rgba(0,0,0,0.45))" }}
          >
            <Screenshot
              srcLight="/dashboard-light-bg.png"
              srcDark="/dashboard-dark-bg.png"
              alt="VCPulse Dashboard"
              width={1248}
              height={765}
              className="w-full rounded-3xl border border-white/5"
            />
          </div>

          <div
            className="absolute bottom-12 left-[24%] w-[78%] -rotate-[0.5deg] transform-gpu"
            style={{ filter: "drop-shadow(0 60px 140px rgba(0,0,0,0.6))" }}
          >
            <Screenshot
              srcLight="/whitefinal3.png"
              srcDark="/blackfinal3.png"
              alt="VCPulse Dashboard"
              width={1248}
              height={765}
              className="w-full rounded-3xl border border-white/5"
            />
          </div>
        </div>
      </div>

      <div className="md:hidden">
        <Screenshot
          srcLight="/whitefinal3.png"
          srcDark="/blackfinal3.png"
          alt="VCPulse Dashboard"
          width={1248}
          height={765}
          className="w-full rounded-2xl border border-white/5 shadow-[0_25px_80px_-30px_rgba(0,0,0,0.7)]"
        />
      </div>
    </div>
  );
}

export default function Hero({
  title = "Give your big idea the design it deserves",
  description = "Professionally designed blocks and templates built with React, Shadcn/ui and Tailwind that will help your product stand out.",
  mockup = <LayeredMockup />,
  badge = (
    <Badge variant="outline" className="animate-appear">
      <span className="text-muted-foreground">
        New version of Launch UI is out!
      </span>
      <a href={siteConfig.getStartedUrl} className="flex items-center gap-1">
        Get started
        <ArrowRightIcon className="size-3" />
      </a>
    </Badge>
  ),
  buttons = [
    {
      href: siteConfig.getStartedUrl,
      text: "Get Started",
      variant: "default",
    },
    {
      href: siteConfig.links.github,
      text: "Github",
      variant: "glow",
      icon: <Github className="mr-2 size-4" />,
    },
  ],
  customButtons,
  className,
  showMockupFrame = false,
}: HeroProps) {
  return (
    <Section
      className={cn(
        "fade-bottom overflow-hidden pb-0 sm:pb-0 md:pb-0",
        className,
      )}
    >
      <div className="max-w-container mx-auto flex flex-col gap-12 pt-16 sm:gap-24">
        <div className="flex flex-col items-center gap-6 text-center sm:gap-12">
          {badge !== false && badge}
          <h1 className="animate-appear from-foreground to-foreground dark:to-muted-foreground relative z-10 inline-block bg-linear-to-r bg-clip-text text-4xl leading-tight font-semibold text-balance text-transparent drop-shadow-2xl sm:text-6xl sm:leading-tight md:text-8xl md:leading-tight">
            {title}
          </h1>
          <p className="text-md animate-appear text-muted-foreground relative z-10 max-w-[740px] font-medium text-balance opacity-0 delay-100 sm:text-xl">
            {description}
          </p>
          {customButtons ? (
            <div className="animate-appear relative z-50 flex justify-center gap-4 opacity-0 delay-300">
              {customButtons}
            </div>
          ) : buttons !== false && buttons.length > 0 && (
            <div className="animate-appear relative z-50 flex justify-center gap-4 opacity-0 delay-300">
              {buttons.map((button, index) => (
                <Button
                  key={index}
                  variant={button.variant || "default"}
                  size="lg"
                  asChild
                >
                  <a href={button.href}>
                    {button.icon}
                    {button.text}
                    {button.iconRight}
                  </a>
                </Button>
              ))}
            </div>
          )}
          {mockup !== false && (
            <div className="relative w-full pt-12">
              {showMockupFrame ? (
                <div className="relative">
                  <Glow
                    variant="top"
                    className="animate-appear-zoom opacity-0 delay-1000 -z-10"
                  />
                  <MockupFrame
                    className="animate-appear relative z-10 opacity-0 delay-700"
                    size="small"
                  >
                    <Mockup
                      type="responsive"
                      className="bg-background/90 w-full rounded-xl border-0"
                    >
                      {mockup}
                    </Mockup>
                  </MockupFrame>
                </div>
              ) : (
                <div className="relative">
                  <Glow
                    variant="top"
                    className="animate-appear-zoom opacity-0 delay-1000 -z-10"
                  />
                  <div className="animate-appear relative z-10 opacity-0 delay-700">
                    {mockup}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
