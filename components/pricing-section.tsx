"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(true);

  const pricingPlans = [
    {
      name: "Free",
      monthlyPrice: "$0",
      annualPrice: "$0",
      description: "Perfect for individuals starting their journey.",
      features: [
        "Real-time code suggestions",
        "Basic integration logos",
        "Single MCP server connection",
        "Up to 2 AI coding agents",
        "Vercel deployments with Synclio ai branding",
      ],
      buttonText: "Get Started",
      buttonClass:
        "bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 hover:scale-105 transition-all duration-300 shadow-lg",
    },
    {
      name: "Pro",
      monthlyPrice: "$20",
      annualPrice: "$16",
      description: "Ideal for professionals.",
      features: [
        "Enhanced real-time previews",
        "Unlimited integrations with custom logos",
        "Multiple MCP server connections",
        "Up to 10 concurrent AI coding agents",
        "Collaborative coding with team chat",
        "Advanced version control integrations",
        "Priority email and chat support",
      ],
      buttonText: "Join now",
      buttonClass:
        "bg-primary hover:bg-primary/90 text-primary-foreground hover:scale-105 transition-all duration-300 shadow-lg shadow-primary/25",
      popular: true,
    },
    {
      name: "Ultra",
      monthlyPrice: "$200",
      annualPrice: "$160",
      description: "Tailored solutions for teams.",
      features: [
        "Dedicated account support",
        "Unlimited MCP server clusters",
        "Unlimited AI coding agents",
        "Enterprise-grade security and compliance",
        "Priority deployments and SLA guarantees",
      ],
      buttonText: "Talk to Sales",
      buttonClass:
        "bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 hover:scale-105 transition-all duration-300 shadow-lg",
    },
  ];

  return (
    <section className="w-full px-5 overflow-hidden flex flex-col justify-start items-center my-0 py-8 md:py-14">
      <div className="self-stretch relative flex flex-col justify-center items-center gap-2 py-0">
        <div className="flex flex-col justify-start items-center gap-4">
          <h2 className="text-center text-foreground text-4xl md:text-5xl font-semibold leading-tight md:leading-[40px]">
            Pricing built for every developer
          </h2>
          <p className="self-stretch text-center text-muted-foreground text-sm font-medium leading-tight">
            Choose a plan that fits your coding workflow, from individuals
            starting out to <br /> growing professionals and large
            organizations.
          </p>
        </div>
        <div className="pt-4">
          <div className="p-1 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 shadow-lg flex justify-start items-center gap-1 md:mt-0">
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-2 flex justify-start items-start gap-2 rounded-lg transition-all duration-300 ${
                isAnnual
                  ? "bg-white/10 backdrop-blur-sm shadow-lg border border-white/20"
                  : "hover:bg-white/5"
              }`}
            >
              <span
                className={`text-center text-sm font-medium leading-tight transition-colors duration-300 ${
                  isAnnual ? "text-white" : "text-zinc-400"
                }`}
              >
                Annually
              </span>
            </button>
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-2 flex justify-start items-start rounded-lg transition-all duration-300 ${
                !isAnnual
                  ? "bg-white/10 backdrop-blur-sm shadow-lg border border-white/20"
                  : "hover:bg-white/5"
              }`}
            >
              <span
                className={`text-center text-sm font-medium leading-tight transition-colors duration-300 ${
                  !isAnnual ? "text-white" : "text-zinc-400"
                }`}
              >
                Monthly
              </span>
            </button>
          </div>
        </div>
      </div>
      <div className="self-stretch px-5 flex flex-col md:flex-row justify-start items-start gap-4 md:gap-6 mt-6 max-w-[1100px] mx-auto">
        {pricingPlans.map((plan) => (
          <div
            key={plan.name}
            className={`group flex-1 p-6 overflow-hidden rounded-2xl flex flex-col justify-start items-start gap-6 transition-all duration-500 hover:scale-105 hover:-translate-y-2 ${
              plan.popular
                ? "bg-gradient-to-br from-primary/20 to-primary/5 backdrop-blur-xl border border-primary/30 shadow-2xl shadow-primary/20 relative"
                : "bg-white/5 backdrop-blur-xl border border-white/10 shadow-xl hover:bg-white/10 hover:border-white/20"
            }`}
          >
            {plan.popular && (
              <>
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent rounded-2xl" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent rounded-2xl" />
              </>
            )}

            <div className="self-stretch flex flex-col justify-start items-start gap-6 relative z-10">
              <div className="self-stretch flex flex-col justify-start items-start gap-8">
                <div className="w-full flex items-center justify-between">
                  <div
                    className={`text-lg font-semibold ${
                      plan.popular ? "text-white" : "text-zinc-200"
                    }`}
                  >
                    {plan.name}
                  </div>
                  {plan.popular && (
                    <div className="px-3 py-1 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30">
                      <div className="text-center text-primary-foreground text-xs font-medium">
                        Popular
                      </div>
                    </div>
                  )}
                </div>
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  <div className="flex justify-start items-center gap-1.5">
                    <div
                      className={`relative h-12 flex items-center text-4xl font-bold ${
                        plan.popular ? "text-white" : "text-zinc-50"
                      }`}
                    >
                      <span className="invisible">
                        {isAnnual ? plan.annualPrice : plan.monthlyPrice}
                      </span>
                      <span
                        className="absolute inset-0 flex items-center transition-all duration-500"
                        style={{
                          opacity: isAnnual ? 1 : 0,
                          transform: `scale(${isAnnual ? 1 : 0.8})`,
                          filter: `blur(${isAnnual ? 0 : 4}px)`,
                        }}
                        aria-hidden={!isAnnual}
                      >
                        {plan.annualPrice}
                      </span>
                      <span
                        className="absolute inset-0 flex items-center transition-all duration-500"
                        style={{
                          opacity: !isAnnual ? 1 : 0,
                          transform: `scale(${!isAnnual ? 1 : 0.8})`,
                          filter: `blur(${!isAnnual ? 0 : 4}px)`,
                        }}
                        aria-hidden={isAnnual}
                      >
                        {plan.monthlyPrice}
                      </span>
                    </div>
                    <div
                      className={`text-center text-base font-medium ${
                        plan.popular ? "text-white/70" : "text-zinc-400"
                      }`}
                    >
                      /month
                    </div>
                  </div>
                  <div
                    className={`self-stretch text-base font-medium leading-relaxed ${
                      plan.popular ? "text-white/80" : "text-zinc-400"
                    }`}
                  >
                    {plan.description}
                  </div>
                </div>
              </div>
              <Button
                className={`self-stretch px-6 py-3 rounded-xl flex justify-center items-center ${plan.buttonClass}`}
              >
                <span className="text-center text-base font-semibold">
                  {plan.buttonText}
                </span>
              </Button>
            </div>
            <div className="self-stretch flex flex-col justify-start items-start gap-4 relative z-10">
              <div
                className={`self-stretch text-base font-semibold ${
                  plan.popular ? "text-white/80" : "text-muted-foreground"
                }`}
              >
                {plan.name === "Free"
                  ? "Get Started today:"
                  : "Everything in Free +"}
              </div>
              <div className="self-stretch flex flex-col justify-start items-start gap-4">
                {plan.features.map((feature, index) => (
                  <div
                    key={feature}
                    className="self-stretch flex justify-start items-center gap-3 group-hover:translate-x-1 transition-transform duration-300"
                    style={{ transitionDelay: `${index * 50}ms` }}
                  >
                    <div
                      className={`w-5 h-5 flex items-center justify-center rounded-full ${
                        plan.popular
                          ? "bg-primary/20 border border-primary/30"
                          : "bg-white/10 border border-white/20"
                      }`}
                    >
                      <Check
                        className={`w-3 h-3 ${
                          plan.popular
                            ? "text-primary-foreground"
                            : "text-muted-foreground"
                        }`}
                        strokeWidth={3}
                      />
                    </div>
                    <div
                      className={`leading-relaxed font-medium text-base ${
                        plan.popular ? "text-white/90" : "text-muted-foreground"
                      }`}
                    >
                      {feature}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
