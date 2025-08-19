"use client";

import Image from "next/image";
import { useState } from "react";

const testimonials = [
  {
    quote:
      "Synclio ai's automation capabilities transformed our operations. We've reduced manual processing time by 80% and our team can focus on strategic initiatives instead of repetitive tasks.",
    name: "Sarah Chen",
    company: "TechFlow Solutions",
    avatar: "/images/avatars/annette-black.png",
    type: "large-teal",
  },
  {
    quote:
      "The integration process was seamless. Synclio ai connected with our existing systems in minutes, not weeks.",
    name: "Marcus Rodriguez",
    company: "Global Dynamics",
    avatar: "/images/avatars/dianne-russell.png",
    type: "small-dark",
  },
  {
    quote:
      "Synclio ai's multi-agent system handles our complex approval workflows automatically. What used to take days now happens in hours.",
    name: "Jennifer Park",
    company: "Innovation Labs",
    avatar: "/images/avatars/cameron-williamson.png",
    type: "small-dark",
  },
  {
    quote:
      "We consolidated five different automation tools into Synclio ai. The unified dashboard gives us complete visibility into all our processes.",
    name: "David Thompson",
    company: "Enterprise Solutions",
    avatar: "/images/avatars/robert-fox.png",
    type: "small-dark",
  },
  {
    quote:
      "Started with the free tier to test one workflow. Within a month, we upgraded to Enterprise and automated our entire customer onboarding process.",
    name: "Lisa Wang",
    company: "Growth Ventures",
    avatar: "/images/avatars/darlene-robertson.png",
    type: "small-dark",
  },
  {
    quote:
      "The real-time analytics help us optimize our processes continuously. We can see bottlenecks and fix them before they impact our customers.",
    name: "Alex Johnson",
    company: "StreamlineOps",
    avatar: "/images/avatars/cody-fisher.png",
    type: "small-dark",
  },
  {
    quote:
      "Deploying automated workflows across our global offices was incredibly smooth. Synclio ai handled the complexity while we focused on results.",
    name: "Rachel Martinez",
    company: "WorldWide Corp",
    avatar: "/images/avatars/albert-flores.png",
    type: "large-light",
  },
];

const TestimonialCard = ({ quote, name, company, avatar, type }) => {
  const [avatarLoaded, setAvatarLoaded] = useState(false);

  const isLargeCard = type.startsWith("large");
  const avatarSize = isLargeCard ? 48 : 36;
  const avatarBorderRadius = isLargeCard
    ? "rounded-[41px]"
    : "rounded-[30.75px]";
  const padding = isLargeCard ? "p-6" : "p-[30px]";

  let cardClasses = `flex flex-col justify-between items-start overflow-hidden rounded-[10px] shadow-[0px_2px_4px_rgba(0,0,0,0.08)] relative ${padding}`;
  let quoteClasses = "";
  let nameClasses = "";
  let companyClasses = "";
  let backgroundElements = null;
  let cardHeight = "";
  const cardWidth = "w-full md:w-[384px]";

  if (type === "large-teal") {
    cardClasses += " bg-primary";
    quoteClasses += " text-primary-foreground text-2xl font-medium leading-8";
    nameClasses += " text-primary-foreground text-base font-normal leading-6";
    companyClasses +=
      " text-primary-foreground/60 text-base font-normal leading-6";
    cardHeight = "h-[502px]";
    backgroundElements = (
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/large-card-background.svg')",
          zIndex: 0,
        }}
      />
    );
  } else if (type === "large-light") {
    cardClasses += " bg-[rgba(231,236,235,0.12)]";
    quoteClasses += " text-foreground text-2xl font-medium leading-8";
    nameClasses += " text-foreground text-base font-normal leading-6";
    companyClasses += " text-muted-foreground text-base font-normal leading-6";
    cardHeight = "h-[502px]";
    backgroundElements = (
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage: "url('/images/large-card-background.svg')",
          zIndex: 0,
        }}
      />
    );
  } else {
    cardClasses +=
      " bg-card outline outline-1 outline-border outline-offset-[-1px]";
    quoteClasses += " text-foreground/80 text-[17px] font-normal leading-6";
    nameClasses += " text-foreground text-sm font-normal leading-[22px]";
    companyClasses +=
      " text-muted-foreground text-sm font-normal leading-[22px]";
    cardHeight = "h-[244px]";
  }

  return (
    <div className={`${cardClasses} ${cardWidth} ${cardHeight}`}>
      {backgroundElements}
      <div className={`relative z-10 font-normal break-words ${quoteClasses}`}>
        {quote}
      </div>
      <div className="relative z-10 flex justify-start items-center gap-3">
        <div className="relative">
          <Image
            src={avatar || "/placeholder.svg"}
            alt={`${name} avatar`}
            width={avatarSize}
            height={avatarSize}
            className={`w-${avatarSize / 4} h-${
              avatarSize / 4
            } ${avatarBorderRadius} transition-all duration-500 ${
              avatarLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
            style={{ border: "1px solid rgba(255, 255, 255, 0.08)" }}
            loading="lazy"
            onLoad={() => setAvatarLoaded(true)}
          />
          {!avatarLoaded && (
            <div
              className={`absolute inset-0 bg-gradient-to-br from-primary/30 to-primary/10 ${avatarBorderRadius} animate-pulse`}
              style={{ width: avatarSize, height: avatarSize }}
            />
          )}
        </div>
        <div className="flex flex-col justify-start items-start gap-0.5">
          <div className={nameClasses}>{name}</div>
          <div className={companyClasses}>{company}</div>
        </div>
      </div>
    </div>
  );
};

export function TestimonialGridSection() {
  return (
    <section className="w-full px-5 overflow-hidden flex flex-col justify-start py-6 md:py-8 lg:py-14">
      <div className="self-stretch py-6 md:py-8 lg:py-14 flex flex-col justify-center items-center gap-2">
        <div className="flex flex-col justify-start items-center gap-4">
          <h2 className="text-center text-foreground text-3xl md:text-4xl lg:text-[40px] font-semibold leading-tight md:leading-tight lg:leading-[40px]">
            Business automation made effortless
          </h2>
          <p className="self-stretch text-center text-muted-foreground text-sm md:text-sm lg:text-base font-medium leading-[18.20px] md:leading-relaxed lg:leading-relaxed">
            {"See how businesses streamline operations, boost productivity,"}{" "}
            <br />{" "}
            {
              "and scale efficiently using Synclio ai's intelligent automation platform"
            }
          </p>
        </div>
      </div>
      <div className="w-full pt-0.5 pb-4 md:pb-6 lg:pb-10 flex flex-col md:flex-row justify-center items-start gap-4 md:gap-4 lg:gap-6 max-w-[1100px] mx-auto">
        <div className="flex-1 flex flex-col justify-start items-start gap-4 md:gap-4 lg:gap-6">
          <TestimonialCard {...testimonials[0]} />
          <TestimonialCard {...testimonials[1]} />
        </div>
        <div className="flex-1 flex flex-col justify-start items-start gap-4 md:gap-4 lg:gap-6">
          <TestimonialCard {...testimonials[2]} />
          <TestimonialCard {...testimonials[3]} />
          <TestimonialCard {...testimonials[4]} />
        </div>
        <div className="flex-1 flex flex-col justify-start items-start gap-4 md:gap-4 lg:gap-6">
          <TestimonialCard {...testimonials[5]} />
          <TestimonialCard {...testimonials[6]} />
        </div>
      </div>
    </section>
  );
}
