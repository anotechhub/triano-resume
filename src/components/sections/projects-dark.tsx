"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";

interface Project {
  title: string;
  company: string;
  period: string;
  description: string;
  tools: string[];
}

// Facts and tools follow the CV. Featured = the three most recent AI projects with the broadest scope.
const featured: Project[] = [
  {
    title: "AI Agent for Financial Reporting",
    company: "Finex",
    period: "July - Sept 2025",
    description: "Developed a data warehouse and an AI agent to automate financial reporting via Looker Dashboards and standardize regulatory reports. Leveraged Generative AI to automate information extraction from PDFs, enabling the AI agent to seamlessly analyze data on demand.",
    tools: ["Vertex AI", "Gemini", "Cloud Run", "Looker"],
  },
  {
    title: "Reputation Analysis with AI",
    company: "Otoritas Jasa Keuangan",
    period: "Dec 2024 - May 2025",
    description: "Led a team to develop a backend agent for sentiment analysis that monitors the reputation of every PUJK (financial service business) across X, Instagram, Facebook, TikTok, and online media, so OJK's team can assess and audit it.",
    tools: ["Vertex AI", "Gemini", "Cloud SQL", "Cloud Run"],
  },
  {
    title: "Customer Risk Scoring Management",
    company: "PT Pegadaian",
    period: "Sept 2023 - Jan 2024",
    description: "Led a team to build a customer risk scoring engine that uses generative AI to extract information from unstructured files, improving risk assessment accuracy and reducing manual data processing.",
    tools: ["Vertex AI", "Gemini", "Dataflow", "BigQuery"],
  },
];

const others: Project[] = [
  {
    title: "Social Media Monitoring with AI",
    company: "Otoritas Jasa Keuangan",
    period: "Feb - Sept 2024",
    description: "Led a team to engineer a sentiment analysis system with generative AI (Gemini) on Vertex AI. It monitors social media content of OJK-supervised businesses to verify adherence to OJK advertising regulations, assessing captions, images, and videos.",
    tools: ["Vertex AI", "Gemini", "Cloud SQL", "Cloud Run"],
  },
  {
    title: "Object Detection for Plant Disease",
    company: "PT Dharma Guna Wibawa",
    period: "Mar - Sep 2023",
    description: "Led a team to build an object detection system that helps farmers identify and manage pests, diseases, and weeds in their fields, improving crop yields and reducing chemical usage.",
    tools: ["Cloud SQL", "Vertex AI", "Dataflow", "Pub/Sub"],
  },
  {
    title: "Data Warehouse and Sales Dashboard",
    company: "KB Finansia Multi Finance",
    period: "Aug 2022 - Mar 2023",
    description: "Designed and implemented a data warehouse and interactive dashboard that gives sales teams insight into their revenue performance against targets.",
    tools: ["BigQuery", "Tableau"],
  },
  {
    title: "Credit Model using Machine Learning",
    company: "Bank BTPNS",
    period: "April - Aug 2022",
    description: "Built machine learning models for advanced cycle financing analysis that estimate the probability of customer arrears.",
    tools: ["AWS SageMaker", "Redshift", "Tableau", "Step Functions"],
  },
  {
    title: "Financial Data Warehouse & Dashboard, Phase 2",
    company: "PT Star Capital",
    period: "Jan - April 2022",
    description: "Enhanced the existing data warehouse and added dashboards for new business units.",
    tools: ["Cloud Functions", "BigQuery", "Google Sheets", "Looker Studio"],
  },
  {
    title: "Financial Data Warehouse & Dashboard",
    company: "PT Star Capital",
    period: "May - Dec 2021",
    description: "Built the data model and financial dashboard for Profit and Loss and Business Driver reports.",
    tools: ["BigQuery", "Google Sheets", "Data Studio"],
  },
  {
    title: "Enhancing Data Warehouse",
    company: "PT HM Sampoerna Tbk",
    period: "Jan - Apr 2021",
    description: "Enhanced an existing data warehouse with backfill capability and an audit table.",
    tools: ["Python", "AWS Lambda", "AWS CloudWatch"],
  },
];

