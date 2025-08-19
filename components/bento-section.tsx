"use client"

import { motion } from "framer-motion"
import AiCodeReviews from "./bento/ai-code-reviews"
import RealtimeCodingPreviews from "./bento/real-time-previews"
import OneClickIntegrationsIllustration from "./bento/one-click-integrations-illustration"
import MCPConnectivityIllustration from "./bento/mcp-connectivity-illustration"
import EasyDeployment from "./bento/easy-deployment"
import ParallelCodingAgents from "./bento/parallel-agents"

const BentoCard = ({ title, description, Component, index }) => (
  <motion.div
    className="overflow-hidden rounded-3xl border border-white/10 flex flex-col justify-start items-start relative group cursor-pointer shadow-2xl"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{
      duration: 0.5,
      delay: index * 0.1,
      ease: [0.25, 0.46, 0.45, 0.94],
    }}
    whileHover={{
      y: -12,
      scale: 1.03,
      transition: { duration: 0.4, ease: "easeOut" },
    }}
    style={{
      background:
        "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(139,92,246,0.05) 50%, rgba(255,255,255,0.05) 100%)",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      boxShadow:
        "0 8px 32px rgba(139,92,246,0.1), inset 0 1px 0 rgba(255,255,255,0.2), inset 0 -1px 0 rgba(255,255,255,0.05)",
    }}
  >
    <motion.div
      className="absolute inset-0 rounded-3xl"
      style={{
        background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(139,92,246,0.03) 50%, transparent 100%)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
      }}
      whileHover={{
        background:
          "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(139,92,246,0.08) 50%, rgba(255,255,255,0.05) 100%)",
        backdropFilter: "blur(25px)",
        WebkitBackdropFilter: "blur(25px)",
        transition: { duration: 0.4 },
      }}
    />

    <motion.div
      className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      style={{
        background: "radial-gradient(circle at 50% 0%, rgba(139,92,246,0.1) 0%, transparent 50%)",
        filter: "blur(1px)",
      }}
    />

    <motion.div
      className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      style={{
        background: "linear-gradient(135deg, transparent 0%, rgba(139,92,246,0.2) 50%, transparent 100%)",
        mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        maskComposite: "xor",
        WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMaskComposite: "xor",
        padding: "1px",
      }}
    />

    <motion.div
      className="self-stretch p-8 flex flex-col justify-start items-start gap-2 relative z-10"
      whileHover={{ y: -3 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <div className="self-stretch flex flex-col justify-start items-start gap-2">
        <motion.p
          className="self-stretch text-foreground text-lg font-medium leading-7 drop-shadow-sm"
          whileHover={{
            color: "hsl(var(--primary))",
            textShadow: "0 0 20px rgba(139,92,246,0.3)",
          }}
          transition={{ duration: 0.3 }}
        >
          {title} <br />
          <span className="text-muted-foreground font-normal">{description}</span>
        </motion.p>
      </div>
    </motion.div>
    <motion.div
      className="self-stretch h-72 relative -mt-0.5 z-10"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <Component />
    </motion.div>
  </motion.div>
)

export function BentoSection() {
  const cards = [
    {
      title: "Smart Process Automation",
      description: "Automate repetitive tasks and workflows with intelligent AI.",
      Component: AiCodeReviews,
    },
    {
      title: "Real-time Analytics Dashboard",
      description: "Monitor performance and get actionable insights instantly.",
      Component: RealtimeCodingPreviews,
    },
    {
      title: "Seamless Integrations",
      description: "Connect with your existing tools and platforms effortlessly.",
      Component: OneClickIntegrationsIllustration,
    },
    {
      title: "Custom Workflow Builder",
      description: "Design and deploy automated workflows without coding.",
      Component: MCPConnectivityIllustration,
    },
    {
      title: "Multi-Agent Collaboration",
      description: "Deploy multiple AI agents to handle complex business processes.",
      Component: ParallelCodingAgents,
    },
    {
      title: "Instant Deployment",
      description: "Launch automated solutions across your organization instantly.",
      Component: EasyDeployment,
    },
  ]

  return (
    <section className="w-full px-5 flex flex-col justify-center items-center overflow-visible bg-transparent">
      <div className="w-full py-8 md:py-16 relative flex flex-col justify-start items-start gap-6">
        <motion.div
          className="w-[547px] h-[938px] absolute top-[614px] left-[80px] origin-top-left rotate-[-33.39deg] bg-primary/10 blur-[130px] z-0"
          animate={{
            rotate: [-33.39, -35, -33.39],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 12,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="self-stretch py-8 md:py-14 flex flex-col justify-center items-center gap-2 z-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="flex flex-col justify-start items-center gap-4">
            <motion.h2
              className="w-full max-w-[655px] text-center text-foreground text-4xl md:text-6xl font-semibold leading-tight md:leading-[66px]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            >
              Automate Everything with AI
            </motion.h2>
            <motion.p
              className="w-full max-w-[600px] text-center text-muted-foreground text-lg md:text-xl font-medium leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            >
              Leverage powerful AI automation to optimize processes, reduce manual work, and accelerate growth across
              your entire organization.
            </motion.p>
          </div>
        </motion.div>

        <div className="self-stretch grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 z-10">
          {cards.map((card, index) => (
            <BentoCard key={card.title} {...card} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
