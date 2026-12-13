"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface SkillGroup {
  title: string;
  logo?: string;
  roundedLogo?: boolean;
  wordmark?: string;
  items: string[];
}

// Items come from the CV "Tech Stack & Skills", the project tool lists, and the owner's additions (Dec 2026).
const groups: SkillGroup[] = [
  {
    title: "Agentic AI & LLM",
    logo: "/agentic-ai.webp",
    roundedLogo: true,
    items: ["Agentic AI", "LangGraph", "LangChain", "vLLM", "Qdrant"],
  },
  {
    title: "Cloudera",
    wordmark: "/cloudera-logo.png",
    items: ["Cloudera AI", "Cloudera Data Warehouse", "Cloudera Data Engineering", "Data Platform", "CDSW"],
  },
  {
    title: "Google Cloud",
    logo: "/gcp.png",
    items: ["Vertex AI", "Gemini", "BigQuery & BigQuery ML", "Cloud Run", "Cloud Functions", "Dataflow", "Pub/Sub", "Cloud SQL", "Vision AI", "AutoML"],
  },
  {
    title: "AWS",
    logo: "/aws.png",
    items: ["SageMaker", "Redshift", "Lambda", "Step Functions", "CloudWatch"],
  },
  {
    title: "Languages & ML",
    logo: "/Python-logo.png",
    items: ["Python", "SQL", "R", "Supervised & unsupervised ML", "Deep learning", "Generative AI"],
  },
  {
    title: "Data & BI",
    logo: "/sql.png",
    items: ["Looker & Looker Studio", "Tableau", "Power BI", "Superset", "Matplotlib", "Seaborn", "ggplot2"],
  },
];

export function SkillsDark() {
  return (
    <Section id="tech-stack" className="bg-dark-lighter">
      <Container>
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/3"
          >
            <p className="text-ink-2 text-sm mb-3">My Skills</p>
            <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">
              The <span className="text-lime">Tools</span> Behind
              <br />
              My Work
            </h2>

            <p className="text-ink-2 leading-relaxed mb-8">
              Python and SQL for analysis and pipelines. BigQuery and Vertex AI with
              Gemini on Google Cloud. SageMaker, Redshift, and Lambda on AWS. Today
              also agentic AI with LangGraph, vLLM, and Qdrant on Cloudera.
            </p>

            <Button asChild className="rounded-xl px-8 font-semibold">
              <a href="#projects">See Where I Used Them</a>
            </Button>
          </motion.div>

          {/* Right Content - Skill groups */}
          <div className="grid gap-4 sm:grid-cols-2 lg:w-2/3">
            {groups.map((group, index) => (
              <motion.section
                key={group.title}
                aria-labelledby={`skills-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="rounded-2xl border border-line bg-dark-card p-5"
              >
                <div className="mb-4 flex min-h-7 items-center gap-3">
                  {group.wordmark ? (
                    <h3 id={`skills-${index}`} className="flex items-center">
                      <Image
                        src={group.wordmark}
                        alt={group.title}
                        width={4000}
                        height={488}
                        className="h-5 w-auto"
                      />
                    </h3>
                  ) : (
                    <>
                      {group.logo && (
                        <Image
                          src={group.logo}
                          alt=""
                          width={28}
                          height={28}
                          className={`h-7 w-7 object-contain ${group.roundedLogo ? "rounded-md object-cover" : ""}`}
                        />
                      )}
                      <h3 id={`skills-${index}`} className="text-lg font-bold text-navy">
                        {group.title}
                      </h3>
                    </>
                  )}
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <Badge variant="outline" className="text-sm">
                        {item}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </motion.section>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