function Tools({ tools }: { tools: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tools used">
      {tools.map((tool) => (
        <li key={tool}>
          <Badge variant="outline" className="text-xs">
            {tool}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

function FeaturedCard({
  project,
  index,
  large,
}: {
  project: Project;
  index: number;
  large: boolean;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={
        large
          ? "rounded-3xl bg-navy p-6 text-white md:p-8 lg:col-span-2 lg:grid lg:grid-cols-[1fr_1.4fr] lg:gap-10"
          : "flex flex-col rounded-3xl border border-line bg-dark-card p-6 md:p-8"
      }
    >
      <div>
        <p className={`text-sm font-semibold tabular-nums ${large ? "text-mint" : "text-lime"}`}>
          {project.period}
        </p>
        <h3
          className={`mt-3 font-bold leading-tight ${
            large ? "text-3xl md:text-4xl" : "text-xl md:text-2xl text-navy"
          }`}
        >
          {project.title}
        </h3>
        <p className={`mt-2 text-sm font-semibold ${large ? "text-mint" : "text-ink-2"}`}>
          {project.company}
        </p>
      </div>
      <div className={large ? "mt-5 flex flex-col lg:mt-0" : "mt-5 flex flex-1 flex-col"}>
        <p
          className={`leading-relaxed ${
            large ? "text-base md:text-lg text-white/90" : "text-[15px] text-ink-2"
          }`}
        >
          {project.description}
        </p>
        <div className="mt-auto pt-6">
          {large ? (
            <ul className="flex flex-wrap gap-2" aria-label="Tools used">
              {project.tools.map((tool) => (
                <li key={tool}>
                  <span className="inline-flex rounded-md bg-white/10 px-2.5 py-1 text-xs font-semibold text-white">
                    {tool}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <Tools tools={project.tools} />
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsDark() {
  const [showAll, setShowAll] = React.useState(false);
  const visibleOthers = showAll ? others : others.slice(0, 3);

  return (
    <Section id="projects" className="bg-dark">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <p className="text-ink-2 text-sm mb-3">Delivered at Datalabs, 2021 to 2025</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-navy">
            Client <span className="text-lime">Projects</span>
          </h2>
        </motion.div>

        {/* Featured: one large card and two stacked */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6">
          {featured.map((project, index) => (
            <FeaturedCard key={project.title} project={project} index={index} large={index === 0} />
          ))}
        </div>

        {/* Everything else as a compact list */}
        <h3 className="mt-14 mb-4 text-sm font-bold uppercase tracking-wide text-ink-2">
          More delivered work
        </h3>
        <ul className="border-t border-line">
          {visibleOthers.map((project, index) => (
            <motion.li
              key={project.title + project.period}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: Math.min(index, 3) * 0.05 }}
              className="grid gap-3 border-b border-line py-6 md:grid-cols-[300px_1fr] md:gap-10"
            >
              <div>
                <h4 className="text-lg font-bold leading-snug text-navy">{project.title}</h4>
                <p className="mt-1 text-sm font-semibold text-ink-2">{project.company}</p>
                <p className="text-sm text-ink-2 tabular-nums">{project.period}</p>
              </div>
              <div>
                <p className="mb-3 max-w-3xl text-[15px] leading-relaxed text-ink-2">
                  {project.description}
                </p>
                <Tools tools={project.tools} />
              </div>
            </motion.li>
          ))}
        </ul>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            aria-expanded={showAll}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-navy px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white active:bg-deep"
          >
            {showAll ? "Show fewer projects" : `Show ${others.length - 3} more projects`}
            <ChevronDown
              className={`h-4 w-4 transition-transform ${showAll ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </button>
        </div>
      </Container>
    </Section>
  );
}
